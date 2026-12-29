# Muhammad Ayan

[Portfolio](https://muhammad-ayan-official.vercel.app) · React, TypeScript, Next.js App Router

Use Node 24. Run npm ci followed by npm run dev. The preview runs on http://127.0.0.1:4181. Run npm run check and npm run build before deploying.

Edit the files at the repository root. The npm scripts run prepare.mjs to copy each file into its App Router location. Changes inside the generated app, ui, lib and public directories will be overwritten. Portfolio.tsx and Showcase.tsx contain the page components. content.json contains public studio content. Photo credits are in credits.txt.

Vercel deploys main. The legacy Firebase sign-in remains at /admin.html. The /admin route goes to the MA Developers dashboard. The contact form opens email and WhatsApp drafts. To enable direct submissions, configure DATABASE_URL and DATABASE_AUTH_TOKEN in the Vercel production environment for the existing studio database and redeploy. Only the availability flag reaches the browser. Do not commit credentials.
