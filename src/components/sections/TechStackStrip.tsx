import React from "react";
import { Container } from "@/components/ui/Container";

const TECH = ["React", "Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL", "Docker", "AWS", "Flutter", "Tailwind CSS", "Figma", "Google Analytics and Ads"];

export function TechStackStrip() {
  return (
    <section className="bg-[#0B0B0F] py-12 text-[#FFF9F4]" aria-label="Tools we work with">
      <Container>
        <p className="mb-5 text-sm text-[#FFF9F4]/60">Tools we work with</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {TECH.map((t) => (
            <li key={t} className="v6-display text-2xl sm:text-3xl text-[#FFF9F4]/90">{t}</li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
