import { redirect } from "next/navigation";
export const metadata = { robots: { index: false, follow: false } };
export default function StudioInbox() {
  redirect("https://madevelopers.pages.dev/admin?tab=inquiries");
}
