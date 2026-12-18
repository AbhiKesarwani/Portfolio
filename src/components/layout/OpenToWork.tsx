import { Mail, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { expectedResumePath, socialLinks } from "../../data/navigation";

const STORAGE_KEY = "open-to-work-notice-seen";
const SHOW_DELAY_MS = 3000;
const AUTO_HIDE_MS = 12000;

const emailLink = socialLinks.find((link) => link.label === "Email");

function hasBeenSeen() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // Storage unavailable: component state alone keeps it hidden for this page load.
  }
}

// The mobile drawer and the project modal both lock body scroll while open.
function isPageLocked() {
  return document.body.style.overflow === "hidden";
}

export function OpenToWork() {
  const [dismissed, setDismissed] = useState(hasBeenSeen);
  const [delayElapsed, setDelayElapsed] = useState(false);
  const [locked, setLocked] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const dismiss = useCallback(() => {
    markSeen();
    setDismissed(true);
  }, []);

  useEffect(() => {
    if (dismissed) {
      return;
    }
    const timer = window.setTimeout(() => setDelayElapsed(true), SHOW_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [dismissed]);

  useEffect(() => {
    if (dismissed) {
      return;
    }
    const sync = () => setLocked(isPageLocked());
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });
    return () => observer.disconnect();
  }, [dismissed]);

  const visible = !dismissed && delayElapsed && !locked;
  const paused = hovered || focused;

  useEffect(() => {
    if (!visible || paused) {
      return;
    }
    const timer = window.setTimeout(dismiss, AUTO_HIDE_MS);
    return () => window.clearTimeout(timer);
  }, [visible, paused, dismiss]);

  return (
    <div className="open-to-work-region" role="status" aria-live="polite">
      {visible ? (
        <div
          className="open-to-work"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setFocused(false);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              dismiss();
            }
          }}
        >
          <button type="button" className="open-to-work-close" onClick={dismiss} aria-label="Dismiss notice">
            <X size={16} aria-hidden="true" />
          </button>
          <p className="open-to-work-title">Open to full-time roles</p>
          <p className="open-to-work-text">AI/ML · Generative AI · LLM Engineering · Software Engineering</p>
          <div className="open-to-work-actions">
            {emailLink ? (
              <a href={emailLink.href} className="btn btn-primary btn-link">
                <Mail size={14} aria-hidden="true" /> Email me
              </a>
            ) : null}
            <a href={expectedResumePath} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-link">
              View resume
            </a>
          </div>
        </div>
      ) : null}
    </div>
  );
}
