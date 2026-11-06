import { Landing } from "@/components/early-access/landing";

export default function EarlyAccessPage() {
  return <Landing contactEmail={process.env.EARLY_ACCESS_CONTACT_EMAIL || null} year={new Date().getFullYear()} />;
}
