import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

interface CtaBannerProps {
  headline?: string;
  subtext?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
  // Legacy / page-compatibility props:
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
  variant?: string;
  emblemPosition?: string;
  showMailIcon?: boolean;
}

export function CtaBanner({
  headline,
  subtext,
  primaryButtonText,
  primaryButtonHref,
  secondaryButtonText = "Get a free audit",
  secondaryButtonHref = "/contact?type=audit",
  title,
  subtitle,
  buttonText,
  buttonHref,
}: CtaBannerProps) {
  const finalHeadline = headline || title || "Ready to start your project?";
  const finalSubtext = subtext || subtitle || "Tell us what your business needs and we will reply with a clear plan.";
  const finalPrimaryText = primaryButtonText || buttonText || "Start your project";
  const finalPrimaryHref = primaryButtonHref || buttonHref || "/contact";

  return (
    <section className="relative overflow-hidden bg-[#FF5A00] py-20 lg:py-28 text-[#0B0B0F]">
      <Container className="relative z-10">
        <h2 className="v6-display max-w-4xl whitespace-pre-line text-[clamp(2.4rem,6.5vw,5.6rem)]">{finalHeadline}</h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#0B0B0F]/80">{finalSubtext}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href={finalPrimaryHref} className="inline-flex items-center rounded-full bg-[#0B0B0F] px-8 py-4 text-base font-bold text-white transition-colors hover:bg-white hover:text-[#0B0B0F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0B0F]">
            {finalPrimaryText}
          </Link>
          <Link href={secondaryButtonHref} className="text-base font-semibold underline decoration-2 underline-offset-8 hover:text-white">
            {secondaryButtonText}
          </Link>
        </div>
      </Container>
    </section>
  );
}
