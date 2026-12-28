import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { club } from "@/lib/content/home";
import { site } from "@/lib/site";
import { SectionHeading } from "./section-heading";

export function ClubCall() {
  return (
    <section
      aria-labelledby="clube-titulo"
      className="bg-surface-dark py-16 text-surface-dark-foreground md:py-24"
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
        <Link href="/primeira-safra#clube" className={buttonVariants({ className: "mt-10" })}>
          Entrar no Clube de Fundadores
        </Link>
      </Reveal>
    </section>
  );
}
