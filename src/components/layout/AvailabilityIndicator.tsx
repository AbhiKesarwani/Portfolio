import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import { availability } from "../../data/availability";

export function AvailabilityIndicator() {
  const [expanded, setExpanded] = useState(false);
  const rootRef = useRef<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!expanded) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }
      // Return focus to the toggle only if it was inside the indicator.
      if (rootRef.current?.contains(document.activeElement)) {
        toggleRef.current?.focus({ preventScroll: true });
      }
      setExpanded(false);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setExpanded(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [expanded]);

  // Tabbing away closes the panel so it never stays over the content.
  const onBlur = (event: FocusEvent<HTMLElement>) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      setExpanded(false);
    }
  };

  if (!availability.enabled) {
    return null;
  }

  return (
    <aside ref={rootRef} className="availability" aria-label="Availability" onBlur={onBlur}>
      <button
        ref={toggleRef}
        type="button"
        className="availability-toggle"
        aria-expanded={expanded}
        aria-controls="availability-panel"
        onClick={() => setExpanded((value) => !value)}
      >
        <span className="availability-dot" aria-hidden="true" />
        {availability.shortLabel}
      </button>

      <div id="availability-panel" className="availability-panel" hidden={!expanded}>
        <p className="availability-title">{availability.status}</p>
        <p className="availability-message">{availability.message}</p>
        <a href={availability.action.href} className="btn btn-primary" onClick={() => setExpanded(false)}>
          {availability.action.label} <ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
