export default {
  devIndicators: false,
  env: { NEXT_PUBLIC_STUDIO_READY: (process.env.DATABASE_URL && process.env.DATABASE_AUTH_TOKEN) ? "yes" : "no" },
  outputFileTracingRoot: process.cwd(),
  serverExternalPackages: ["@libsql/client"],
  experimental: { cpus: 2 },
  poweredByHeader: false,
};
