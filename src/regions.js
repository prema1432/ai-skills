import { REGIONS } from "./sites.js";

export { REGIONS };

const TZ_REGION = {
  "Asia/Kolkata": "india",
  "Asia/Calcutta": "india",
  "America/New_York": "us",
  "America/Chicago": "us",
  "America/Denver": "us",
  "America/Phoenix": "us",
  "America/Los_Angeles": "us",
  "America/Anchorage": "us",
  "Pacific/Honolulu": "us",
};

export function regionSlug(id) {
  const region = REGIONS.find((item) => item.id === id);
  return region ? region.locale.toLowerCase() : id;
}

export function regionById(id) {
  const key = (id || "").toLowerCase();
  return REGIONS.find(
    (region) =>
      region.id === key ||
      region.locale.toLowerCase() === key ||
      region.code === key,
  );
}

// Saved choice wins, then the browser timezone, then the locale, then us.
export function detectRegion() {
  try {
    const saved = localStorage.getItem("ais_region");
    if (regionById(saved)) return saved;
  } catch {
    /* storage blocked: fall through */
  }
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  if (TZ_REGION[tz]) return TZ_REGION[tz];
  const country = (navigator.language || "").toLowerCase().split("-")[1];
  const byLocale = REGIONS.find((region) => region.code === country);
  return byLocale ? byLocale.id : "us";
}

export function rememberRegion(id) {
  try {
    localStorage.setItem("ais_region", id);
  } catch {
    /* ignore */
  }
}

// "/en-in/catalogue/" -> "/catalogue"; "/en-in" -> "/"
export function regionTail(pathname) {
  return pathname.replace(/^\/[^/]*/, "").replace(/\/+$/, "") || "/";
}

export function regionHref(id, path) {
  const slug = regionSlug(id);
  return path === "/" ? `/${slug}/` : `/${slug}${path}`;
}
