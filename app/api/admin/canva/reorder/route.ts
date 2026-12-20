import { requireAdmin } from "@/lib/admin-auth";
import { reorderCanvaProjects } from "@/lib/canva";

export async function PUT(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const { ids } = await request.json();
  if (!Array.isArray(ids)) {
    return Response.json({ ok: false, error: "Missing list of ids" }, { status: 400 });
  }
  const results = await reorderCanvaProjects(ids);
  const failed = results.find((r) => r.error);
  if (failed?.error) {
    return Response.json({ ok: false, error: failed.error.message }, { status: 500 });
  }
  return Response.json({ ok: true });
}
