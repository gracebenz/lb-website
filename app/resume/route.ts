import { getResumeInfo } from "@/lib/resume";

// lianbenz.com/resume always opens the newest resume.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { url } = await getResumeInfo();
  return Response.redirect(new URL(url, request.url), 307);
}
