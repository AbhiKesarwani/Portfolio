import { useEffect } from "react";

// How long after page load late images or fonts may still move the target.
const SETTLE_MS = 3000;
const USER_INPUT_EVENTS = ["wheel", "touchstart", "mousedown", "keydown", "hashchange"] as const;

/**
 * The browser looks for the URL's #section before React has rendered it, so
 * jump there after mount and hold the position while the page settles.
 */
export function useScrollToHash() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    const target = id ? document.getElementById(id) : null;
    const content = target?.closest("main");
    if (!target?.matches("section") || !content) {
      return;
    }

    const align = () => {
      // Leave out the reveal animation's temporary translateY.
      const { transform } = window.getComputedStyle(target);
      const revealOffset = transform === "none" ? 0 : new DOMMatrix(transform).m42;
      const margin = parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
      const top = target.getBoundingClientRect().top + window.scrollY - revealOffset - margin;
      window.scrollTo({ top, behavior: "instant" });
    };

    let timer = 0;
    const resizeObserver = new ResizeObserver(align);

    const stop = () => {
      resizeObserver.disconnect();
      window.clearTimeout(timer);
      window.removeEventListener("load", startCountdown);
      USER_INPUT_EVENTS.forEach((name) => window.removeEventListener(name, stop));
    };

    const startCountdown = () => {
      align();
      timer = window.setTimeout(stop, SETTLE_MS);
    };

    align();
    resizeObserver.observe(content);
    USER_INPUT_EVENTS.forEach((name) => window.addEventListener(name, stop, { passive: true }));

    if (document.readyState === "complete") {
      startCountdown();
    } else {
      window.addEventListener("load", startCountdown);
    }

    return stop;
  }, []);
}
