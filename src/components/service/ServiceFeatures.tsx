import { Container } from "@/components/ui/Container";

export interface FeatureItem { title: string; text: string }

/**
 * What the service includes. Two layouts so service pages do not all read the same:
 * "ruled" is a sticky heading beside a ruled list, "split" is a two-column set of open paragraphs.
 */
export function ServiceFeatures({
  title,
  intro,
  items,
  layout = "ruled",
}: {
  title: string;
  intro?: string;
  items: FeatureItem[];
  layout?: "ruled" | "split";
}) {
  return (
    <section className="bg-white py-20 lg:py-28 text-[#0B0B0F] border-b border-[#E8E5E2]">
      <Container>
        {layout === "ruled" ? (
          <div className="grid lg:grid-cols-12 gap-x-12 gap-y-10">
            <div className="lg:col-span-4">
              <h2 className="v6-display text-[clamp(2rem,4vw,3.4rem)] lg:sticky lg:top-28">{title}</h2>
              {intro && <p className="mt-5 max-w-sm text-base leading-relaxed text-[#4B5563]">{intro}</p>}
            </div>
            <ul className="lg:col-span-8 border-t border-[#0B0B0F]/15">
              {items.map((f) => (
                <li key={f.title} className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-x-8 gap-y-2 border-b border-[#0B0B0F]/15 py-6">
                  <h3 className="v6-display text-xl sm:text-2xl">{f.title}</h3>
                  <p className="text-[15px] leading-relaxed text-[#4B5563]">{f.text}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            <div className="max-w-3xl">
              <h2 className="v6-display text-[clamp(2.2rem,5vw,4.2rem)]">{title}</h2>
              {intro && <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#4B5563]">{intro}</p>}
            </div>
            <ul className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
              {items.map((f, i) => (
                <li key={f.title} className={`border-l-2 border-[#FF5A00] pl-6 ${i % 2 === 1 ? "md:mt-14" : ""}`}>
                  <h3 className="v6-display text-2xl">{f.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-[#4B5563]">{f.text}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </Container>
    </section>
  );
}
