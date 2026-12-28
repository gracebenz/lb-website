import { requireAdmin } from "@/lib/admin-auth";
import { getUnusedFiles, deleteUnusedFile } from "@/lib/storage";

export const dynamic = "force-dynamic";

// The list of stored files the site no longer uses.
export async function GET(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    return Response.json({ ok: true, files: await getUnusedFiles() });
  } catch (err) {
    return Response.json({ ok: false, error: err instanceof Error ? err.message : "Error" }, { status: 503 });
  }
}

// Permanently delete one unused file: body { path: "..." }.
export async function DELETE(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const body = await request.json().catch(() => null);
  const path = typeof body?.path === "string" ? body.path : "";
  if (!path) return Response.json({ ok: false, error: "No file given" }, { status: 400 });
  try {
    await deleteUnusedFile(path);
    return Response.json({ ok: true });
  } catch (err) {
    return Response.json({ ok: false, error: err instanceof Error ? err.message : "Error" }, { status: 409 });
  }
}
