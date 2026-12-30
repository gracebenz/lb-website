import { requireAdmin } from "@/lib/admin-auth";
import { supabaseAdmin } from "@/lib/supabase";
import { setPdfTitle } from "@/lib/pdf-title";
import { paperTabTitle, paperDownloadName } from "@/lib/pdf-names";

export async function POST(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const form = await request.formData();
  const file = form.get("file") as File;

  if (!file) {
    return Response.json({ ok: false, error: "No file provided" }, { status: 400 });
  }

  const bytes = await file.arrayBuffer();
  // Name the PDF after the title typed in the admin page:
  // it opens as "Title — Lian Benz" and downloads as "Title - Lian Benz.pdf".
  const title = String(form.get("title") ?? "");
  const author = String(form.get("author") ?? "");
  const buffer = setPdfTitle(Buffer.from(bytes), paperTabTitle(title), author);
  // Each upload gets its own folder (named by the time), so the file itself can carry the nice name.
  const filename = `${Date.now()}/${paperDownloadName(title)}`;

  const { error } = await supabaseAdmin.storage
    .from("lian-pdfs")
    .upload(filename, buffer, { contentType: "application/pdf", upsert: false });

  if (error) {
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }

  const { data } = supabaseAdmin.storage.from("lian-pdfs").getPublicUrl(filename);
  return Response.json({ ok: true, url: data.publicUrl.replace(/ /g, "%20") });
}
