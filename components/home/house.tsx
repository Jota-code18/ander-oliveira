import { Reveal } from "@/components/motion/reveal";
import { house } from "@/lib/content/home";
import { SectionHeading } from "./section-heading";

export function House() {
  return (
    <section id="a-casa" aria-labelledby="casa-titulo" className="bg-card py-24 md:py-32">
      <Reveal className="mx-auto max-w-3xl px-5 md:px-8">
        <SectionHeading id="casa-titulo" eyebrow="A Casa">
          {house.title}
        </SectionHeading>
        <p className="mt-6 text-lg text-muted-foreground">{house.text}</p>
      </Reveal>
    </section>
  );
}
