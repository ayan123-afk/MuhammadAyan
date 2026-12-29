import { copyFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname } from "node:path";

// Recreate the App Router tree from the editable files in the repository root.
const paths = {
  "foundation.css": "app/foundation.css",
  "layout.tsx": "app/layout.tsx",
  "home.tsx": "app/page.tsx",
  "robots.ts": "app/robots.ts",
  "showcase.css": "app/showcase.css",
  "sitemap.ts": "app/sitemap.ts",
  "studio.css": "app/studio.css",
  "content.json": "lib/content.json",
  "routes.json": "lib/routes.json",
  "seo.ts": "lib/seo.ts",
  "storage.ts": "lib/storage.ts",
  "ayan.jpg": "public/ayan.jpg",
  "logo.png": "public/logo.png",
  "ma-studio.jpg": "public/ma-studio.jpg",
  "motion.gif": "public/motion.gif",
  "reel.webp": "public/reel.webp",
  "reelfold.svg": "public/reelfold.svg",
  "Portfolio.tsx": "ui/Portfolio.tsx",
  "Showcase.tsx": "ui/Showcase.tsx",
  "admin-page.tsx": "app/admin/page.tsx",
  "slug.tsx": "app/[slug]/page.tsx",
  "badge-icon.png": "public/media/badge-icon.png",
  "burger.webp": "public/media/burger.webp",
  "credits.txt": "public/media/credits.txt",
  "design.webp": "public/media/design.webp",
  "designer.webp": "public/media/designer.webp",
  "editor.webp": "public/media/editor.webp",
  "fitness.webp": "public/media/fitness.webp",
  "founder.png": "public/media/founder.png",
  "groceries.webp": "public/media/groceries.webp",
  "laptop.webp": "public/media/laptop.webp",
  "layout.webp": "public/media/layout.webp",
  "motion.webp": "public/media/motion.webp",
  "mountain.webp": "public/media/mountain.webp",
  "nova.webp": "public/media/nova.webp",
  "phone.webp": "public/media/phone.webp",
  "programming.webp": "public/media/programming.webp",
  "security.webp": "public/media/security.webp",
  "server.webp": "public/media/server.webp",
  "shop.webp": "public/media/shop.webp",
  "sketch.webp": "public/media/sketch.webp",
  "taskflow.webp": "public/media/taskflow.webp",
  "workspace.webp": "public/media/workspace.webp",
  "inquiry.ts": "app/api/inquiry/route.ts"
};
for (const [name, dest] of Object.entries(paths)) {
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(name, dest);
}
for (const name of ["admin.html", "firebase.js", "google9c6e6da318fe4aaa.html"]) {
  if (existsSync(name)) copyFileSync(name, "public/" + name);
}
