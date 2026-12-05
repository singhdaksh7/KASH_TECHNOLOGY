"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { Container } from "@/components/ui/Container";
import {
  Code2,
  Layers,
  Workflow,
  Bot,
  ShieldCheck,
  ChevronRight,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { ARCHITECTURE_CONFIGS } from "./technology-stack/architecture-config";
import { trackEvent } from "@/lib/analytics";

const TechnologyStack3D = dynamic(
  () =>
    import("./technology-stack/TechnologyStack3D").then(
      (mod) => mod.TechnologyStack3D
    ),
  {
    ssr: false,
    loading: () => null,
  }
);

export interface StageData {
  id: string;
  badge: string;
  eyebrow: string;
  title: string;
  description: string;
  subDescription?: string;
  icon: React.ComponentType<{ className?: string }>;
  highlights: string[];
}

const STAGES: StageData[] = [
  {
    id: "engineering",
    badge: "01 // CUSTOM SOFTWARE",
    eyebrow: "Software Engineering",
    title: "Software built around your business.",
    description:
      "Every business works differently. We build websites, applications and custom software around the way your team actually operates.",
    subDescription:
      "You get clean, maintainable software that your company owns, built without locking you into rigid agency templates.",
    icon: Code2,
    highlights: [
      "Fast websites and customer portals",
      "Custom web and mobile applications",
      "Clean, well-structured databases",
      "Full source code ownership",
    ],
  },
  {
    id: "connected",
    badge: "02 // CONNECTED SYSTEMS",
    eyebrow: "System Integration",
    title: "Everything works together.",
    description:
      "Connect your website, CRM, ERP and other business tools so your team spends less time transferring information between systems.",
    subDescription:
      "When orders, leads, billing and inventory stay in sync, everyone works from the same up-to-date information.",
    icon: Layers,
    highlights: [
      "Website, CRM and ERP connected in one flow",
      "Less manual copying between spreadsheets",
      "Reliable third-party API integrations",
      "Clear data across every department",
    ],
  },
  {
    id: "workflow",
    badge: "03 // BUSINESS WORKFLOWS",
    eyebrow: "Operational Tools",
    title: "Make everyday work simpler.",
    description:
      "From approvals and inventory to billing and reporting, we build software that reduces repetitive work and helps your team stay organized.",
    subDescription:
      "Each role sees only what it needs, with clear approval steps and records that are easy to review.",
    icon: Workflow,
    highlights: [
      "Custom approval and billing flows",
      "Role-based access for every team member",
      "Clear activity history and reports",
      "Tools built to fit daily operations",
    ],
  },
  {
    id: "ai",
    badge: "04 // AI & AUTOMATION",
    eyebrow: "Practical Automation",
    title: "Let technology handle the repetitive work.",
    description:
      "We use automation and AI where they make sense, helping businesses save time, organize information and improve everyday processes.",
    subDescription:
      "From reading documents and organizing inquiries to summarizing reports, we focus on practical tools that genuinely help your team.",
    icon: Bot,
    highlights: [
      "Automated follow-ups and routine tasks",
      "Document reading and data organization",
      "Helpful search and reporting over your data",
      "Practical automation without extra complexity",
    ],
  },
  {
    id: "infra",
    badge: "05 // HOSTING & INFRASTRUCTURE",
    eyebrow: "Security & Growth",
    title: "Reliable software. Ready to grow.",
    description:
      "We build and deploy software with security, backups, monitoring and future growth in mind.",
    subDescription:
      "Your application runs in a well-organized server setup with clear deployment steps and room to add new features as your business expands.",
    icon: ShieldCheck,
    highlights: [
      "Containerized, organized server setup",
      "Scheduled database backups and monitoring",
      "HTTPS encryption and access protection",
      "Built to expand as your team grows",
    ],
  },
];

function subscribeToReducedMotion(callback: () => void) {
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

function subscribeToDesktop(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mediaQuery = window.matchMedia("(min-width: 1024px)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getDesktopSnapshot() {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(min-width: 1024px)").matches;
}

function getDesktopServerSnapshot() {
  return true;
}

export function TechnologyStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const copyColRef = useRef<HTMLDivElement>(null);
  const pillFillRefs = useRef<Array<HTMLDivElement | null>>([]);
  const progressRef = useRef({ stageProgress: 0, overallProgress: 0 });
  const activeStageRef = useRef(0);
  const completedTrackedRef = useRef(false);

  const [activeStage, setActiveStage] = useState(0);
  const [mobileActiveStage, setMobileActiveStage] = useState(0);
  const [shouldMount3D, setShouldMount3D] = useState(false);
  const [is3DReady, setIs3DReady] = useState(false);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const isDesktop = useSyncExternalStore(
    subscribeToDesktop,
    getDesktopSnapshot,
    getDesktopServerSnapshot
  );

  // Viewport-gated lazy loading: NEVER download Three.js during initial homepage load
  useEffect(() => {
    if (prefersReducedMotion || shouldMount3D) return;
    const section = sectionRef.current;
    if (!section) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldMount3D(true);
          io.disconnect();
        }
      },
      { rootMargin: isDesktop ? "350px 0px" : "180px 0px" }
    );
    io.observe(section);
    return () => io.disconnect();
  }, [prefersReducedMotion, shouldMount3D, isDesktop]);

  // Lightweight passive scroll listener + rAF (zero per-frame React re-renders)
  useEffect(() => {
    if (prefersReducedMotion || !isDesktop) return;
    const el = containerRef.current;
    if (!el) return;

    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(rect.height - window.innerHeight, 1);
      const latest = Math.min(Math.max(-rect.top / scrollable, 0), 1);

      const rawStage = latest * 5;
      const stageIdx = Math.min(Math.floor(rawStage), 4);
      const subProgress = Math.min(Math.max(rawStage - stageIdx, 0), 1);

      progressRef.current.overallProgress = latest;
      progressRef.current.stageProgress = subProgress;

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${Math.min(latest * 100, 100)}%`;
      }
      if (copyColRef.current) {
        copyColRef.current.style.transform = `translate3d(0, ${(subProgress - 0.5) * -10}px, 0)`;
      }
      for (let i = 0; i < STAGES.length; i++) {
        const fill = pillFillRefs.current[i];
        if (!fill) continue;
        const pct = i < stageIdx ? 100 : i === stageIdx ? Math.max(subProgress * 100, 12) : 0;
        fill.style.width = `${pct}%`;
      }

      if (stageIdx !== activeStageRef.current) {
        activeStageRef.current = stageIdx;
        setActiveStage(stageIdx);
      }

      if (stageIdx === 4 && !completedTrackedRef.current) {
        completedTrackedRef.current = true;
        trackEvent("technology_stack_complete", {
          stages_viewed: 5,
          interaction_mode: "scroll",
        });
      }
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [prefersReducedMotion, isDesktop]);

  const handle3DReady = useCallback(() => {
    setIs3DReady(true);
  }, []);

  const currentStage = STAGES[activeStage];
  const desktopPreview = ARCHITECTURE_CONFIGS[activeStage] || ARCHITECTURE_CONFIGS[0];
  const mobilePreview = ARCHITECTURE_CONFIGS[mobileActiveStage] || ARCHITECTURE_CONFIGS[0];

  return (
    <section
      ref={sectionRef}
      aria-label="The KASH Technology Stack"
      className="relative bg-[#07070B] text-white border-t border-white/10"
    >
      {/* Subtle Ambient Glow (lightweight radial gradient, zero GPU blur filter cost) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute top-1/4 left-1/2 w-[900px] h-[680px] transition-transform duration-500 ease-out"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255, 90, 0, 0.12) 0%, rgba(255, 138, 61, 0.05) 42%, transparent 72%)",
            transform: `translate3d(-50%, ${(activeStage - 2) * 36}px, 0)`,
          }}
        />
      </div>

      {prefersReducedMotion ? (
        <div className="py-20">
          <Container>
            <div className="max-w-3xl mb-14 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF5A00]" />
                <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A00] font-bold">
                  THE KASH TECHNOLOGY STACK
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Software built around your business.
              </h2>
              <p className="text-stone-300 text-base leading-relaxed">
                Custom software, connected tools, practical workflows, helpful automation and reliable hosting designed around how your company operates.
              </p>
            </div>

            <div className="space-y-12">
              {STAGES.map((stage, idx) => {
                const fallbackImg = ARCHITECTURE_CONFIGS[idx] || ARCHITECTURE_CONFIGS[0];
                return (
                  <div
                    key={stage.id}
                    className="p-8 rounded-3xl bg-[#0E0E16] border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                  >
                    <div className="lg:col-span-6 space-y-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-mono font-bold text-[#FF5A00]">
                        <span>{stage.badge}</span>
                        <span>&bull;</span>
                        <span className="text-stone-300 font-normal">{stage.eyebrow}</span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                        {stage.title}
                      </h3>
                      <p className="text-sm text-stone-300 leading-relaxed">
                        {stage.description}
                      </p>
                      {stage.subDescription && (
                        <p className="text-xs text-stone-400 leading-relaxed">
                          {stage.subDescription}
                        </p>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                        {stage.highlights.map((h) => (
                          <div key={h} className="flex items-center gap-2 text-xs text-stone-300">
                            <ChevronRight className="w-3.5 h-3.5 text-[#FF5A00] shrink-0" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-6 relative aspect-[1672/941] rounded-2xl bg-[#07070B] border border-white/10 overflow-hidden shadow-2xl">
                      <Image
                        src={fallbackImg.imageWebp}
                        alt={stage.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Container>
        </div>
      ) : (
        <>
          {/* DESKTOP LAYOUT: Scroll-driven 3D sticky showcase */}
          <div
            ref={containerRef}
            className="hidden lg:block relative"
            style={{ height: "360vh" }}
          >
            <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center">
              {/* Continuous scroll progress bar directly beneath fixed navbar */}
              <div className="absolute top-[65px] left-0 right-0 h-[2.5px] bg-white/10 z-30 pointer-events-none">
                <div
                  ref={progressBarRef}
                  className="h-full bg-gradient-to-r from-[#FF5A00] via-[#FF8A3D] to-[#FFA726] shadow-[0_0_10px_#FF5A00]"
                  style={{ width: "0%" }}
                />
              </div>

              <Container className="relative z-10 w-full py-8">
                {/* Top Header Bar */}
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A00] shadow-[0_0_10px_#FF5A00]" />
                    <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A00] font-bold">
                      THE KASH TECHNOLOGY STACK
                    </span>
                    <span className="text-stone-500 font-mono text-xs">&bull;</span>
                    <span className="text-stone-300 text-xs">
                      How We Build Modern Business Software
                    </span>
                  </div>

                  {/* Stage Counter & Clickable Progress Pills */}
                  <div className="flex items-center gap-4">
                    <div className="font-mono text-xs text-white/90 bg-white/5 border border-white/10 px-3 py-1 rounded-full flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-[#FF5A00]" />
                      <span className="text-[#FF5A00] font-bold">0{activeStage + 1}</span>
                      <span className="text-white/40">/</span>
                      <span className="text-white/60">05</span>
                    </div>

                    <div
                      className="flex items-center gap-2"
                      role="group"
                      aria-label="Technology Stack stage navigation"
                    >
                      {STAGES.map((st, idx) => {
                        const isCurrent = idx === activeStage;
                        const isPast = idx < activeStage;
                        const initialFill = isPast ? 100 : isCurrent ? 12 : 0;

                        return (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() => {
                              if (!containerRef.current) return;
                              const rect = containerRef.current.getBoundingClientRect();
                              const scrollTop = window.scrollY || document.documentElement.scrollTop;
                              const scrollable = Math.max(rect.height - window.innerHeight, 1);
                              const targetY = scrollTop + rect.top + (scrollable * (idx + 0.15)) / 5;
                              window.scrollTo({ top: targetY, behavior: "smooth" });
                            }}
                            aria-label={`Jump to stage ${idx + 1}: ${st.title}`}
                            className={`h-2 rounded-full overflow-hidden transition-all duration-300 relative cursor-pointer ${
                              isCurrent ? "w-14 bg-white/15 ring-1 ring-[#FF5A00]/50" : "w-6 bg-white/10 hover:bg-white/25"
                            }`}
                          >
                            <div
                              ref={(el) => {
                                pillFillRefs.current[idx] = el;
                              }}
                              className="h-full bg-gradient-to-r from-[#FF5A00] to-[#FF8A3D] rounded-full"
                              style={{ width: `${initialFill}%` }}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Main Split Grid */}
                <div className="grid grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Left Copy Column */}
                  <div
                    ref={copyColRef}
                    className="col-span-5 space-y-5 will-change-transform"
                  >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs font-mono font-bold text-[#FF5A00]">
                      <span>{currentStage.badge}</span>
                    </div>

                    <div className="min-h-[116px] flex items-center">
                      <h2
                        key={currentStage.id + "-title"}
                        className="text-4xl xl:text-[44px] font-extrabold tracking-tight text-white leading-[1.12] transition-all duration-500 ease-out"
                      >
                        {currentStage.title}
                      </h2>
                    </div>

                    <div className="min-h-[120px] space-y-3">
                      <p
                        key={currentStage.id + "-desc"}
                        className="text-base text-stone-200 leading-relaxed font-normal"
                      >
                        {currentStage.description}
                      </p>

                      {currentStage.subDescription && (
                        <p className="text-sm text-stone-400 leading-relaxed font-normal">
                          {currentStage.subDescription}
                        </p>
                      )}
                    </div>

                    {/* Key Points */}
                    <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {currentStage.highlights.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-xs text-stone-200"
                        >
                          <ChevronRight className="w-3.5 h-3.5 text-[#FF5A00] shrink-0" />
                          <span className="leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Action Link */}
                    <div className="pt-4 flex items-center gap-4">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FF5A00] to-[#FF8A3D] text-white text-xs font-bold hover:brightness-110 transition-all shadow-lg"
                      >
                        <span>Discuss Your Project</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <span className="text-xs text-stone-400 font-mono">
                        {`Step ${activeStage + 1} of 5`} &bull; Scroll to explore
                      </span>
                    </div>
                  </div>

                  {/* Right Real-Time 3D WebGL Canvas (lazily mounted when near viewport) */}
                  <div className="col-span-7 relative w-full aspect-[1672/941] rounded-3xl bg-[#07070B] border border-white/10 shadow-2xl overflow-hidden">
                    {/* Instant static WebP poster before WebGL canvas initializes */}
                    <div
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        is3DReady ? "opacity-0 pointer-events-none" : "opacity-100"
                      }`}
                    >
                      <Image
                        src={desktopPreview.imageWebp}
                        alt={currentStage.title}
                        fill
                        sizes="(max-width: 1280px) 58vw, 720px"
                        className="object-cover"
                      />
                    </div>
                    {isDesktop && shouldMount3D && (
                      <TechnologyStack3D
                        activeStage={activeStage}
                        stageProgress={0}
                        overallProgress={0}
                        progressRef={progressRef}
                        prefersReducedMotion={prefersReducedMotion}
                        onReady={handle3DReady}
                      />
                    )}
                  </div>
                </div>
              </Container>
            </div>
          </div>

          {/* MOBILE & TABLET LAYOUT (< 1024px) */}
          <div className="block lg:hidden py-16">
            <Container>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FF5A00]" />
                  <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A00] font-bold">
                    THE KASH TECHNOLOGY STACK
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                  Software built around how your business works.
                </h2>
                <p className="text-sm text-stone-300 leading-relaxed">
                  Explore how we combine custom software, connected systems, practical workflows, automation and reliable hosting.
                </p>
              </div>

              {/* Mobile Stage Tabs */}
              <div
                className="flex gap-2 overflow-x-auto pb-4 scrollbar-none mb-6"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {STAGES.map((st, i) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setMobileActiveStage(i)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                      mobileActiveStage === i
                        ? "bg-[#FF5A00] text-white border-[#FF5A00] shadow-md"
                        : "bg-white/5 text-stone-300 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    0{i + 1}. {st.eyebrow}
                  </button>
                ))}
              </div>

              {/* Active Mobile Stage Card */}
              <div className="rounded-3xl bg-[#0E0E14] border border-white/10 p-6 space-y-6">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/10 text-xs font-mono text-[#FF5A00]">
                    <span>{STAGES[mobileActiveStage].badge}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    {STAGES[mobileActiveStage].title}
                  </h3>
                  <p className="text-sm text-stone-300 leading-relaxed">
                    {STAGES[mobileActiveStage].description}
                  </p>
                </div>

                {/* Mobile 3D Scene (lazily mounted when near viewport, crisp WebP poster immediately) */}
                <div className="relative w-full aspect-[1672/941] rounded-2xl bg-[#07070B] border border-white/10 overflow-hidden shadow-xl">
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      is3DReady ? "opacity-0 pointer-events-none" : "opacity-100"
                    }`}
                  >
                    <Image
                      src={mobilePreview.imageWebp}
                      alt={STAGES[mobileActiveStage].title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="object-cover"
                    />
                  </div>
                  {!isDesktop && shouldMount3D && (
                    <TechnologyStack3D
                      activeStage={mobileActiveStage}
                      stageProgress={0.65}
                      overallProgress={(mobileActiveStage + 0.5) / 5}
                      prefersReducedMotion={prefersReducedMotion}
                      onReady={handle3DReady}
                    />
                  )}
                </div>

                <div className="space-y-2 pt-2 border-t border-white/10">
                  {STAGES[mobileActiveStage].highlights.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-stone-300">
                      <ChevronRight className="w-3.5 h-3.5 text-[#FF5A00] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FF5A00] to-[#FF8A3D] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </Container>
          </div>
        </>
      )}
    </section>
  );
}
