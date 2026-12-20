import { requireAdmin } from "@/lib/admin-auth";
import { getWorks } from "@/lib/works";

// Always read the current list from the database.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const works = await getWorks();
  return Response.json(works);
}
