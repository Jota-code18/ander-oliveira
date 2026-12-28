import { Reveal } from "@/components/motion/reveal";
import { house } from "@/lib/content/home";
import { SectionHeading } from "./section-heading";

export function House() {
  return (
    <section
      id="a-casa"
      aria-labelledby="casa-titulo"
      className="scroll-mt-16 md:scroll-mt-20 bg-card py-16 md:py-24"
    >
      <Reveal className="mx-auto max-w-3xl px-5 md:px-8">
        <SectionHeading id="casa-titulo" eyebrow="A Casa">
          {house.title}
        </SectionHeading>
        <p className="mt-6 text-lg text-muted-foreground">{house.text}</p>
      </Reveal>
    </section>
  );
}
