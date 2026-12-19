import { getWorks, type Work } from "@/lib/works";
import { getCanvaProjects, type CanvaProject } from "@/lib/canva";
import { works as backupWorks, canvaProjects as backupCanva } from "./data";
import HomeE from "./home-e";

// Always load the latest content from the database instead of a copy frozen at deploy time.
export const dynamic = "force-dynamic";

// If the database can't be reached (or returns nothing), show the backup list in app/data.ts
// so the homepage is never empty.
const fallbackWorks: Work[] = backupWorks.map((w, i) => ({ id: `backup-${i}`, order: i, ...w }));
const fallbackCanva: CanvaProject[] = backupCanva.map((p, i) => ({ id: `backup-${i}`, order: i, ...p }));

export default async function Page() {
  const [works, canvaProjects] = await Promise.all([
    getWorks().catch(() => [] as Work[]),
    getCanvaProjects().catch(() => [] as CanvaProject[]),
  ]);
  return (
    <HomeE
      works={works.length > 0 ? works : fallbackWorks}
      canvaProjects={canvaProjects.length > 0 ? canvaProjects : fallbackCanva}
    />
  );
}
