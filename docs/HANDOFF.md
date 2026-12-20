# Continuidade

Onde o trabalho parou e o que vem a seguir. Atualize ao fim de cada sessão de trabalho.

## Estado atual (20/12/2026)

- **Versão no ar:** 69. Na v69 saíram os jogos de turma e família (Fase 4, parte 3): Quiz em equipes, Roleta bíblica, Mímica e desenho bíblico, Bingo bíblico e Gincana bíblica (`js/jogos/quiz-equipes.js`, `roleta.js`, `mimica.js`, `bingo.js`, `gincana.js`), quase todos no motor novo `js/nucleo/sorteio.js` (equipes, placar, roleta, relógio, cartas de mímica `MIMICA`, desafios `DESAFIOS` e as provas, que usam QUIZ, VF, QUEM_SOU e VERSICULOS); o bingo usa PARES e gera cada cartela pelo número (semente), para conferir. O **modo apresentação** fica em `js/nucleo/vitrine.js` (classe `apresentando` no html, `zoom` CSS na seção do jogo, tela cheia quando o navegador deixa); 41 jogos e atividades. Na v68 saíram Monte seu cenário (`js/jogos/cenario.js`, 8 desafios) e o Estúdio de quadrinhos (`js/jogos/quadrinhos.js`, 4 histórias prontas e modo apresentar), os dois no palco comum `js/nucleo/palco.js` (fundos, figuras de `js/desenhos.js`, balões, arrastar, salvar e imprimir); 36 jogos e atividades. Para virar imagem, o SVG passa pelo leitor de HTML (`Palco.xml`), porque alguns desenhos de `js/desenhos.js` repetem atributos e o XML recusa. Na v67 começou a Fase 4: o Colorir ganhou pincel, borracha, carimbos, desfazer, tela em branco e pintura por números (6 desenhos com chave de cores em `NUMEROS`, `js/jogos.js`), e saiu o Estúdio de cartões (`js/jogos/cartoes.js`: cartão, marcador e pergaminho; usa `js/versiculo-dia.js`); 34 jogos e atividades. Na v66, Belém ganhou os pastores e os magos na Aventura no tempo de Jesus (`js/aventura.js`: rebanho, versículo, viagem dos magos, presentes; 18 provas; quem já tinha jogado não perde as fases abertas). Com isso a **Fase 3 terminou**. Na v65, mais duas aventuras: As viagens de Paulo (`js/jogos/paulo.js`: navegação pelo mar Egeu no motor mundo, cartas, gravetos de Malta no motor busca) e As parábolas de Jesus (`js/jogos/parabolas.js`: semeador, moeda perdida na busca, bom samaritano no mundo, casa na rocha no construir, filho que voltou no montar); 33 jogos. O mundo ganhou `vestir(svg)`. Na v64, duas grandes aventuras novas: José do Egito (`js/jogos/jose.js`: busca das espigas e mapa dos celeiros) e A jornada de Moisés (`js/jogos/moises.js`: labirinto do deserto no motor mundo, maná no arcade, mandamentos no montar, tabernáculo no construir); 31 jogos. Na v63, o Devocional de hoje tem o céu de `js/ceu.js` na seção inteira (o widget entra com `?embutido=1`, transparente, e avisa a altura por postMessage; o tempo da cidade passa pela localStorage), a criança lendo (`CEU.crianca`) e o mesmo versículo do dia, com `VERSICULO_SOBRE` em `js/extras-dados.js`. Na v62, professores mostra a aula deste domingo no topo e as aulas anteriores no fim (Aula 1 = 4/1/2026). Na v61: Devocional de hoje (junto com o versículo do dia; dados em `DEVOCIONAL_MAIS` e `DEVOCIONAL_TEMA`, em `js/extras-dados.js`, na mesma ordem de `VERSICULOS_DIA`), tempo da cidade no widget (Open-Meteo, só se a pessoa tocar) e aulas de domingo em professores.
- **Fase do roadmap:** 2 concluída (v57 e v58): núcleo dos jogos novos (`jogos.js`, `painel.js`, `arcade.js`, `cena-busca.js`, `construir.js`, `mundo.js`) e 10 jogos. O dono pediu os jogos "o mais realista possível": fiéis à Bíblia e à época, desenhos detalhados e movimento natural (vale para os próximos jogos também). Fase 3 começou na v60 (Davi e o gigante, A aventura de Jonas). As capas da vitrine ficam em `js/nucleo/capas.js`. José do Egito e Moisés saíram na v64; Paulo e as Parábolas, na v65. Belém ampliada na v66: a Fase 3 terminou. Fase 4, plano aprovado em 4 partes: (1) Colorir ampliado e Estúdio de cartões, v67 ✅; (2) Monte seu cenário + Estúdio de quadrinhos, v68 ✅; (3) jogos para turma e família e modo apresentação, v69 ✅; **próximo:** (4) para professores (gerador de atividades e provas, plano de aula, certificados, desafio em família).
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
