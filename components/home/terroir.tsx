import { Reveal } from "@/components/motion/reveal";
import { terroirFacts } from "@/lib/content/home";
import { SectionHeading } from "./section-heading";

export function Terroir() {
  return (
    <section
      id="terroir"
      aria-labelledby="terroir-titulo"
      className="scroll-mt-16 md:scroll-mt-20 bg-secondary py-16 text-secondary-foreground md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="terroir-titulo" eyebrow="Terroir" tone="green">
          O Cerrado em números
        </SectionHeading>
        <dl className="mt-10 md:mt-14 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {terroirFacts.map((fact, index) => (
            <Reveal key={fact.label} delay={index * 0.08}>
              <div className="border-t border-gold/60 pt-6">
                <dt className="sr-only">{fact.label}</dt>
                <dd>
                  <span className="block font-serif text-5xl md:text-6xl">{fact.value}</span>
                  <span className="mt-2 block text-sm text-secondary-foreground/85">
                    {fact.label}
                  </span>
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
