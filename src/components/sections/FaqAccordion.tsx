import React from "react";
import { Container } from "@/components/ui/Container";

export interface FaqItem {
  question: string;
  answer: string;
}

export const SERVICES_FAQS: FaqItem[] = [
  {
    question: "How do you ensure project quality?",
    answer: "We enforce strict testing, clean code architectures, agile review cycles, and dedicated QA verification before every production launch.",
  },
  {
    question: "Can you work with our existing team?",
    answer: "Yes. We integrate seamlessly with your internal developers, designers, or marketing teams to accelerate execution.",
  },
  {
    question: "What is your typical project timeline?",
    answer: "Websites and MVPs generally take 2 to 4 weeks, while complex software and custom ERPs range between 6 to 12 weeks.",
  },
  {
    question: "What information do you need to start?",
    answer: "A high-level overview of your business goals, target audience and key requirements. We will help scope the project together.",
  },
  {
    question: "Do you provide post-launch support?",
    answer: "Yes, we offer ongoing maintenance, server monitoring, security updates and growth iterations after launch.",
  },
  {
    question: "How do you handle project pricing?",
    answer: "We offer transparent milestone-based pricing and clear deliverables with zero hidden costs.",
  },
];

interface FaqAccordionProps {
  variant?: "ivory" | "dark";
  faqs?: FaqItem[];
  title?: string;
  badge?: string;
  columns?: 1 | 2;
}

/** Native details/summary: readable without JavaScript, every answer stays in the page. */
export function FaqAccordion({
  faqs = SERVICES_FAQS,
  title = "Questions we often hear",
}: FaqAccordionProps) {
  return (
    <section className="bg-[#FFF9F4] py-20 lg:py-28 text-[#0B0B0F]">
      <Container>
        <div className="grid lg:grid-cols-12 gap-x-12 gap-y-10">
          <h2 className="v6-display lg:col-span-4 text-[clamp(2rem,4vw,3.4rem)]">{title}</h2>
          <div className="lg:col-span-8 border-t border-[#0B0B0F]/15">
            {faqs.map((faq) => (
              <details key={faq.question} className="group border-b border-[#0B0B0F]/15">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-lg sm:text-xl font-semibold leading-snug outline-none focus-visible:bg-[#FF5A00]/10 [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <span aria-hidden="true" className="mt-1 text-2xl leading-none text-[#FF5A00] transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="pb-7 pr-10 max-w-2xl text-base leading-relaxed text-[#4B5563]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
