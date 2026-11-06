"use server";

// Lead capture for /early-access. Visitors aren't signed in, so these actions
// call the database with the service role. The database validates every field,
// rate-limits each visitor and never lets a completed lead be overwritten.

import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { requireStaff } from "@/lib/auth/session";
import { serverSecretKey } from "@/lib/env";
import { CONSENT_TEXT, leadError, PERSONAS } from "@/lib/early-access/content";

type Result<T = object> = ({ ok: true } & T) | { ok: false; error: string };

const SOURCE_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "ref", "referrer"] as const;

const Join = z.object({
  persona: z.enum(PERSONAS as [string, ...string[]]),
  full_name: z.string().trim().min(2).max(80),
  phone: z.string().trim().max(20),
  email: z.email().max(254),
  city: z.string().trim().min(2).max(60),
  consent: z.literal(true),
  website: z.string().max(200).optional(), // hidden field: only bots fill it
  source: z.record(z.string(), z.string().max(200)).optional(),
});

const FIELD_ERROR: Record<string, string> = { full_name: "INVALID_NAME", email: "INVALID_EMAIL", city: "INVALID_CITY", consent: "CONSENT_REQUIRED", phone: "INVALID_PHONE" };

async function visitorHash() {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  // Only a keyed hash is stored, never the address itself.
  return createHmac("sha256", serverSecretKey() ?? "early-access").update(`ea:${ip}`).digest("hex").slice(0, 40);
}

/** One-step sign-up. Returns field-level errors so the form can point at the right box. */
export async function joinEarlyAccess(input: unknown): Promise<Result | { ok: false; error: string; field?: string }> {
  const parsed = Join.safeParse(input);
  if (!parsed.success) {
    const field = String(parsed.error.issues[0]?.path[0] ?? "");
    return { ok: false, error: leadError(FIELD_ERROR[field] ?? "INVALID"), field };
  }
  const v = parsed.data;
  if (v.website) return { ok: true }; // bot trap: pretend it worked
  const source = Object.fromEntries(SOURCE_KEYS.flatMap((k) => (v.source?.[k] ? [[k, v.source[k].slice(0, 200)]] : [])));
  const { error } = await createAdminClient().rpc("submit_early_access", {
    p: { persona: v.persona, full_name: v.full_name, phone: v.phone, email: v.email, city: v.city, consent: true, consent_text: CONSENT_TEXT, source },
    p_ip_hash: await visitorHash(),
  });
  if (error) {
    const field = Object.entries(FIELD_ERROR).find(([, code]) => error.message.includes(code))?.[0];
    return { ok: false, error: leadError(error.message), field };
  }
  // Same answer for new and existing numbers, so the form can't be used to check who signed up.
  return { ok: true };
}

const STATUSES = ["new", "contacted", "converted", "not_interested"] as const;

export async function setLeadStatus(id: string, status: string): Promise<Result> {
  const staff = await requireStaff();
  if (staff.staffRole !== "admin" || !z.uuid().safeParse(id).success || !STATUSES.includes(status as never)) return { ok: false, error: "Not allowed." };
  const { error } = await (await createClient()).rpc("staff_set_lead_status", { p_id: id, p_status: status });
  if (error) return { ok: false, error: "Couldn't update. Please try again." };
  revalidatePath("/admin/leads");
  return { ok: true };
}
