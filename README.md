# Ander & Oliveira

Site da vinícola Ander & Oliveira — vinhos de altitude do Cerrado goiano.

Regras de trabalho para pessoas e agentes: veja [AGENTS.md](AGENTS.md).

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em http://localhost:3000.

## Comandos

| Comando                 | O que faz                                            |
| ----------------------- | ---------------------------------------------------- |
| `npm run dev`           | servidor local                                       |
| `npm run check`         | Biome, TypeScript, Knip, dependency-cruiser e Vitest |
| `npm run test:coverage` | testes de unidade com cobertura                      |
| `npm run e2e`           | testes Playwright (rode `npm run build` antes)       |

No CI (GitHub Actions) tudo isso roda em cada PR, e a cobertura vai para o Codecov.
