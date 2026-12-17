/**
 * Textos da Home. Tom tranquilo, sem pioneirismo nem superlativos (AGENTS.md).
 * Números marcados como "a confirmar" vêm do Brand Book e precisam do ok do João
 * antes de o site ir ao ar.
 */

export const hero = {
  title: "Vinho do Cerrado, feito com calma.",
  subtitle: "Uma vinícola de família em Goiás. A primeira safra chega em março de 2027.",
};

export const manifesto =
  "Fazemos vinho no Cerrado goiano, com a uva, a terra e o clima que temos aqui. Sem pressa, uma safra de cada vez.";

/**
 * PROVISÓRIO: números de exemplo, combinados com o João em 17/12/2026.
 * Trocar pelos dados reais da vinícola antes de o site ir ao ar.
 */
export const terroirFacts = [
  { value: "1.040 m", label: "de altitude" },
  { value: "16°24′ S", label: "de latitude" },
  { value: "4", label: "castas no vinhedo" },
  { value: "2018", label: "ano do primeiro plantio" },
] as const;

export const grapes = [
  {
    name: "Cabernet Sauvignon",
    symbol: "Cs",
    tone: "bg-wine",
    text: "A base da casa. Tanino firme, fruta escura e final longo.",
  },
  {
    name: "Cabernet Franc",
    symbol: "Cf",
    tone: "bg-cab-franc",
    text: "Aromática, com ervas. O lado mais calmo da família.",
  },
  {
    name: "Syrah",
    symbol: "Sy",
    tone: "bg-syrah",
    text: "Especiarias e pimenta, com o calor seco do Cerrado.",
  },
  {
    name: "Malbec",
    symbol: "Mb",
    tone: "bg-malbec",
    text: "Generosa e macia, para a mesa de todo dia.",
  },
] as const;

export const saura = {
  title: "Saurá",
  lead: "Para a mesa de todo dia especial.",
  text: "O Saurá é a nossa linha de entrada: vinhos de várias castas, feitos para abrir sem cerimônia e dividir com quem está perto.",
  price: "A partir de R$ 120",
};

export const house = {
  title: "Uma família, uma terra",
  text: "A Ander & Oliveira nasceu da família e da terra vermelha de Goiás. Cuidamos do vinhedo de perto e fazemos poucas garrafas por safra, para acertar cada uma.",
};

export const club = {
  title: "Clube de Fundadores",
  text: "A primeira safra é pequena. Garrafas limitadas, sem mínimo de compra. Quem está no Clube recebe o aviso antes.",
};
