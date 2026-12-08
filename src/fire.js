import { BRANCH, ENV, GTM_ID } from "./branch";

export function pushLayer(payload) {
  const name = ENV.dataLayerName;
  window[name] = window[name] || [];
  window[name].push(payload);
  return name;
}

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
  pushLayer({
    event: page.tag,
    page_path: page.path,
    page_title: page.title,
    branch: BRANCH,
    gtm_id: GTM_ID,
    data_layer: ENV.dataLayerName,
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

export function fireScroll(percent) {
  pushLayer({
    event: ENV.scrollEvent,
    branch: BRANCH,
    vendor: ENV.scrollVendor,
    percent,
  });
  beacon(`${ENV.scrollUrl}&ais_branch=${BRANCH}&percent=${percent}`);
}

export function fireHeartbeat(tick) {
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
  beacon(
    `https://www.google-analytics.com/g/collect?v=2&tid=G-AISKILL01&en=${encodeURIComponent(name)}&ep.branch=${BRANCH}`,
  );
}
