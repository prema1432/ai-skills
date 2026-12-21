import { render } from "../lib/seo.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let kind;
    let region;

    if (url.pathname === "/robots.txt") kind = "robots";
    else if (url.pathname === "/sitemap.xml") kind = "index";
    else if (url.pathname === "/global-sitemap.xml") kind = "global";
    else {
      const match = url.pathname.match(/^\/([^/]+)\/sitemap\.xml$/);
      if (match) {
        kind = "region";
        region = match[1];
      }
    }

    if (kind) {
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

    return env.ASSETS.fetch(request);
  },
};
