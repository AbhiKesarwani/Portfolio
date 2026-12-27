import { ArrowRight, Briefcase, Download, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { availability } from "../../data/availability";
import { expectedResumePath, resumeDownloadName } from "../../data/navigation";
import { useOpportunityPrompt } from "../../hooks/useOpportunityPrompt";

// Matches the popup-out animation in global.css.
const EXIT_MS = 180;

export function OpportunityPopup() {
  const { open, dismiss } = useOpportunityPrompt(availability.enabled);
  const [closing, setClosing] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const goToContactRef = useRef(false);
  const exitTimer = useRef(0);
  const pressedBackdrop = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) {
      return;
    }
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    if (!dialog.open) {
      dialog.showModal();
    }
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(exitTimer.current);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Runs once the dialog has left the screen.
  const finish = () => {
    window.clearTimeout(exitTimer.current);
    dialogRef.current?.close();
    document.body.style.overflow = "";
    dismiss();

    if (!goToContactRef.current) {
      const previous = returnFocusRef.current;
      if (previous && previous !== document.body && previous.isConnected) {
        previous.focus({ preventScroll: true });
      }
      return;
    }

    const contact = document.querySelector<HTMLElement>(availability.action.href);
    if (!contact) {
      return;
    }
    if (window.location.hash === availability.action.href) {
      contact.scrollIntoView();
    } else {
      window.location.hash = availability.action.href;
    }
    // Move keyboard and screen reader users along with the page.
    contact.setAttribute("tabindex", "-1");
    contact.focus({ preventScroll: true });
  };

  const close = (goToContact = false) => {
    if (closing) {
      return;
    }
    goToContactRef.current = goToContact;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    setClosing(true);
    exitTimer.current = window.setTimeout(finish, EXIT_MS);
  };

  // Keep Tab inside the dialog instead of moving on to the browser toolbar.
  const trapFocus = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") {
      return;
    }
    const focusable = event.currentTarget.querySelectorAll<HTMLElement>("button, a[href]");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const onBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (pressedBackdrop.current && event.target === event.currentTarget) {
      close();
    }
  };

  if (!open) {
    return null;
  }

  const { popup } = availability;

  return (
    <dialog
      ref={dialogRef}
      className="opportunity-popup"
      data-closing={closing ? "" : undefined}
      aria-labelledby="opportunity-popup-title"
      aria-describedby="opportunity-popup-description"
      // Browsers may close a dialog themselves on a repeated Escape.
      onClose={() => dismiss()}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onKeyDown={trapFocus}
      onMouseDown={(event) => {
        pressedBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={onBackdropClick}
    >
      <div className="opportunity-popup-panel">
        <button type="button" className="opportunity-popup-close" onClick={() => close()} aria-label="Close">
          <X size={18} aria-hidden="true" />
        </button>

        <span className="opportunity-popup-icon" aria-hidden="true">
          <Briefcase size={24} />
        </span>
        <p className="opportunity-popup-status">{availability.status}</p>
        <h2 id="opportunity-popup-title">{popup.heading}</h2>
        <p id="opportunity-popup-description" className="opportunity-popup-description">
          {availability.message}
        </p>
        <ul className="opportunity-popup-roles" aria-label="Areas of interest">
          {popup.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>

        <div className="opportunity-popup-actions">
          <a
            href={availability.action.href}
            className="btn btn-primary"
            onClick={(event) => {
              event.preventDefault();
              close(true);
            }}
          >
            {popup.connectLabel} <ArrowRight size={14} aria-hidden="true" />
          </a>
          {/* Same file and download name as the hero and navbar buttons. */}
          <a
            href={expectedResumePath}
            download={resumeDownloadName}
            className="btn btn-secondary"
            aria-label="Download resume PDF"
            onClick={() => close()}
          >
            {popup.resumeLabel} <Download size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </dialog>
  );
}
