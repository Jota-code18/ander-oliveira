import type { Metadata } from "next";
import { SectionBackdrop } from "@/components/backdrop/section-backdrop";
import { ComercialForm } from "@/components/comercial/comercial-form";
import { SectionHeading } from "@/components/home/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { buttonVariants } from "@/components/ui/button";
import { fotos } from "@/lib/content/fotos";
import { breadcrumbJsonLd, openGraphFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Vinho goiano para restaurantes",
  description:
    "Vinho goiano para restaurantes, bares e empórios de Goiânia e outras cidades: peça o Saurá para a sua carta de vinhos.",
  alternates: { canonical: "/para-restaurantes" },
  openGraph: openGraphFor("/para-restaurantes"),
};

const passos = [
  {
    titulo: "Você conta sobre a casa",
    texto: "Nome, cidade e como é a carta hoje. Leva um minuto.",
  },
  {
    titulo: "Conversamos pelo WhatsApp",
    texto: "Falamos do Saurá, das quantidades da primeira safra e de como entregar.",
  },
  {
    titulo: "Combinamos a entrega",
    texto: "Quantidades e condições ficam acertadas antes do lançamento, em março de 2027.",
  },
] as const;

export default function ParaRestaurantesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Início", path: "/" },
            { name: "Para restaurantes", path: "/para-restaurantes" },
          ]),
        ]}
      />

      <section
        aria-labelledby="restaurantes-titulo"
        className="relative isolate overflow-hidden bg-surface-dark pt-28 pb-16 text-surface-dark-foreground md:pt-36 md:pb-20"
      >
        <SectionBackdrop photo={fotos.restaurantes} preload veil="left" />
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="font-mono text-xs tracking-[0.25em] text-gold uppercase">
            Restaurantes, bares e empórios
          </p>
          <h1
            id="restaurantes-titulo"
            className="mt-4 max-w-3xl animate-in text-display duration-700 fade-in slide-in-from-bottom-6"
          >
            Vinho goiano para restaurantes
          </h1>
          <p className="mt-6 max-w-xl font-serif text-xl text-surface-dark-foreground/90 md:text-2xl">
            Tem um restaurante, bar ou empório em Goiânia ou em outra cidade e quer vinho goiano na
            carta? Conte sobre a sua casa e respondemos pelo WhatsApp.
          </p>
          <a href="#contato" className={buttonVariants({ className: "mt-10" })}>
            Falar com a gente
          </a>
        </div>
      </section>

      <section aria-labelledby="como-titulo" className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading id="como-titulo" eyebrow="Como funciona">
            Do contato à carta
          </SectionHeading>
          <ol className="mt-8 grid gap-5 md:mt-12 md:grid-cols-3 md:gap-6">
            {passos.map((passo, index) => (
              <li key={passo.titulo}>
                <Reveal delay={index * 0.08} className="h-full border-t border-terra pt-4 md:pt-6">
                  <p className="font-mono text-sm text-terra-ink">0{index + 1}</p>
                  <h3 className="mt-2 text-2xl">{passo.titulo}</h3>
                  <p className="mt-2 text-muted-foreground">{passo.texto}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="contato"
        aria-labelledby="contato-titulo"
        className="scroll-mt-16 bg-surface-dark py-6 text-surface-dark-foreground sm:py-10 md:scroll-mt-20 md:py-14"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-4 px-5 md:grid-cols-2 md:gap-12 md:px-8">
          <div>
            <SectionHeading id="contato-titulo" eyebrow="Contato comercial" tone="dark">
              Saurá na sua carta
            </SectionHeading>
            <p className="mt-6 hidden max-w-md font-serif text-xl text-surface-dark-foreground/90 md:block">
              A primeira safra é pequena. Conte sobre a sua casa e combinamos quantidades e entrega
              pelo WhatsApp.
            </p>
          </div>
          <ComercialForm />
        </div>
      </section>
    </>
  );
}
