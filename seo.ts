import titles from "./routes.json";
import data from "./content.json";
import type { Metadata } from "next";
export const base = "https://muhammad-ayan-official.vercel.app";
const summaries: Record<string, string> = {
  index:
    "Muhammad Ayan is a full-stack developer and founder of MA Developers in Pakistan. Explore Reelfold, web applications, AI tools and design work.",
  work: "Explore live products by Muhammad Ayan, including Reelfold and MA Developers, alongside six interface concepts.",
  reelfold:
    "How Muhammad Ayan built Reelfold, a MotionKit website for creators with interactive previews, animated captions and kit downloads.",
  "ma-developers":
    "Explore MA Developers, Muhammad Ayan’s web studio and client platform with service estimates and project enquiries.",
  profile:
    "Read or print Muhammad Ayan’s résumé, including professional experience, technical skills and live web projects.",
  services:
    "Compare websites, web apps, AI integrations and motion design services. Create a project estimate in PKR.",
  journal:
    "Read six practical MA Developers articles about website performance, mobile interfaces, design and development.",
  pricing:
    "Compare Starter, Business and E-Commerce website packages, starting prices in Pakistan and post-launch support.",
  about:
    "Meet Muhammad Ayan, the developer behind Reelfold and MA Developers. Explore his background and toolkit.",
  studio:
    "Learn how MA Developers plans, designs and delivers websites for small businesses.",
  process:
    "Follow a project from a written brief through design, development and launch. Prepare your kickoff checklist.",
  contact:
    "Send your web project brief to Muhammad Ayan or contact MA Developers through email or WhatsApp.",
  support:
    "Review support periods, arrange site maintenance and report a website issue to MA Developers.",
};
export function seo(key: string): Metadata {
  const title =
    key === "index"
      ? "Muhammad Ayan — Full-stack Developer & Designer"
      : titles[key as keyof typeof titles];
  const description =
    summaries[key] ||
    data.articles.find((a) => a.slug === key)?.intro ||
    data.services.find((s) => s.title === title)?.intro ||
    data.projects.find((p) => p.title.startsWith(title))?.intro ||
    title +
      " by Muhammad Ayan. Explore the design, features and development approach at MA Developers.";
  const url = base + (key === "index" ? "/" : "/" + key);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "Muhammad Ayan",
      images: [
        {
          url: base + "/ayan.jpg",
          width: 800,
          height: 800,
          alt: "Muhammad Ayan",
        },
      ],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [base + "/ayan.jpg"],
    },
  };
}
