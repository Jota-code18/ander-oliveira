import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { saura } from "@/lib/content/home";
import rotulo from "@/public/images/rotulo-saura-syrah.webp";
import { SectionHeading } from "./section-heading";

export function Saura() {
  return (
    <section id="saura" aria-labelledby="saura-titulo" className="bg-card py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
        <Reveal className="mx-auto w-full max-w-xs md:max-w-sm">
          <Image
            src={rotulo}
            alt="Rótulo do Saurá Syrah: dois pássaros sobre um ramo de videira e uma gravura de vinhedo."
            placeholder="blur"
            sizes="(min-width: 768px) 384px, 320px"
            className="h-auto w-full shadow-md"
          />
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
            className="mt-8 inline-block rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground"
          >
            Quero provar o Saurá
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
