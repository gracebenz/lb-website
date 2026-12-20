import { supabase } from "@/lib/supabase";

// Vercel calls this once a day (see vercel.json) so the free Supabase project
// sees regular activity and doesn't pause itself after 7 quiet days.
export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await supabase.from("lb_works").select("id").limit(1);
  if (error) {
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
  return Response.json({ ok: true, checkedAt: new Date().toISOString() });
}
