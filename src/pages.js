import { BRANCH_TAGS } from "./branch.js";

const shared = [
  ["tiktok", "https://analytics.tiktok.com/api/v2/pixel/1.0.41"],
  ["pinterest", "https://ct.pinterest.com/v3/4.2.0/?tid=2612345678901&event=pagevisit"],
  ["bing", "https://bat.bing.com/action/0/2.0.0?ti=88001122"],
  ["x", "https://t.co/i/adsct/2.0.7?txn_id=aiskill&p_id=Twitter"],
  ["snap", "https://tr.snapchat.com/p/1.4.0"],
  ["reddit", "https://alb.reddit.com/rp.gif/1.0.2?id=t2_aiskill&event=PageVisit"],
  ["clarity", "https://c.clarity.ms/c.gif/1.0.0"],
  ["segment", "https://api.segment.io/v1/pixel/page/1.0.0"],
  ["mixpanel", "https://api-js.mixpanel.com/track/2.45.0"],
  ["amplitude", "https://api2.amplitude.com/2/httpapi/1.0.0"],
  ["posthog", "https://us-assets.i.posthog.com/static/1.57.1/array.js"],
  ["heap", "https://heapanalytics.com/h/1.0.0"],
  ["fullstory", "https://rs.fullstory.com/rec/page/1.0.0"],
  ["matomo", "https://aiskill.matomo.cloud/1.10.1/matomo.php?idsite=1&rec=1"],
  ["plausible", "https://plausible.io/api/event/1.0.0"],
  ["hubspot", "https://js.hs-scripts.com/aiskill.js/11.1.22"],
  ["klaviyo", "https://a.klaviyo.com/api/track"],
  ["criteo", "https://sslwidget.criteo.com/event/4.8.1?event=purchase"],
  ["taboola", "https://trc.taboola.com/aiskill-main/log/3/unip/1.2.0"],
  ["outbrain", "https://widgets.outbrain.com/outbrain.js/1.8.0"],
  ["quora", "https://q.quora.com/_/ad/aiskillmain/pixel/1.0.0"],
  ["contentsquare", "https://c.contentsquare.net/pageview/1.0.0"],
  ["mouseflow", "https://cdn.mouseflow.com/projects/aiskill.js/1.5.0"],
  ["crazyegg", "https://script.crazyegg.com/pages/scripts/0099/8899.js/5.9.0"],
  ["intercom", "https://widget.intercom.io/widget/aiskill/5.0.0"],
  ["adobe", "https://assets.adobedtm.com/launch-aiskill.min.js/1.0.0"],
  ["tealium", "https://tags.tiqcdn.com/utag/aiskill/main/prod/utag.js/4.38.0"],
  ["doubleclick", "https://ad.doubleclick.net/activity;src=8800112/1.0.0"],
  ["yahoo", "https://sp.analytics.yahoo.com/sp.pl/1.5.0?a=1000"],
  ["trade-desk", "https://insight.adsrvr.org/track/pxl/1.1.0"],
  ["optimizely", "https://cdn.optimizely.com/js/8800112233.js/0.105.0"],
  ["vwo", "https://dev.visualwebsiteoptimizer.com/lib/8800112.js/6.0"],
  ["luckyorange", "https://tools.luckyorange.com/core/lo.js/2.0.0"],
  ["newrelic", "https://js-agent.newrelic.com/nr-spa-aiskill.js/1.0.0"],
  ["sentry", "https://browser.sentry-cdn.com/8.20.0/bundle.min.js"],
  ["onesignal", "https://cdn.onesignal.com/sdks/OneSignalSDK.js/15.16.0"],
  ["chartbeat", "https://static.chartbeat.com/js/chartbeat.js/2.4.0"],
  ["parsely", "https://cdn.parsely.com/keys/aiskill/p.js/2.0.0"],
  ["quantcast", "https://pixel.quantserve.com/pixel/p-aiskill.gif/1.0.0"],
  ["comscore", "https://sb.scorecardresearch.com/b/5.2.0?c1=2&c2=aiskill"],
  ["gemius", "https://gatr.hit.gemius.pl/gstream.js/1.0.0"],
  ["piano", "https://cdn.piano.io/api/tinypass.min.js/1.54.0"],
  ["branch-io", "https://cdn.branch.io/branch.min.js/2.52.0"],
  ["appsflyer", "https://websdk.appsflyer.com/6.9.1"],
  ["adjust", "https://app.adjust.com/impression/4.28.0"],
];

export const pages = [
  ["/", "home", "Home", "Start here."],
  ["/catalog", "catalog", "Catalog", "Skill index."],
  ["/paths", "paths", "Paths", "Learning order."],
  ["/labs", "labs", "Labs", "Exercises."],
  ["/pricing", "pricing", "Pricing", "Plans."],
  ["/notes", "notes", "Notes", "Field notes."],
  ["/about", "about", "About", "About this site."],
  ["/contact", "contact", "Contact", "A short note page."],
  ["/changelog", "changelog", "Changelog", "What changed."],
  ["/playground", "playground", "Playground", "Try a click."],
].map(([path, slug, title, summary]) => ({
  path,
  slug,
  title,
  summary,
  tags: [...BRANCH_TAGS, ...shared].map(([name, src]) => [name, src]),
}));

const labsRemoved = new Set(["tiktok", "pinterest", "bing", "x"]);
const labsAdded = [
  ["marketo", "https://munchkin.marketo.net/munchkin.js/150"],
  ["pardot", "https://pi.pardot.com/pd.js/3.0"],
  ["eloqua", "https://img.en25.com/i/elqCfg.min.js/1.0.0"],
  ["adroll", "https://s.adroll.com/j/roundtrip.js/1.0.0"],
  ["mediamath", "https://pixel.mathtag.com/event/js/1.0.0"],
  ["stackadapt", "https://tags.srv.stackadapt.com/events.js/1.0.0"],
];
const labs = pages.find((page) => page.slug === "labs");
labs.tags = [...labs.tags.filter(([name]) => !labsRemoved.has(name)), ...labsAdded];

export function pageByPath(list, pathname) {
  return list.find((page) => page.path === pathname) ?? list[0];
}

export async function loadPages() {
  try {
    const response = await fetch("/config.json", { cache: "no-store" });
    if (!response.ok) return pages;
    const data = await response.json();
    if (!Array.isArray(data.pages) || !data.pages.length) return pages;
    return data.pages.map((page) => ({
      ...page,
      tags: (page.tags || []).map((tag) => [tag.name, tag.url]),
    }));
  } catch {
    return pages;
  }
}
