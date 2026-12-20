import { REGIONS } from "./sites.js";

export { REGIONS };

const TZ_REGION = {
  "Asia/Kolkata": "india",
  "Asia/Calcutta": "india",
  "America/Toronto": "canada",
  "America/Montreal": "canada",
  "America/Vancouver": "canada",
  "America/Edmonton": "canada",
  "America/Winnipeg": "canada",
  "America/Regina": "canada",
  "America/Halifax": "canada",
  "America/St_Johns": "canada",
  "Europe/Moscow": "russia",
  "Europe/Kaliningrad": "russia",
  "Europe/Samara": "russia",
  "Europe/Volgograd": "russia",
  "Asia/Yekaterinburg": "russia",
  "Asia/Omsk": "russia",
  "Asia/Novosibirsk": "russia",
  "Asia/Krasnoyarsk": "russia",
  "Asia/Irkutsk": "russia",
  "Asia/Yakutsk": "russia",
  "Asia/Vladivostok": "russia",
  "Asia/Magadan": "russia",
  "Asia/Kamchatka": "russia",
  "Asia/Sakhalin": "russia",
  "Asia/Anadyr": "russia",
  "America/New_York": "us",
  "America/Chicago": "us",
  "America/Denver": "us",
  "America/Phoenix": "us",
  "America/Los_Angeles": "us",
  "America/Anchorage": "us",
  "Pacific/Honolulu": "us",
};

export function regionById(id) {
  return REGIONS.find((region) => region.id === id);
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
  if (tz.startsWith("Australia/")) return "australia";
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

// "/india/catalog/" -> "/catalog"; "/india" -> "/"
export function regionTail(pathname) {
  return pathname.replace(/^\/[^/]*/, "").replace(/\/+$/, "") || "/";
}

export function regionHref(id, path) {
  return path === "/" ? `/${id}/` : `/${id}${path}`;
}
