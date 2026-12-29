import { vendorConsentGranted } from "../utils/cookies.js";

// Scanner fixtures: one tag per vendor, and one version per tag on every page.

const LIB_SETS = [
  [
    ["jquery", "https://code.jquery.com/jquery-3.4.1.min.js"],
    ["lodash", "https://cdn.jsdelivr.net/npm/lodash@4.17.19/lodash.min.js"],
  ],
  [
    ["jquery", "https://code.jquery.com/jquery-3.4.1.min.js"],
    ["lodash", "https://cdn.jsdelivr.net/npm/lodash@4.17.19/lodash.min.js"],
    ["bootstrap", "https://cdn.jsdelivr.net/npm/bootstrap@4.1.3/dist/js/bootstrap.min.js"],
  ],
  [
    ["jquery", "https://code.jquery.com/jquery-3.4.1.min.js"],
    ["lodash", "https://cdn.jsdelivr.net/npm/lodash@4.17.19/lodash.min.js"],
    ["angular", "https://ajax.googleapis.com/ajax/libs/angularjs/1.6.9/angular.min.js"],
  ],
  [
    ["jquery", "https://code.jquery.com/jquery-3.4.1.min.js"],
    ["sentry", "https://browser.sentry-cdn.com/6.19.7/bundle.min.js"],
    ["bootstrap", "https://cdn.jsdelivr.net/npm/bootstrap@4.1.3/dist/js/bootstrap.min.js"],
  ],
];

const MARKETING = [
  ["openx", (v) => `https://us-u.openx.net/w/1.0/pd?plm=6&ph=northgate&v=${v}`, "1.0"],
  ["facebook-pixel", (v) => `https://www.facebook.com/tr?id=100000000000001&ev=PageView&noscript=1&v=${v}`, "2.9.33"],
  ["google-ads", (v) => `https://www.googleadservices.com/pagead/conversion/AW-987654321/?label=northgate_${v}&guid=ON&script=0&v=${v}`, "1.48.0"],
  ["bing-ads", (v) => `https://bat.bing.com/action/0?ti=1&Ver=${v}&evt=pageLoad`, "2.0.8"],
  ["tiktok", (v) => `https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=DEMO&context.library.version=${v}`, "2.2.1"],
  ["amazon-ad-tag", (v) => `https://s.amazon-adsystem.com/iu3?d=forester-did&ex-fargs=&v=${v}`, "5.4.3"],
  ["linkedin-conversion", (v) => `https://px.ads.linkedin.com/collect/?pid=1&fmt=gif&v=${v}`, "1.0.7"],
  ["criteo-onetag", (v) => `https://sslwidget.criteo.com/event?a=1&v=${v}&p=page`, "5.11.0"],
  ["snapchat", (v) => `https://tr.snapchat.com/p?pid=demo&ev=PAGE_VIEW&v=${v}`, "2.4.0"],
  ["reddit-pixel", (v) => `https://alb.reddit.com/rp.gif?id=t2_demo&event=PageVisit&v=${v}`, "1.8.0"],
  ["adobe-target", (v) => `https://korutest.tt.omtrdc.net/m2/korutest/mbox/json?mbox=target-global-mbox&version=${v}`, "2.11.4"],
  ["comscore", (v) => `https://sb.scorecardresearch.com/b?c1=2&c2=1&cv=3.1&cj=1&v=${v}`, "7.5.0"],
  ["adform", (v) => `https://track.adform.net/Serving/TrackPoint/?pm=1234567&ADFPageName=en-us&ADFdivider=%7C&v=${v}`, "1.9.0"],
];

const ANALYTICS = [
  ["ga4", (v) => `https://www.google-analytics.com/g/collect?v=2&tid=G-DEMO123&en=page_view&seg=1&lib=${v}`, "2.9.4"],
  ["adobe-analytics", (v) => `https://korutest.sc.omtrdc.net/b/ss/korutest/1/JS-${v}/s000000000?AQB=1&ndh=1&pe=lnk_o&pev2=page&pageName=home&mid=12345678901234567890123456789012345678`, "2.22.4"],
  ["microsoft-clarity", (v) => `https://www.clarity.ms/tag/demo?v=${v}`, "0.8.5"],
  ["mixpanel", (v) => `https://api.mixpanel.com/track/?ip=1&img=1&v=${v}&data=e30`, "2.48.1"],
  ["fullstory", (v) => `https://edge.fullstory.com/s/fs.js?v=${v}`, "1.7.2"],
];

