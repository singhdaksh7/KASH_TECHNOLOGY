import React from "react";
import { Award, Zap, Users, Headphones } from "lucide-react";
import { Container } from "@/components/ui/Container";

export interface Pillar {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const HOME_PILLARS: Pillar[] = [
  {
    title: "End-to-End Expertise",
    description: "Technology, creative and growth — all handled seamlessly by one unified team.",
    icon: Award,
  },
  {
    title: "Business-Focused Approach",
    description: "Solutions designed specifically for real, measurable commercial results.",
    icon: Zap,
  },
  {
    title: "Transparent & Collaborative",
    description: "Clear communication, regular milestone updates and complete operational visibility.",
    icon: Users,
  },
  {
    title: "Long-Term Support",
    description: "We don't just launch — we help you grow, scale and succeed continuously.",
    icon: Headphones,
  },
];

export const SERVICES_PILLARS: Pillar[] = HOME_PILLARS;
export const SOLUTIONS_PILLARS: Pillar[] = HOME_PILLARS;

interface WhyChooseUsProps {
  badge?: string;
  title?: string;
  subtitle?: string;
  pillars?: Pillar[];
}

export function WhyChooseUs({
  title = "Why teams choose KASH Technology",
  subtitle = "Everything needed to build, launch and grow online, from one team.",
  pillars = HOME_PILLARS,
}: WhyChooseUsProps) {
  return (
    <section className="py-20 lg:py-28 bg-[#FFF9F4] text-[#0B0B0F]">
      <Container>
        <div className="grid lg:grid-cols-12 gap-x-12 gap-y-10">
          <div className="lg:col-span-5">
            <h2 className="v6-display text-[clamp(2rem,4vw,3.4rem)]">{title}</h2>
            {subtitle && <p className="mt-5 max-w-sm text-base leading-relaxed text-[#4B5563]">{subtitle}</p>}
          </div>
          <dl className="lg:col-span-7 border-t border-[#0B0B0F]/15">
            {pillars.map((p) => (
              <div key={p.title} className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-x-8 gap-y-2 py-6 border-b border-[#0B0B0F]/15">
                <dt className="v6-display text-xl sm:text-2xl">{p.title}</dt>
                <dd className="text-[15px] leading-relaxed text-[#4B5563]">{p.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
