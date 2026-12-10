const STEPS = [
  { title: "Listen", desc: "We learn how your team works, what slows you down and what the project has to achieve." },
  { title: "Plan and design", desc: "Screens, flows and milestones are laid out first, so you know what gets built before it is built." },
  { title: "Build and review", desc: "Work arrives in stages on a private preview link. You see progress, not promises." },
  { title: "Launch", desc: "We test on desktop and mobile, set up hosting, backups and security, and walk your team through it." },
  { title: "Support", desc: "We stay on for updates, SEO and content, so the product keeps earning its place." },
];

export function ProcessLine() {
  return (
    <section className="bg-white py-20 lg:py-28 border-y border-[#E8E5E2]" aria-labelledby="process-heading">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <h2 id="process-heading" className="v6-display max-w-3xl text-[clamp(2.2rem,4.6vw,4rem)]">
          From first call to launch, in five steps.
        </h2>
        <ol className="relative mt-14 lg:mt-20 grid gap-10 lg:grid-cols-5 lg:gap-8">
          <span aria-hidden="true" className="v6-rule-draw hidden lg:block absolute left-0 right-0 top-[7px] h-px bg-[#0B0B0F]" />
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative pl-8 lg:pl-0 lg:pt-10">
              <span aria-hidden="true" className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full bg-[#FF5A00] lg:top-0" />
              <span aria-hidden="true" className="absolute left-[6px] top-6 bottom-[-2.5rem] w-px bg-[#0B0B0F]/20 lg:hidden last:hidden" />
              <p className="text-sm text-[#4B5563]">Step {i + 1}</p>
              <h3 className="v6-display mt-1 text-2xl">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4B5563]">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
