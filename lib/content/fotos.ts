import type { UnsplashPhoto } from "@/lib/unsplash";

/**
 * Fotos de fundo das seções (Unsplash). Seleção do João na página do Notion
 * "Site — fotos de fundo das seções". Nada de vinhedo aberto nem de sede:
 * as fotos não podem parecer a propriedade da família.
 */
export const fotos = {
  homeAbertura: {
    id: "1662997959080-4905af54093e",
    description: "Sol baixo sobre os morros do Cerrado",
    author: "Charles Betito Filho",
    page: "https://unsplash.com/photos/NWcYyVokP-s",
  },
  terroir: {
    id: "1694743085372-cbae08e3de6f",
    description: "Ipê amarelo florido no meio do campo",
    author: "Henrique Félix Duarte",
    page: "https://unsplash.com/photos/fkZb_SPVWgo",
  },
  homeClube: {
    id: "1761426761609-769991e89070",
    description: "Barris de carvalho numa adega escura",
    author: "Blake Wisz",
    page: "https://unsplash.com/photos/SRuZKVwPU5k",
  },
  safraAbertura: {
    id: "1661437857886-f5190f16a79a",
    description: "Cacho de uvas tintas no pé",
    author: "John Cameron",
    page: "https://unsplash.com/photos/K4bIURnvHt4",
  },
  safraClube: {
    id: "1705169792042-dbbd3b92bdeb",
    description: "Sombra de uma taça de vinho sobre a mesa",
    author: "Anna Zakharova",
    page: "https://unsplash.com/photos/uzDf8Up0M8s",
  },
  restaurantes: {
    id: "1612853444326-b6d5d3c7d6ae",
    description: "Taça de vinho tinto",
    author: "Олег Мороз",
    page: "https://unsplash.com/photos/8iwSg6eUuZs",
  },
} satisfies Record<string, UnsplashPhoto>;
