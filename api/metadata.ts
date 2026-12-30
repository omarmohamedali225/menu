import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(process.env.VITE_URL, process.env.VITE_ANON_KEY);

const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export default async function handler(req, res) {
  const { data, error } = await supabase
    .from("profiles")
    .select("name")
    .eq("id", req.query.id)
    .maybeSingle();

  const title = escapeHtml(
    error ? "غير متوفر حاليا" : `منيو ${data?.name ?? ""}`,
  );
  const html = readFileSync(
    join(process.cwd(), "dist/index.html"),
    "utf8",
  ).replace(
    /<title>.*?<\/title>/s,
    () => `<title>${title}</title>
    <meta property="og:title" content="${title}">`,
  );

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.status(200).send(html);
}
