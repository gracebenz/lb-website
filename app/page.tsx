import { getWorks } from "@/lib/works";
import { getCanvaProjects } from "@/lib/canva";
import HomeE from "./home-e";

// Always load the latest content from the database instead of a copy frozen at deploy time.
export const dynamic = "force-dynamic";

export default async function Page() {
  const [works, canvaProjects] = await Promise.all([getWorks(), getCanvaProjects()]);
  return <HomeE works={works} canvaProjects={canvaProjects} />;
}
