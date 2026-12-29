import { base } from "../lib/seo";
import titles from "../lib/routes.json";
export default function sitemap() {
  return Object.keys(titles).map((key) => ({
    url: base + (key === "index" ? "/" : "/" + key),
  }));
}
