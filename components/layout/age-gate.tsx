"use client";

import { useEffect, useRef, useState } from "react";
import { confirmationCookie, shouldAskAge } from "@/lib/age-gate";
import { site } from "@/lib/site";

/**
 * Pergunta a idade na primeira visita. O conteúdo da página continua no HTML
 * (robôs de busca leem normalmente); o modal só abre no navegador.
 */
export function AgeGate() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    if (shouldAskAge(document.cookie, navigator.userAgent)) {
      dialogRef.current?.showModal();
    }
  }, []);

  function confirm() {
    // biome-ignore lint/suspicious/noDocumentCookie: cookie simples e sem dados pessoais
    document.cookie = confirmationCookie(window.location.protocol === "https:");
    dialogRef.current?.close();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="idade-titulo"
      aria-describedby="idade-texto"
      onCancel={(event) => event.preventDefault()}
      className="m-auto w-[min(92vw,28rem)] rounded-lg bg-surface-dark p-8 text-center text-surface-dark-foreground shadow-md backdrop:bg-charcoal/80 backdrop:backdrop-blur-sm open:animate-in open:fade-in-0 open:zoom-in-95"
    >
      <p className="font-serif text-lg tracking-[0.2em] uppercase">{site.name}</p>
      {denied ? (
        <>
          <h2 id="idade-titulo" className="mt-6 text-title">
            Até breve
          </h2>
          <p id="idade-texto" className="mt-4 text-surface-dark-foreground/85">
            Este site é para maiores de 18 anos. Volte quando puder.
          </p>
        </>
      ) : (
        <>
          <h2 id="idade-titulo" className="mt-6 text-title">
            Você tem 18 anos ou mais?
          </h2>
          <p id="idade-texto" className="mt-4 text-sm text-surface-dark-foreground/85">
            Para entrar, confirme que você tem idade para consumir bebidas alcoólicas.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <button
              type="button"
              onClick={confirm}
              className="rounded-md bg-gold px-6 py-3 font-semibold text-charcoal"
            >
              Sim, tenho
            </button>
            <button
              type="button"
              onClick={() => setDenied(true)}
              className="rounded-md border border-surface-dark-foreground/50 px-6 py-3"
            >
              Não
            </button>
          </div>
        </>
      )}
      <p className="mt-8 text-xs text-surface-dark-foreground/70">{site.legalWarning}</p>
    </dialog>
  );
}
