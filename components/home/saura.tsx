import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { saura } from "@/lib/content/home";
import garrafa from "@/public/images/garrafa-saura.webp";
import { SectionHeading } from "./section-heading";

export function Saura() {
  return (
    <section id="saura" aria-labelledby="saura-titulo" className="bg-card py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
        <Reveal className="mx-auto w-full max-w-[15rem] md:max-w-[17rem]">
          <figure className="overflow-hidden rounded-3xl bg-surface-ink shadow-lg">
            <Image
              src={garrafa}
              alt="Garrafa do Saurá Syrah, com cápsula vinho e o rótulo de dois pássaros sobre um ramo de videira."
              placeholder="blur"
              sizes="(min-width: 768px) 272px, 240px"
              className="h-auto w-full transition-transform duration-700 ease-out-soft hover:scale-[1.03]"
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