// US-market pharma stack. Same vendors on both regions; payload fields change.
const PHARMA = [
  ["tealium", (v) => `https://tags.tiqcdn.com/utag/pharma/main/${v}/utag.js`, "4.50.0"],
  ["marketo", (v) => `https://munchkin.marketo.net/munchkin.js?v=${v}`, "162"],
  ["onetrust", (v) => `https://cdn.cookielaw.org/scripttemplates/otSDKStub.js?v=${v}`, "202403.1.0"],
];

const VENDORS = [...MARKETING, ...ANALYTICS, ...PHARMA];

const recent = new Map();

function once(key) {
  const now = Date.now();
  if (now - (recent.get(key) || 0) < 800) return false;
  recent.set(key, now);
  return true;
}

function pageIndex(pathname) {
  let n = 0;
  for (let i = 0; i < pathname.length; i += 1) n = (n + pathname.charCodeAt(i)) % 97;
  return n;
}

function pushLayer(payload) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ ...payload, ts: Date.now() });
}

function pixel(url) {
  const img = new Image();
  img.referrerPolicy = "no-referrer";
  img.src = url;
}

function scriptOnce(name, url) {
  const id = `ais-tag-${name}`;
  const existing = document.getElementById(id);
  if (existing) {
    if (existing.src === url) return;
    existing.remove();
  }
  const el = document.createElement("script");
  el.id = id;
  el.async = true;
  el.src = url;
  document.head.appendChild(el);
}

// Sends the script request without running the real plugin code on this site.
function requestScriptOnly(name, url) {
  const id = `ais-tag-${name}`;
  if (document.getElementById(id)) return;
  const el = document.createElement("link");
  el.id = id;
  el.rel = "preload";
  el.as = "script";
  el.referrerPolicy = "no-referrer";
  el.href = url;
  document.head.appendChild(el);
}

function versionInUrl(url) {
  const match = url.match(/(\d+\.\d+\.\d+)/);
  return match ? match[1] : "unknown";
}

function logPageTags(pathname, rows) {
  const versions = {};
  for (const row of rows) versions[`${row.tag} (${row.event || "load"})`] = row.version;
  window.__aisTagEvidence = { page: pathname, rows, versions };
  console.group(`[metrics] ${pathname} — ${rows.length} tags`);
  console.info("Versions on this page:", versions);
  for (const row of rows) {
    console.info(`${row.kind} | ${row.tag} | version ${row.version} | ${row.event || "load"} | ${row.versionCheck}`);
  }
  console.table(rows);
  console.groupEnd();
}

function pageEvents(pathname) {
  if (/appoint|register|contact|distributor/.test(pathname)) return ["form_view", "lead_start"];
  if (/product|catalogue|doctor/.test(pathname)) return ["product_view", "hcp_profile_view"];
  if (/research|quality|service|department/.test(pathname)) return ["content_view", "indication_view"];
  return ["page_view", "brand_impression"];
}

function pharmaContext(pathname, regionId) {
  const us = regionId === "us";
  return {
    market: us ? "US" : "IN",
    brand: us ? "northgate" : "brightleaf",
    audience: us ? "patient" : "hcp",
    currency: us ? "USD" : "INR",
    ta: us ? "cardiology" : "endocrinology",
    locale: "en-us",
    page: pathname,
  };
}

function withPayload(url, eventName, ctx) {
  const joiner = url.includes("?") ? "&" : "?";
  const pageName = (ctx.page || "/").replace(/^\/+|\/+$/g, "") || "home";
  const query = new URLSearchParams({
    evt: eventName,
    brand: ctx.brand,
    market: ctx.market,
    aud: ctx.audience,
    ta: ctx.ta,
    cur: ctx.currency,
    locale: ctx.locale,
    page: ctx.page,
    pageName,
    mid: "12345678901234567890123456789012345678",
    pev2: eventName || "page",
    label: ctx.brand ? `${ctx.brand}_conv` : "northgate_conv",
  });
  let next = `${url}${joiner}${query.toString()}`;
  if (!/\/pagead\/conversion\/[^/?]+/.test(next) && /googleadservices|doubleclick/.test(next)) {
    next = next.replace("/pagead/conversion/", "/pagead/conversion/AW-987654321/");
  }
  return next;
}

