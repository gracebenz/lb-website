import { getCanvaProjects } from "@/lib/canva";
import CanvaAdmin from "./CanvaAdmin";

// Always load the latest content from the database instead of a copy frozen at deploy time.
export const dynamic = "force-dynamic";

export default async function CanvaPage() {
  const projects = await getCanvaProjects();
  return <CanvaAdmin initialProjects={projects} />;
}
