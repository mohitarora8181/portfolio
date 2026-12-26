"use client";

import type { Config, DriveStep } from "driver.js";
import "driver.js/dist/driver.css";

export type TourStep = DriveStep;

type TourOptions = {
  steps: TourStep[];
  storageKey: string;
  popoverClass?: string;
  doneBtnText?: string;
};

let activeTour: { destroy: () => void } | null = null;
let startToken = 0;

export const stopProductTour = () => {
  startToken += 1;
  const tour = activeTour;
  activeTour = null;
  tour?.destroy();
};

export const hasSeenTour = (storageKey: string) => {
  try {
    return window.localStorage.getItem(storageKey) === "1";
  } catch {
    return false;
  }
};

export const markTourSeen = (storageKey: string) => {
  try {
    window.localStorage.setItem(storageKey, "1");
  } catch {
    // Ignore storage failures; the tour can still run.
  }
};

export const startProductTour = async ({
  steps,
  storageKey,
  popoverClass,
  doneBtnText = "Got it",
}: TourOptions) => {
  if (typeof window === "undefined" || !steps.length) return;
  if (window.location.pathname !== "/") return;

  const resolvedPopoverClass =
    popoverClass ??
    (document.documentElement.dataset.theme === "dark"
      ? "portfolio-tour-dark"
      : "portfolio-tour");

  const token = ++startToken;
  const { driver } = await import("driver.js");
  if (token !== startToken) return;

  activeTour?.destroy();

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const config: Config = {
    showProgress: true,
    animate: !reducedMotion,
    smoothScroll: true,
    allowClose: true,
    overlayOpacity: 0.68,
    stagePadding: 10,
    stageRadius: 14,
    popoverClass: resolvedPopoverClass,
    nextBtnText: "Next",
    prevBtnText: "Back",
    doneBtnText,
    progressText: "{{current}} / {{total}}",
    skipMissingElement: true,
    waitForElement: 2500,
    steps,
    onDestroyed: () => {
      markTourSeen(storageKey);
      activeTour = null;
    },
  };

  const tour = driver(config);
  activeTour = tour;
  tour.drive();
};
