import { serializeJsonLd } from "@/lib/seo";

/** Dados estruturados (JSON-LD). Itens `null` são ignorados. */
export function JsonLd({ data }: { data: ReadonlyArray<object | null> }) {
  return (
    <>
      {data
        .filter((item): item is object => item !== null)
        .map((item) => (
          <script
            key={JSON.stringify(item).slice(0, 80)}
            type="application/ld+json"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD serializado com escape de "<"
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(item) }}
          />
        ))}
    </>
  );
}
