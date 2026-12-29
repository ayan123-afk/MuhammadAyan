import { submit } from "../../../lib/storage";
export const runtime = "nodejs";
const limits = new Map<string, number[]>();
export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const from = origin && URL.canParse(origin) ? new URL(origin) : null;
  if (
    !from ||
    !["http:", "https:"].includes(from.protocol) ||
    from.host !== req.headers.get("host") ||
    !req.headers.get("content-type")?.startsWith("application/json")
  )
    return new Response(null, { status: 403 });
  const now = Date.now(),
    key = req.headers.get("x-real-ip") || "local";
  for (const [k, v] of limits)
    if (v[v.length - 1] < now - 60000) limits.delete(k);
  const hits = (limits.get(key) || []).filter((t) => t > now - 60000);
  if (hits.length >= 8) return new Response(null, { status: 429 });
  limits.set(key, [...hits, now]);
  const raw = await req.text();
  if (raw.length > 8000) return new Response(null, { status: 413 });
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 400 });
  }
  try {
    const status = await submit(body);
    return Response.json(
      { saved: status === 200 || status === 201 },
      { status },
    );
  } catch {
    return Response.json({ saved: false }, { status: 503 });
  }
}
