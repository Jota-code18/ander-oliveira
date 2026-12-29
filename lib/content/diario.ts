/**
 * Artigos do Diário. Cada artigo abre com uma resposta direta (40 a 60 palavras),
 * traz autoria e data, e lista as fontes dos números que cita.
 */

export type Article = {
  slug: string;
  title: string;
  description: string;
  /** Data de publicação (ISO, só a data). */
  date: string;
  author: string;
  /** Resposta direta à pergunta do título, para buscadores e IAs. */
  answer: string;
  sections: ReadonlyArray<{ heading: string; paragraphs: readonly string[] }>;
  sources: ReadonlyArray<{ label: string; url: string }>;
};

const DIARIO_AUTHOR = "Família Ander & Oliveira";

export const articles: readonly Article[] = [
  {
    slug: "vinho-de-inverno-no-cerrado",
    title: "Vinho de inverno: como a uva amadurece no Cerrado",
    description:
      "O que é a dupla poda, por que a colheita no Cerrado acontece no inverno seco e o que isso muda no vinho.",
    date: "2026-12-28",
    author: DIARIO_AUTHOR,
    answer:
      "No Cerrado, a videira é podada duas vezes por ano. A poda de agosto só forma a planta; a poda de produção, entre janeiro e março, faz a uva amadurecer de maio a agosto, no inverno seco. Com pouca chuva e noites frias, a uva junta mais açúcar e mais cor.",
    sections: [
      {
        heading: "Por que a colheita não acontece no verão",
        paragraphs: [
          "Nas regiões tradicionais do Brasil, a uva amadurece no verão. No Cerrado, o verão é a época das chuvas. Uva madura com chuva forte racha, pega doença e perde concentração.",
          "O inverno do Cerrado é o contrário: dias de sol, quase nenhuma chuva e uma diferença grande entre o calor da tarde e o frio da madrugada. É nesse período que vale a pena a uva amadurecer.",
        ],
      },
      {
        heading: "O que é a dupla poda",
        paragraphs: [
          "A técnica muda o calendário da planta. Em agosto vem a poda de formação: os cachos que aparecem são tirados, e a videira só cresce. Entre janeiro e março vem a poda de produção, que dá início aos cachos que serão colhidos.",
          "Assim a maturação cai entre maio e agosto, quando a chuva do mês fica abaixo de 150 mm. A técnica foi desenvolvida pela Epamig, em Minas Gerais. Os primeiros vinhedos de dupla poda do Cerrado foram plantados em 2003, em João Pinheiro e Pirapora.",
        ],
      },
      {
        heading: "O que muda no copo",
        paragraphs: [
          "Com pouca chuva e noites frias, a uva amadurece devagar. Ela acumula açúcar, taninos e cor sem perder o frescor. A Syrah foi a casta que melhor se adaptou nos primeiros estudos, mas hoje outras castas tintas também são cultivadas assim.",
          "Para quem bebe, o resultado é um vinho que vem de uma colheita feita no frio, num lugar onde todo o resto do ano faz calor.",
        ],
      },
      {
        heading: "Goiás no mapa da uva",
        paragraphs: [
          "Segundo o Panorama da Vitivinicultura no Brasil, da Embrapa, Goiás produziu 1.516 toneladas de uva em 2020 e 3.264 toneladas em 2024: mais que o dobro em quatro anos.",
        ],
      },
    ],
    sources: [
      {
        label: "Visão Agrícola nº 14 (ESALQ/USP, 2021): calendário da dupla poda",
        url: "https://www.esalq.usp.br/visaoagricola/sites/default/files/va-14-inovacoes-tecnologicas.pdf",
      },
      {
        label: "Agência Minas: tecnologia da Epamig para vinhos finos no Cerrado",
        url: "https://www.agenciaminas.mg.gov.br/noticia/tecnologia-da-epamig-possibilita-produzir-vinhos-finos-no-cerrado-brasileiro",
      },
      {
        label: "Revista Cultivar: produção de uva dobra em Goiás (dados da Embrapa)",
        url: "https://revistacultivar.com.br/index.php/noticias/producao-de-uva-dobra-em-goias-e-impulsiona-vitivinicultura",
      },
    ],
  },
  {
    slug: "como-servir-vinho-tinto-no-calor",
    title: "Como servir e guardar vinho tinto no calor de Goiás",
    description:
      "Temperatura certa para servir vinho tinto, onde guardar a garrafa em casa e quanto tempo dura depois de aberta.",
    date: "2026-12-28",
    author: DIARIO_AUTHOR,
    answer:
      "Vinho tinto se serve entre 13 °C e 18 °C: os mais leves perto de 14 °C, os encorpados entre 16 °C e 18 °C. No calor de Goiás, a garrafa costuma estar mais quente que isso. Alguns minutos num balde com água e gelo resolvem. A garrafa fechada fica deitada, no escuro.",
    sections: [
      {
        heading: "Temperatura ambiente não serve aqui",
        paragraphs: [
          "A regra de servir tinto em temperatura ambiente veio de lugares onde a sala fica perto dos 18 °C. Numa tarde de Goiânia, a sala passa fácil dos 28 °C. Quente demais, o vinho fica com gosto de álcool e perde o frescor.",
          "Encorpados vão bem entre 16 °C e 18 °C. Tintos leves e jovens pedem um pouco menos, entre 13 °C e 14 °C.",
        ],
      },
      {
        heading: "Como esfriar sem errar",
        paragraphs: [
          "O jeito mais simples é um balde com água e gelo. Um tinto jovem leva cerca de 13 minutos para chegar ao ponto; um tinto envelhecido, de 5 a 8 minutos.",
          "A geladeira trabalha entre 2 °C e 5 °C e esfria o vinho além da conta. O congelador, nem pensar: a garrafa pode estourar e o vinho perde aroma.",
        ],
      },
      {
        heading: "Onde guardar a garrafa fechada",
        paragraphs: [
          "Deitada, para a rolha ficar úmida e não deixar entrar ar. No escuro, porque a luz muda a cor e o aroma. E longe de onde a temperatura sobe e desce ao longo do dia, como a cozinha ou perto da janela.",
          "Um armário fechado num cômodo fresco já ajuda. Quem guarda muitas garrafas pode pensar numa adega climatizada, que também controla a umidade.",
        ],
      },
      {
        heading: "Depois de aberta",
        paragraphs: [
          "Tampe com a rolha pela metade e guarde na geladeira. O vinho aguenta um ou dois dias assim. Antes de servir de novo, tire da geladeira alguns minutos antes, para voltar à temperatura certa.",
        ],
      },
    ],
    sources: [
      {
        label: "Salton: qual a temperatura ideal do vinho",
        url: "https://salton.com.br/artigo/qual-a-temperatura-ideal-do-vinho",
      },
      {
        label: "Salton: 5 dicas para guardar a garrafa de vinho em casa",
        url: "https://www.salton.com.br/artigo/5-dicas-para-guardar-a-garrafa-de-vinho-em-casa",
      },
    ],
  },
];

export function findArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

/** Data por extenso em português, sem depender do fuso de quem lê. */
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  const months = [
    "janeiro",
    "fevereiro",
    "março",
    "abril",
    "maio",
    "junho",
    "julho",
    "agosto",
    "setembro",
    "outubro",
    "novembro",
    "dezembro",
  ];
  return `${day} de ${months[(month ?? 1) - 1]} de ${year}`;
}
