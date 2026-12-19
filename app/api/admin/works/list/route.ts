import { getWorks } from "@/lib/works";

// Always read the current list from the database.
export const dynamic = "force-dynamic";

export async function GET() {
  const works = await getWorks();
  return Response.json(works);
}
