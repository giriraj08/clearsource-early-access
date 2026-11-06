import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Devanagari, Noto_Sans_Telugu } from "next/font/google";
import { getT } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/client";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Script fonts load only the glyphs used, so Hindi and Telugu render cleanly.
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari", display: "swap", weight: ["400", "500", "600"] });
const telugu = Noto_Sans_Telugu({ subsets: ["telugu"], variable: "--font-telugu", display: "swap", weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: { default: "ClearSource — The Clearer Way to Source", template: "%s · ClearSource" },
  description: "Describe what your business needs and receive comparable quotations from relevant suppliers — without revealing who you are until you choose to connect.",
};

export const viewport: Viewport = { themeColor: "#0b1f3a", width: "device-width", initialScale: 1 };

const HTML_LANG = { en: "en-IN", hi: "hi-IN", te: "te-IN" } as const;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { locale, dict } = await getT();
  return (
    <html lang={HTML_LANG[locale]} className={`${inter.variable} ${devanagari.variable} ${telugu.variable}`}>
      <body className="min-h-screen">
        <I18nProvider locale={locale} dict={dict}>{children}</I18nProvider>
      </body>
    </html>
  );
}
