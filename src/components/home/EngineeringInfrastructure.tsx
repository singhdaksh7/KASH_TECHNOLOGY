import React from "react";
import { Container } from "@/components/ui/Container";

const PARTS = [
  {
    word: "Build",
    text: "We write the software ourselves, in modern web tools such as Next.js and React, with a PostgreSQL database behind it. Every project is split into small deliverables you can check as we go, on a private preview link.",
    note: "Web, mobile and backend, one team",
  },
  {
    word: "Launch",
    text: "Before go-live we test on desktop and phone, then set up hosting, HTTPS and backups. Your company owns the code and the assets.",
    note: "Hosting, security basics, backups",
  },
  {
    word: "Look after",
    text: "After launch we fix issues, apply updates and add features. Where a system has staff logins, each person sees only what their role allows.",
    note: "Updates, fixes and growth",
  },
];

export function EngineeringInfrastructure() {
  return (
    <section className="relative overflow-hidden bg-[#0B0B0F] py-20 lg:py-28 text-[#FFF9F4]" aria-labelledby="engineering-heading">
      <div aria-hidden="true" className="pointer-events-none absolute right-[-10rem] top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full border-[70px] border-[#FF5A00]/10" />
      <Container className="relative">
        <h2 id="engineering-heading" className="v6-display max-w-4xl text-[clamp(2.3rem,5vw,4.5rem)]">
          How we build, launch and look after your software.
        </h2>
        <ol className="mt-16 grid gap-px bg-white/15 lg:grid-cols-3">
          {PARTS.map((p) => (
            <li key={p.word} className="bg-[#0B0B0F] pt-8 pb-10 lg:pr-10 lg:first:pl-0 lg:not-first:pl-10">
              <p className="v6-display text-[clamp(2.6rem,5vw,4.4rem)] text-[#FF5A00]">{p.word}</p>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-[#FFF9F4]/80">{p.text}</p>
              <p className="mt-5 text-sm text-[#FFF9F4]/50">{p.note}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
