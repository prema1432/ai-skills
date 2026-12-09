import { BRANCH, DATA_LAYER, GTM_ID } from "./branch";
import { tags } from "./pages";

const loaded = new Set();

export function fireTags() {
  window[DATA_LAYER] = window[DATA_LAYER] || [];
  tags.forEach(([name, src]) => {
    window[DATA_LAYER].push({ event: name, branch: BRANCH, gtm_id: GTM_ID });
    if (loaded.has(src)) return;
    loaded.add(src);
    const script = document.createElement("script");
    script.async = true;
    script.src = src;
    script.dataset.aisTag = name;
    document.head.appendChild(script);
  });
}
