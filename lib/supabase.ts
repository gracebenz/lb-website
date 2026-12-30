import { createClient } from "@supabase/supabase-js";

// The database address and keys come from the hosting settings (Vercel).
// On a computer without them (a local preview), a placeholder address is used instead:
// every database request then fails straight away, and the pages show the backup copy
// of the content (app/backup-data.json), so the site can still be previewed safely
// without ever touching the real database.
const PLACEHOLDER = "http://127.0.0.1:9";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || PLACEHOLDER;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "local-preview";
const service = process.env.SUPABASE_SERVICE_ROLE_KEY || "local-preview";

export const isLocalPreview = !process.env.NEXT_PUBLIC_SUPABASE_URL;

export const supabase = createClient(url, anon);
export const supabaseAdmin = createClient(url, service);
