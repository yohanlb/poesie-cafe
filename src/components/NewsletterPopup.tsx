"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { XIcon } from "lucide-react";
import NewsletterForm from "@components/NewsletterForm";
import { cn } from "@components/lib/utils";

const STORAGE_KEY = "poesie-newsletter-dismissed";
const POPUP_DELAY_MS = 4000;
const EXCLUDED_PATH = "/newsletter";

function getStorageItem(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function setStorageItem(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // localStorage unavailable (private browsing, disabled storage, etc.)
  }
}

export default function NewsletterPopup() {
  return usePathname() === EXCLUDED_PATH ? null : <DelayedNewsletterPopup />;
}

function DelayedNewsletterPopup() {
  const [visible, setVisible] = useState(false);
  const popupRef = useRef<HTMLElement>(null);
  const popupHadFocus = useRef(false);
  const previousFocus = useRef<HTMLElement | null>(null);
  const restoreFocusOnClose = useRef(false);
  const successTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (successTimerRef.current) {
        clearTimeout(successTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (getStorageItem(STORAGE_KEY) === "true") {
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(true);
    }, POPUP_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  const close = useCallback(() => {
    const active = document.activeElement;
    const focusStillInPopup =
      active instanceof HTMLElement && popupRef.current?.contains(active);
    if (focusStillInPopup || restoreFocusOnClose.current) {
      previousFocus.current?.focus({ preventScroll: true });
    }
    restoreFocusOnClose.current = false;
    setVisible(false);
  }, []);

  const dismiss = useCallback(() => {
    setStorageItem(STORAGE_KEY, "true");
    close();
  }, [close]);

  useEffect(() => {
    const popup = popupRef.current;
    if (!visible || !popup) return;

    const protectFocus = () => {
      const target = document.activeElement;
      if (!(target instanceof HTMLElement) || target === document.body) return;

      popupHadFocus.current = popup.contains(target);
      if (popupHadFocus.current) return;

      previousFocus.current = target;
      if (!target.matches(":focus-visible")) return;

      const link = target.getBoundingClientRect();
      const panel = popup.getBoundingClientRect();
      if (
        link.right > panel.left &&
        link.left < panel.right &&
        link.bottom > panel.top &&
        link.top < panel.bottom
      ) {
        // Keep keyboard navigation unobstructed without saving a dismissal.
        setVisible(false);
      }
    };

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented) dismiss();
    }

    const frame = requestAnimationFrame(protectFocus);
    document.addEventListener("focusin", protectFocus);
    document.addEventListener("scroll", protectFocus, { capture: true, passive: true });
    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("focusin", protectFocus);
      document.removeEventListener("scroll", protectFocus, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [visible, dismiss]);

  const handleSuccess = useCallback(() => {
    setStorageItem(STORAGE_KEY, "true");
    restoreFocusOnClose.current = true;
    successTimerRef.current = window.setTimeout(close, 2000);
  }, [close]);

  if (!visible) {
    return null;
  }

  return (
    <section
      ref={popupRef}
      aria-label="Newsletter"
      className={cn(
        "fixed z-50 w-[min(100vw-2rem,24rem)] rounded-lg border border-white/20 bg-background p-5 text-white shadow-xl",
        "bottom-4 right-4 max-sm:left-4 max-sm:right-4 max-sm:w-auto",
        "motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-4 motion-safe:duration-300"
      )}
    >
      <button
        type="button"
        onClick={dismiss}
        aria-label="Fermer"
        className="absolute top-3 right-3 rounded-sm p-1 text-white/70 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
      >
        <XIcon className="size-5" />
      </button>

      <div className="pr-6">
        <NewsletterForm variant="compact" onSuccess={handleSuccess} />
      </div>
    </section>
  );
}
