import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { saura } from "@/lib/content/home";
import garrafa from "@/public/images/garrafa-saura.webp";
import { SectionHeading } from "./section-heading";

export function Saura() {
  return (
    <section
      id="saura"
      aria-labelledby="saura-titulo"
      className="scroll-mt-16 md:scroll-mt-20 bg-card py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-[auto_1fr] items-center justify-center gap-6 md:grid-cols-[auto_minmax(0,36rem)] px-5 sm:gap-10 md:gap-16 md:px-8">
        {/* A garrafa acompanha a altura da tela para a seção caber inteira (issue #36). */}
        <Reveal className="justify-self-center md:justify-self-end">
          <figure className="w-fit overflow-hidden rounded-2xl bg-surface-ink shadow-lg md:rounded-3xl">
            <Image
              src={garrafa}
              alt="Garrafa do Saurá Syrah, com cápsula vinho e o rótulo de dois pássaros sobre um ramo de videira."
              placeholder="blur"
              sizes="(min-width: 768px) 160px, 96px"
              className="h-[min(52svh,25rem)] w-auto transition-transform md:h-[min(58svh,36rem)] duration-700 ease-out-soft hover:scale-[1.03]"
            />
          </figure>
        </Reveal>
        <Reveal delay={0.1}>
          <SectionHeading id="saura-titulo" eyebrow="Nossos vinhos">
            {saura.title}
          </SectionHeading>
          <p className="mt-4 font-serif text-2xl text-wine">{saura.lead}</p>
          <p className="mt-6 max-w-prose text-muted-foreground">{saura.text}</p>
          <p className="mt-6 font-mono text-sm tracking-wide">{saura.price}</p>
          <Link
            href="/primeira-safra#clube"
            className={buttonVariants({ variant: "primary", size: "md", className: "mt-8" })}
          >
            Quero provar o Saurá
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
