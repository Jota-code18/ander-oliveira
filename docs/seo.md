# Palavras-chave por página

Uma palavra-chave principal por página. Lista inicial; refinar com volumes de busca.

| Página             | Palavra-chave principal                                          | Secundárias                          |
| ------------------ | ---------------------------------------------------------------- | ------------------------------------ |
| /                  | vinho do Cerrado                                                 | vinícola em Goiás, vinho goiano      |
| /primeira-safra    | lançamento vinho goiano                                          | primeira safra, reserva de vinho     |
| /vinhos            | vinho goiano                                                     | vinho de altitude, vinho brasileiro  |
| /saura             | Saurá Syrah                                                      | Syrah brasileiro, vinho do Cerrado   |
| /a-casa            | vinícola em Goiás                                                | vinícola Nerópolis, Ander & Oliveira |
| /terroir           | vinho de altitude                                                | terroir do Cerrado, solo do Cerrado  |
| /para-restaurantes | vinho para restaurante Goiânia                                   | carta de vinhos, fornecedor de vinho |
| /diario            | vinho do Cerrado (artigos: vinho de inverno, servir vinho tinto) | harmonização, safra                  |

A casa não recebe visitas nem faz eventos na vinícola, por isso não há página de enoturismo.

## Onde fica cada peça

- `lib/seo.ts`: lista de páginas (`pages`) e geradores de JSON-LD. Página nova entra em `pages`.
- `app/sitemap.ts` e `app/robots.ts`: gerados a partir de `lib/seo.ts`.
- `public/images/og.jpg`: imagem de compartilhamento padrão (1200×630), usada por `openGraphFor(caminho)` em toda página.
- `public/llms.txt`: resumo para buscadores de IA. Atualizar junto com páginas e rótulos.
- O evento do lançamento (JSON-LD `Event`) só aparece quando `site.launchDate` tiver a data exata.
