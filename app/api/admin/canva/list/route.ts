import { requireAdmin } from "@/lib/admin-auth";
import { getCanvaProjects } from "@/lib/canva";

// Always read the current list from the database.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const projects = await getCanvaProjects();
  return Response.json(projects);
}
