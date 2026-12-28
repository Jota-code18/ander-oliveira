import { articles } from "@/lib/content/diario";
import { diarioRss } from "@/lib/diario-rss";

export function GET() {
  return new Response(diarioRss(articles), {
    headers: { "content-type": "application/rss+xml; charset=utf-8" },
  });
}
