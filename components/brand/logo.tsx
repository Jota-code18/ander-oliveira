import { cn } from "@/lib/utils";
import { Filete } from "./filete";

/**
 * Marca tipográfica do Brand Book (§ 03): Cormorant em versalete, tracking 0,22em,
 * "&" em itálico peso 300 no Ouro Capim Seco. A logo é exceção à regra de contraste
 * da WCAG (1.4.3), mas o ouro só aparece sobre fundo escuro no site.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline whitespace-nowrap", className)}>
      <span className="font-smallcaps tracking-[var(--logo-tracking)]">Ander</span>
      <Ampersand className="mr-[calc(var(--logo-amp-gap)*1.6)] ml-[var(--logo-amp-gap)] text-[1.15em]" />
      <span className="font-smallcaps tracking-[var(--logo-tracking)]">Oliveira</span>
    </span>
  );
}

/** O "&" da casa: Cormorant Garamond itálico, peso 300, em ouro. */
export function Ampersand({ className }: { className?: string }) {
  return <span className={cn("font-serif font-light text-gold italic", className)}>&amp;</span>;
}

/** Logo completa com filetes e descritor, para rodapé e peças. */
export function Logo({
  className,
  tagline = "Vinhos do Cerrado",
}: {
  className?: string;
  tagline?: string;
}) {
  return (
    <div className={cn("inline-flex flex-col items-center gap-3", className)}>
      <Filete className="w-full" />
      <Wordmark className="text-3xl" />
      <Filete className="w-full" />
      <p className="text-[0.65rem] tracking-[0.35em] uppercase opacity-80">{tagline}</p>
    </div>
  );
}
