import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

// Standalone lead-generation funnel: no app shell, no links into the app.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["600", "700", "800"] });

export const metadata: Metadata = {
  title: { absolute: "ClearSource early access: privacy-first B2B sourcing for India" },
  description: "One requirement, relevant suppliers, quotes you can actually compare. Buyers, suppliers and vendors connect only when both agree. Free during early access.",
  robots: { index: true, follow: false },
  icons: { icon: "/brand/clearsource-mark.png", apple: "/brand/clearsource-mark.png" },
  appleWebApp: { title: "ClearSource", statusBarStyle: "default" },
  formatDetection: { telephone: false },
};

// viewport-fit=cover lets the white header sit behind the iPhone notch / Dynamic
// Island (content is kept clear of it with safe-area padding); resizes-content
// keeps the form above the on-screen keyboard on Android.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function EarlyAccessLayout({ children }: { children: React.ReactNode }) {
  return (
    // text-size-adjust stops iOS Safari enlarging text in landscape; touch-action: manipulation
    // removes the double-tap-to-zoom delay on buttons and links.
    <div className={`${jakarta.variable} min-h-dvh overflow-x-clip bg-[#F5F8FD] text-[#001038] antialiased [-webkit-tap-highlight-color:transparent] [-webkit-text-size-adjust:100%] [text-size-adjust:100%] [&_a]:touch-manipulation [&_button]:touch-manipulation [&_.font-display]:font-[family-name:var(--font-jakarta)]`}>
      {children}
      <Analytics />
    </div>
  );
}
