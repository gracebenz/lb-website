import { supabaseAdmin } from "./supabase";
import { getWorks, updateWork } from "./works";
import { getCanvaProjects, updateCanvaProject } from "./canva";
import { RESUME_BUCKET, RESUME_PATH, OLD_RESUME_PATH } from "./resume";
import { PAPERS_FOLDER, PAPERS_PATH, splitSlug, joinSlug, paperSlug } from "./pdf-names";

// Finds files in the site's own storage folder (the "lian-pdfs" bucket) that the site no longer uses,
// for the Storage tab in the admin page. Only this one bucket is ever looked at or changed.
export const BUCKET = RESUME_BUCKET; // "lian-pdfs"

// Files uploaded in the last hour are never listed, in case one belongs to an entry
// that is still being added in another tab.
const GRACE_MS = 60 * 60 * 1000;

export type StoredFile = { path: string; size: number | null; updatedAt: string | null; url: string };

async function listAll(prefix = ""): Promise<Omit<StoredFile, "url">[]> {
  const out: Omit<StoredFile, "url">[] = [];
  for (let offset = 0; ; offset += 1000) {
    const { data, error } = await supabaseAdmin.storage.from(BUCKET).list(prefix, { limit: 1000, offset });
    if (error) throw new Error(error.message);
    if (!data || data.length === 0) break;
    for (const item of data) {
      const path = prefix ? `${prefix}/${item.name}` : item.name;
      if (!item.id) {
        out.push(...(await listAll(path))); // a folder: look inside it
      } else if (item.name !== ".emptyFolderPlaceholder") {
        const size = (item.metadata as { size?: number } | null)?.size ?? null;
        out.push({ path, size, updatedAt: item.updated_at ?? item.created_at ?? null });
      }
    }
    if (data.length < 1000) break;
  }
  return out;
}

// Every storage file a written work, visual project or the resume points to.
// Throws if the database can't be read, so nothing is ever called "unused" by mistake.
async function usedPaths(): Promise<Set<string>> {
  const [works, projects] = await Promise.all([getWorks(), getCanvaProjects()]);
  const marker = `/storage/v1/object/public/${BUCKET}/`;
  const used = new Set<string>([RESUME_PATH, OLD_RESUME_PATH]);
  for (const href of [...works.map((w) => w.href), ...projects.map((p) => p.href)]) {
    if (href && href.includes(marker)) {
      used.add(decodeURIComponent(href.split(marker)[1].split("?")[0]));
    } else if (href && href.startsWith(`${PAPERS_PATH}/`)) {
      // A clean address like /papers/universal-basic-income is the file papers/universal-basic-income.pdf.
      used.add(`${PAPERS_FOLDER}/${href.slice(PAPERS_PATH.length + 1).split(/[?#]/)[0]}.pdf`);
    }
  }
  return used;
}

export async function getUnusedFiles(): Promise<StoredFile[]> {
  const [files, used] = await Promise.all([listAll(), usedPaths()]);
  const cutoff = Date.now() - GRACE_MS;
  return files
    .filter((f) => !used.has(f.path))
    .filter((f) => !f.updatedAt || new Date(f.updatedAt).getTime() < cutoff)
    .map((f) => ({ ...f, url: supabaseAdmin.storage.from(BUCKET).getPublicUrl(f.path).data.publicUrl }))
    .sort((a, b) => (a.updatedAt ?? "").localeCompare(b.updatedAt ?? ""));
}

// Deletes one file, but only after checking again that it is still unused.
export async function deleteUnusedFile(path: string): Promise<void> {
  const unused = await getUnusedFiles();
  if (!unused.some((f) => f.path === path)) {
    throw new Error("That file is in use on the site (or no longer exists), so it wasn't deleted.");
  }
  const { error } = await supabaseAdmin.storage.from(BUCKET).remove([path]);
  if (error) throw new Error(error.message);
  await fillGap(path).catch(() => {}); // the delete itself already worked
}

// When an older paper is deleted, e.g. papers/universal-basic-income.pdf, a newer copy that had
// to take the address universal-basic-income-2 moves back to the plain address, and its entry
// in Written Works or Visual Projects is updated to match. (The -2 address keeps working too.)
async function fillGap(deletedPath: string): Promise<void> {
  const m = new RegExp(`^${PAPERS_FOLDER}/([a-z0-9-]+)\\.pdf$`).exec(deletedPath);
  if (!m) return;
  const { base, n: freed } = splitSlug(m[1]);

  const [works, projects] = await Promise.all([getWorks(), getCanvaProjects()]);
  const entries = [
    ...works.map((e) => ({ id: e.id, title: e.title, href: e.href, update: updateWork })),
    ...projects.map((e) => ({ id: e.id, title: e.title, href: e.href, update: updateCanvaProject })),
  ];
  // The in-use copy with the lowest number above the one that was freed.
  let best: { n: number; slug: string; entries: typeof entries } | null = null;
  for (const e of entries) {
    if (!e.href?.startsWith(`${PAPERS_PATH}/`)) continue;
    const slug = e.href.slice(PAPERS_PATH.length + 1).split(/[?#]/)[0];
    const s = splitSlug(slug);
    if (s.base !== base || s.n <= freed) continue;
    // Only a copy of a paper with this same title (so "COVID-19" is never mistaken for copy 19 of "COVID").
    if (paperSlug(e.title ?? "") !== base) continue;
    if (!best || s.n < best.n) best = { n: s.n, slug, entries: [] };
    if (best.slug === slug) best.entries.push(e);
  }
  if (!best) return;

  const from = `${PAPERS_FOLDER}/${best.slug}.pdf`;
  const toSlug = joinSlug(base, freed);
  const to = `${PAPERS_FOLDER}/${toSlug}.pdf`;
  const { error } = await supabaseAdmin.storage.from(BUCKET).move(from, to);
  if (error) return; // leave everything as it was

  for (const e of best.entries) {
    const res = await e.update(e.id, { href: `${PAPERS_PATH}/${toSlug}` });
    if (res.error) {
      // Couldn't update the entry: put the file back so its link keeps working.
      await supabaseAdmin.storage.from(BUCKET).move(to, from);
      return;
    }
  }
}
