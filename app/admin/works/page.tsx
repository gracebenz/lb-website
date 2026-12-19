import { getWorks } from "@/lib/works";
import WorksAdmin from "./WorksAdmin";

// Always load the latest content from the database instead of a copy frozen at deploy time.
export const dynamic = "force-dynamic";

export default async function WorksPage() {
  const works = await getWorks();
  return <WorksAdmin initialWorks={works} />;
}
