/**
 * Dados gerais do site. Valores ainda não confirmados ficam `null`
 * e o componente que depende deles não aparece até serem preenchidos.
 */
export const site = {
  name: "Ander & Oliveira",
  url: "https://andereoliveira.com.br",
  description:
    "Vinho do Cerrado, feito com calma por uma vinícola de família em Goiás. A primeira safra chega em março de 2027.",
  /** Número no formato internacional, só dígitos (ex.: 5562999999999). */
  whatsapp: null as string | null,
  instagram: null as string | null,
  /** Data exata de abertura do Clube (ISO). Sem data, a contagem regressiva não aparece. */
  launchDate: null as string | null,
  launchLabel: "Março de 2027",
  legalWarning: "Beba com moderação. Venda proibida para menores de 18 anos.",
} as const;

export const mainNav = [
  { href: "/#saura", label: "Saurá" },
  { href: "/#terroir", label: "Terroir" },
  { href: "/#a-casa", label: "A Casa" },
  { href: "/primeira-safra", label: "Primeira Safra" },
] as const;

export function whatsappLink(number: string | null, text?: string): string | null {
  if (!number) return null;
  const digits = number.replace(/\D/g, "");
  if (digits.length < 12) return null;
  const query = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${digits}${query}`;
}