function tagKind(name) {
  if (PHARMA.some(([pharmaName]) => pharmaName === name)) return "pharma";
  if (ANALYTICS.some(([analyticsName]) => analyticsName === name)) return "analytics";
  return "vendor";
}

function marketingUrls(pathname, eventName, regionId = "us") {
  const ctx = pharmaContext(pathname, regionId);
  return VENDORS.map(([name, build, version]) => {
    const kind = tagKind(name);
    return [name, version, withPayload(build(version), eventName, ctx), kind, eventName];
  });
}

const CVE_PAGES = new Set([
  "/en-us/",
  "/en-us/about",
  "/en-us/departments",
  "/en-us/doctors",
  "/en-us/doctor-profiles",
  "/en-us/services",
]);

// Real plugin releases on a public CDN, so scanners see a third-party host.
const WP_CDN = "https://cdn.jsdelivr.net/wp/plugins";

// Safe releases. Each version is distinct: scanners may ignore a version shared by two tags.
const CVE_TAGS = [
  ["mautic", "7.2.4", "/mtc.js?v=7.2.4", "fixed release · CVE-2022-25772 fixed in 4.3.0"],
  ["mautic-server", "7.3.0", "/mtracking.js?v=7.3.0", "fixed release · CVE-2026-115188 fixed in 7.2.2"],
  ["hubspot-leadin", "11.3.85", `${WP_CDN}/leadin/tags/11.3.85/build/leadin.js?ver=11.3.85`, "fixed release · CVE-2026-9656 affects <= 11.3.62"],
  ["hubspot-meetings", "11.3.84", `${WP_CDN}/leadin/tags/11.3.84/build/elementor.js?ver=11.3.84`, "fixed release · CVE-2024-5879 affects <= 11.1.22"],
  ["cf7-hubspot", "1.4.6", `${WP_CDN}/cf7-hubspot/tags/1.4.6/js/select2.min.js?ver=1.4.6`, "fixed release · CVE-2026-24559 affects <= 1.4.3"],
  ["pixelyoursite", "11.4.10", `${WP_CDN}/pixelyoursite/tags/11.4.10/dist/scripts/public.js?ver=11.4.10`, "fixed release · CVE-2026-18059 affects <= 11.2.1"],
  ["pixel-manager-google-ads", "1.75.0", `${WP_CDN}/woocommerce-google-adwords-conversion-tracking-tag/tags/1.75.0/js/public/free/pmw-public.p1.min.js?ver=1.75.0`, "fixed release · CVE-2025-6201 affects <= 1.49.0, CVE-2025-12545 <= 1.49.2"],
];

function cveRows(pathname) {
  if (!CVE_PAGES.has(pathname)) return [];
  return CVE_TAGS.map(([tag, version, url, versionCheck]) => ({ tag, version, url, kind: "marketing", versionCheck }));
}

export function pageTagVersions(pathname, regionId = "us") {
  const index = pageIndex(pathname);
  const libs = LIB_SETS[index % LIB_SETS.length].map(([name, url]) => ({
    tag: name,
    version: versionInUrl(url),
    kind: "library",
  }));
  const [primaryEvent] = pageEvents(pathname);
  const vendors = marketingUrls(pathname, primaryEvent, regionId).map(([name, version, , kind]) => ({
    tag: name,
    version,
    kind,
  }));
  return [...libs, ...vendors, ...cveRows(pathname).map(({ tag, version, kind }) => ({ tag, version, kind }))];
}

