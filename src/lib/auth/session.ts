import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";

export type Role = "buyer" | "supplier";

export interface SessionUser {
  id: string;
  email: string | null;
  emailConfirmed: boolean;
  role: Role | null;
  intendedRole: Role | null;
  alias: string | null;
}

/** Verified current user (JWT checked by Supabase Auth), or null. Cached per request. */
export const getSessionUser = cache(async (): Promise<SessionUser | null> => {
  // Always render per request: never prerender or cache user-specific pages,
  // even when the build runs without Supabase credentials.
  await connection();
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  const user = data.user;

  const { data: appUser } = await supabase.from("app_users").select("role").eq("id", user.id).maybeSingle();
  const role = (appUser?.role as Role | undefined) ?? null;
  let alias: string | null = null;
  if (role) {
    const table = role === "buyer" ? "buyer_profiles" : "supplier_profiles";
    const { data: profile } = await supabase.from(table).select("alias").eq("user_id", user.id).maybeSingle();
    alias = profile?.alias ?? null;
  }
  const meta = user.user_metadata?.intended_role;
  return {
    id: user.id,
    email: user.email ?? null,
    emailConfirmed: !!user.email_confirmed_at,
    role,
    intendedRole: meta === "buyer" || meta === "supplier" ? meta : null,
    alias,
  };
});

export async function requireUser(): Promise<SessionUser> {
  await connection();
  if (!isSupabaseConfigured()) redirect("/setup");
  const user = await getSessionUser();
  if (!user) redirect("/login");
  return user;
}

/**
 * True when the account may use the buying side (Search, Discover, requirements,
 * buying lists). Every business can buy: buyer accounts and supplier accounts.
 * Selling stays supplier-only. The database enforces the same rule.
 */
export function canBuy(role: Role | null): boolean {
  return role === "buyer" || role === "supplier";
}

/**
 * Guards a page or action. `requireRole("buyer")` means "may buy", so supplier
 * accounts pass too; pass `{ strict: true }` for buyer-account pages that
 * suppliers have their own version of (dashboard, profile, notifications).
 * `requireRole("supplier")` always means a supplier account.
 */
export async function requireRole(role: Role, opts: { strict?: boolean } = {}): Promise<SessionUser & { role: Role; alias: string }> {
  const user = await requireUser();
  if (!user.role || !user.alias) redirect("/onboarding");
  const allowed = user.role === role || (role === "buyer" && !opts.strict && canBuy(user.role));
  if (!allowed) redirect(user.role === "buyer" ? "/buyer/dashboard" : "/supplier/dashboard");
  return user as SessionUser & { role: Role; alias: string };
}

/** ClearSource Trust & Safety staff (separate from the buyer/supplier role). Others get a 404. */
export async function requireStaff(): Promise<SessionUser & { staffRole: "moderator" | "admin" }> {
  const user = await requireUser();
  const supabase = await createClient();
  const { data } = await supabase.from("staff_members").select("role").eq("user_id", user.id).maybeSingle();
  if (!data) {
    const { notFound } = await import("next/navigation");
    notFound();
  }
  return { ...user, staffRole: data!.role as "moderator" | "admin" };
}

/** Where a buying account edits the contact details it can share after consent. */
export function contactDetailsHref(role: Role | null): string {
  return role === "supplier" ? "/supplier/business/identity" : "/buyer/profile";
}

export function homeFor(role: Role | null): string {
  if (role === "buyer") return "/buyer/dashboard";
  if (role === "supplier") return "/supplier/dashboard";
  return "/onboarding";
}
