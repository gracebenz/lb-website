import { getWorks } from "@/lib/works";
import { getCanvaProjects } from "@/lib/canva";
import { getResumeInfo } from "@/lib/resume";

// Gives the automatic backup job (.github/workflows/update-backup.yml) the same lists
// visitors see on the Written Works and Visual Projects pages, plus the resume link.
// Only public information is included. If the database can't be reached it answers
// with an error, so the job keeps the previous backup instead of saving an empty one.
export const dynamic = "force-dynamic";

const pick = <T extends Record<string, unknown>>(row: T, keys: string[]) =>
  Object.fromEntries(keys.map((k) => [k, row[k] ?? null]));

const FIELDS = ["title", "subtitle", "author", "venue", "date", "description", "href"];

export async function GET() {
  try {
    const [works, canva, resume] = await Promise.all([getWorks(), getCanvaProjects(), getResumeInfo()]);
    if (works.length === 0 && canva.length === 0) {
      return Response.json({ ok: false, error: "The database returned no content" }, { status: 503 });
    }
    return Response.json({
      ok: true,
      writtenWorks: works.map((w) => pick(w, FIELDS)),
      visualProjects: canva.map((p) => pick(p, FIELDS)),
      resumeUrl: resume.uploaded ? resume.url : null,
    });
  } catch (err) {
    return Response.json(
      { ok: false, error: err instanceof Error ? err.message : "Database error" },
      { status: 503 }
    );
  }
}
