"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Globe,
  Smartphone,
  Database,
  Workflow,
  Palette,
  TrendingUp,
  Layers,
  ArrowRight,
} from "lucide-react";
import { Container } from "@/components/ui/Container";

export function ConnectedDigitalEcosystem() {
  const [selectedNode, setSelectedNode] = useState<number>(0);

  const ECOSYSTEM_NODES = [
    {
      id: "web",
      name: "Business Website",
      category: "BUILD",
      icon: Globe,
      description: "A fast, clear website that explains your services well, works smoothly on mobile and sends inquiries straight to your team.",
      link: "/website-development",
      connectedTo: ["CRM", "Marketing", "SEO"],
    },
    {
      id: "crm",
      name: "Customer CRM",
      category: "BUILD",
      icon: Database,
      description: "Keep leads, follow-ups, client records and project history organized in one place so inquiries never slip through the cracks.",
      link: "/crm-development",
      connectedTo: ["Website", "ERP", "Automation"],
    },
    {
      id: "erp",
      name: "Operations ERP",
      category: "BUILD",
      icon: Layers,
      description: "Manage billing, stock, staff shifts, vendor records and daily summaries in one tailored system instead of scattered spreadsheets.",
      link: "/erp-development",
      connectedTo: ["CRM", "Mobile App"],
    },
    {
      id: "mobile",
      name: "Mobile Apps",
      category: "BUILD",
      icon: Smartphone,
      description: "Practical Android and iOS apps for customers, drivers, site supervisors or staff working away from a desk.",
      link: "/mobile-app-development",
      connectedTo: ["ERP", "CRM"],
    },
    {
      id: "ai",
      name: "AI & Automation",
      category: "BUILD",
      icon: Workflow,
      description: "Save hours each week by automating routine notifications, document reading, reminders and data updates between tools.",
      link: "/ai-automation",
      connectedTo: ["ERP", "Website", "CRM"],
    },
    {
      id: "branding",
      name: "Branding & Video",
      category: "CREATE",
      icon: Palette,
      description: "Clean visual identity, product graphics and short videos that present your company professionally everywhere customers see you.",
      link: "/branding",
      connectedTo: ["Website", "Marketing"],
    },
    {
      id: "marketing",
      name: "SEO & Digital Marketing",
      category: "GROW",
      icon: TrendingUp,
      description: "Steady search visibility, social presence and focused Google or Meta campaigns that bring relevant inquiries to your website.",
      link: "/digital-marketing",
      connectedTo: ["Website", "CRM"],
    },
  ];

  const current = ECOSYSTEM_NODES[selectedNode];

  return (
    <section className="py-24 bg-[#0B0B0F] text-white border-y border-white/10 overflow-hidden relative">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#FF5A00]/8 blur-[140px] pointer-events-none rounded-full"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="max-w-3xl mb-14 space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF5A00]" />
            <span className="text-xs font-mono font-bold tracking-widest text-[#FF5A00] uppercase">
              CONNECTED TOOLS
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            How every piece works together.
          </h2>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-normal">
            Your website brings in inquiries, your CRM tracks every conversation, your operations software keeps daily work organized and your marketing keeps the pipeline moving.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ECOSYSTEM_NODES.map((node, index) => {
              const Icon = node.icon;
              const isSelected = selectedNode === index;
              return (
                <button
                  type="button"
                  key={node.id}
                  onClick={() => setSelectedNode(index)}
                  className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-4 cursor-pointer ${
                    isSelected
                      ? "bg-white/[0.08] border-[#FF5A00] shadow-lg shadow-[#FF5A00]/10"
                      : "bg-white/[0.02] border-white/10 hover:border-white/25 hover:bg-white/[0.04]"
                  }`}
                >
                  <div
                    className={`p-2.5 rounded-xl shrink-0 ${
                      isSelected ? "bg-[#FF5A00] text-white" : "bg-white/5 text-stone-400"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#FF8A3D] uppercase tracking-wider block">
                      {node.category}
                    </span>
                    <span className="text-sm font-bold text-white block">
                      {node.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <span className="text-xs font-mono font-bold text-stone-400 uppercase">
                0{selectedNode + 1} / {current.category}
              </span>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                Connected
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-white">{current.name}</h3>
              <p className="text-sm text-stone-300 leading-relaxed">{current.description}</p>
            </div>

            <div className="space-y-2 pt-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-stone-400 block">
                Works smoothly with
              </span>
              <div className="flex flex-wrap gap-2">
                {current.connectedTo.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-stone-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <Link
                href={current.link}
                className="inline-flex items-center gap-2 text-xs font-bold text-[#FF8A3D] hover:text-white transition-colors"
              >
                <span>Learn more about {current.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
