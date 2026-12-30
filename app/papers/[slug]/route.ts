import { supabaseAdmin } from "@/lib/supabase";
import { getWorks } from "@/lib/works";
import { getCanvaProjects } from "@/lib/canva";
import { isPaperSlug, paperDownloadName, inlinePdfDisposition, splitSlug, PAPERS_FOLDER, PAPERS_PATH } from "@/lib/pdf-names";

// lianbenz.com/papers/<short-name> shows a paper uploaded from the admin page.
// The PDF itself is kept in storage; this page passes it along, so visitors only ever
// see the site's own address, and tells the browser to call it "Title - Lian Benz.pdf" if saved.
export const dynamic = "force-dynamic";

async function downloadName(slug: string): Promise<string> {
  try {
    const href = `${PAPERS_PATH}/${slug}`;
    const [works, projects] = await Promise.all([getWorks(), getCanvaProjects()]);
    const entry = [...works, ...projects].find((e) => e.href === href);
    if (entry?.title) return paperDownloadName(entry.title);
  } catch {
    // Database not reachable: still show the paper, with a plainer name.
  }
  return `${slug}.pdf`;
}

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isPaperSlug(slug)) return new Response("Not found", { status: 404 });

  const { data } = supabaseAdmin.storage.from("lian-pdfs").getPublicUrl(`${PAPERS_FOLDER}/${slug}.pdf`);
  const range = request.headers.get("range");
  const [upstream, name] = await Promise.all([
    fetch(data.publicUrl, { headers: range ? { range } : {}, cache: "no-store" }),
    downloadName(slug),
  ]);
  if (!upstream.ok || !upstream.body) {
    // An address ending in -2, -3… whose paper was later renamed back to the plain address
    // (after the older copy was deleted in the Storage tab) still works: send it on.
    const { base, n } = splitSlug(slug);
    if (n > 1) return Response.redirect(new URL(`${PAPERS_PATH}/${base}`, request.url), 307);
    return new Response("Not found", { status: 404 });
  }

  const headers = new Headers({
    "content-type": "application/pdf",
    "content-disposition": inlinePdfDisposition(name),
    // Not kept on Vercel's servers, so a renamed or replaced paper shows up right away.
    "cache-control": "public, max-age=60",
  });
  for (const h of ["content-length", "content-range", "accept-ranges", "last-modified", "etag"]) {
    const v = upstream.headers.get(h);
    if (v) headers.set(h, v);
  }
  // Passed along piece by piece (streamed), so large PDFs work too.
  return new Response(upstream.body, { status: upstream.status, headers });
}
