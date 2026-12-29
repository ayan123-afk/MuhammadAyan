import { seo } from "../../lib/seo";
import { permanentRedirect } from "next/navigation";
import { notFound } from "next/navigation";
import Portfolio from "../../ui/Portfolio";
import titles from "../../lib/routes.json";
type Args = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
export async function generateMetadata({ params }: Args) {
  const { slug } = await params;
  return Object.hasOwn(titles, slug) ? seo(slug) : { robots: { index: false } };
}
export default async function Page({ params, searchParams }: Args) {
  const { slug } = await params;
  if (slug === "index") permanentRedirect("/");
  if (!Object.hasOwn(titles, slug)) notFound();
  let search = "";
  if (slug === "contact") {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(await searchParams))
      if (typeof value === "string") query.set(key, value);
    search = query.toString();
  }
  return <Portfolio key={slug + search} page={slug} search={search} />;
}
