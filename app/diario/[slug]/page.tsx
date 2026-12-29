import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Filete } from "@/components/brand/filete";
import { JsonLd } from "@/components/seo/json-ld";
import { articles, findArticle, formatDate } from "@/lib/content/diario";
import { blogPostingJsonLd, breadcrumbJsonLd, openGraphFor } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = findArticle((await params).slug);
  if (!article) return {};
  const path = `/diario/${article.slug}`;
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: path },
    openGraph: {
      ...openGraphFor(path),
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
    },
  };
}

export default async function ArtigoPage({ params }: Props) {
  const article = findArticle((await params).slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 pt-36 pb-24 md:px-8 md:pt-44">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Início", path: "/" },
            { name: "Diário", path: "/diario" },
            { name: article.title, path: `/diario/${article.slug}` },
          ]),
          blogPostingJsonLd(article),
        ]}
      />
      <p className="text-sm text-muted-foreground">
        <Link href="/diario" className="underline">
          Diário
        </Link>{" "}
        · <time dateTime={article.date}>{formatDate(article.date)}</time> · Por {article.author}
      </p>
      <h1 className="mt-4 text-title">{article.title}</h1>
      <p className="mt-8 rounded-2xl bg-card p-6 font-serif text-xl leading-relaxed md:p-8 md:text-2xl">
        {article.answer}
      </p>

      {article.sections.map((section) => (
        <section key={section.heading} className="mt-12 space-y-4">
          <h2 className="text-2xl md:text-3xl">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
        </section>
      ))}

      <Filete className="mx-auto mt-16 w-40 text-terra" />

      <aside aria-labelledby="fontes" className="mt-10">
        <h2 id="fontes" className="text-xl">
          Fontes
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground marker:text-terra">
          {article.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noopener" className="underline">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>

      <p className="mt-12 text-sm text-muted-foreground">{site.legalWarning}</p>
    </article>
  );
}
