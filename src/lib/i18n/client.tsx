"use client";

import { createContext, use } from "react";
import { getDictionary, translate, type Dictionary, type Locale, type MessageKey } from "./dictionaries";

const I18nContext = createContext<{ locale: Locale; dict: Dictionary }>({ locale: "en", dict: getDictionary("en") });

export function I18nProvider({ locale, dict, children }: { locale: Locale; dict: Dictionary; children: React.ReactNode }) {
  return <I18nContext value={{ locale, dict }}>{children}</I18nContext>;
}

export function useT() {
  const { locale, dict } = use(I18nContext);
  return { locale, t: (key: MessageKey, vars?: Record<string, string | number>) => translate(dict, key, vars) };
}
