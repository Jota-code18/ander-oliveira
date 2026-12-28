import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { articles, formatDate } from "@/lib/content/diario";
import { breadcrumbJsonLd, openGraphFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Diário: vinho do Cerrado, safra e mesa",
  description:
    "Diário da Ander & Oliveira: textos curtos sobre vinho do Cerrado, a colheita de inverno e como servir vinho em casa.",
  alternates: {
    canonical: "/diario",
    types: { "application/rss+xml": "/diario/rss.xml" },
  },
  openGraph: openGraphFor("/diario"),
};

export default function DiarioPage() {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="mx-auto max-w-3xl px-5 pt-36 pb-24 md:px-8 md:pt-44">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Início", path: "/" },
            { name: "Diário", path: "/diario" },
          ]),
        ]}
      />
      <h1 className="text-title">Diário</h1>
      <p className="mt-6 max-w-prose text-lg text-muted-foreground">
        Textos curtos sobre vinho do Cerrado, a safra e a mesa, escritos pela família. Sem pressa,
        um de cada vez.
      </p>

      <ul className="mt-12 space-y-6">
        {sorted.map((article) => (
          <li key={article.slug}>
            <article className="group relative rounded-2xl bg-card p-6 shadow-sm transition-[transform,box-shadow] duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-lg md:p-8">
              <p className="text-sm text-muted-foreground">
                <time dateTime={article.date}>{formatDate(article.date)}</time> · {article.author}
              </p>
              <h2 className="mt-2 text-2xl md:text-3xl">
                <Link
                  href={`/diario/${article.slug}`}
                  className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
                >
                  {article.title}
                </Link>
              </h2>
              <p className="mt-3 text-muted-foreground">{article.description}</p>
            </article>
          </li>
        ))}
      </ul>

      <p className="mt-12 text-sm">
        <a href="/diario/rss.xml" className="underline">
          Assinar por RSS
        </a>
      </p>
    </div>
  );
}
