"use client";

import Image from "next/image";
import { type UnsplashPhoto, unsplashLoader, unsplashSrc } from "@/lib/unsplash";
import { cn } from "@/lib/utils";

type Props = {
  photo: UnsplashPhoto;
  /** dark = véu vinho; green = véu verde Cerrado. */
  tone?: "dark" | "green";
  /** Onde fica o texto: o véu é mais forte desse lado. */
  veil?: "bottom" | "left";
  /** Só para a foto da primeira dobra: carrega antes, sem lazy loading. */
  preload?: boolean;
  /** Ponto de foco do recorte (object-position). */
  focus?: string;
};

/**
 * Foto de fundo de uma seção, decorativa, com véu na cor da marca para o texto manter contraste AA.
 * A seção precisa de `relative isolate overflow-hidden`; o conteúdo fica por cima sem z-index.
 */
export function SectionBackdrop({
  photo,
  tone = "dark",
  veil = "bottom",
  preload = false,
  focus = "center",
}: Props) {
  return (
    <div aria-hidden data-backdrop={photo.id} className="absolute inset-0 -z-10">
      <Image
        loader={unsplashLoader}
        src={unsplashSrc(photo)}
        alt=""
        fill
        sizes="100vw"
        quality={65}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        loading={preload ? "eager" : "lazy"}
        style={{ objectPosition: focus }}
        className="backdrop-photo object-cover saturate-[0.85]"
      />
      {/* O véu é forte onde fica o texto (contraste AA mesmo sobre um trecho claro da foto) e abre onde não há texto, para a foto aparecer. */}
      <div
        className={cn(
          "absolute inset-0",
          tone === "dark" &&
            veil === "bottom" &&
            "bg-linear-to-t from-surface-dark via-surface-dark/75 to-surface-dark/40",
          tone === "dark" &&
            veil === "left" &&
            "bg-surface-dark/85 md:bg-transparent md:bg-linear-to-r md:from-surface-dark/95 md:via-surface-dark/80 md:to-surface-dark/30",
          tone === "green" && "bg-linear-to-t from-secondary via-secondary/85 to-secondary/70",
        )}
      />
      {/* Faixa do topo: o menu fica legível mesmo sobre um céu claro. */}
      {veil === "bottom" && tone === "dark" ? (
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-surface-dark/85 to-transparent" />
      ) : null}
    </div>
  );
}
