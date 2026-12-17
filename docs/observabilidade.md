# Observabilidade

## O que já está no código

- **Sentry** (erros e performance, cliente e servidor): `instrumentation.ts`, `instrumentation-client.ts` e `lib/observability.ts`. Fica desligado enquanto não houver DSN.
- **OpenTelemetry** com `@vercel/otel` em `instrumentation.ts`.
- **Vercel Analytics** e **Speed Insights** no `app/layout.tsx`. Só coletam no site publicado na Vercel.

## Dados pessoais

`scrubEvent` (em `lib/observability.ts`) roda antes de todo envio ao Sentry: tira usuário, IP, cookies, corpo de formulário, campos como nome e WhatsApp, e qualquer número parecido com telefone. `sendDefaultPii` fica `false`.

## Como ligar o Sentry

1. Criar conta em sentry.io (plano grátis serve) e um projeto **Next.js**.
2. Na Vercel, em Settings → Environment Variables, criar:
   - `NEXT_PUBLIC_SENTRY_DSN` e `SENTRY_DSN`: o DSN do projeto (o mesmo valor nas duas).
   - `SENTRY_ORG` e `SENTRY_PROJECT`: os nomes (slugs) da organização e do projeto.
   - `SENTRY_AUTH_TOKEN`: token de organização (Settings → Auth Tokens). Marcar como Sensitive. Ele só serve para enviar os source maps no build.
3. Na Vercel, ligar **Analytics** e **Speed Insights** na aba de cada um.
4. Fazer um novo deploy.
