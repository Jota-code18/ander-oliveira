"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Field, inputClass } from "@/components/forms/field";
import { buttonVariants } from "@/components/ui/button";
import { BUSINESS_TYPES, MAX_MESSAGE } from "@/lib/comercial";
import { type LeadFormState, sendLead } from "@/lib/comercial-action";
import { cn } from "@/lib/utils";

const initial: LeadFormState = { status: "inicial" };

export function ComercialForm() {
  const [state, action, pending] = useActionState(sendLead, initial);

  if (state.status === "salvo") {
    return (
      <div
        role="status"
        className="animate-in rounded-2xl bg-card p-8 text-card-foreground duration-500 fade-in zoom-in-95"
      >
        <p className="font-serif text-3xl">Obrigado{state.name ? `, ${state.name}` : ""}.</p>
        <p className="mt-3 text-muted-foreground">
          Recebemos o contato. Respondemos pelo WhatsApp em até 5 dias úteis.
        </p>
      </div>
    );
  }

  const errors = state.status === "invalido" ? state.errors : {};
  const values = state.status === "invalido" ? state.values : {};
  const describedBy = (id: string, error?: string) => (error ? `${id}-erro` : undefined);

  return (
    <form
      action={action}
      noValidate
      aria-describedby="comercial-aviso"
      className="rounded-2xl bg-card p-4 text-card-foreground shadow-lg sm:p-5 md:p-8"
    >
      <div className="space-y-3 sm:space-y-4">
        <Field id="comercial-empresa" label="Nome da casa" error={errors.company}>
          <input
            id="comercial-empresa"
            name="company"
            autoComplete="organization"
            required
            defaultValue={values.company}
            aria-invalid={!!errors.company}
            aria-describedby={describedBy("comercial-empresa", errors.company)}
            className={inputClass}
          />
        </Field>
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-5">
          <Field id="comercial-nome" label="Seu nome" error={errors.name}>
            <input
              id="comercial-nome"
              name="name"
              autoComplete="name"
              required
              defaultValue={values.name}
              aria-invalid={!!errors.name}
              aria-describedby={describedBy("comercial-nome", errors.name)}
              className={inputClass}
            />
          </Field>
          <Field id="comercial-whatsapp" label="WhatsApp com DDD" error={errors.whatsapp}>
            <input
              id="comercial-whatsapp"
              name="whatsapp"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="(62) 99999-9999"
              required
              defaultValue={values.whatsapp}
              aria-invalid={!!errors.whatsapp}
              aria-describedby={describedBy("comercial-whatsapp", errors.whatsapp)}
              className={inputClass}
            />
          </Field>
        </div>
        <div className="grid grid-cols-2 items-end gap-3 sm:gap-5">
          <Field id="comercial-cidade" label="Cidade" error={errors.city}>
            <input
              id="comercial-cidade"
              name="city"
              autoComplete="address-level2"
              required
              defaultValue={values.city}
              aria-invalid={!!errors.city}
              aria-describedby={describedBy("comercial-cidade", errors.city)}
              className={inputClass}
            />
          </Field>
          <Field id="comercial-tipo" label="Tipo de casa" error={errors.type}>
            <select
              id="comercial-tipo"
              name="type"
              required
              defaultValue={values.type ?? ""}
              aria-invalid={!!errors.type}
              aria-describedby={describedBy("comercial-tipo", errors.type)}
              className={inputClass}
            >
              <option value="" disabled>
                Escolha
              </option>
              {BUSINESS_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <Field id="comercial-mensagem" label="Mensagem (opcional)" error={errors.message}>
          <textarea
            id="comercial-mensagem"
            name="message"
            rows={3}
            maxLength={MAX_MESSAGE}
            placeholder="Conte sobre a casa e a carta de vinhos."
            defaultValue={values.message}
            aria-invalid={!!errors.message}
            aria-describedby={describedBy("comercial-mensagem", errors.message)}
            className={cn(inputClass, "resize-y")}
          />
        </Field>

        <div className="hidden" aria-hidden>
          <label htmlFor="comercial-site">Não preencha</label>
          <input id="comercial-site" name="site" tabIndex={-1} autoComplete="off" />
        </div>

        <div>
          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              name="consent"
              required
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? "comercial-consent-erro" : undefined}
              className="mt-1 size-4 accent-wine"
            />
            <span>
              Tenho 18 anos ou mais e aceito que a Ander &amp; Oliveira me responda pelo WhatsApp
              sobre este pedido. Li a{" "}
              <Link href="/privacidade" className="underline">
                política de privacidade
              </Link>
              .
            </span>
          </label>
          {errors.consent ? (
            <p id="comercial-consent-erro" className="mt-2 text-sm text-destructive">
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
        {pending ? "Enviando…" : "Enviar contato"}
      </button>

      <div id="comercial-aviso" aria-live="polite" className="mt-4 text-sm">
        {state.status === "indisponivel" ? (
          <p className="text-muted-foreground">
            O contato pelo site ainda não está ligado. Volte em breve.
          </p>
        ) : null}
        {state.status === "erro" ? (
          <p className="text-destructive">
            Não conseguimos enviar agora. Tente de novo em instantes.
          </p>
        ) : null}
        {state.status === "inicial" || state.status === "invalido" ? (
          <p className="text-muted-foreground">Sem compromisso de compra.</p>
        ) : null}
      </div>
    </form>
  );
}
