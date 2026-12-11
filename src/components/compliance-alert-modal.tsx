import { useEffect, useRef, useState } from "react";
import { ShieldAlert, X } from "lucide-react";
import { riskAlert } from "@/lib/content/company";

const DISMISS_KEY = "tachyon_risk_alert_dismissed";

export function ComplianceAlertModal() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Reads a browser-only API (sessionStorage), so this can only run after
    // mount — there is no synchronous alternative on the initial render.
    try {
      if (!sessionStorage.getItem(DISMISS_KEY)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setOpen(true);
      }
    } catch {
      // sessionStorage unavailable (private mode, etc.) — show the alert anyway.
      setOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") dismiss();
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          "button, a[href]",
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function dismiss() {
    setOpen(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // best-effort only
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 p-4 sm:items-center"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="risk-alert-title"
        aria-describedby="risk-alert-body"
        className="w-full max-w-lg rounded-2xl border border-border bg-background p-6 shadow-xl"
      >
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-foreground" aria-hidden="true" />
          <div className="flex-1">
            <h2 id="risk-alert-title" className="text-base font-semibold text-foreground">
              {riskAlert.title}
            </h2>
            <p id="risk-alert-body" className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {riskAlert.body}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={dismiss}
            aria-label="Dismiss"
            className="rounded-md p-1 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={dismiss}
            className="rounded-full border border-ivory bg-accent px-5 py-2 text-sm font-medium text-ivory hover:border-accent hover:bg-background hover:text-accent"
          >
            I understand
          </button>
        </div>
      </div>
    </div>
  );
}
