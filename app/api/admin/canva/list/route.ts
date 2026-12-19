import { getCanvaProjects } from "@/lib/canva";

// Always read the current list from the database.
export const dynamic = "force-dynamic";

export async function GET() {
  const projects = await getCanvaProjects();
  return Response.json(projects);
}
