import "@fontsource-variable/manrope/index.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./foundation.css";
import "./studio.css";
import "./showcase.css";
import { base } from "../lib/seo";
export const metadata = {
  metadataBase: new URL(base),
  title: {
    default: "Muhammad Ayan — MA Developers",
    template: "%s · Muhammad Ayan",
  },
  description:
    "Muhammad Ayan, founder of MA Developers. Full stack development, design and AI tools in Pakistan.",
  icons: { icon: "/media/badge-icon.png" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
