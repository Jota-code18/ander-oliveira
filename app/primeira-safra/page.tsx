import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { SectionBackdrop } from "@/components/backdrop/section-backdrop";
import { ClubForm } from "@/components/clube/clube-form";
import { SectionHeading } from "@/components/home/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { buttonVariants } from "@/components/ui/button";
import { fotos } from "@/lib/content/fotos";
import { faq, steps } from "@/lib/content/primeira-safra";
import { breadcrumbJsonLd, launchEventJsonLd, openGraphFor } from "@/lib/seo";
import { site } from "@/lib/site";
import garrafa from "@/public/images/garrafa-saura.webp";

export const metadata: Metadata = {
  title: "Lançamento do vinho goiano: Primeira Safra",
  description:
    "Primeira safra da Ander & Oliveira, vinho goiano do Cerrado, em março de 2027. Entre no Clube de Fundadores: garrafas limitadas e sem mínimo de compra.",
  alternates: { canonical: "/primeira-safra" },
  openGraph: openGraphFor("/primeira-safra"),
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function PrimeiraSafraPage() {
  return (
    <>
      <JsonLd
        data={[
          faqJsonLd,
          breadcrumbJsonLd([
            { name: "Início", path: "/" },
            { name: "Primeira Safra", path: "/primeira-safra" },
          ]),
          launchEventJsonLd(),
        ]}
      />

      <section
        aria-labelledby="safra-titulo"
        className="relative isolate overflow-hidden bg-surface-dark pt-28 pb-16 text-surface-dark-foreground md:pt-36 md:pb-20"
      >
        <SectionBackdrop photo={fotos.safraAbertura} preload veil="left" />
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="font-mono text-xs tracking-[0.25em] text-gold uppercase">
            {site.launchLabel}
          </p>
          <h1
            id="safra-titulo"
            className="mt-4 max-w-3xl animate-in text-display duration-700 fade-in slide-in-from-bottom-6"
          >
            Primeira Safra, o lançamento do nosso vinho goiano
          </h1>
          <p className="mt-6 max-w-xl font-serif text-xl text-surface-dark-foreground/90 md:text-2xl">
            O lançamento do nosso vinho goiano é pequeno. Quem entra no Clube de Fundadores recebe o
            aviso antes e escolhe as garrafas primeiro, sem mínimo de compra.
          </p>
          <a href="#clube" className={buttonVariants({ className: "mt-10" })}>
            Entrar no Clube de Fundadores
          </a>
        </div>
      </section>

      <section aria-labelledby="vinhos-titulo" className="bg-card py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-[auto_1fr] items-center justify-center gap-6 md:grid-cols-[auto_minmax(0,36rem)] px-5 sm:gap-10 md:gap-16 md:px-8">
          <Reveal className="justify-self-center md:justify-self-end">
            <Image
              src={garrafa}
              alt="Garrafa do Saurá Syrah com cápsula vinho e o rótulo de dois pássaros sobre um ramo de videira."
              placeholder="blur"
              sizes="(min-width: 768px) 144px, 96px"
              className="h-[min(52svh,25rem)] w-auto rounded-2xl shadow-lg md:h-[min(62svh,34rem)]"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading id="vinhos-titulo" eyebrow="Os vinhos">
              Saurá, a primeira safra
            </SectionHeading>
            <p className="mt-6 max-w-prose text-lg text-muted-foreground">
              A primeira safra é do Saurá, nossa linha para a mesa de todo dia especial. Os rótulos
              e as castas desta safra são revelados no lançamento, primeiro para quem está no Clube.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="como-titulo" className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading id="como-titulo" eyebrow="Como funciona">
            Três passos
          </SectionHeading>
          <ol className="mt-8 grid gap-5 md:mt-12 md:gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.08} className="h-full border-t border-terra pt-4 md:pt-6">
                  <p className="font-mono text-sm text-terra-ink">0{index + 1}</p>
                  <h3 className="mt-2 text-2xl">{step.title}</h3>
                  <p className="mt-2 text-muted-foreground">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="clube"
        aria-labelledby="clube-form-titulo"
        className="relative isolate scroll-mt-16 overflow-hidden bg-surface-dark py-6 text-surface-dark-foreground sm:py-10 md:scroll-mt-20 md:py-14"
      >
        <SectionBackdrop photo={fotos.safraClube} veil="left" />
        <div className="mx-auto grid max-w-6xl items-center gap-4 px-5 md:grid-cols-2 md:gap-12 md:px-8">
          <div>
            <SectionHeading id="clube-form-titulo" eyebrow="Inscrição" tone="dark">
              Clube de Fundadores
            </SectionHeading>
            {/* No celular o texto repete o topo da página; sai para o formulário caber na tela. */}
            <p className="mt-6 hidden max-w-md font-serif text-xl text-surface-dark-foreground/90 md:block">
              A primeira safra é pequena. Garrafas limitadas, sem mínimo de compra. Quem está no
              Clube recebe o aviso antes.
            </p>
          </div>
          <ClubForm />
        </div>
      </section>

      <section aria-labelledby="faq-titulo" className="bg-background py-12 md:py-14">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <SectionHeading id="faq-titulo" eyebrow="Dúvidas">
            Perguntas frequentes
          </SectionHeading>
          <div className="mt-6 divide-y divide-border border-y border-border md:mt-8">
            {faq.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl">
                  {item.q}
                  <Plus
                    aria-hidden
                    className="size-5 shrink-0 text-terra-ink transition-transform duration-300 ease-out-soft group-open:rotate-45"
                  />
                </summary>
                <p className="mt-3 text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
