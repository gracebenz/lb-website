import { requireAdmin } from "@/lib/admin-auth";
import { supabaseAdmin } from "@/lib/supabase";
import { setPdfTitle } from "@/lib/pdf-title";
import { paperTabTitle, paperSlug, PAPERS_FOLDER, PAPERS_PATH } from "@/lib/pdf-names";

export async function POST(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const form = await request.formData();
  const file = form.get("file") as File;

  if (!file) {
    return Response.json({ ok: false, error: "No file provided" }, { status: 400 });
  }

  const bytes = await file.arrayBuffer();
  // Name the PDF after the title typed in the admin page, so it opens as "Title — Lian Benz".
  const title = String(form.get("title") ?? "");
  const author = String(form.get("author") ?? "");
  const buffer = setPdfTitle(Buffer.from(bytes), paperTabTitle(title), author);

  // The paper opens at lianbenz.com/papers/<short-name>, e.g. /papers/universal-basic-income.
  // If that name is taken (two papers with the same title, or a new PDF for the same paper),
  // it becomes universal-basic-income-2, -3 and so on, so an existing PDF is never overwritten.
  const base = paperSlug(title);
  for (let n = 1; n <= 50; n++) {
    const slug = n === 1 ? base : `${base}-${n}`;
    const { error } = await supabaseAdmin.storage
      .from("lian-pdfs")
      .upload(`${PAPERS_FOLDER}/${slug}.pdf`, buffer, { contentType: "application/pdf", upsert: false });
    if (!error) return Response.json({ ok: true, url: `${PAPERS_PATH}/${slug}` });
    const taken = /exist|duplicate/i.test(error.message) || (error as { statusCode?: string }).statusCode === "409";
    if (!taken) return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
  return Response.json({ ok: false, error: "Too many PDFs with this title" }, { status: 500 });
}
