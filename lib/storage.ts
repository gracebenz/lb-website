import { supabaseAdmin } from "./supabase";
import { getWorks } from "./works";
import { getCanvaProjects } from "./canva";
import { RESUME_BUCKET, RESUME_PATH, OLD_RESUME_PATH } from "./resume";
import { PAPERS_FOLDER, PAPERS_PATH } from "./pdf-names";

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
}
