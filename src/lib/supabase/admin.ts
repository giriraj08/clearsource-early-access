import "server-only";
import { createClient } from "@supabase/supabase-js";
import { publicSupabaseEnv, serverSecretKey } from "@/lib/env";

/**
 * Service-role client. Bypasses RLS — use only in server code for tasks that
 * are not tied to the signed-in user's permissions (matching, notifications,
 * streaming authorised images). Always authorise the caller first.
 */
export function createAdminClient() {
  const env = publicSupabaseEnv();
  const secret = serverSecretKey();
  if (!env || !secret) throw new Error("Supabase service credentials are not configured");
  return createClient(env.url, secret, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
