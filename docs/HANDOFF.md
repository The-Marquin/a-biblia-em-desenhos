# Continuidade

Onde o trabalho parou e o que vem a seguir. Atualize ao fim de cada sessão de trabalho.

## Estado atual (15/12/2026)

- **Versão no ar:** 57.
- **Fase do roadmap:** 2 em andamento. Prontos (v57): núcleo dos jogos novos (`jogos.js`, `painel.js`, `arcade.js`, `cena-busca.js`) e 5 jogos: Sete dias da criação, Detetive bíblico, Quem disse isso?, Encontre a ovelha perdida e Pesca milagrosa. **Próximo (v58):** motores `mundo` e `construir`, Missão de Noé, Armadura de Deus, Cinco pães e dois peixes, Encontre as diferenças e Frutos do Espírito.
- **Desenvolvimento:** só o Claude, por decisão do dono (ver D-009 em [DECISIONS.md](DECISIONS.md)).

## Para começar uma sessão

1. Ler `CLAUDE.md`, este arquivo e o [ROADMAP.md](ROADMAP.md).
2. `git status` e `git log -5`.
3. Subir o servidor local: `python ferramentas/servidor.py 8765`.

## Pendências fora do roadmap

- Publicar a extensão do navegador nas lojas do Edge e do Chrome (tarefa do dono, pasta `extensao/`).
- Conferir, com login, o passo "Salvar" do YouTube na playlist.
- Testar a Aventura e o Tabuleiro num celular de verdade (o toque no mapa só foi testado no navegador do computador imitando um celular).

## Problemas conhecidos

- O menu "baixar" fechado aparece como falso positivo na varredura de quebras.
- A Aventura continua com a partida em `bd-aventura` (onde a pessoa está no mapa); lugares, álbum e conquistas já vão para `bd-progresso`.
- As conquistas "Amigo dos animais", "Construtor da arca" e "Conhecedor das parábolas" aparecem como "em breve" até existirem os jogos delas.
