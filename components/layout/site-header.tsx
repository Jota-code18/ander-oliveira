"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Wordmark } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { mainNav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Páginas que abrem com uma faixa escura: só nelas o cabeçalho começa transparente. */
const DARK_HERO = new Set(["/", "/primeira-safra", "/para-restaurantes"]);

export function SiteHeader() {
  const pathname = usePathname();
  const overDarkHero = DARK_HERO.has(pathname);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 text-surface-dark-foreground transition-colors duration-300 ease-out-soft",
        scrolled || open || !overDarkHero
          ? "bg-surface-dark/95 shadow-md backdrop-blur"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 md:h-20 md:px-8">
        <Link
          href="/"
          aria-label={`${site.name}, início`}
          className="rounded-sm text-xl md:text-2xl"
          onClick={() => setOpen(false)}
        >
          <Wordmark />
        </Link>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm tracking-wide">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="relative opacity-85 transition-opacity duration-200 after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 after:ease-out-soft hover:opacity-100 hover:after:scale-x-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/primeira-safra#clube"
          className={cn(buttonVariants({ size: "md" }), "hidden text-sm md:inline-flex")}
        >
          Clube de Fundadores
        </Link>

        <button
          type="button"
          className="-mr-2 rounded-full p-2 md:hidden"
          aria-expanded={open}
          aria-controls="menu-celular"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
        </button>
      </div>

      <nav
        id="menu-celular"
        aria-label="Menu"
        hidden={!open}
        className="border-t border-surface-dark-foreground/15 px-5 pb-6 md:hidden"
      >
        <ul className="flex flex-col gap-1 py-3 text-lg">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="block py-2" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/primeira-safra#clube"
          onClick={() => setOpen(false)}
          className={cn(buttonVariants({ size: "md" }), "flex w-full")}
        >
          Entrar no Clube de Fundadores
        </Link>
      </nav>
    </header>
  );
}
