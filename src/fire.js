import { BRANCH, ENV, GTM_ID } from "./branch";

export function pushLayer(payload) {
  const name = ENV.dataLayerName;
  window[name] = window[name] || [];
  window[name].push(payload);
  return name;
}

const fired = new Set();
const loaded = new Set();

const TAGS = {
  analytics: [
    "https://www.googletagmanager.com/gtag/js?id=G-AISKILL01",
    "https://www.google-analytics.com/analytics.js",
    "https://static.hotjar.com/c/hotjar-3999888.js?sv=6",
    "https://www.clarity.ms/tag/aiskillmain",
    "https://cdn.segment.com/analytics.js/v1/aiskillMainKey/analytics.min.js",
    "https://cdn.mxpnl.com/libs/mixpanel-2-latest.min.js",
    "https://cdn.amplitude.com/libs/analytics-browser-2.11.0-min.js.gz",
    "https://us.i.posthog.com/static/array.js",
    "https://cdn.us.heap-api.com/v5/heapjs-static/latest/heap.js",
    "https://edge.fullstory.com/s/fs.js",
    "https://cdn.matomo.cloud/aiskill.matomo.cloud/matomo.js",
    "https://plausible.io/js/script.js",
    "https://cdn.mouseflow.com/projects/aiskillmain.js",
  ],
  marketing: [
    "https://www.googletagmanager.com/gtm.js?id=GTM-AISKILL1",
    "https://www.googletagmanager.com/gtag/js?id=AW-8800112233",
    "https://www.googletagmanager.com/gtag/js?id=G-AISKILL02",
    "https://connect.facebook.net/en_US/fbevents.js",
    "https://snap.licdn.com/li.lms-analytics/insight.min.js",
    "https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=TESTAISKILL01&lib=ttq",
    "https://s.pinimg.com/ct/core.js",
    "https://bat.bing.com/bat.js",
    "https://static.ads-twitter.com/uwt.js",
    "https://sc-static.net/scevent.min.js",
    "https://www.redditstatic.com/ads/pixel.js",
    "https://js.hs-scripts.com/44556677.js",
    "https://static.criteo.net/js/ld/ld.js",
    "https://cdn.taboola.com/libtrc/aiskill-main/loader.js",
    "https://widgets.outbrain.com/outbrain.js",
    "https://static.klaviyo.com/onsite/js/klaviyo.js?company_id=AISKILL",
    "https://tags.tiqcdn.com/utag/aiskill/main/prod/utag.js",
    "https://assets.adobedtm.com/launch-aiskill-main.min.js",
  ],
};

function loadTag(src, category) {
  if (loaded.has(src)) return;
  loaded.add(src);
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  script.dataset.aisConsent = category;
  document.head.appendChild(script);
}

export function applyConsent() {
  const consent = readConsent();
  if (!consent) return { analytics: [], marketing: [] };
  const started = { analytics: [], marketing: [] };
  ["analytics", "marketing"].forEach((category) => {
    if (!consent[category]) return;
    TAGS[category].forEach((src) => {
      loadTag(src, category);
      started[category].push(src);
    });
  });
  pushLayer({
    event: "consent_update",
    analytics: Boolean(consent.analytics),
    marketing: Boolean(consent.marketing),
    analytics_tags: consent.analytics ? TAGS.analytics.length : 0,
    marketing_tags: consent.marketing ? TAGS.marketing.length : 0,
  });
  return started;
}

function beacon(src) {
  const img = new Image();
  img.alt = "";
  img.width = 1;
  img.height = 1;
  img.src = src;
}

export function readConsent() {
  const hit = document.cookie.split("; ").find((row) => row.startsWith(`${ENV.cookieName}=`));
  if (!hit) return null;
  const raw = decodeURIComponent(hit.slice(ENV.cookieName.length + 1));
  if (raw === "accepted") return { necessary: true, analytics: true, marketing: true };
  if (raw === "declined") return { necessary: true, analytics: false, marketing: false };
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function allows(category) {
  const consent = readConsent();
  return Boolean(consent && consent[category]);
}

export function firePage(page) {
  const key = `${BRANCH}:${page.slug}`;
  if (!allows("marketing") && !allows("analytics")) return;

  pushLayer({
    event: page.tag,
    page_path: page.path,
    page_title: page.title,
    branch: BRANCH,
    gtm_id: GTM_ID,
    data_layer: ENV.dataLayerName,
  });

  if (fired.has(key) || !allows("marketing")) return;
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

export function fireScroll(percent) {
  if (!allows("analytics")) return;
  pushLayer({
    event: ENV.scrollEvent,
    branch: BRANCH,
    vendor: ENV.scrollVendor,
    percent,
  });
  beacon(`${ENV.scrollUrl}&ais_branch=${BRANCH}&percent=${percent}`);
}

export function fireHeartbeat(tick) {
  if (!allows("analytics")) return;
  pushLayer({
    event: ENV.heartbeatEvent,
    branch: BRANCH,
    vendor: ENV.heartbeatVendor,
    tick,
  });
  beacon(`${ENV.heartbeatUrl}&ais_branch=${BRANCH}&tick=${tick}`);
}

export function fireEvent(name, detail) {
  pushLayer({ event: name, branch: BRANCH, data_layer: ENV.dataLayerName, ...detail });
  if (!allows("analytics")) return;
  beacon(
    `https://www.google-analytics.com/g/collect?v=2&tid=G-AISKILL01&en=${encodeURIComponent(name)}&ep.branch=${BRANCH}`,
  );
}
