import { BRANCH_TAGS } from "./branch.js";

const shared = [
  ["tiktok", "https://analytics.tiktok.com/api/v2/pixel/1.0.41"],
  ["pinterest", "https://ct.pinterest.com/v3/4.2.0/?tid=2612345678901&event=pagevisit"],
  ["bing", "https://bat.bing.com/action/0/2.0.0?ti=88001122"],
  ["x", "https://t.co/i/adsct/2.0.7?txn_id=aiskill&p_id=Twitter"],
  ["snap", "https://tr.snapchat.com/p/1.4.0"],
  ["reddit", "https://alb.reddit.com/rp.gif/1.0.2?id=t2_aiskill&event=PageVisit"],
  ["clarity", "https://c.clarity.ms/c.gif"],
  ["segment", "https://api.segment.io/v1/pixel/page"],
  ["mixpanel", "https://api-js.mixpanel.com/track/"],
  ["amplitude", "https://api2.amplitude.com/2/httpapi"],
  ["posthog", "https://us-assets.i.posthog.com/static/array.js?v=1.57.1"],
  ["heap", "https://heapanalytics.com/h"],
  ["fullstory", "https://rs.fullstory.com/rec/page"],
  ["matomo", "https://aiskill.matomo.cloud/1.10.1/matomo.php?idsite=1&rec=1"],
  ["plausible", "https://plausible.io/api/event"],
  ["hubspot", "https://js.hs-scripts.com/aiskill.js/8.8.0"],
  ["klaviyo", "https://a.klaviyo.com/api/track"],
  ["criteo", "https://sslwidget.criteo.com/event/4.8.1?event=purchase"],
  ["taboola", "https://trc.taboola.com/aiskill-main/log/3/unip"],
  ["outbrain", "https://widgets.outbrain.com/outbrain.js"],
  ["quora", "https://q.quora.com/_/ad/aiskillmain/pixel"],
  ["contentsquare", "https://c.contentsquare.net/pageview"],
  ["mouseflow", "https://cdn.mouseflow.com/projects/aiskill.js"],
  ["crazyegg", "https://script.crazyegg.com/pages/scripts/0099/8899.js"],
  ["intercom", "https://widget.intercom.io/widget/aiskill"],
  ["adobe", "https://assets.adobedtm.com/launch-aiskill.min.js"],
  ["tealium", "https://tags.tiqcdn.com/utag/aiskill/main/prod/utag.js"],
  ["doubleclick", "https://ad.doubleclick.net/activity;src=8800112"],
  ["yahoo", "https://sp.analytics.yahoo.com/sp.pl?a=1000"],
  ["trade-desk", "https://insight.adsrvr.org/track/up/1.1.0?adv=aiskill&upid=aiskillmain"],
  ["optimizely", "https://cdn.optimizely.com/js/8800112233.js"],
  ["vwo", "https://dev.visualwebsiteoptimizer.com/lib/8800112.js"],
  ["luckyorange", "https://tools.luckyorange.com/core/lo.js"],
  ["newrelic", "https://js-agent.newrelic.com/nr-spa-aiskill.js"],
  ["sentry", "https://browser.sentry-cdn.com/8.20.0/bundle.min.js"],
  ["onesignal", "https://cdn.onesignal.com/sdks/OneSignalSDK.js?v=3.8.0"],
  ["chartbeat", "https://static.chartbeat.com/js/chartbeat.js"],
  ["parsely", "https://cdn.parsely.com/keys/aiskill/p.js"],
  ["quantcast", "https://pixel.quantserve.com/pixel/p-aiskill.gif"],
  ["comscore", "https://sb.scorecardresearch.com/b/5.2.0?c1=2&c2=aiskill"],
  ["gemius", "https://gatr.hit.gemius.pl/gstream.js"],
  ["piano", "https://cdn.piano.io/api/tinypass.min.js"],
  ["branch-io", "https://cdn.branch.io/branch.min.js"],
  ["appsflyer", "https://websdk.appsflyer.com/"],
  ["adjust", "https://app.adjust.com/impression"],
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
  ["marketo", "https://munchkin.marketo.net/150/munchkin.js"],
  ["pardot", "https://pi.pardot.com/pd.js"],
  ["eloqua", "https://img.en25.com/i/elqCfg.min.js"],
  ["adroll", "https://s.adroll.com/j/roundtrip.js"],
  ["mediamath", "https://pixel.mathtag.com/event/js"],
  ["stackadapt", "https://tags.srv.stackadapt.com/events.js"],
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
