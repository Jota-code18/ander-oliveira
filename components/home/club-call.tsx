import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { club } from "@/lib/content/home";
import { site } from "@/lib/site";
import { SectionHeading } from "./section-heading";

export function ClubCall() {
  return (
    <section
      aria-labelledby="clube-titulo"
      className="bg-surface-dark py-24 text-surface-dark-foreground md:py-32"
    >
      <Reveal className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="clube-titulo"
          eyebrow={`Primeira Safra · ${site.launchLabel}`}
          tone="dark"
        >
          {club.title}
        </SectionHeading>
        <p className="mt-6 max-w-xl font-serif text-xl text-surface-dark-foreground/90">
          {club.text}
        </p>
        <Link
          href="/primeira-safra#clube"
          className="mt-10 inline-block rounded-md bg-gold px-6 py-4 font-semibold text-charcoal"
        >
          Entrar no Clube de Fundadores
        </Link>
      </Reveal>
    </section>
  );
}
