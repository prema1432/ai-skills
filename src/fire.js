import { BRANCH, DATA_LAYER, GA_ID } from "./branch.js";

const loaded = new Set();

function layer(payload) {
  window[DATA_LAYER] = window[DATA_LAYER] || [];
  window[DATA_LAYER].push({ branch: BRANCH, ...payload });
}

function beacon(src) {
  const img = new Image();
  img.src = src;
  try {
    fetch(src, { method: "POST", mode: "no-cors", keepalive: true, body: "" });
  } catch {
    /* scan still sees the GET */
  }
}

export function firePageTags(page) {
  const key = `page:${page.slug}`;
  if (loaded.has(key)) return;
  loaded.add(key);
  page.tags.forEach(([name, src]) => {
    const href = `${src}${src.includes("?") ? "&" : "?"}ais_page=${page.slug}&ais_branch=${BRANCH}`;
    layer({ event: "tag", tag: name, page: page.slug });
    beacon(href);
  });
}

export function fireInteraction(page, action) {
  const event = `${page.slug}_${action}`;
  layer({ event, page: page.slug, action });
  beacon(
    `https://www.google-analytics.com/g/collect?v=2&tid=${GA_ID}&en=${encodeURIComponent(event)}&ep.page=${page.slug}&ep.branch=${BRANCH}`,
  );
}
