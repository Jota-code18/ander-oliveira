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

type Secao = {
  id: string;
  titulo: string;
  paragrafos?: readonly string[];
  itens?: readonly string[];
};

const secoes: readonly Secao[] = [
  {
    id: "quem",
    titulo: "Quem cuida dos seus dados",
    paragrafos: [
      "A Ander & Oliveira, vinícola de família em Goiás, é a controladora dos dados coletados neste site. Os dados da empresa aparecem no rodapé.",
    ],
  },
  {
    id: "dados",
    titulo: "Quais dados coletamos",
    itens: [
      "Clube de Fundadores: nome e WhatsApp e, se você quiser, cidade e uma estimativa de garrafas.",
      "Verificação de idade: um cookie que lembra que você confirmou ter 18 anos ou mais. Ele não guarda nome nem data de nascimento.",
      "Medição de visitas e desempenho: contagem de páginas vistas e tempo de carregamento, sem cookies e sem identificar você.",
      "Erros do site: quando algo quebra, registramos o erro técnico (página, navegador, aparelho). Nome e telefone são retirados antes do envio.",
    ],
  },
  {
    id: "uso",
    titulo: "Para que usamos e com qual base",
    itens: [
      "Avisar sobre a primeira safra e o Clube de Fundadores, com base no seu consentimento (LGPD, art. 7º, I).",
      "Cumprir a lei que proíbe a venda de bebida alcoólica a menores de 18 anos (art. 7º, II).",
      "Manter o site funcionando e seguro, com base no nosso legítimo interesse (art. 7º, IX), sem identificar você.",
      "Não vendemos seus dados e não os usamos para publicidade de terceiros.",
    ],
    paragrafos: ["Não vendemos seus dados e não os usamos para publicidade de terceiros."],
  },
  {
    id: "quem-recebe",
    titulo: "Quem recebe os dados",
    paragrafos: [
      "Usamos serviços que guardam ou processam dados por nossa conta e só para os fins acima:",
    ],
    itens: [
      "Vercel: hospedagem do site e medição de visitas e desempenho.",
      "Sentry: registro de erros do site, sem nome nem telefone.",
      "Google (planilha): onde ficam as inscrições do Clube até a loja abrir.",
      "Shopify: quando a loja abrir, pedidos, pagamento e entrega.",
      "Unsplash: algumas fotos do site vêm do servidor deles, que recebe o endereço de internet do seu aparelho ao carregá-las, como em qualquer imagem da web.",
    ],
  },
  {
    id: "exterior",
    titulo: "Dados fora do Brasil",
    paragrafos: [
      "Alguns desses serviços guardam dados em servidores fora do Brasil, como nos Estados Unidos. Escolhemos empresas que adotam proteções equivalentes às da LGPD (art. 33).",
    ],
  },
  {
    id: "tempo",
    titulo: "Por quanto tempo guardamos",
    itens: [
      "Inscrições do Clube: até o fim da venda da primeira safra ou até você pedir a exclusão, o que vier primeiro.",
      "Cookie de idade: até 1 ano, ou até você limpar os cookies do navegador.",
      "Registros de erro: no máximo 90 dias.",
    ],
  },
  {
    id: "menores",
    titulo: "Menores de 18 anos",
    paragrafos: [
      "O site é para maiores de 18 anos. Não coletamos de propósito dados de menores. Se isso acontecer, apagamos assim que soubermos.",
    ],
  },
  {
    id: "direitos",
    titulo: "Seus direitos",
    paragrafos: [
      "Você pode, a qualquer momento e sem custo, pedir para saber quais dados temos, corrigir, apagar, levar para outro serviço, saber com quem compartilhamos e retirar o consentimento (LGPD, art. 18). Também pode reclamar na Autoridade Nacional de Proteção de Dados (ANPD).",
      "Para pedir, responda a qualquer mensagem nossa no WhatsApp ou use os contatos do rodapé. Respondemos em até 15 dias.",
    ],
  },
  {
    id: "seguranca",
    titulo: "Segurança",
    paragrafos: [
      "O site usa conexão segura (HTTPS), só as pessoas da casa que cuidam do Clube acessam as inscrições e os registros técnicos não levam nome nem telefone.",
    ],
  },
  {
    id: "mudancas",
    titulo: "Mudanças nesta política",
    paragrafos: [
      "Quando a loja abrir, esta política vai ganhar os detalhes de pedidos e pagamento. A data de atualização fica no topo da página.",
    ],
  },
];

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
      <p className="mt-4 text-sm text-muted-foreground">
        Versão preliminar, atualizada em 28 de dezembro de 2026.
      </p>
      <p className="mt-8 text-lg">
        Esta política de privacidade explica, em linguagem simples, quais dados o site da Ander &
        Oliveira coleta, para quê, com quem compartilha e como você pede para ver ou apagar os seus,
        de acordo com a Lei Geral de Proteção de Dados (Lei 13.709/2018).
      </p>

      {secoes.map((secao) => (
        <section key={secao.id} aria-labelledby={secao.id} className="mt-10 space-y-3">
          <h2 id={secao.id} className="text-2xl">
            {secao.titulo}
          </h2>
          {secao.paragrafos?.map((paragrafo) => (
            <p key={paragrafo}>{paragrafo}</p>
          ))}
          {secao.itens ? (
            <ul className="list-disc space-y-2 pl-5 marker:text-terra">
              {secao.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}

      <p className="mt-12 text-sm text-muted-foreground">{site.legalWarning}</p>
    </article>
  );
}
