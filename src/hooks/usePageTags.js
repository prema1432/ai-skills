import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  fireClickTag,
  fireCookieTags,
  fireHeartbeat,
  fireInputTag,
  firePageTags,
  fireScrollTag,
} from "../tags/fireTags.js";
import { vendorConsentGranted } from "../utils/cookies.js";

const SCROLL_MARKS = [25, 50, 75, 100];

export function usePageTags(regionId) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fireIfAllowed = () => {
      if (!vendorConsentGranted(regionId)) return;
      firePageTags(pathname, regionId);
      fireCookieTags(pathname, regionId);
    };
    fireIfAllowed();
    window.addEventListener("ais-consent", fireIfAllowed);

    const seen = new Set();
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const depth = height <= 0 ? 100 : Math.round((window.scrollY / height) * 100);
      for (const mark of SCROLL_MARKS) {
        if (depth >= mark && !seen.has(mark)) {
          seen.add(mark);
          fireScrollTag(pathname, regionId, mark);
        }
      }
    };
    const onClick = (event) => {
      const el = event.target.closest("a, button");
      if (!el) return;
      const label = (el.getAttribute("aria-label") || el.textContent || el.tagName).trim().slice(0, 80);
      fireClickTag(pathname, regionId, label);
    };
    const onInput = (event) => {
      const el = event.target;
      if (!el || !el.matches || !el.matches("input, select, textarea")) return;
      fireInputTag(pathname, regionId, el.name || el.id || el.type || "field");
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    document.addEventListener("change", onInput);
    let tick = 0;
    fireHeartbeat(pathname, regionId, tick);
    const beat = setInterval(() => {
      tick += 1;
      fireHeartbeat(pathname, regionId, tick);
    }, 10000);
    onScroll();

    return () => {
      window.removeEventListener("ais-consent", fireIfAllowed);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
      document.removeEventListener("change", onInput);
      clearInterval(beat);
    };
  }, [pathname, regionId]);
}
