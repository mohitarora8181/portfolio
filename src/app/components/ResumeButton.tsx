"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Description } from "@mui/icons-material";

type ThemeVariant = "light" | "sepia" | "dark";

type ResumeButtonProps = {
  href: string;
  theme?: ThemeVariant;
  delayMs?: number;
};

type WipeOrigin = {
  x: number;
  y: number;
  radius: number;
};

const wipePalettes: Record<
  ThemeVariant,
  {
    fill: string;
    edge: string;
    ring: string;
    halo: string;
    button: string;
  }
> = {
  light: {
    fill: "radial-gradient(circle, rgba(211,227,253,0.16) 0%, rgba(66,133,244,0.22) 62%, rgba(26,115,232,0.42) 100%)",
    edge: "rgba(26, 115, 232, 0.72)",
    ring: "0 0 0 2px rgba(66, 133, 244, 0.65), 0 0 42px rgba(66, 133, 244, 0.45)",
    halo: "conic-gradient(from 0deg, #4285f4, #34a853, #fbbc04, #ea4335, #4285f4)",
    button:
      "bg-[#d3e3fd] text-[#0b316f] shadow-[0_8px_28px_rgba(26,115,232,0.28)] hover:bg-[#c2d7fb]",
  },
  sepia: {
    fill: "radial-gradient(circle, rgba(255,248,231,0.18) 0%, rgba(197,139,59,0.24) 62%, rgba(154,100,34,0.42) 100%)",
    edge: "rgba(180, 118, 38, 0.72)",
    ring: "0 0 0 2px rgba(197, 139, 59, 0.68), 0 0 42px rgba(197, 139, 59, 0.4)",
    halo: "conic-gradient(from 0deg, #c58b3b, #e0a95b, #8c5a2b, #d3a054, #c58b3b)",
    button:
      "bg-[#d3e3fd] text-[#0b316f] shadow-[0_8px_28px_rgba(138,90,32,0.26)] hover:bg-[#c2d7fb]",
  },
  dark: {
    fill: "radial-gradient(circle, rgba(138,180,248,0.12) 0%, rgba(66,133,244,0.22) 60%, rgba(138,180,248,0.46) 100%)",
    edge: "rgba(138, 180, 248, 0.8)",
    ring: "0 0 0 2px rgba(138, 180, 248, 0.75), 0 0 48px rgba(66, 133, 244, 0.52)",
    halo: "conic-gradient(from 0deg, #8ab4f8, #4285f4, #81c995, #fdd663, #8ab4f8)",
    button:
      "bg-[#d3e3fd] text-[#0b316f] shadow-[0_8px_32px_rgba(138,180,248,0.34)] hover:bg-[#c2d7fb]",
  },
};

export function ResumeButton({
  href,
  theme = "light",
  delayMs = 650,
}: ResumeButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<"waiting" | "wiping" | "idle">("waiting");
  const [origin, setOrigin] = useState<WipeOrigin | null>(null);
  const palette = wipePalettes[theme];

  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase("idle");
      return;
    }

    const startTimer = window.setTimeout(() => {
      const rect = buttonRef.current?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 88;
      const y = rect ? rect.top + rect.height / 2 : window.innerHeight - 44;
      const radius =
        Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        ) + 64;

      setOrigin({ x, y, radius });
      setPhase("wiping");
    }, delayMs);

    const endTimer = window.setTimeout(() => {
      setPhase("idle");
    }, delayMs + 1600);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(endTimer);
    };
  }, [delayMs, prefersReducedMotion]);

  const isRevealed = phase !== "waiting";

  return (
    <>
      <AnimatePresence>
        {phase === "wiping" && origin && (
          <motion.div
            key="resume-circular-wipe"
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[1090] overflow-hidden"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {/* Full-page circular wipe fill */}
            <motion.div
              className="absolute inset-0"
              style={{ background: palette.fill }}
              initial={{
                clipPath: `circle(0px at ${origin.x}px ${origin.y}px)`,
                opacity: 1,
              }}
              animate={{
                clipPath: `circle(${origin.radius}px at ${origin.x}px ${origin.y}px)`,
                opacity: [1, 0.92, 0],
              }}
              transition={{
                clipPath: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 1.25, times: [0, 0.58, 1], ease: "easeOut" },
              }}
            />

            {/* Primary crisp expanding wipe ring */}
            <motion.div
              className="absolute rounded-full"
              style={{
                left: origin.x,
                top: origin.y,
                border: `2px solid ${palette.edge}`,
                boxShadow: palette.ring,
                transform: "translate(-50%, -50%)",
              }}
              initial={{ width: 0, height: 0, opacity: 0.95 }}
              animate={{
                width: origin.radius * 2,
                height: origin.radius * 2,
                opacity: [0.95, 0.72, 0],
              }}
              transition={{
                duration: 1.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            />

            {/* Secondary trailing shockwave ring */}
            <motion.div
              className="absolute rounded-full"
              style={{
                left: origin.x,
                top: origin.y,
                border: `1.5px solid ${palette.edge}`,
                transform: "translate(-50%, -50%)",
              }}
              initial={{ width: 0, height: 0, opacity: 0 }}
              animate={{
                width: origin.radius * 1.65,
                height: origin.radius * 1.65,
                opacity: [0, 0.6, 0],
              }}
              transition={{
                delay: 0.14,
                duration: 1.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed bottom-6 right-6 z-[1100] max-sm:bottom-6 max-sm:right-4">
        {/* Local pulse halo around the button */}
        <AnimatePresence>
          {phase === "wiping" && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-full blur-[6px]"
              style={{ background: palette.halo }}
              initial={{ opacity: 0, scale: 0.6, rotate: 0 }}
              animate={{ opacity: [0, 0.9, 0], scale: [0.6, 1.28, 1.45], rotate: 180 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.15, ease: "easeOut" }}
            />
          )}
        </AnimatePresence>

        {/* Subtle idle attention ring after reveal */}
        {phase === "idle" && !prefersReducedMotion && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{ border: `2px solid ${palette.edge}` }}
            animate={{ scale: [1, 1.22, 1.22], opacity: [0.45, 0, 0] }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              repeatDelay: 2.4,
              ease: "easeOut",
            }}
          />
        )}

        <motion.a
          ref={buttonRef}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          data-tour="home-resume"
          initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.35 }}
          animate={
            isRevealed
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.35 }
          }
          transition={{
            type: "spring",
            stiffness: 320,
            damping: 20,
            mass: 0.85,
          }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className={`relative flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors max-sm:px-4 max-sm:py-2.5 max-sm:text-xs ${palette.button}`}
        >
          <Description sx={{ fontSize: 18 }} />
          <span>View Resume</span>
        </motion.a>
      </div>
    </>
  );
}
