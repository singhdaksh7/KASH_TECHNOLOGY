"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { trackEvent } from "@/lib/analytics";

// Three.js is only requested once the section is near the viewport.
const TechnologyStack3D = dynamic(
  () => import("./technology-stack/TechnologyStack3D").then((mod) => mod.TechnologyStack3D),
  { ssr: false, loading: () => null }
);

interface Stage {
  id: string;
  name: string;
  title: string;
  description: string;
}

const STAGES: Stage[] = [
  {
    id: "development",
    name: "Custom development",
    title: "Built around your business.",
    description:
      "We build websites, applications and business software around how your company actually works. You own the software and have the freedom to grow it.",
  },
  {
    id: "connected",
    name: "Connected systems",
    title: "Everything works together.",
    description:
      "Connect your applications, teams and business data so information moves smoothly across your entire operation.",
  },
  {
    id: "workflows",
    name: "Business workflows",
    title: "Less manual work. More control.",
    description:
      "Turn repetitive tasks into connected digital workflows that make everyday operations easier to manage.",
  },
  {
    id: "automation",
    name: "Intelligent automation",
    title: "Make technology do the repetitive work.",
    description:
      "Use intelligent automation where it makes sense, helping your team spend less time on routine tasks and more time on important work.",
  },
  {
    id: "infrastructure",
    name: "Infrastructure",
    title: "Ready for your next stage of growth.",
    description:
      "We build, deploy and maintain software with security, reliability and future growth in mind.",
  },
];

const LAST = STAGES.length - 1;

