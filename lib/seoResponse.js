import { render } from "./seo.js";

export function seoResponse({ kind, region, request }) {
  const url = new URL(request.url);
  const out = render({ kind, region, origin: url.origin });
  if (!out) {
    return new Response("Not found", { status: 404 });
  }
  return new Response(out.body, {
    headers: {
      "Content-Type": out.type,
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}
