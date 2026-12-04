"use client";

import React from "react";
import { Container } from "@/components/ui/Container";

export function EngineeringInfrastructure() {
  const STACK_ITEMS = [
    {
      title: "Next.js & React",
      desc: "Modern web applications and marketing sites that load quickly, work well on mobile and stay easy to update.",
      tag: "WEB",
    },
    {
      title: "PostgreSQL & Prisma",
      desc: "Structured relational databases built to keep financial records, orders and customer data accurate and organized.",
      tag: "DATABASE",
    },
    {
      title: "React Native & Expo",
      desc: "Clean Android and iOS mobile apps for customers, drivers, field supervisors and store teams.",
      tag: "MOBILE",
    },
    {
      title: "Node.js & NestJS APIs",
      desc: "Well-organized backend services and third-party integrations for payments, messaging and business tools.",
      tag: "BACKEND",
    },
    {
      title: "Docker & Cloud Hosting",
      desc: "Consistent server deployments with HTTPS security, monitoring and scheduled backups configured for each project.",
      tag: "HOSTING",
    },
    {
      title: "Permissions & Audit Logs",
      desc: "Clear role-based access so staff, managers and administrators see only the tools and records meant for them.",
      tag: "SECURITY",
    },
  ];

  return (
    <section className="py-24 bg-[#0B0B0F] text-white border-t border-white/10 overflow-hidden relative">
      <Container>
        <div className="max-w-3xl mb-14 space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF5A00]" />
            <span className="text-xs font-mono font-bold tracking-widest text-[#FF5A00] uppercase">
              MODERN TOOLS &amp; PRACTICES
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Built with dependable, widely supported technology.
          </h2>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-normal">
            We choose proven tools that are fast to build with, secure to run and easy for your team or future developers to maintain.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {STACK_ITEMS.map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2.5 hover:border-[#FF5A00]/40 transition-colors"
            >
              <span className="text-[10px] font-mono font-bold text-[#FF8A3D] bg-white/5 px-2.5 py-1 rounded">
                {item.tag}
              </span>
              <h3 className="text-base font-bold text-white pt-1">{item.title}</h3>
              <p className="text-sm text-stone-300 leading-relaxed font-normal">{item.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
