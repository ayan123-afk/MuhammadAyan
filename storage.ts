import { createClient } from "@libsql/client";
import { z } from "zod";
import content from "./content.json";
const data = z.object({
  id: z.string().uuid(),
  name: z.string().trim().min(1).max(90),
  email: z.string().email().max(254),
  details: z.string().trim().min(5).max(2000),
  topic: z.string().trim().min(1).max(480),
  budget: z.string().regex(/^[1-9][0-9]{0,11}$/),
  timeline: z.string().max(80),
  selected: z.array(z.string().max(70)).max(11),
});
function connect() {
  const url = process.env.DATABASE_URL,
    authToken = process.env.DATABASE_AUTH_TOKEN;
  if (url && (authToken || url.startsWith("file:")))
    return createClient({ url, authToken });
  throw Error("Missing server configuration");
}
export async function submit(input: unknown) {
  const result = data.safeParse(input);
  if (!result.success) return 400;
  const d = result.data;
  const selected = content.services.filter((s) => d.selected.includes(s.slug));
  if (d.selected.length !== selected.length) return 400;
  const services = selected.map(({ title, price, monthly }) => ({
    title,
    price,
    monthly,
  }));
  const estimate = services.reduce(
    (a, s) => {
      a[s.monthly ? "monthly" : "once"] += s.price;
      return a;
    },
    { once: 0, monthly: 0 },
  );
  const fields = {
    name: d.name,
    business: "",
    email: d.email,
    phone: "",
    details: "[Muhammad Ayan portfolio] " + d.topic + "\n" + d.details,
    budget: d.budget,
    currency: "PKR",
    timeline: d.timeline,
    type: d.topic.slice(0, 100),
    pages: "",
    features: "",
    design: "",
    cms: "",
    integrations: "",
    package: "",
  };
  const body = JSON.stringify({
    id: d.id,
    kind: "Contact",
    selected: d.selected,
    fields,
    services,
    estimate,
  });
  const db = connect();
  try {
    const inserted = await db.execute({
      sql: "INSERT OR IGNORE INTO inquiries(id,body) VALUES(?,?)",
      args: [d.id, body],
    });
    if (inserted.rowsAffected === 1) return 201;
    const check = await db.execute({
      sql: "SELECT 1 FROM inquiries WHERE id=? AND body=?",
      args: [d.id, body],
    });
    return check.rows.length === 1 ? 200 : 409;
  } finally {
    db.close();
  }
}
