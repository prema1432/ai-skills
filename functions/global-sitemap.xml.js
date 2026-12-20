import { seoResponse } from "../lib/seoResponse.js";

export function onRequestGet({ request }) {
  return seoResponse({ kind: "global", request });
}
