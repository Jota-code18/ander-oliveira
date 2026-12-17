import { Reveal } from "@/components/motion/reveal";
import { manifesto } from "@/lib/content/home";

export function Manifesto() {
  return (
    <section aria-labelledby="manifesto-titulo" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <h2 id="manifesto-titulo" className="sr-only">
          Como fazemos
        </h2>
        <Reveal>
          <div aria-hidden className="mx-auto h-px w-24 bg-terra" />
          <blockquote className="my-10 font-serif text-3xl leading-snug text-wine italic md:text-4xl">
            <p>{manifesto}</p>
          </blockquote>
          <div aria-hidden className="mx-auto h-px w-24 bg-terra" />
        </Reveal>
      </div>
    </section>
  );
}
