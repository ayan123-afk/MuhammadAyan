import Portfolio from "../ui/Portfolio";
import { base, seo } from "../lib/seo";
export const metadata = {
  ...seo("index"),
  title: { absolute: "Muhammad Ayan — Full-stack Developer & Designer" },
};
export default function Home() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Muhammad Ayan",
    jobTitle: "Full-stack developer",
    url: base,
    image: base + "/ayan.jpg",
    sameAs: [
      "https://github.com/ayan123-afk",
      "https://www.youtube.com/@ma-developers",
    ],
    worksFor: {
      "@type": "Organization",
      name: "MA Developers",
      url: "https://madevelopers.pages.dev/",
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <Portfolio page="index" />
    </>
  );
}
