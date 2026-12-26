import { requireAdmin } from "@/lib/admin-auth";
import { getCanvaProjects } from "@/lib/canva";

// Always read the current list from the database.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    const projects = await getCanvaProjects();
    return Response.json(projects);
  } catch (err) {
    const error = err instanceof Error ? err.message : "Database unavailable";
    return Response.json({ ok: false, error }, { status: 503 });
  }
}
