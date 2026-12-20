import { getCanvaProjects } from "@/lib/canva";
import CanvaAdmin from "../canva/CanvaAdmin";

// Always show the latest list from the database.
export const dynamic = "force-dynamic";

export default async function VisualProjectsAdminPage() {
  const projects = await getCanvaProjects();
  return <CanvaAdmin initialProjects={projects} />;
}
