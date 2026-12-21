"use client";

import { useEffect } from "react";
import { HelpOutline } from "@mui/icons-material";
import { hasSeenTour, startProductTour, stopProductTour, type TourStep } from "./tourEngine";

type ProductTourProps = {
  storageKey: string;
  steps: TourStep[];
  autoStart?: boolean;
  delayMs?: number;
  popoverClass?: string;
  doneBtnText?: string;
  buttonLabel?: string;
  buttonClassName?: string;
  hideButton?: boolean;
};

export function ProductTour({
  storageKey,
  steps,
  autoStart = true,
  delayMs = 650,
  popoverClass,
  doneBtnText,
  buttonLabel = "How it works",
  buttonClassName,
  hideButton = false,
}: ProductTourProps) {
  const runTour = () => {
    void startProductTour({
      steps,
      storageKey,
      popoverClass,
      doneBtnText,
    });
  };

  useEffect(() => {
    if (!autoStart) return;
    if (window.location.pathname !== "/") return;

    const params = new URLSearchParams(window.location.search);
    const forceTour = params.has("tour");
    if (!forceTour && hasSeenTour(storageKey)) return;

    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (cancelled) return;
      runTour();
    }, delayMs);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      stopProductTour();
    };
  }, [autoStart, delayMs, storageKey]);

  if (hideButton) return null;

  return (
    <button
      type="button"
      onClick={runTour}
      aria-label={buttonLabel}
      className={
        buttonClassName ??
        "fixed bottom-6 left-6 z-[1100] flex cursor-pointer items-center gap-2 rounded-full border border-[#dfe1e5] bg-white px-4 py-2.5 text-sm font-semibold text-[#202124] shadow-md hover:bg-[#f8fafd]"
      }
    >
      <HelpOutline sx={{ fontSize: 18 }} />
      <span className="max-sm:hidden">{buttonLabel}</span>
    </button>
  );
}
