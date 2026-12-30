// How the site names its PDFs. One place, so every page and upload agrees.
//
//  - Papers open at a clean address on the site, like lianbenz.com/papers/universal-basic-income,
//    with the tab title "Paper Title — Lian Benz", and download as "Paper Title - Lian Benz.pdf".
//  - The resume opens as "Lian Benz Resume" and downloads as "Lian Benz Resume.pdf".

export const OWNER = "Lian Benz";

export const RESUME_TITLE = `${OWNER} Resume`;
export const RESUME_DOWNLOAD_NAME = `${RESUME_TITLE}.pdf`;

// The title shown on the browser tab when a paper is opened.
export function paperTabTitle(title: string): string {
  const t = title.trim();
  return t ? `${t} — ${OWNER}` : OWNER;
}

// The file name a paper gets when someone downloads it.
// Keeps only characters that are safe in file names and web addresses on every computer.
export function paperDownloadName(title: string): string {
  const safe = title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // é -> e
    .replace(/\s*&\s*/g, " and ") // "Trails & Circuits" -> "Trails and Circuits"
    .replace(/\s*:\s*/g, " - ") // "Borders: A Study" -> "Borders - A Study"
    .replace(/[^A-Za-z0-9 .,()-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 120)
    .trim();
  return `${safe || "Paper"} - ${OWNER}.pdf`;
}


// Where uploaded papers are kept in storage, and the site address they open at.
export const PAPERS_FOLDER = "papers";
export const PAPERS_PATH = "/papers";

// The short name in a paper's address: "Euler Trails & Circuits" -> "euler-trails-and-circuits".
export function paperSlug(title: string): string {
  const slug = title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s*&\s*/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
  return slug || "paper";
}

export function isPaperSlug(slug: string): boolean {
  return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) && slug.length <= 90;
}
