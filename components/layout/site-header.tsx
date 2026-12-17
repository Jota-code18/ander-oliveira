"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { mainNav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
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
        scrolled || open ? "bg-surface-dark/95 shadow-md backdrop-blur" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 md:h-20 md:px-8">
        <Link
          href="/"
          className="font-serif text-xl tracking-[0.12em] uppercase md:text-2xl"
          onClick={() => setOpen(false)}
        >
          {site.name}
        </Link>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm tracking-wide">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="opacity-90 hover:opacity-100 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/primeira-safra#clube"
          className="hidden rounded-md bg-gold px-4 py-2 text-sm font-semibold text-charcoal transition-transform duration-150 hover:-translate-y-0.5 md:inline-block"
        >
          Clube de Fundadores
        </Link>

        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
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
          className="block rounded-md bg-gold px-4 py-3 text-center font-semibold text-charcoal"
        >
          Entrar no Clube de Fundadores
        </Link>
      </nav>
    </header>
  );
}
