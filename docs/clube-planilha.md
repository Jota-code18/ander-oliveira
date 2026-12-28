# Inscrições do Clube de Fundadores na Planilha Google

Até a loja na Shopify ficar pronta, o formulário do site envia cada inscrição para uma Planilha Google. Depois, a planilha é exportada em CSV e importada como clientes na Shopify.

## 1. Criar a planilha

1. Crie uma planilha chamada **Clube de Fundadores** na conta Google da vinícola.
2. Na primeira linha, escreva os cabeçalhos: `Data | Nome | WhatsApp | Cidade | Garrafas | Origem`.
3. Crie uma segunda aba chamada **Comercial**, com os cabeçalhos `Data | Casa | Nome | WhatsApp | Cidade | Tipo | Mensagem`. Ela recebe os contatos da página Para restaurantes.

## 2. Colar o script

1. Na planilha, abra **Extensões → Apps Script**.
2. Apague o conteúdo e cole o código abaixo.
3. Troque `TROQUE-POR-UMA-SENHA-LONGA` por uma senha longa e aleatória (ela impede que outras pessoas escrevam na planilha).

```js
const TOKEN = "TROQUE-POR-UMA-SENHA-LONGA";

function doPost(e) {
  if (!e || !e.parameter || e.parameter.token !== TOKEN) {
    return ContentService.createTextOutput("negado");
  }
  const dados = JSON.parse(e.postData.contents);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const planilha = SpreadsheetApp.getActiveSpreadsheet();
    if (dados.origem === "comercial") {
      // Contatos da página Para restaurantes vão para a aba "Comercial".
      planilha
        .getSheetByName("Comercial")
        .appendRow([
          dados.criadoEm || new Date().toISOString(),
          String(dados.company || "").slice(0, 100),
          String(dados.name || "").slice(0, 80),
          "'" + String(dados.whatsapp || ""),
          String(dados.city || ""),
          String(dados.type || ""),
          String(dados.message || "").slice(0, 600),
        ]);
    } else {
      planilha
        .getSheets()[0]
        .appendRow([
          dados.criadoEm || new Date().toISOString(),
          String(dados.name || "").slice(0, 80),
          "'" + String(dados.whatsapp || ""),
          String(dados.city || ""),
          dados.bottles || "",
          dados.origem || "site",
        ]);
    }
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput("ok");
}
```

## 3. Publicar

1. Clique em **Implantar → Nova implantação → Tipo: App da Web**.
2. Executar como: **Eu**. Quem pode acessar: **Qualquer pessoa**.
3. Autorize o acesso quando o Google pedir e copie a **URL do app da Web** (termina em `/exec`).

## 4. Ligar ao site

Na Vercel, em **Settings → Environment Variables**, crie:

- Nome: `CLUBE_WEBHOOK_URL`
- Valor: `URL-DO-APP/exec?token=SUA-SENHA`

Faça um novo deploy. A partir daí, cada inscrição vira uma linha na planilha. Os contatos de Para restaurantes usam a mesma URL; se um dia quiser outra planilha para eles, crie `COMERCIAL_WEBHOOK_URL`.

> A URL com a senha é um segredo: não publique no repositório nem em mensagens públicas.

## 5. Migrar para a Shopify (depois)

Exporte a planilha em CSV e importe em **Clientes → Importar** na Shopify, marcando a tag `clube-fundadores`. Quem deu consentimento no site pode receber o aviso de abertura pelo WhatsApp.
