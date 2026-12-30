import { supabaseAdmin } from "./supabase";

import { RESUME_DOWNLOAD_NAME } from "./pdf-names";

// Resumes uploaded from the admin page are stored in Supabase at
// lian-pdfs/resume/Lian Benz Resume.pdf, so a download is called "Lian Benz Resume.pdf".
// (Older uploads were stored as resume/resume.pdf; that one is still used until the next upload.)
// If none has been uploaded yet, the site falls back to public/resume.pdf in the code.
export const RESUME_BUCKET = "lian-pdfs";
export const RESUME_FOLDER = "resume";
export const RESUME_FILE = RESUME_DOWNLOAD_NAME;
export const RESUME_PATH = `${RESUME_FOLDER}/${RESUME_FILE}`;
export const OLD_RESUME_FILE = "resume.pdf";
export const OLD_RESUME_PATH = `${RESUME_FOLDER}/${OLD_RESUME_FILE}`;
export const FALLBACK_RESUME = "/resume.pdf";

export type ResumeInfo = { url: string; updatedAt: string | null; uploaded: boolean };

export async function getResumeInfo(): Promise<ResumeInfo> {
  try {
    const { data, error } = await supabaseAdmin.storage.from(RESUME_BUCKET).list(RESUME_FOLDER);
    const file =
      data?.find((f) => f.name === RESUME_FILE) ?? data?.find((f) => f.name === OLD_RESUME_FILE);
    if (error || !file) return { url: FALLBACK_RESUME, updatedAt: null, uploaded: false };
    const updatedAt = file.updated_at ?? file.created_at ?? null;
    const { data: pub } = supabaseAdmin.storage
      .from(RESUME_BUCKET)
      .getPublicUrl(`${RESUME_FOLDER}/${file.name}`);
    // The ?v= part makes browsers fetch the new file instead of an old saved copy.
    const version = updatedAt ? new Date(updatedAt).getTime() : Date.now();
    return { url: `${pub.publicUrl.replace(/ /g, "%20")}?v=${version}`, updatedAt, uploaded: true };
  } catch {
    return { url: FALLBACK_RESUME, updatedAt: null, uploaded: false };
  }
}
