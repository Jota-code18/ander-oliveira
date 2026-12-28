import Link from "next/link";
import { SectionBackdrop } from "@/components/backdrop/section-backdrop";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { fotos } from "@/lib/content/fotos";
import { club } from "@/lib/content/home";
import { site } from "@/lib/site";
import { SectionHeading } from "./section-heading";

export function ClubCall() {
  return (
    <section
      aria-labelledby="clube-titulo"
      className="relative isolate overflow-hidden bg-surface-dark py-16 text-surface-dark-foreground md:py-24"
    >
      <SectionBackdrop photo={fotos.homeClube} veil="left" />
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
