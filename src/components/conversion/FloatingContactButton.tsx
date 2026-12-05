"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { MessageSquare } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { SITE_CONFIG } from "@/lib/constants";

export function FloatingContactButton() {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const [footerInView, setFooterInView] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setPastHero(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Hide cleanly before overlapping the footer (which already includes direct WhatsApp & contact links)
  useEffect(() => {
    const footer = document.getElementById("site-footer") || document.querySelector("footer");
    if (!footer) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFooterInView(false);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        setFooterInView(entries[0]?.isIntersecting ?? false);
      },
      { rootMargin: "0px 0px 24px 0px", threshold: 0 }
    );
    io.observe(footer);
    return () => io.disconnect();
  }, [pathname]);

  const isVisible = pastHero && !footerInView;

  const handleClick = () => {
    trackEvent("whatsapp_click", { button_location: "floating_whatsapp_button" });
  };

  return (
    <div
      data-floating-whatsapp="true"
      className={`fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 transition-all duration-200 ease-out max-sm:[[data-cookie-banner=open]_&]:opacity-0 max-sm:[[data-cookie-banner=open]_&]:pointer-events-none ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
          : "opacity-0 translate-y-3 scale-95 pointer-events-none"
      }`}
      aria-hidden={!isVisible}
    >
      <a
        href={SITE_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={isVisible ? 0 : -1}
        data-analytics-tracked="true"
        onClick={handleClick}
        className="group flex items-center gap-2.5 bg-[#050708]/95 hover:bg-[#0b0d0e] border border-[#f36b21]/40 hover:border-[#f36b21] rounded-full py-2.5 px-4 shadow-[0_8px_30px_rgba(0,0,0,0.7),0_0_15px_rgba(243,107,33,0.25)] backdrop-blur-md cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03] active:scale-[0.97] focus:outline-none focus:ring-2 focus:ring-[#f36b21]"
        aria-label="Chat with KASH Technology on WhatsApp"
      >
        <div className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
          <MessageSquare className="w-3.5 h-3.5" />
        </div>
        <span className="font-sans font-bold text-xs text-white pr-1">
          <span className="hidden sm:inline">WhatsApp Chat</span>
          <span className="inline sm:hidden">WhatsApp</span>
        </span>
      </a>
    </div>
  );
}
