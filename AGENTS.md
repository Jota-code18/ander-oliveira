# Ander & Oliveira — site

Site institucional e de lançamento da vinícola Ander & Oliveira (vinhos de altitude do Cerrado, Goiás).
Idioma do site, das issues, dos PRs e dos commits: português do Brasil.

Estas regras valem para qualquer pessoa ou agente de IA, de qualquer modelo, que trabalhe neste repositório.

## Fluxo de trabalho (obrigatório)

- Toda tarefa (correção, melhoria ou nova função) começa com uma **Issue** no GitHub, usando os templates de `.github/ISSUE_TEMPLATE`.
- Uma branch por issue: `tipo/numero-descricao` (ex.: `feat/12-formulario-reserva`).
- Todo deploy passa por **Pull Request**. A descrição do PR cita a issue (`Closes #12`).
- Commits no padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/) (`feat:`, `fix:`, `chore:`, `test:`, `docs:`), verificados pelo commitlint.
- PR só é mesclado com CI verde: Biome, Knip, dependency-cruiser, Vitest, Playwright e cobertura no Codecov.
- Ao terminar uma tarefa, marque os critérios de aceite da issue.

## Stack

Next.js (App Router) · TypeScript estrito · Tailwind CSS v4 · shadcn/ui com tema do Tweakcn · Motion · Vercel.

**Loja: Shopify headless.** O site é feito em Next.js na Vercel; produtos, preços, estoque, Clube de Fundadores e checkout vêm da Shopify pela Storefront API (canal Headless). O checkout é o da própria Shopify. Não reimplementar carrinho, pagamento ou estoque fora da Shopify.

## Estrutura de pastas

- `app/`: rotas (App Router), `layout.tsx`, `globals.css`.
- `components/ui/`: componentes do shadcn/ui (adicionar com `npx shadcn@latest add <nome>`).
- `components/`: componentes do site, por seção.
- `lib/`: utilitários e integrações (`lib/utils.ts`; `lib/shopify/` para a Storefront API).
- `public/`: arquivos estáticos (`llms.txt`, imagens, favicon).
- `docs/`: documentação do projeto (palavras-chave em `docs/seo.md`).

## Regras de interface

- `app/globals.css` é a **única fonte** de cores, fontes, raios e curvas de animação. Nunca escreva cor, fonte ou tamanho fixo direto no componente; use os tokens.
- **HTML semântico**: `header`, `nav`, `main`, `section` com título, `article`, `aside`, `footer`; um único `h1` por página; hierarquia de títulos sem saltos.
- **Motion Principles**: todo elemento que carrega dado tem skeleton no formato do conteúdo final; imagens e vídeos abaixo da dobra com lazy loading; animações suaves de entrada, saída, carregamento e progresso; respeitar `prefers-reduced-motion`.
- **Acessibilidade WCAG AA**: contraste mínimo 4,5:1, foco visível, navegação por teclado, texto alternativo em toda imagem. O Ouro Capim Seco (`#C9A961`) nunca é usado como texto sobre fundo claro.
- **Identidade**: seguir o Brand Book v1.0 da casa (guardado fora do repositório). Paleta: Vinho Cabernet `#4A0E1F`, Terra do Cerrado `#A0522D`, Negro Carvão `#1A1A1A`, Ouro Capim Seco `#C9A961`, Verde Cerrado `#3D4F3A`, Bege Pergaminho `#E8DCC4`. Fontes: Cormorant Garamond, Inter, JetBrains Mono.
- **Marca no código**: logo, "&" e filete em `components/brand/` (o "&" é Cormorant Garamond itálico 300 em ouro, só sobre fundo escuro). Botões e links com cara de botão usam `buttonVariants` de `components/ui/button.ts` (bordas em pílula); cartões usam `rounded-2xl`.
- **Voz**: pausada, confiante, sem rodeios. Tom tranquilo, de quem apresenta o próprio trabalho sem alarde. Sem pioneirismo nem heroísmo ("plantamos onde poucos acreditaram", "contra tudo e todos", comparações com o Velho Mundo). Sem superlativos ("o melhor vinho premium do Brasil") e sem clichês de notas de prova; prefira fatos simples do Cerrado e da família.

## SEO, AEO e GEO

- Toda página nova precisa de: `title` (até 60 caracteres), meta description (até 155), Open Graph, dados estruturados JSON-LD e entrada no `sitemap.xml`.
- Manter `public/llms.txt` atualizado sempre que páginas ou rótulos mudarem.
- Uma palavra-chave principal por página, presente no title, no `h1`, na URL e no primeiro parágrafo (lista em `docs/seo.md`).
- Conteúdo que responde perguntas diretas em blocos de 40 a 60 palavras, com números e autoria nomeada.
- Metas de Core Web Vitals no celular: LCP < 2,5 s, CLS < 0,1, INP < 200 ms.

## Observabilidade

- Erros e performance capturados pelo **Sentry** (cliente e servidor), com source maps.
- Tracing com **OpenTelemetry** (`@vercel/otel`); Vercel Analytics e Speed Insights.
- Nunca enviar dados pessoais (nome, telefone) nos eventos.

## Qualidade e testes

- **Biome** para lint e formatação, **Knip** para código morto, **dependency-cruiser** para o contrato de arquitetura, **commitlint** para commits.
- **Vitest** para testes de unidade e integração; **Playwright** para ponta a ponta; cobertura enviada ao **Codecov**.
- **Stryker** (testes de mutação) nos módulos de lógica: formulário de reserva e verificação de idade.
- Toda função nova vem com teste; todo fluxo crítico (verificação de idade, reserva) tem teste Playwright.

## Conformidade

- Verificação de idade 18+ em todo o site (sem bloquear robôs de busca).
- Rodapé e peças com as advertências: "Beba com moderação. Venda proibida para menores de 18 anos."
- Formulários com consentimento LGPD explícito e link para a política de privacidade.
- Não publicar provas sociais inventadas: depoimentos, logos e números só com autorização e quando forem reais.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
