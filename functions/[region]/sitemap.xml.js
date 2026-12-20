import { seoResponse } from "../../lib/seoResponse.js";

export function onRequestGet({ request, params }) {
  return seoResponse({ kind: "region", region: params.region, request });
}
