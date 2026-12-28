import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-36 pb-24 md:px-8 md:pt-44">
      <h1 className="text-title">Página não encontrada</h1>
      <p className="mt-6 max-w-prose text-lg text-muted-foreground">
        O endereço pode ter mudado ou estar escrito errado.
      </p>
      <Link href="/" className={buttonVariants({ variant: "primary", className: "mt-10" })}>
        Voltar para o início
      </Link>
    </div>
  );
}
