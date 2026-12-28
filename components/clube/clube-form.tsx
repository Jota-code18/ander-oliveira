"use client";

import Link from "next/link";
import { useActionState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { type ClubFormState, joinClub } from "@/lib/clube-action";
import { cn } from "@/lib/utils";

const initial: ClubFormState = { status: "inicial" };

const inputClass =
  "mt-1 w-full rounded-lg border border-input bg-background px-4 py-2 sm:py-2.5 transition-colors duration-200 focus:border-terra text-foreground placeholder:text-muted-foreground aria-invalid:border-destructive";

export function ClubForm() {
  const [state, action, pending] = useActionState(joinClub, initial);

  if (state.status === "salvo") {
    return (
      <div
        role="status"
        className="animate-in rounded-2xl bg-card p-8 duration-500 fade-in zoom-in-95 text-card-foreground"
      >
        <p className="font-serif text-3xl">Obrigado{state.name ? `, ${state.name}` : ""}.</p>
        <p className="mt-3 text-muted-foreground">
          Você está no Clube de Fundadores. Avisamos pelo WhatsApp quando a primeira safra abrir.
        </p>
      </div>
    );
  }

  const errors = state.status === "invalido" ? state.errors : {};
  const values = state.status === "invalido" ? state.values : {};

  return (
    <form
      action={action}
      noValidate
      aria-describedby="clube-aviso"
      className="rounded-2xl bg-card p-4 text-card-foreground shadow-lg sm:p-5 md:p-8"
    >
      <div className="space-y-3 sm:space-y-4">
        <Field id="clube-nome" label="Nome" error={errors.name}>
          <input
            id="clube-nome"
            name="name"
            autoComplete="name"
            required
            defaultValue={values.name}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "clube-nome-erro" : undefined}
            className={inputClass}
          />
        </Field>
        <Field id="clube-whatsapp" label="WhatsApp com DDD" error={errors.whatsapp}>
          <input
            id="clube-whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="(62) 99999-9999"
            required
            defaultValue={values.whatsapp}
            aria-invalid={!!errors.whatsapp}
            aria-describedby={errors.whatsapp ? "clube-whatsapp-erro" : undefined}
            className={inputClass}
          />
        </Field>
        <div className="grid grid-cols-2 items-end gap-3 sm:gap-5">
          <Field id="clube-cidade" label="Cidade (opcional)">
            <input
              id="clube-cidade"
              name="city"
              autoComplete="address-level2"
              defaultValue={values.city}
              className={inputClass}
            />
          </Field>
          <Field id="clube-garrafas" label="Quantas garrafas? (opcional)" error={errors.bottles}>
            <input
              id="clube-garrafas"
              name="bottles"
              type="number"
              min={1}
              max={60}
              inputMode="numeric"
              defaultValue={values.bottles}
              aria-invalid={!!errors.bottles}
              aria-describedby={errors.bottles ? "clube-garrafas-erro" : undefined}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="hidden" aria-hidden>
          <label htmlFor="clube-site">Não preencha</label>
          <input id="clube-site" name="site" tabIndex={-1} autoComplete="off" />
        </div>

        <div>
          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              name="consent"
              required
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? "clube-consent-erro" : undefined}
              className="mt-1 size-4 accent-wine"
            />
            <span>
              Tenho 18 anos ou mais e aceito receber mensagens da Ander &amp; Oliveira pelo WhatsApp
              sobre o Clube de Fundadores. Li a{" "}
              <Link href="/privacidade" className="underline">
                política de privacidade
              </Link>
              .
            </span>
          </label>
          {errors.consent ? (
            <p id="clube-consent-erro" className="mt-2 text-sm text-destructive">
              {errors.consent}
            </p>
          ) : null}
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className={cn(
          buttonVariants({ variant: "primary", className: "mt-5 w-full px-4 sm:mt-6 sm:px-7" }),
          pending && "animate-pulse",
        )}
      >
        {pending ? "Enviando…" : "Entrar no Clube de Fundadores"}
      </button>

      <div id="clube-aviso" aria-live="polite" className="mt-4 text-sm">
        {state.status === "indisponivel" ? (
          <p className="text-muted-foreground">
            As inscrições ainda não abriram. Volte em breve: avisaremos aqui quando abrirem.
          </p>
        ) : null}
        {state.status === "erro" ? (
          <p className="text-destructive">
            Não conseguimos enviar agora. Tente de novo em instantes.
          </p>
        ) : null}
        {state.status === "inicial" || state.status === "invalido" ? (
          <p className="text-muted-foreground">Sem pagamento agora. Sem mínimo de compra.</p>
        ) : null}
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-erro`} className="mt-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
