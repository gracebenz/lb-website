import { getWorks, type Work } from "./works";
import { getCanvaProjects, type CanvaProject } from "./canva";
import { writtenWorks as backupWorks, visualProjects as backupCanva } from "@/app/data";

// If the database can't be reached (or returns nothing), fall back to the backup
// lists in app/data.ts so the site is never empty.
export async function loadWorks(): Promise<Work[]> {
  const works = await getWorks().catch(() => [] as Work[]);
  if (works.length > 0) return works;
  return backupWorks.map((w, i) => ({ id: `backup-${i}`, order: i, ...w }));
}

export async function loadCanvaProjects(): Promise<CanvaProject[]> {
  const projects = await getCanvaProjects().catch(() => [] as CanvaProject[]);
  if (projects.length > 0) return projects;
  return backupCanva.map((p, i) => ({ id: `backup-${i}`, order: i, ...p }));
}
