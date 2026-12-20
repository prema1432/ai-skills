/* global __DEPLOYED_AT__ */

export function getDeployedAtIso() {
  return typeof __DEPLOYED_AT__ === "string" && __DEPLOYED_AT__ ? __DEPLOYED_AT__ : new Date().toISOString();
}

export function deployedAtLabel(iso = getDeployedAtIso()) {
  const when = new Date(iso).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  return `${when} IST`;
}

const CURRENCY_LOCALES = {
  USD: "en-US",
  INR: "en-IN",
  CAD: "en-CA",
  AUD: "en-AU",
  RUB: "ru-RU",
};

export function formatCurrency(amount, currency = "USD") {
  const locale = CURRENCY_LOCALES[currency] || "en-US";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export const formatINR = (amount) => formatCurrency(amount, "INR");
export const formatUSD = (amount) => formatCurrency(amount, "USD");
export const formatCAD = (amount) => formatCurrency(amount, "CAD");
export const formatAUD = (amount) => formatCurrency(amount, "AUD");
export const formatRUB = (amount) => formatCurrency(amount, "RUB");
