/**
 * Fotos de fundo vindas do CDN do Unsplash (licença Unsplash: uso comercial livre, crédito opcional).
 * O CDN entrega a foto já no tamanho pedido, sem passar pelo otimizador de imagens da Vercel.
 */

export type UnsplashPhoto = {
  /** Identificador do arquivo no CDN, sem o prefixo "photo-". */
  id: string;
  /** Descrição da cena; as fotos de fundo são decorativas e ficam com alt vazio. */
  description: string;
  author: string;
  /** Página da foto no Unsplash, para crédito. */
  page: string;
};

type LoaderArgs = { src: string; width: number; quality?: number };

const CDN = "https://images.unsplash.com";

/** Loader do next/image: monta a URL do CDN com largura, qualidade e formato automático. */
export function unsplashLoader({ src, width, quality }: LoaderArgs): string {
  const params = new URLSearchParams({
    w: String(width),
    q: String(quality ?? 70),
    auto: "format",
    fit: "crop",
  });
  return `${CDN}/${src}?${params.toString()}`;
}

/** Caminho que o loader recebe como src. */
export function unsplashSrc(photo: Pick<UnsplashPhoto, "id">): string {
  return `photo-${photo.id}`;
}
