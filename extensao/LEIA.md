# Extensão do navegador (Chrome e Edge)

Um botão na barra do navegador que abre uma janelinha com:

- o **versículo do dia**, animado (é o widget do próprio site);
- uma **busca** na Bíblia (referência ou palavra);
- atalhos para **Ler a Bíblia**, **Devocional do dia**, **Para crianças**, **Louvores**, **Atividades e jogos** e **Para professores**.

Também acrescenta ao menu do botão direito: selecione um texto em qualquer página e escolha **Procurar "…" na Bíblia em Desenhos**.

- Funciona em português, inglês, espanhol e francês, seguindo a língua do navegador.
- Não coleta nenhum dado, não tem anúncios e só pede uma permissão: `contextMenus`, para o menu do botão direito.

## Testar no seu computador

1. Abra `edge://extensions` (no Chrome, `chrome://extensions`).
2. Ligue o **Modo de desenvolvedor**.
3. Clique em **Carregar sem compactação** e escolha esta pasta (`extensao`).
4. O ícone aparece na barra; se não aparecer, fixe-o pelo ícone de quebra-cabeça.

## Gerar o pacote para as lojas

No PowerShell, na pasta do site:

```powershell
Compress-Archive -Path extensao\* -DestinationPath extensao.zip -Force
```

O `extensao.zip` não vai para o GitHub (está no `.gitignore`). Antes de gerar uma versão nova, aumente `"version"` no `manifest.json`.

## Publicar

### Microsoft Edge (grátis)

1. Entre em https://partner.microsoft.com/dashboard/microsoftedge/overview com uma conta Microsoft e faça o cadastro de desenvolvedor (gratuito).
2. **Create new extension**, envie o `extensao.zip`.
3. Preencha a página da loja (os textos prontos estão abaixo), escolha a categoria **Education** e envie para revisão.

### Google Chrome (taxa única de US$ 5 do Google)

1. Entre em https://chrome.google.com/webstore/devconsole e faça o cadastro de desenvolvedor. O Google cobra uma taxa única de US$ 5.
2. **Novo item**, envie o `extensao.zip`.
3. Em **Práticas de privacidade**: marque que **não coleta dados** e explique a permissão `contextMenus` ("menu do botão direito para procurar o texto selecionado na Bíblia"). A política de privacidade é https://abibliaemdesenhos.com.br/creditos#privacidade.
4. Preencha a página da loja e envie para revisão.

### Textos para a página da loja

- **Nome:** A Bíblia em Desenhos
- **Resumo:** O versículo do dia e atalhos para ler a Bíblia, o devocional, as atividades para crianças e os louvores. Gratuito, sem anúncios.
- **Descrição:** A extensão do site A Bíblia em Desenhos, um projeto livre e gratuito para contar a história da Bíblia a qualquer pessoa, de qualquer idade. Toque no ícone para ver o versículo do dia, procurar na Bíblia ou ir direto para o devocional, as atividades para crianças, os louvores e a página para professores. Selecione um texto em qualquer página e procure na Bíblia pelo botão direito. Não coleta dados e não tem anúncios. É proibida a venda.
- **Imagens:** as lojas pedem ao menos uma captura de tela (1280×800 ou 640×400). O ícone de 128 px está em `icones/icone-128.png`.
