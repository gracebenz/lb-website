import { getResumeInfo } from "@/lib/resume";
import ResumeAdmin from "./ResumeAdmin";

export const dynamic = "force-dynamic";

export default async function ResumeAdminPage() {
  const info = await getResumeInfo();
  return <ResumeAdmin initial={info} />;
}
