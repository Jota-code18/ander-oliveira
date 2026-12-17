import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, openGraphFor } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description:
    "Como a Ander & Oliveira trata os dados do Clube de Fundadores e da verificação de idade, de acordo com a LGPD.",
  alternates: { canonical: "/privacidade" },
  openGraph: openGraphFor("/privacidade"),
};

export default function PrivacidadePage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pt-36 pb-24 md:px-8 md:pt-44">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Início", path: "/" },
            { name: "Política de privacidade", path: "/privacidade" },
          ]),
        ]}
      />
      <h1 className="text-title">Política de privacidade</h1>
      <p className="mt-4 text-sm text-muted-foreground">Versão preliminar, sujeita a revisão.</p>

      <section aria-labelledby="dados" className="mt-10 space-y-3">
        <h2 id="dados" className="text-2xl">
          Quais dados coletamos
        </h2>
        <p>
          No Clube de Fundadores pedimos nome e WhatsApp e, se você quiser, cidade e uma estimativa
          de garrafas. Na verificação de idade guardamos apenas um cookie que lembra a sua resposta.
        </p>
      </section>

      <section aria-labelledby="uso" className="mt-10 space-y-3">
        <h2 id="uso" className="text-2xl">
          Para que usamos
        </h2>
        <p>
          Usamos os dados só para avisar sobre a primeira safra e o Clube de Fundadores, com base no
          seu consentimento (art. 7º, I, da LGPD). Não vendemos nem compartilhamos seus dados para
          publicidade de terceiros.
        </p>
      </section>

      <section aria-labelledby="direitos" className="mt-10 space-y-3">
        <h2 id="direitos" className="text-2xl">
          Seus direitos
        </h2>
        <p>
          Você pode pedir acesso, correção ou exclusão dos seus dados e retirar o consentimento a
          qualquer momento, respondendo a qualquer mensagem nossa no WhatsApp com o pedido.
        </p>
      </section>

      <p className="mt-12 text-sm text-muted-foreground">{site.legalWarning}</p>
    </article>
  );
}
