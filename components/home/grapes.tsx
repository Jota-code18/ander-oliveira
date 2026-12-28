import { Reveal } from "@/components/motion/reveal";
import { grapes } from "@/lib/content/home";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

export function Grapes() {
  return (
    <section aria-labelledby="castas-titulo" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="castas-titulo" eyebrow="No vinhedo">
          As castas
        </SectionHeading>
        <ul className="mt-10 md:mt-14 grid snap-x snap-mandatory auto-cols-[78%] grid-flow-col gap-4 overflow-x-auto pb-4 sm:auto-cols-[45%] md:grid-flow-row md:grid-cols-4 md:overflow-visible">
          {grapes.map((grape, index) => (
            <li key={grape.name} className="snap-start">
              <Reveal delay={index * 0.08} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-sm transition-[transform,box-shadow] duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-lg">
                  <div
                    className={cn(
                      "flex h-32 items-end p-5 font-serif text-4xl text-cream",
                      grape.tone,
                    )}
                  >
                    <span aria-hidden>{grape.symbol}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-2xl">{grape.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{grape.text}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
