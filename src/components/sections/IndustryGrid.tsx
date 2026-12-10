import React from "react";
import { Container } from "@/components/ui/Container";

const INDUSTRIES = [
  ["Healthcare", "Clinic websites, patient enquiries and digital records."],
  ["Real estate", "CRM and property workflows."],
  ["Education", "School ERP and online learning platforms."],
  ["Retail", "Online stores, billing and inventory tools."],
  ["Finance", "Software for financial records and workflows."],
] as const;

export function IndustryGrid() {
  return (
    <section className="bg-[#0B0B0F] py-20 lg:py-28 text-[#FFF9F4]">
      <Container>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <h2 className="v6-display lg:col-span-4 text-[clamp(2rem,4vw,3.4rem)]">Industries we work with</h2>
          <ul className="lg:col-span-8 border-t border-white/15">
            {INDUSTRIES.map(([name, line]) => (
              <li key={name} className="grid gap-x-8 gap-y-1 border-b border-white/15 py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
                <span className="v6-display text-2xl">{name}</span>
                <span className="text-base leading-relaxed text-[#FFF9F4]/65">{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
