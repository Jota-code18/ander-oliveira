import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { mainNav, site, whatsappLink } from "@/lib/site";

export function SiteFooter() {
  const whatsapp = whatsappLink(site.whatsapp);

  return (
    <footer className="bg-surface-ink text-parchment">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[2fr_1fr_1fr] md:px-8">
        <div>
          <Logo className="text-parchment" />
          <p className="mt-6 max-w-sm text-sm text-parchment/80">
            Vinícola de família em Goiás. Vinho do Cerrado, uma safra de cada vez.
          </p>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            Navegação
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/diario" className="hover:underline">
                Diário
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            Contato
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {whatsapp ? (
              <li>
                <a href={whatsapp} className="hover:underline" rel="noopener" target="_blank">
                  WhatsApp
                </a>
              </li>
            ) : null}
            {site.instagram ? (
              <li>
                <a href={site.instagram} className="hover:underline" rel="noopener" target="_blank">
                  Instagram
                </a>
              </li>
            ) : null}
            <li>
              <Link href="/para-restaurantes" className="hover:underline">
                Para restaurantes
              </Link>
            </li>
            <li>
              <Link href="/privacidade" className="hover:underline">
                Política de privacidade
              </Link>
            </li>
            <li>
              <Link href="/trocas-e-devolucoes" className="hover:underline">
                Trocas e devoluções
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-parchment/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-parchment/80 md:flex-row md:justify-between md:px-8">
          <p className="font-semibold tracking-wide text-parchment uppercase">
            {site.legalWarning}
          </p>
          <p>© {site.name}. Goiás, Brasil.</p>
        </div>
      </div>
    </footer>
  );
}
