"use client";

import React, { useState, useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import type { PublicShowcaseData } from "@/lib/cms/showcase";

interface Client {
  id: string;
  name: string;
  logoUrl?: string | null;
  country: string;
  countryCode: string;
  websiteUrl?: string | null;
  showInMarquee: boolean;
}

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

export function ClientLogoMarquee({ initialData }: { initialData?: PublicShowcaseData } = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [clients, setClients] = useState<Client[]>(() => initialData?.clients ?? []);
  const [loaded, setLoaded] = useState<boolean>(() => initialData !== undefined);
  const [isOffscreen, setIsOffscreen] = useState(false);
  const [settings, setSettings] = useState<{
    enabled: boolean;
    speed: number;
    heading: string;
    grayscale: boolean;
  }>(() => ({
    enabled: initialData?.settings?.marqueeEnabled ?? true,
    speed: initialData?.settings?.marqueeSpeed ?? 25,
    heading: initialData?.settings?.marqueeHeading || "Trusted by businesses we work with.",
    grayscale: initialData?.settings?.marqueeGrayscale ?? true,
  }));

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  // Only fetch client-side when initialData was not supplied from SSR
  useEffect(() => {
    if (initialData !== undefined) return;
    let alive = true;
    fetch("/api/public/showcase")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!alive || !data) return;
        setClients(Array.isArray(data.clients) ? data.clients : []);
        if (data.settings) {
          setSettings({
            enabled: data.settings.marqueeEnabled ?? true,
            speed: data.settings.marqueeSpeed ?? 25,
            heading: data.settings.marqueeHeading || "Trusted by businesses we work with.",
            grayscale: data.settings.marqueeGrayscale ?? true,
          });
        }
        setLoaded(true);
      })
      .catch(() => {
        if (alive) setLoaded(true);
      });
    return () => {
      alive = false;
    };
  }, [initialData]);

  // Pause CSS marquee when offscreen or browser tab is hidden
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    let intersecting = true;
    const sync = () => setIsOffscreen(!intersecting || document.hidden);
    const io = new IntersectionObserver(
      (entries) => {
        intersecting = entries[0]?.isIntersecting ?? true;
        sync();
      },
      { threshold: 0 }
    );
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [loaded]);

  // Never render unpublished or hardcoded fallback records
  if (!loaded || !settings.enabled || clients.length === 0) return null;

  // Repeat approved clients enough times for a continuous seamless loop
  const repeatedClients = [...clients, ...clients, ...clients, ...clients];
  const totalWidth = repeatedClients.length * 240;
  const loopDuration = Math.max(16, Math.round(totalWidth / (settings.speed * 2)));

  return (
    <div
      ref={wrapperRef}
      aria-label="Client company logos"
      className="pt-4 pb-14 sm:pb-20 bg-transparent overflow-hidden select-none relative z-10"
    >
      <Container className="mb-8">
        <div className="w-full text-center">
          <span className="text-xs font-mono font-bold tracking-widest text-[#FF5A00] uppercase block mb-1">
            CLIENTS &amp; PARTNERS
          </span>
          <h3 className="text-base sm:text-lg font-bold text-[#0B0B0F] tracking-tight">
            {settings.heading}
          </h3>
        </div>
      </Container>

      {/* Pure CSS mask-image edge fade blending naturally into shared hero gradient */}
      <div
        className="relative w-full overflow-hidden flex items-center"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        <div
          className={`flex items-center gap-8 sm:gap-14 shrink-0 ${
            !prefersReducedMotion ? "animate-ticker-marquee" : ""
          } hover:[animation-play-state:paused] ${
            isOffscreen ? "[animation-play-state:paused!important]" : ""
          }`}
          style={{
            animationDuration: `${loopDuration}s`,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
          }}
        >
          {repeatedClients.map((client, idx) => (
            <div
              key={`${client.id}-${idx}`}
              className="flex items-center justify-center shrink-0 h-14 sm:h-16 px-4 group transition-all"
            >
              {client.logoUrl ? (
                <div
                  className={`relative w-28 sm:w-36 h-10 transition-all duration-300 ${
                    settings.grayscale
                      ? "grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
                      : "opacity-80 group-hover:opacity-100"
                  }`}
                >
                  <Image
                    src={client.logoUrl}
                    alt={client.name}
                    fill
                    sizes="144px"
                    className="object-contain"
                  />
                </div>
              ) : (
                <div className="px-5 py-2.5 rounded-xl bg-white/60 backdrop-blur-xs border border-stone-200/60 shadow-2xs group-hover:border-[#FF5A00]/40 group-hover:bg-white/90 transition-all flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A00]" />
                  <span className="text-xs sm:text-sm font-bold text-[#0B0B0F] tracking-tight whitespace-nowrap group-hover:text-[#FF5A00] transition-colors">
                    {client.name}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
