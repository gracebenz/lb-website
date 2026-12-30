// How the site names its PDFs. One place, so every page and upload agrees.
//
//  - Papers open in the browser with the tab title "Paper Title — Lian Benz",
//    and download as "Paper Title - Lian Benz.pdf".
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
    .replace(/[^A-Za-z0-9 .,()-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 120)
    .trim();
  return `${safe || "Paper"} - ${OWNER}.pdf`;
}

