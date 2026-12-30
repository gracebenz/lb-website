// Refreshes the site's backup copy (app/backup-data.json) from the live site.
// Run once a day by .github/workflows/update-backup.yml. Nobody needs to run it by hand.
//
// What it does:
//  1. Asks the live site for the current Written Works and Visual Projects lists.
//  2. Downloads any PDFs that are stored in the database's file storage into
//     public/backup-files/, so their Read buttons still work if the database is down.
//  3. Downloads the latest resume to public/resume.pdf, for the same reason.
//  4. Saves the lists to app/backup-data.json.
// If the site or database can't be reached, it changes nothing.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SITE = process.env.SITE_URL || "https://www.lianbenz.com";
const STORAGE_MARKER = "/storage/v1/object/public/";
const FILES_DIR = "public/backup-files";

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  const bytes = Buffer.from(await res.arrayBuffer());
  if (bytes.subarray(0, 5).toString("latin1") !== "%PDF-") throw new Error(`not a PDF: ${url}`);
  // Only write when the file really changed, so unchanged files don't create new commits.
  const old = await readFile(dest).catch(() => null);
  if (!old || !old.equals(bytes)) await writeFile(dest, bytes);
}

const res = await fetch(`${SITE}/api/backup-data`, { headers: { "cache-control": "no-cache" } });
const data = await res.json().catch(() => null);
if (!res.ok || !data?.ok) {
  console.log("Live site or database not reachable right now; keeping the existing backup.", data?.error ?? res.status);
  process.exit(0);
}

await mkdir(FILES_DIR, { recursive: true });

async function localize(items) {
  const out = [];
  for (const item of items) {
    const href = item.href ?? "";
    // Papers at a clean address (/papers/universal-basic-income) are fetched through the live site.
    const isPaperPage = href.startsWith("/papers/");
    if (href.includes(STORAGE_MARKER) || isPaperPage) {
      // Keep the nice name ("Title - Lian Benz.pdf") so backup copies download with it too.
      const raw = isPaperPage ? `${href.split(/[?#]/)[0].split("/").pop()}.pdf` : href.split("?")[0].split("/").pop();
      const name = decodeURIComponent(raw).replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_");
      try {
        await download(isPaperPage ? `${SITE}${href}` : href, path.join(FILES_DIR, name));
        out.push({ ...item, href: `/backup-files/${encodeURIComponent(name)}` });
        continue;
      } catch (err) {
        console.log("Could not copy a PDF, keeping its online link:", err.message);
      }
    }
    out.push(item);
  }
  return out;
}

const backup = {
  note: "Backup copy of the site's content, refreshed automatically once a day. Do not edit by hand.",
  updated: new Date().toISOString().slice(0, 10),
  writtenWorks: await localize(data.writtenWorks ?? data.works ?? []),
  visualProjects: await localize(data.visualProjects ?? data.canvaProjects ?? []),
};

if (data.resumeUrl) {
  try {
    await download(data.resumeUrl, "public/resume.pdf");
  } catch (err) {
    console.log("Could not copy the resume:", err.message);
  }
}

// Leave the file untouched (including its date) when nothing else changed.
const file = "app/backup-data.json";
const old = JSON.parse(await readFile(file, "utf8").catch(() => "{}"));
const same = JSON.stringify({ ...old, updated: null }) === JSON.stringify({ ...backup, updated: null });
if (!same) await writeFile(file, JSON.stringify(backup, null, 2) + "\n");
console.log(same ? "Backup already up to date." : "Backup updated.");
