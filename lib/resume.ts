import { supabaseAdmin } from "./supabase";

// Resumes uploaded from the admin page are stored in Supabase at lian-pdfs/resume/resume.pdf.
// If none has been uploaded yet, the site falls back to public/resume.pdf in the code.
export const RESUME_BUCKET = "lian-pdfs";
export const RESUME_FOLDER = "resume";
export const RESUME_FILE = "resume.pdf";
export const RESUME_PATH = `${RESUME_FOLDER}/${RESUME_FILE}`;
export const FALLBACK_RESUME = "/resume.pdf";

export type ResumeInfo = { url: string; updatedAt: string | null; uploaded: boolean };

export async function getResumeInfo(): Promise<ResumeInfo> {
  try {
    const { data, error } = await supabaseAdmin.storage
      .from(RESUME_BUCKET)
      .list(RESUME_FOLDER, { search: RESUME_FILE });
    const file = data?.find((f) => f.name === RESUME_FILE);
    if (error || !file) return { url: FALLBACK_RESUME, updatedAt: null, uploaded: false };
    const updatedAt = file.updated_at ?? file.created_at ?? null;
    const { data: pub } = supabaseAdmin.storage.from(RESUME_BUCKET).getPublicUrl(RESUME_PATH);
    // The ?v= part makes browsers fetch the new file instead of an old saved copy.
    const version = updatedAt ? new Date(updatedAt).getTime() : Date.now();
    return { url: `${pub.publicUrl}?v=${version}`, updatedAt, uploaded: true };
  } catch {
    return { url: FALLBACK_RESUME, updatedAt: null, uploaded: false };
  }
}