export function firePageTags(pathname, regionId) {
  const first = once(`page:${regionId}:${pathname}`);
  const allowVendors = vendorConsentGranted(regionId);
  if (!first && !allowVendors) return;
  if (!first && allowVendors && !once(`vendors:${regionId}:${pathname}`)) return;
  const index = pageIndex(pathname);
  const libs = LIB_SETS[index % LIB_SETS.length];
  const rows = [];
  for (const [name, url] of first ? libs : []) {
    const version = versionInUrl(url);
    scriptOnce(name, url);
    pushLayer({ event: "library_tag", tag: name, version, url, page: pathname, region: regionId });
    rows.push({
      tag: name,
      version,
      kind: "library",
      versionCheck: "yes — release on the CDN URL",
    });
  }
  if (first) {
    for (const row of cveRows(pathname)) {
      if (row.url.startsWith("/")) scriptOnce(row.tag, row.url);
      else requestScriptOnly(row.tag, row.url);
      window.MauticTrackingObject = "mt";
      window.leadinConfig = { pluginVersion: "11.3.85" };
      pushLayer({ event: "cve_tag", tag: row.tag, version: row.version, page: pathname, region: regionId });
      rows.push({ ...row, event: "page_view", market: "US" });
    }
  }
  const [primaryEvent] = pageEvents(pathname);
  const vendorsOnly = !first;
  for (const [name, version, url, kind, event] of marketingUrls(pathname, primaryEvent, regionId)) {
    const marketing = kind === "vendor" || kind === "pharma";
    if (vendorsOnly && !marketing) continue;
    if (marketing && !allowVendors) continue;
    pixel(url);
    pushLayer({ event, tag: name, version, kind, ...pharmaContext(pathname, regionId) });
    rows.push({
      tag: name,
      version,
      kind,
      event,
      market: regionId === "us" ? "US" : "IN",
      versionCheck: name.startsWith("openx")
        ? "CVE evidence: no published CVE for this hosted us-u.openx.net/w/ version"
        : "no published CVE for this hosted tag version",
    });
  }
  logPageTags(pathname, rows);
}

export function fireHeartbeat(pathname, regionId, tick = 0) {
  const rows = marketingUrls(pathname, "heartbeat", regionId);
  const [name, version, , kind] = rows[tick % rows.length];
  pushLayer({ event: "heartbeat", tag: name, version, kind, page: pathname, region: regionId });
  console.info(
    `[heartbeat 10s] ${pathname} | ${name} ${version} | ${kind} | version check: no published CVE for this hosted tag version`,
  );
}

export function fireCookieTags(pathname, regionId) {
  if (!once(`cookie:${regionId}:${pathname}:${document.cookie}`)) return;
  const names = document.cookie
    .split("; ")
    .filter(Boolean)
    .map((part) => decodeURIComponent(part.split("=")[0]));
  for (const cookieName of names) {
    pushLayer({ event: "cookie", cookie: cookieName, page: pathname, region: regionId });
  }
}

function fireAnalyticsInteraction(pathname, regionId, eventName) {
  const version = "2.22.4";
  const gaLib = "2.9.4";
  const ctx = pharmaContext(pathname, regionId);
  const pageName = (ctx.page || "/").replace(/^\/+|\/+$/g, "") || "home";
  pixel(withPayload(`https://www.google-analytics.com/g/collect?v=2&tid=G-DEMO123&en=${encodeURIComponent(eventName)}&lib=${gaLib}`, eventName, ctx));
  pixel(
    `https://korutest.sc.omtrdc.net/b/ss/korutest/1/JS-${version}/s000000000?AQB=1&ndh=1&pe=lnk_o&pev2=${encodeURIComponent(eventName)}&pageName=${encodeURIComponent(pageName)}&mid=12345678901234567890123456789012345678`,
  );
  pushLayer({ event: eventName, tag: "adobe-analytics", version, kind: "analytics", ...ctx });
  pushLayer({ event: eventName, tag: "ga4", version: gaLib, kind: "analytics", ...ctx });
}

export function fireClickTag(pathname, regionId, label) {
  fireAnalyticsInteraction(pathname, regionId, "click");
  // Like the real Meta Pixel, which reports button clicks. One click also arrives as pointerdown and focusin.
  if (vendorConsentGranted(regionId) && once(`fb-click:${pathname}:${label}`)) {
    const [, build, version] = MARKETING.find(([name]) => name === "facebook-pixel");
    pixel(withPayload(build(version).replace("ev=PageView", "ev=SubscribedButtonClick"), "click", pharmaContext(pathname, regionId)));
  }
  const [name, version] = marketingUrls(pathname, "click", regionId)[2];
  pushLayer({ event: "click", tag: name, version, label, page: pathname, region: regionId });
}

export function fireInputTag(pathname, regionId, field) {
  fireAnalyticsInteraction(pathname, regionId, "form_input");
  const [name, version] = marketingUrls(pathname, "form_input", regionId)[3];
  pushLayer({ event: "form_input", tag: name, version, field, page: pathname, region: regionId });
}

export function fireScrollTag(pathname, regionId, depth) {
  fireAnalyticsInteraction(pathname, regionId, "scroll");
  const [name, version] = marketingUrls(pathname, "scroll", regionId)[4];
  pushLayer({ event: "scroll", tag: name, version, depth, page: pathname, region: regionId });
}
