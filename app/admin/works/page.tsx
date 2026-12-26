import { getWorks, type Work } from "@/lib/works";
import WorksAdmin from "./WorksAdmin";

// Always load the latest content from the database instead of a copy frozen at deploy time.
export const dynamic = "force-dynamic";

export default async function WorksPage() {
  let works: Work[] = [];
  let dbError: string | null = null;
  try {
    works = await getWorks();
  } catch (err) {
    dbError = err instanceof Error ? err.message : "Unknown error";
  }
  return <WorksAdmin initialWorks={works} dbError={dbError} />;
}
