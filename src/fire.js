import { BRANCH, GTM_ID } from "./branch";

const fired = new Set();

function beacon(src) {
  const img = new Image();
  img.alt = "";
  img.width = 1;
  img.height = 1;
  img.src = src;
}

export function firePage(page) {
  const key = `${BRANCH}:${page.slug}`;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: page.tag,
    page_path: page.path,
    page_title: page.title,
    branch: BRANCH,
    gtm_id: GTM_ID,
  });

  if (fired.has(key)) return;
  fired.add(key);

  const [name, src] = page.vendor;
  beacon(`${src}${src.includes("?") ? "&" : "?"}ais_page=${encodeURIComponent(page.slug)}&ais_branch=${BRANCH}`);

  const script = document.createElement("script");
  script.async = true;
  script.dataset.aisTag = `${name}-${page.slug}`;
  script.dataset.aisBranch = BRANCH;
  script.text = `window.__aisTags = window.__aisTags || []; window.__aisTags.push(${JSON.stringify({
    name,
    slug: page.slug,
    tag: page.tag,
    branch: BRANCH,
    gtm: GTM_ID,
  })});`;
  document.body.appendChild(script);
}

export function fireEvent(name, detail) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, branch: BRANCH, ...detail });
  beacon(
    `https://www.google-analytics.com/g/collect?v=2&tid=G-AISKILL01&en=${encodeURIComponent(name)}&ep.branch=${BRANCH}`,
  );
}
