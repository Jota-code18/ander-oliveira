import Link from "next/link";
import { hero } from "@/lib/content/home";
import { site, whatsappLink } from "@/lib/site";

export function Hero() {
  const whatsapp = whatsappLink(site.whatsapp, "Olá! Quero saber mais sobre a primeira safra.");

  return (
    <section
      aria-labelledby="hero-titulo"
      className="relative flex min-h-[92svh] items-end overflow-hidden bg-surface-dark text-surface-dark-foreground"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,var(--cab-franc),transparent_60%),radial-gradient(ellipse_at_10%_90%,var(--terra),transparent_55%)] opacity-50"
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 pt-32 pb-16 md:px-8 md:pb-24">
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 ease-out-soft">
          <h1 id="hero-titulo" className="max-w-3xl text-display">
            {hero.title}
          </h1>
        </div>
        <div className="animate-in fade-in slide-in-from-bottom-6 fill-mode-both delay-150 duration-700 ease-out-soft">
          <p className="mt-6 max-w-xl font-serif text-xl text-surface-dark-foreground/90 md:text-2xl">
            {hero.subtitle}
          </p>
        </div>
        <div className="animate-in fade-in slide-in-from-bottom-6 fill-mode-both delay-300 duration-700 ease-out-soft">
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/primeira-safra#clube"
              className="rounded-md bg-gold px-6 py-4 font-semibold text-charcoal transition-transform duration-150 hover:-translate-y-0.5"
            >
              Entrar no Clube de Fundadores
            </Link>
            {whatsapp ? (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener"
                className="rounded-md border border-gold px-6 py-4"
              >
                Falar no WhatsApp
              </a>
            ) : null}
          </div>
        </div>
        <p className="mt-16 font-mono text-xs tracking-[0.25em] text-gold uppercase">
          Cerrado · Goiás · Brasil
        </p>
      </div>
    </section>
  );
}
