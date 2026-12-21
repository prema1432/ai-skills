import { render } from "../lib/seo.js";

// Origin comes from the request, so every domain gets its own URLs.
export default function handler(req, res) {
  const host = String(req.headers["x-forwarded-host"] || req.headers.host || "").split(",")[0].trim();
  const proto = req.headers["x-forwarded-proto"] || "https";
  const out = render({ kind: req.query.kind, region: req.query.region, origin: `${proto}://${host}` });
  if (!out) {
    res.statusCode = 404;
    res.end("Not found");
    return;
  }
  res.setHeader("Content-Type", out.type);
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
  res.end(out.body);
}