/* ---------- environment hooks (no setState-in-effect) ---------- */
function mq(query: string) {
  return {
    subscribe(cb: () => void) {
      if (typeof window === "undefined") return () => {};
      const m = window.matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    get() {
      return typeof window !== "undefined" && window.matchMedia(query).matches;
    },
  };
}
const reduced = mq("(prefers-reduced-motion: reduce)");
const desktop = mq("(min-width: 1024px)");

function useMedia(m: ReturnType<typeof mq>, server: boolean) {
  return useSyncExternalStore(m.subscribe, m.get, () => server);
}

/** Phones run the live 3D scene unless they report few CPU cores or data-saver mode. */
function canRunMobile3D() {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return false;
  if ((nav.hardwareConcurrency ?? 4) < 4) return false;
  if ((nav.deviceMemory ?? 4) < 2) return false;
  return true;
}
const noopSubscribe = () => () => {};

/* ---------- shared pieces ---------- */
const POSTER_MASK = "[mask-image:radial-gradient(ellipse_at_center,#000_60%,transparent_88%)]";

function Poster({ index, className = "" }: { index: number; className?: string }) {
  return (
    <div className={`relative ${POSTER_MASK} ${className}`}>
      <Image src={`/images/technology-stack/journey-${index + 1}.webp`} alt="" fill sizes="(min-width:1024px) 62vw, 100vw" className="object-contain" />
    </div>
  );
}

function CtaLink({ tabIndex }: { tabIndex?: number }) {
  return (
    <Link
      href="/contact"
      tabIndex={tabIndex}
      className="inline-flex items-center rounded-full bg-[#FF5A00] px-8 py-4 text-base font-bold text-[#0B0B0F] transition-colors hover:bg-[#FF8A3D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8A3D]"
    >
      Discuss your project
    </Link>
  );
}

export function TechnologyStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const fillRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const progressRef = useRef({ stageProgress: 0, overallProgress: 0 });
  const activeRef = useRef(0);
  const completedRef = useRef(false);

  const [active, setActive] = useState(0);
  const [mount3D, setMount3D] = useState(false);
  const [ready, setReady] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [safeLeft, setSafeLeft] = useState(0);

  const prefersReduced = useMedia(reduced, false);
  const isDesktop = useMedia(desktop, true);
  const mobile3D = useSyncExternalStore(noopSubscribe, canRunMobile3D, () => false);
  const live3D = !prefersReduced && (isDesktop || mobile3D);

  // Viewport-gated lazy loading: Three.js is never fetched during the initial homepage load.
  useEffect(() => {
    if (!live3D || mount3D) return;
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMount3D(true);
          io.disconnect();
        }
      },
      { rootMargin: isDesktop ? "350px 0px" : "180px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [live3D, mount3D, isDesktop]);

  // Scroll progress (passive listener + rAF, no per-frame React renders).
  useEffect(() => {
    if (prefersReduced) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      let overall = 0;
      if (isDesktop) {
        const el = trackRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        overall = Math.min(Math.max(-rect.top / Math.max(rect.height - window.innerHeight, 1), 0), 1);
      } else {
        const el = listRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const pinBottom = pinRef.current?.getBoundingClientRect().bottom ?? window.innerHeight * 0.55;
        const ref = pinBottom + window.innerHeight * 0.2;
        overall = Math.min(Math.max((ref - rect.top) / Math.max(rect.height, 1), 0), 1);
      }
      const raw = overall * STAGES.length;
      const idx = Math.min(Math.floor(raw), LAST);
      const sub = Math.min(Math.max(raw - idx, 0), 1);
      progressRef.current.overallProgress = overall;
      progressRef.current.stageProgress = sub;
      for (let i = 0; i < STAGES.length; i++) {
        const f = fillRefs.current[i];
        if (f) f.style.transform = `scaleX(${i < idx ? 1 : i === idx ? Math.max(sub, 0.08) : 0})`;
      }
      if (idx !== activeRef.current) {
        activeRef.current = idx;
        setActive(idx);
      }
      if (idx === LAST && sub > 0.5 && !completedRef.current) {
        completedRef.current = true;
        trackEvent("technology_stack_complete", { stages_viewed: 5, interaction_mode: "scroll" });
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [prefersReduced, isDesktop]);

  // Keep the 3D scene clear of the text column: measure where the copy ends and frame the scene to its right.
  useEffect(() => {
    if (!isDesktop || prefersReduced) return;
    const text = textRef.current;
    const stage = stageRef.current;
    if (!text || !stage) return;
    const measure = () => {
      const gap = 56;
      setSafeLeft(Math.max(0, Math.round(text.getBoundingClientRect().right - stage.getBoundingClientRect().left + gap)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(text);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [isDesktop, prefersReduced]);

  const onReady = useCallback(() => setReady(true), []);

  const jumpTo = (i: number) => {
    if (isDesktop) {
      const el = trackRef.current;
      if (!el) return;
      const scrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
      const top = window.scrollY + el.getBoundingClientRect().top + (scrollable * (i + 0.5)) / STAGES.length;
      window.scrollTo({ top, behavior: "smooth" });
    } else {
      const el = listRef.current;
      if (!el) return;
      const articleH = el.offsetHeight / STAGES.length;
      const pinBottom = pinRef.current?.getBoundingClientRect().bottom ?? window.innerHeight * 0.55;
      const top = window.scrollY + el.getBoundingClientRect().top + articleH * (i + 0.5) - (pinBottom + window.innerHeight * 0.2);
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const indicator = (
    <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-5">
      <div role="group" aria-label="Choose a stage" className="flex items-center gap-2">
        {STAGES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => jumpTo(i)}
            aria-label={s.name}
            aria-current={i === active ? "step" : undefined}
            className="group flex h-8 w-9 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8A3D] sm:w-12"
          >
            <span className="relative block h-[2px] w-full overflow-hidden bg-[#FFF9F4]/20">
              <span
                ref={(el) => {
                  fillRefs.current[i] = el;
                }}
                className="absolute inset-0 origin-left bg-[#FF5A00]"
                style={{ transform: `scaleX(${i < active ? 1 : i === active ? 0.08 : 0})` }}
              />
            </span>
          </button>
        ))}
      </div>
      <span className="text-sm text-[#FFF9F4]/70" aria-live="polite">{STAGES[active].name}</span>
    </div>
  );

  const stageCopy = (s: Stage, i: number, current: boolean) => (
    <div
      key={s.id}
      aria-hidden={!current}
      inert={!current}
      className={`col-start-1 row-start-1 transition-[opacity,transform] ease-out ${current ? "translate-y-0 opacity-100 duration-500 delay-200" : "pointer-events-none translate-y-4 opacity-0 duration-200"}`}
    >
      <h3 className="v6-display text-[clamp(2.3rem,3.8vw,3.7rem)]">{s.title}</h3>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-[#FFF9F4]/70">{s.description}</p>
      {i === LAST && (
        <div className="mt-10">
          <CtaLink tabIndex={current ? 0 : -1} />
        </div>
      )}
    </div>
  );

  return (
    <section ref={sectionRef} aria-labelledby="journey-title" className="relative bg-[#0B0B0F] text-[#FFF9F4]">
      {/* Opening: one headline, one sentence. */}
      <div className="pt-24 pb-10 lg:pt-36 lg:pb-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2 id="journey-title" className="v6-display text-[clamp(2.8rem,7.4vw,7rem)] lg:col-span-9">
              From idea to working software.
            </h2>
            <p className="max-w-sm text-lg leading-relaxed text-[#FFF9F4]/65 lg:col-span-3 lg:pb-3">
              Here&apos;s how we turn business requirements into software that works.
            </p>
          </div>
        </Container>
      </div>

      {prefersReduced ? (
        /* Reduced motion: five still compositions, no pinning, no WebGL. */
        <Container>
          <ol className="space-y-16 pb-24 lg:space-y-24">
            {STAGES.map((s, i) => (
              <li key={s.id} className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h3 className="v6-display text-[clamp(2rem,3.6vw,3.4rem)]">{s.title}</h3>
                  <p className="mt-5 max-w-md text-lg leading-relaxed text-[#FFF9F4]/70">{s.description}</p>
                  {i === LAST && <div className="mt-8"><CtaLink /></div>}
                </div>
                <Poster index={i} className="aspect-[840/640] lg:col-span-7" />
              </li>
            ))}
          </ol>
        </Container>
      ) : isDesktop ? (
        <div ref={trackRef} className="relative" style={{ height: "420vh" }}>
          <div className="sticky top-0 h-screen overflow-hidden pt-[73px]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-[70%] bg-[radial-gradient(ellipse_at_60%_50%,rgba(255,90,0,0.12),transparent_62%)]" />
            {/* The stage: poster first, live WebGL on top once it is ready. */}
            <div ref={stageRef} className="absolute inset-0">
              <Poster
                index={active}
                className={`absolute inset-y-[12%] right-0 w-[62%] transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}
              />
              {live3D && mount3D && (
                <TechnologyStack3D
                  activeStage={active}
                  stageProgress={0}
                  overallProgress={0}
                  progressRef={progressRef}
                  prefersReducedMotion={false}
                  safeLeftPx={safeLeft}
                  onReady={onReady}
                />
              )}
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-[52%] bg-gradient-to-r from-[#0B0B0F] via-[#0B0B0F]/80 to-transparent" />
            <Container className="relative z-10 flex h-full flex-col justify-center pb-24">
              <div ref={textRef} className="grid max-w-[24rem] xl:max-w-[30rem]">{STAGES.map((s, i) => stageCopy(s, i, i === active))}</div>
            </Container>
            <div className="absolute inset-x-0 bottom-10 z-10">
              <Container>{indicator}</Container>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative pb-20">
          {/* Phone and tablet: the scene stays pinned while the five short stages scroll beneath it. */}
          <div ref={pinRef} className="sticky top-[64px] z-10 bg-[#0B0B0F]">
            <div className="relative h-[min(46svh,28rem)] w-full">
              <Poster index={active} className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`} />
              {live3D && mount3D && (
                <TechnologyStack3D
                  activeStage={active}
                  stageProgress={0}
                  overallProgress={0}
                  progressRef={progressRef}
                  prefersReducedMotion={false}
                  onReady={onReady}
                />
              )}
            </div>
            <Container className="pb-4">{indicator}</Container>
          </div>
          <div ref={listRef}>
            {STAGES.map((s, i) => (
              <article key={s.id} className="flex min-h-[40svh] items-center py-8">
                <Container>
                  <h3 className="v6-display text-[clamp(2.1rem,9vw,3.2rem)]">{s.title}</h3>
                  <p className="mt-5 max-w-md text-lg leading-relaxed text-[#FFF9F4]/70">{s.description}</p>
                  {i === LAST && <div className="mt-8"><CtaLink /></div>}
                </Container>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
