import { requireAdmin } from "@/lib/admin-auth";
import { supabaseAdmin } from "@/lib/supabase";
import { getResumeInfo, RESUME_BUCKET, RESUME_PATH } from "@/lib/resume";

export const dynamic = "force-dynamic";

// Current resume details for the admin page.
export async function GET(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  return Response.json({ ok: true, ...(await getResumeInfo()) });
}

// Replace the resume with a newly uploaded PDF.
export async function POST(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;

  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return Response.json({ ok: false, error: "No file provided" }, { status: 400 });
  }
  if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
    return Response.json({ ok: false, error: "Please choose a PDF file" }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const { error } = await supabaseAdmin.storage.from(RESUME_BUCKET).upload(RESUME_PATH, buffer, {
    contentType: "application/pdf",
    upsert: true, // replace the previous resume
    cacheControl: "60",
  });
  if (error) {
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
  return Response.json({ ok: true, ...(await getResumeInfo()) });
}
