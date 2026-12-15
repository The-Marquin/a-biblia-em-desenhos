# Continuidade

Onde o trabalho parou e o que vem a seguir. Atualize ao fim de cada sessão de trabalho.

## Estado atual (15/12/2026)

- **Versão no ar:** 55.
- **Fase do roadmap:** 0 concluída (auditoria e documentação). **A Fase 1 espera a aprovação do dono**, porque muda a página de Atividades (vitrine, carregamento sob demanda, progresso).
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

- A página de Atividades carrega os 19 jogos de uma vez (~430 KB de JS). Resolver na Fase 1.
- O menu "baixar" fechado aparece como falso positivo na varredura de quebras.
- A Aventura e o Tabuleiro guardam o progresso em chaves próprias (`bd-aventura`); serão migrados para `bd-progresso` na Fase 1.
