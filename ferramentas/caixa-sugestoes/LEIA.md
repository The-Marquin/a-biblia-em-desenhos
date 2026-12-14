# Caixa de sugestões (Cloudflare Worker)

Endereço do serviço: https://caixa-sugestoes-biblia.m-v-c-a.workers.dev/aviso

O formulário "Sugestões, melhorias e denúncias" do site envia a mensagem para este pequeno serviço. Ele cria um aviso (issue) no repositório **privado** `The-Marquin/a-biblia-em-desenhos-avisos`.

- Quem escreve não precisa de conta no GitHub.
- O e-mail fica só no repositório privado. O GitHub avisa o dono do site por e-mail a cada mensagem nova.
- Tem proteção contra robôs (campo escondido e envio rápido demais) e limite de 5 envios por minuto por pessoa.
- Se o serviço estiver fora do ar, o formulário oferece enviar pelo GitHub (público, sem o e-mail).
- O plano gratuito da Cloudflare basta (100 mil envios por dia).

## Ativar (uma vez só)

1. **Conta na Cloudflare:** crie uma conta grátis em https://dash.cloudflare.com/sign-up.
2. **Token do GitHub**, só para criar avisos no repositório privado:
   1. Abra https://github.com/settings/personal-access-tokens/new.
   2. Em "Token name" coloque `caixa-sugestoes`. Em "Expiration" escolha a data mais longa que aparecer.
   3. Em "Repository access" escolha "Only select repositories" e marque `a-biblia-em-desenhos-avisos`.
   4. Em "Permissions", "Repository permissions", deixe **Issues** em **Read and write**. Não precisa de mais nada.
   5. Clique em "Generate token" e copie o token. Ele não aparece de novo.
3. **No terminal**, nesta pasta (`ferramentas/caixa-sugestoes`):
   ```
   npm install
   npx wrangler login
   npx wrangler secret put GITHUB_TOKEN
   npx wrangler deploy
   ```
   - `wrangler login` abre o navegador para você autorizar.
   - `secret put` pede o token: cole e aperte Enter. Ele fica guardado na Cloudflare, nunca no código.
   - `deploy` mostra o endereço do serviço, algo como `https://caixa-sugestoes-biblia.SEU-NOME.workers.dev`.
4. **No site:** em `js/contato.js`, coloque esse endereço seguido de `/aviso` em `var API = '...'`, suba a versão do site e publique.

## Manutenção

- Para trocar o token quando vencer: crie outro (passo 2) e rode `npx wrangler secret put GITHUB_TOKEN` de novo.
- Endereços que podem usar o serviço: `ORIGENS`, no `wrangler.toml`.
- Para ver erros: `npx wrangler tail` mostra o que o serviço registra em tempo real.
- Teste local: `npx wrangler dev --port 8787` (com um arquivo `.dev.vars` contendo `GITHUB_TOKEN=...`, que não vai para o GitHub).
