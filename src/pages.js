const vendors = [
  ["ga-page", "https://www.google-analytics.com/g/collect?v=2&tid=G-AISKILL01&en=page_view"],
  ["hotjar", "https://vars.hotjar.com/box-macgyver/logger?site_id=3999888"],
  ["meta", "https://www.facebook.com/tr?id=880011223344556&ev=ViewContent"],
];

export const pages = [
  {
    path: "/",
    slug: "home",
    title: "AI Skills",
    kicker: "Practice set",
    summary: "Three pages. Tags fire on the view, and only after consent allows them.",
    tag: "home_view",
    vendor: vendors[0],
  },
  {
    path: "/labs",
    slug: "labs",
    title: "Labs",
    kicker: "Exercises",
    summary: "The heavy page. It fires a lab_start tag when the page opens.",
    tag: "lab_start",
    vendor: vendors[1],
  },
  {
    path: "/contact",
    slug: "contact",
    title: "Contact",
    kicker: "Hello",
    summary: "Send a note. Submitting the form fires a generate_lead test tag.",
    tag: "contact_view",
    vendor: vendors[2],
  },
];

export function pageByPath(pathname) {
  return pages.find((page) => page.path === pathname) ?? pages[0];
}
