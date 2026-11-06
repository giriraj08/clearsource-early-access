import "server-only";
import { cookies } from "next/headers";
import { getDictionary, isLocale, translate, type Locale, type MessageKey } from "./dictionaries";

export const LOCALE_COOKIE = "cs_locale";

/** The interface language the user chose (never inferred from location). */
export async function getLocale(): Promise<Locale> {
  const v = (await cookies()).get(LOCALE_COOKIE)?.value;
  return isLocale(v) ? v : "en";
}

export async function getT() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  return { locale, dict, t: (key: MessageKey, vars?: Record<string, string | number>) => translate(dict, key, vars) };
}
