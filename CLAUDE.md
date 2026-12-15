# A Bíblia em Desenhos: orientações para o Claude

Site evangelístico, **livre e gratuito**, no GitHub Pages (`abibliaemdesenhos.com.br`). Fale com o dono em **português do Brasil**, em linguagem simples.

## Leia antes de mexer

- [docs/HANDOFF.md](docs/HANDOFF.md): onde o trabalho parou
- [docs/ROADMAP.md](docs/ROADMAP.md) e [docs/GAME_CATALOG.md](docs/GAME_CATALOG.md): o que fazer e o que já existe
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) e [docs/GAME_ENGINE.md](docs/GAME_ENGINE.md): como o site é e como criar um jogo
- [docs/TESTING.md](docs/TESTING.md): testes e critérios de aceitação
- [docs/CONTENT_GUIDELINES.md](docs/CONTENT_GUIDELINES.md), [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md), [docs/PERFORMANCE.md](docs/PERFORMANCE.md), [docs/DECISIONS.md](docs/DECISIONS.md)

## Regras que não mudam

- Proibida a venda. Sem anúncios, cobrança ou itens pagos.
- O repositório é **público**: nunca pôr segredo, token ou e-mail no código. Tokens e senhas são digitados pelo dono, nunca pelo Claude.
- Todo louvor mostra os direitos dos artistas.
- Não pular anúncios do YouTube nem burlar a reprodução em segundo plano.
- Não disfarçar pedidos para passar de bloqueios de outros serviços.
- Sem backend, sem cadastro, sem multiplayer online, sem dados pessoais de crianças.
- Sem dependências externas nem build (ver DECISIONS).
- Funcionar em qualquer largura, com margem dos lados, e manter o voltar do navegador.
- Todo texto novo em pt, en, es e fr (`ferramentas/traducao/ui_extras.py`, depois regenerar com o comando de `ferramentas/traducao/LEIA.md`).
- Chinês e mandarim: só se o dono pedir.
- Grandes mudanças de estrutura: apresentar o plano e esperar a aprovação.

## Publicar uma versão

1. Subir a versão: `?v=N` em index, atividades, creditos, widget e professores; `var V` em `js/idioma.js`; `VERSAO = 'bd-N'` em `sw.js`.
2. `node --check` nos JS alterados; testes de [docs/TESTING.md](docs/TESTING.md).
3. Atualizar `CHANGELOG.md` e `docs/HANDOFF.md`.
4. Commit em português, `git fetch`, `git push`.
5. Contar ao dono o que mudou e o número da versão, dizendo o que não foi testado.
