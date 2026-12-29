import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, openGraphFor } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Trocas e devoluções",
  description:
    "Trocas e devoluções da Ander & Oliveira: desistência em 7 dias com reembolso total, garrafa com defeito e entrega avariada.",
  alternates: { canonical: "/trocas-e-devolucoes" },
  openGraph: openGraphFor("/trocas-e-devolucoes"),
};

const secoes = [
  {
    id: "desistencia",
    titulo: "Desistir da compra em 7 dias",
    paragrafos: [
      "Quem compra pelo site pode desistir em até 7 dias corridos, contados do dia em que recebe as garrafas, sem precisar explicar o motivo (Código de Defesa do Consumidor, art. 49).",
      "Para desistir, avise pelo mesmo canal em que comprou ou pelos contatos do rodapé. Confirmamos o pedido na hora e combinamos a coleta das garrafas, sem custo para você.",
      "Devolvemos tudo o que foi pago, frete incluído. Se a compra foi no cartão, avisamos a administradora no mesmo dia para cancelar ou estornar a cobrança. Se foi por Pix, o valor volta para a conta que pagou.",
    ],
  },
  {
    id: "defeito",
    titulo: "Garrafa com defeito",
    paragrafos: [
      "Se uma garrafa chegar com rolha comprometida, vazamento ou vinho com defeito, avise em até 30 dias depois da entrega (art. 26 do Código de Defesa do Consumidor). Uma foto ajuda a resolver mais rápido.",
      "Você escolhe: trocamos por uma garrafa igual, se ainda houver, ou devolvemos o valor pago por ela. A coleta fica por nossa conta.",
    ],
  },
  {
    id: "entrega",
    titulo: "Caixa avariada na entrega",
    paragrafos: [
      "Se a caixa chegar amassada, molhada ou aberta, você pode recusar a entrega ou receber e nos avisar com uma foto da caixa e das garrafas. Mandamos as garrafas de novo ou devolvemos o valor, como você preferir.",
    ],
  },
  {
    id: "idade",
    titulo: "Entrega só para maiores de 18 anos",
    paragrafos: [
      "Vinho é vendido e entregue apenas a maiores de 18 anos. Quem recebe pode precisar mostrar um documento. Se a entrega não puder ser feita por esse motivo, o pedido é cancelado e o valor, devolvido.",
    ],
  },
  {
    id: "prazo",
    titulo: "Prazo de resposta",
    paragrafos: [
      "Respondemos todo pedido de troca, devolução ou dúvida em até 5 dias (Decreto 7.962/2013, art. 4º).",
    ],
  },
] as const;

export default function TrocasPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pt-36 pb-24 md:px-8 md:pt-44">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Início", path: "/" },
            { name: "Trocas e devoluções", path: "/trocas-e-devolucoes" },
          ]),
        ]}
      />
      <h1 className="text-title">Trocas e devoluções</h1>
      <p className="mt-4 text-sm text-muted-foreground">Versão preliminar, sujeita a revisão.</p>
      <p className="mt-8 text-lg">
        Nossa política de trocas e devoluções é simples: você pode desistir da compra em até 7 dias
        depois de receber as garrafas e recebe de volta tudo o que pagou, frete incluído. Garrafa
        com defeito nós trocamos ou reembolsamos.
      </p>

      {secoes.map((secao) => (
        <section key={secao.id} aria-labelledby={secao.id} className="mt-10 space-y-3">
          <h2 id={secao.id} className="text-2xl">
            {secao.titulo}
          </h2>
          {secao.paragrafos.map((paragrafo) => (
            <p key={paragrafo}>{paragrafo}</p>
          ))}
        </section>
      ))}

      <p className="mt-12 text-sm text-muted-foreground">
        Dados pessoais enviados nesses pedidos seguem a{" "}
        <Link href="/privacidade" className="underline">
          política de privacidade
        </Link>
        .
      </p>
      <p className="mt-4 text-sm text-muted-foreground">{site.legalWarning}</p>
    </article>
  );
}
