import { useCallback, useEffect, useState } from "react";

const SEEN_KEY = "opportunity-popup-seen";
// Counted from when the app mounts, so slow images and fonts never hold it back.
const DELAY_MS = 1500;
// The visitor must have been still for this long before the popup may appear.
const IDLE_MS = 1500;
const RETRY_MS = 500;
const INPUT_EVENTS = ["pointerdown", "pointerup", "keydown", "wheel", "touchstart", "touchmove", "scroll", "input"];
// Anything the visitor has opened and is still using.
const BUSY_SELECTOR = 'dialog[open], .mobile-drawer.open, .availability-toggle[aria-expanded="true"]';

// Storage can be unavailable (blocked cookies, some private modes).
function wasSeen() {
  try {
    return window.sessionStorage.getItem(SEEN_KEY) !== null;
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    window.sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // The popup then shows at most once per page load.
  }
}

/** Decides when the availability popup opens: once per browsing session. */
export function useOpportunityPrompt(enabled: boolean) {
  const [open, setOpen] = useState(false);
  const dismiss = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!enabled || wasSeen()) {
      return;
    }

    let timer = 0;
    let lastInput = Number.NEGATIVE_INFINITY;
    let pointerHeld = false;

    const onInput = (event: Event) => {
      lastInput = performance.now();
      if (event.type === "pointerdown" || event.type === "touchstart") {
        pointerHeld = true;
      } else if (event.type === "pointerup") {
        pointerHeld = false;
      }
    };
    const onRelease = () => {
      pointerHeld = false;
    };

    const stop = () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointercancel", onRelease);
      window.removeEventListener("touchend", onRelease);
      INPUT_EVENTS.forEach((name) => window.removeEventListener(name, onInput, true));
    };

    const tryOpen = () => {
      const busy =
        document.visibilityState !== "visible" ||
        pointerHeld ||
        performance.now() - lastInput < IDLE_MS ||
        document.querySelector(BUSY_SELECTOR) !== null ||
        window.getSelection()?.isCollapsed === false;
      if (busy) {
        timer = window.setTimeout(tryOpen, RETRY_MS);
        return;
      }
      stop();
      markSeen();
      setOpen(true);
    };

    // Capture phase, so scrolling inside the carousel counts too.
    INPUT_EVENTS.forEach((name) => window.addEventListener(name, onInput, { capture: true, passive: true }));
    window.addEventListener("pointercancel", onRelease);
    window.addEventListener("touchend", onRelease);
    timer = window.setTimeout(tryOpen, DELAY_MS);

    return stop;
  }, [enabled]);

  return { open, dismiss };
}
