"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { StudioButton } from "@/components/public-ui";

interface HeroTypewriterProps {
  onSequenceComplete?: () => void;
}

const STEP1_LINE1 = "We build digital products";
const STEP1_LINE2 = "that move businesses forward.";
const STEP2_TEXT =
  "We build websites, mobile apps and business software, and help companies grow through design, content and digital marketing.";

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function HeroTypewriter({ onSequenceComplete }: HeroTypewriterProps) {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  // Subtle non-blocking terminal cursor accent after first paint (never hides LCP text or shifts layout)
  const [cursorActive, setCursorActive] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) {
      onSequenceComplete?.();
      return;
    }

    const fadeTimer = setTimeout(() => {
      setCursorActive(false);
      onSequenceComplete?.();
    }, 2400);

    return () => clearTimeout(fadeTimer);
  }, [prefersReducedMotion, onSequenceComplete]);

  return (
    <div className="space-y-6 max-w-4xl mx-auto text-center flex flex-col items-center">
      {/* 1. MAIN HEADLINE — Immediately painted in SSR HTML for instant LCP & zero CLS */}
      <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[78px] font-extrabold tracking-tight leading-[1.12] sm:leading-[1.08] text-[#0B0B0F] max-w-4xl mx-auto text-center">
        <span className="block text-[#0B0B0F]">{STEP1_LINE1}</span>
        <span className="block text-[#FF5A00]">
          {STEP1_LINE2}
          {!prefersReducedMotion && (
            <span
              aria-hidden="true"
              className={`relative inline-block w-0 h-[0.82em] align-middle transition-opacity duration-500 ${
                cursorActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <span className="absolute left-1.5 top-0 w-[3px] h-full bg-[#FF5A00] rounded-full animate-pulse" />
            </span>
          )}
        </span>
      </h1>

      {/* 2. SUPPORTING PARAGRAPH — Immediately readable in SSR HTML */}
      <p className="text-lg sm:text-xl text-[#4B5563] max-w-2xl mx-auto text-center leading-relaxed font-normal">
        {STEP2_TEXT}
      </p>

      {/* 3. HERO CTA BUTTONS — Immediately visible & interactive on first paint */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <StudioButton href="/contact" size="lg" variant="primary">
          Start Your Project
        </StudioButton>
        <StudioButton href="/portfolio" size="lg" variant="secondary">
          Explore Our Work
        </StudioButton>
      </div>
    </div>
  );
}
