import { getCanvaProjects, type CanvaProject } from "@/lib/canva";
import CanvaAdmin from "../canva/CanvaAdmin";

// Always show the latest list from the database.
export const dynamic = "force-dynamic";

export default async function VisualProjectsAdminPage() {
  let projects: CanvaProject[] = [];
  let dbError: string | null = null;
  try {
    projects = await getCanvaProjects();
  } catch (err) {
    dbError = err instanceof Error ? err.message : "Unknown error";
  }
  return <CanvaAdmin initialProjects={projects} dbError={dbError} />;
}
