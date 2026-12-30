// Sets the name a PDF shows in the browser's title bar (its "Title") and its author,
// so a paper uploaded through the admin page opens as "Universal Basic Income"
// instead of whatever the file happened to be called, like "Copy of UBI paper".
//
// It works by adding a small update to the end of the PDF, the same way PDF editors
// save changes. Nothing already in the file is changed or removed.
// If the PDF is unusual in any way (for example password-protected), the original
// file is returned untouched, so an upload never fails because of this step.

const latin1 = (bytes: Uint8Array) => Buffer.from(bytes).toString("latin1");

// Text as a PDF string that can hold any characters (accents, Chinese, emoji…).
function pdfText(text: string): string {
  let hex = "FEFF";
  for (let i = 0; i < text.length; i++) {
    hex += text.charCodeAt(i).toString(16).toUpperCase().padStart(4, "0");
  }
  return `<${hex}>`;
}

function readTrailerInfo(pdf: string): {
  prev: number;
  size: number;
  root: string;
  id: string | null;
  usesXrefStream: boolean;
} | null {
  const sx = pdf.lastIndexOf("startxref");
  if (sx < 0) return null;
  const prevMatch = /startxref\s+(\d+)/.exec(pdf.slice(sx));
  if (!prevMatch) return null;
  const prev = Number(prevMatch[1]);
  if (!Number.isFinite(prev) || prev <= 0 || prev >= pdf.length) return null;

  const at = pdf.slice(prev, prev + 20);
  let dict: string;
  let usesXrefStream: boolean;
  if (at.startsWith("xref")) {
    // Classic layout: "xref … trailer << … >>"
    const t = pdf.indexOf("trailer", prev);
    if (t < 0 || t > sx) return null;
    const end = pdf.indexOf("startxref", t);
    dict = pdf.slice(t, end < 0 ? sx : end);
    usesXrefStream = false;
  } else if (/^\d+\s+\d+\s+obj/.test(at)) {
    // Newer layout: the cross-reference is itself an object
    const end = pdf.indexOf("stream", prev);
    if (end < 0) return null;
    dict = pdf.slice(prev, end);
    if (!/\/Type\s*\/XRef/.test(dict)) return null;
    usesXrefStream = true;
  } else {
    return null;
  }

  if (/\/Encrypt\b/.test(dict)) return null; // password-protected: leave it alone
  const size = /\/Size\s+(\d+)/.exec(dict);
  const root = /\/Root\s+(\d+\s+\d+\s+R)/.exec(dict);
  if (!size || !root) return null;
  const id = /\/ID\s*(\[[^\]]*\])/.exec(dict);
  return { prev, size: Number(size[1]), root: root[1], id: id ? id[1] : null, usesXrefStream };
}

export function setPdfTitle(input: Buffer, title: string, author?: string): Buffer {
  try {
    const cleanTitle = title.trim();
    if (!cleanTitle) return input;
    const pdf = latin1(input);
    if (!pdf.startsWith("%PDF-")) return input;
    const info = readTrailerInfo(pdf);
    if (!info) return input;

    const infoNum = info.size;
    const cleanAuthor = author?.trim();
    const infoDict =
      `<< /Title ${pdfText(cleanTitle)}` +
      (cleanAuthor ? ` /Author ${pdfText(cleanAuthor)}` : "") +
      ` /ModDate (D:${new Date().toISOString().replace(/[-:T]/g, "").slice(0, 14)}Z) >>`;

    const lead = input[input.length - 1] === 0x0a || input[input.length - 1] === 0x0d ? "" : "\n";
    const infoOffset = input.length + lead.length;
    const infoObj = `${infoNum} 0 obj\n${infoDict}\nendobj\n`;
    const idPart = info.id ? ` /ID ${info.id}` : "";

    if (!info.usesXrefStream) {
      const xrefOffset = infoOffset + infoObj.length;
      const tail =
        `xref\n0 1\n0000000000 65535 f \n${infoNum} 1\n` +
        `${String(infoOffset).padStart(10, "0")} 00000 n \n` +
        `trailer\n<< /Size ${infoNum + 1} /Root ${info.root} /Info ${infoNum} 0 R /Prev ${info.prev}${idPart} >>\n` +
        `startxref\n${xrefOffset}\n%%EOF\n`;
      return Buffer.concat([input, Buffer.from(lead + infoObj + tail, "latin1")]);
    }

    // Newer layout: add a small cross-reference object listing the new pieces.
    const xrefNum = infoNum + 1;
    const xrefOffset = infoOffset + infoObj.length;
    const row = (offset: number) => [1, (offset >>> 24) & 255, (offset >>> 16) & 255, (offset >>> 8) & 255, offset & 255, 0, 0];
    const data = Buffer.from([...row(infoOffset), ...row(xrefOffset)]);
    const head =
      `${xrefNum} 0 obj\n<< /Type /XRef /Size ${xrefNum + 1} /Index [${infoNum} 2] /W [1 4 2]` +
      ` /Root ${info.root} /Info ${infoNum} 0 R /Prev ${info.prev}${idPart} /Length ${data.length} >>\nstream\n`;
    const end = `\nendstream\nendobj\nstartxref\n${xrefOffset}\n%%EOF\n`;
    return Buffer.concat([
      input,
      Buffer.from(lead + infoObj + head, "latin1"),
      data,
      Buffer.from(end, "latin1"),
    ]);
  } catch {
    return input;
  }
}
