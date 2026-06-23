/**
 * Supabase client — wired up when Lovable connects the Supabase integration.
 *
 * Replace the store.ts functions with Supabase queries using this client.
 * The function signatures in store.ts are designed to be drop-in replaceable.
 */

// Uncomment and install @supabase/supabase-js when ready:
//
// import { createClient } from "@supabase/supabase-js";
// import type { Database } from "../types/database";
//
// const supabaseUrl  = process.env.NEXT_PUBLIC_SUPABASE_URL!;
// const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
//
// export const supabase = createClient<Database>(supabaseUrl, supabaseAnon);
//
// export function createServerClient() {
//   return createClient<Database>(supabaseUrl, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
//     auth: { persistSession: false },
//   });
// }

export {};
