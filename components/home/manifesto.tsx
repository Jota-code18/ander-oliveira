import { Filete } from "@/components/brand/filete";
import { Reveal } from "@/components/motion/reveal";
import { manifesto } from "@/lib/content/home";

export function Manifesto() {
  return (
    <section aria-labelledby="manifesto-titulo" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <h2 id="manifesto-titulo" className="sr-only">
          Como fazemos
        </h2>
        <Reveal>
          <Filete className="mx-auto w-40 text-terra" />
          <blockquote className="my-10 font-serif text-3xl leading-snug text-wine italic md:text-4xl">
            <p>{manifesto}</p>
          </blockquote>
          <Filete className="mx-auto w-40 text-terra" />
        </Reveal>
      </div>
    </section>
  );
}
