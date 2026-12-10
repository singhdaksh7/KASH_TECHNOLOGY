import React from "react";
import { Container } from "@/components/ui/Container";

export interface ProcessStep {
  number?: string;
  title: string;
  description: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export const HOME_STEPS: ProcessStep[] = [
  { number: "01", title: "Understand your business", description: "We learn how your team works, what slows you down and what the project has to achieve." },
  { number: "02", title: "Plan and design", description: "Screens, flows and milestones are laid out first, so you know what gets built before it is built." },
  { number: "03", title: "Build and review", description: "Work arrives in stages on a private preview link, so you see progress as it happens." },
  { number: "04", title: "Launch and support", description: "We test on desktop and mobile, set up hosting and backups, and stay available after launch." },
];
export const SERVICES_STEPS: ProcessStep[] = HOME_STEPS;
export const ABOUT_STEPS: ProcessStep[] = HOME_STEPS;

interface ProcessStepsProps {
  badge?: string;
  title?: string;
  subtitle?: string;
  steps?: ProcessStep[];
  variant?: "dark" | "ivory";
}

/** A real sequence, so the steps are numbered and joined by one rule. */
export function ProcessSteps({
  title = "How the work goes",
  subtitle,
  steps = HOME_STEPS,
  variant = "ivory",
}: ProcessStepsProps) {
  const dark = variant === "dark";
  return (
    <section className={`py-20 lg:py-28 ${dark ? "bg-[#0B0B0F] text-[#FFF9F4]" : "bg-white text-[#0B0B0F] border-y border-[#E8E5E2]"}`}>
      <Container>
        <div className="grid lg:grid-cols-12 gap-x-12 gap-y-10">
          <div className="lg:col-span-4">
            <h2 className="v6-display text-[clamp(2rem,4vw,3.4rem)] lg:sticky lg:top-28">{title}</h2>
            {subtitle && <p className={`mt-5 max-w-sm text-base leading-relaxed ${dark ? "text-[#FFF9F4]/65" : "text-[#4B5563]"}`}>{subtitle}</p>}
          </div>
          <ol className="lg:col-span-8">
            {steps.map((s, i) => (
              <li key={s.title} className={`grid grid-cols-[3.2rem_1fr] sm:grid-cols-[5rem_1fr] gap-x-4 py-7 border-t ${dark ? "border-white/15" : "border-[#0B0B0F]/15"} last:border-b`}>
                <span className="v6-display text-3xl sm:text-4xl text-[#FF5A00]">{s.number ?? String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="v6-display text-2xl sm:text-3xl">{s.title}</h3>
                  <p className={`mt-2 max-w-xl text-base leading-relaxed ${dark ? "text-[#FFF9F4]/65" : "text-[#4B5563]"}`}>{s.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
