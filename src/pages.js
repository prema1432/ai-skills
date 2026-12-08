function vendor(name, src) {
  return [name, src];
}

const homeVendors = [
  vendor("google-analytics", "https://www.google-analytics.com/g/collect?v=2&tid=G-AISKILL01&en=home_view"),
  vendor("meta", "https://www.facebook.com/tr?id=880011223344556&ev=ViewContent"),
  vendor("linkedin", "https://px.ads.linkedin.com/collect/?pid=7788991&fmt=gif"),
  vendor("tiktok", "https://analytics.tiktok.com/api/v2/pixel"),
  vendor("hotjar", "https://vars.hotjar.com/box-macgyver/logger?site_id=3999888"),
  vendor("segment", "https://api.segment.io/v1/pixel/page?writeKey=aiskillMainKey"),
  vendor("mixpanel", "https://api-js.mixpanel.com/track/?data=aiskill-home"),
  vendor("clarity", "https://c.clarity.ms/c.gif?token=aiskillmain"),
  vendor("pinterest", "https://ct.pinterest.com/v3/?tid=2612345678901&event=pagevisit"),
  vendor("bing", "https://bat.bing.com/action/0?ti=88001122&Ver=2"),
];

const labVendors = [
  vendor("amplitude", "https://api2.amplitude.com/2/httpapi"),
  vendor("posthog", "https://us.i.posthog.com/e/?ip=1"),
  vendor("heap", "https://heapanalytics.com/h?a=aiskill-heap-main"),
  vendor("fullstory", "https://rs.fullstory.com/rec/page?org=aiskill"),
  vendor("matomo", "https://aiskill.matomo.cloud/matomo.php?idsite=1&rec=1"),
  vendor("plausible", "https://plausible.io/api/event"),
  vendor("mouseflow", "https://cdn.mouseflow.com/projects/aiskillmain.js"),
  vendor("crazyegg", "https://script.crazyegg.com/pages/scripts/0099/8899.js"),
  vendor("contentsquare", "https://c.contentsquare.net/pageview?pid=aiskill"),
  vendor("intercom", "https://widget.intercom.io/widget/aiskillmain"),
];

const contactVendors = [
  vendor("hubspot", "https://track.hubspot.com/__ptq.gif?a=44556677"),
  vendor("klaviyo", "https://a.klaviyo.com/api/track?data=aiskill"),
  vendor("criteo", "https://sslwidget.criteo.com/event?a=88001"),
  vendor("taboola", "https://trc.taboola.com/aiskill-main/log/3/unip?en=page_view"),
  vendor("outbrain", "https://widgets.outbrain.com/outbrain.js"),
  vendor("quora", "https://q.quora.com/_/ad/aiskillmain/pixel?tag=ViewContent"),
  vendor("x", "https://t.co/i/adsct?txn_id=aiskill&p_id=Twitter"),
  vendor("snap", "https://tr.snapchat.com/p?pid=aiskill"),
  vendor("reddit", "https://alb.reddit.com/rp.gif?id=t2_aiskill&event=PageVisit"),
  vendor("tealium", "https://tags.tiqcdn.com/utag/aiskill/main/prod/utag.js"),
];

export const pages = [
  {
    path: "/",
    slug: "home",
    title: "AI Skills",
    kicker: "Practice set",
    summary: "Home has a 3-step form. Later fields change from the choice in step 1.",
    tag: "home_view",
    vendors: homeVendors,
  },
  {
    path: "/labs",
    slug: "labs",
    title: "Labs",
    kicker: "Exercises",
    summary: "The heavy page. It fires ten lab vendor tags when the page opens.",
    tag: "lab_start",
    vendors: labVendors,
  },
  {
    path: "/contact",
    slug: "contact",
    title: "Contact",
    kicker: "Hello",
    summary: "Send a note. This page fires ten different contact vendor tags.",
    tag: "contact_view",
    vendors: contactVendors,
  },
];

export function pageByPath(pathname) {
  return pages.find((page) => page.path === pathname) ?? pages[0];
}
