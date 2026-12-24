# Continuidade

Onde o trabalho parou e o que vem a seguir. Atualize ao fim de cada sessão de trabalho.

## Estado atual (24/12/2026)

- **Versão no ar:** 116. Saiu a Parte 4 e **a Fase 14 terminou**. A próxima fase é decisão do dono.
  - Jornada: 59 capítulos. Álbum: 58 personagens (`ALBUM_AT = 31`). Passaporte: 35 lugares (Hebrom e Samaria são novos). Trilhas: 14. Ao mudar esses números, acertar também `js/nucleo/conquistas.js`.
  - Texto escrito pela pessoa (nome, equipe, oração, título) leva `data-sem-traducao` no elemento, para o `idioma.js` não traduzir.
  - `sem-traducao.js` só acha `T('…')` escrito no código; textos em listas (fichas, capítulos, trilhas, mapa) precisam ser conferidos à parte.
  - Num teste da v115 o jogo de Samuel não abriu sem internet; não se repetiu, e a causa não foi achada. A v116 confere os arquivos no fim do download.
  - Dependem do dono: testar num celular de verdade e publicar a extensão.
- Na v115 saiu a Parte 3 da Fase 14: `simeao-ana.js`, `bartimeu.js` e `dez-leprosos.js`, cada um com cena (`a: 52`), capa e conquista. São 90 cenas e 127 atividades.
  - O pátio do templo está em três lugares: no jogo (`TEMPLO`) e, como `PATIO`, em `historia.js` e `capas.js`, porque a página inicial e as capas não carregam `EPOCA`.
- Na v114 saiu a Parte 2 da Fase 14: `doze-espias.js`, `abigail.js` e `ezequiel.js`, cada um com cena (`a: 52`), capa e conquista. São 87 cenas e 124 atividades.
  - Os três usam `EPOCA`.
  - Quem carrega algo numa vara usa o gesto `abertos` com as mãos desenhadas por cima, para não ficar com três mãos.
  - `T('Ana')` é a mãe de Samuel (Hannah em inglês); para a profetisa de Lucas 2, usar "A profetisa Ana".
- Na v113 saiu a Parte 1 da Fase 14: `missao-noe`, `davi`, `jonas`, `jose` e `moises` redesenhados, sem mudar textos, ids nem progresso.
  - `js/nucleo/epoca.js` (`window.EPOCA`): peças de época (tenda, casa, vila, camelo com carga, faraó, palácio, Nilo, sarça, coluna de nuvem, balão de sonho) e posições `ajoelhado`, `curvado` e `sentado`. Quem usa põe o arquivo em `motores` no catálogo. As capas (`capas.js`) não podem usar.
  - `ferramentas/teste/jogador.js` joga também mundo, arcade, construir e cena-busca, e as telas próprias; `galeria.js` fotografa os mapas.
- Na v112 saiu a Parte 4 e **a Fase 13 terminou**.
  - Jornada: 53 capítulos. Álbum: 51 personagens (`ALBUM_AT = 28`). Passaporte: 33 lugares (Jope e Cesareia são novos). Trilhas: 13. Ao mudar esses números, acertar também `js/nucleo/conquistas.js`.
  - Dependem do dono: testar num celular de verdade e publicar a extensão.
- Na v111 saiu a Parte 3 da Fase 13: `filha-jairo.js`, `marta-maria.js` e `dorcas-cornelio.js`, cada um com cena (`a: 52`), capa e conquista. São 84 cenas e 121 atividades.
  - Testes: se o servidor local recusar pedidos, está aberto de uma versão antiga do `ferramentas/servidor.py`; feche e abra de novo.
- Na v110 saiu a Parte 2 da Fase 13: `isaque-rebeca.js`, `jo.js` e `josias.js`, cada um com cena (`a: 52`), capa e conquista. São 81 cenas e 118 atividades.
  - Em `jo.js`, `SENTADO(figura, cor, escala)` desenha a pessoa sentada no chão.
- Na v109 saiu a Parte 1 da Fase 13 (aprovada em 23/12/2026, 4 partes no ROADMAP): seis cenas novas em `js/historia.js`, para jogos que não tinham cena. São 78 cenas.
  - **Cena nova sempre leva `a: N`**, com N = a primeira semana que ainda não apareceu na página dos professores (semana 0 = 4/1/2026; a Aula 52 é a semana 51). `CENA_DA_SEMANA(semana)` escolhe a cena da aula e pula as que ainda não existiam. Sem o `a`, as aulas passadas e os links delas mudam de história.
  - Cena nova também precisa de: `CENAS` e `NOMES` em `JOGO_DA_HISTORIA`; versão curta em `js/historia-criancas.js`; título, texto e versão curta em `js/i18n/<l>-historia.js` (à mão); e o número total nos textos (index, README, `ui.py`, `ui_extras.py`, `linha-tempo.js`, `catalogo.js`). Depois, gerar as traduções.
  - O lugar da leitura fica em `bd-leitura` (título em português); `bd-cena` (número) só é lido de quem vem de antes da v109.
- Na v108 saiu a Parte 4 e **a Fase 12 terminou**.
  - Jornada: 47 capítulos, até Apocalipse. Álbum: 44 personagens (`ALBUM_AT = 25`). Passaporte: 31 lugares (Siquém é novo). Trilhas: 12. Ao mudar esses números, acertar também `js/nucleo/conquistas.js`.
  - `js/nucleo/baixar.js`: "Baixar todas as atividades", em Meu progresso e em professores.html. A lista de arquivos vem das páginas e do CATALOGO. Guarda no cache `bd-N`; a cada versão nova, quem baixou é avisado para baixar de novo.
  - `ferramentas/servidor.py` ganhou fila maior: antes, vários navegadores de teste ao mesmo tempo perdiam arquivos.
  - Dependem do dono: testar num celular de verdade e publicar a extensão.
- Na v107 saiu a Parte 3 da **Fase 12**: `sobre-aguas`, `criancas-jesus` e `jesus-voltara` (este atende às três últimas cenas). Nenhuma cena de `CENAS` (js/historia.js) tem mais `~`.
  - `criancas-jesus` não marca lugar: a Bíblia não dá o nome da cidade.
- Na v106 saiu a Parte 2 da **Fase 12**: `maria-gabriel`, `nicodemos` e `sermao-monte`.
- Na v105 saiu a Parte 1 da **Fase 12** (aprovada em 23/12/2026, 4 partes no ROADMAP): `rei-davi`, `dois-reinos` e `jeremias`.
- Na v104 saiu a Parte 4 e **a Fase 11 terminou**:
  - Jornada: 38 capítulos. Álbum: 42 personagens (`ALBUM_AT = 24`). Passaporte: 30 lugares. Trilhas: 11. Ao mudar esses números, acertar também `js/nucleo/conquistas.js`.
  - `cana` marca a personagem `maria` (antes `jesus`).
  - O sw.js é ligado no fim de `js/idioma.js`, em todas as páginas, e a página guarda os arquivos que já usou. O painel de navegador do Claude não aceita service worker: testar com o Edge invisível (ver docs/TESTING.md).
  - Mapa: antes de publicar um lugar novo, conferir os rótulos nas quatro línguas (os nomes têm tamanhos diferentes).
  - Código de conquista nunca pode repetir (aconteceu na v103).
- Na v103 saiu a Parte 3 da Fase 11:
  - Aventuras novas: `js/jogos/cana.js`, `js/jogos/quatro-amigos.js` e `js/jogos/filipos.js` (as três só com o Painel). Total: 103 jogos.
  - Conquistas `ate-a-borda`, `amigo-de-verdade`, `louvor-na-prisao`; capas em `capas.js`.
  - `TAMBEM`, em `js/historia.js`: jogo que conta parte de uma cena cujo botão leva a outro jogo (`quatro-amigos` → Jesus cura os doentes).
  - Os jogos marcam os personagens `quatro-amigos` e `silas` e os lugares Caná, Cafarnaum e Filipos. Conferir na Parte 4 o que falta no álbum e no passaporte.
- Na v102 saiu a Parte 2 da Fase 11:
  - Aventuras novas: `js/jogos/babel.js` (conta as duas cenas, Caim e Abel e a torre), `js/jogos/sansao.js` e `js/jogos/isaias.js` (as três só com o Painel). Total: 100 jogos.
  - Conquistas `paz-entre-irmaos`, `forca-de-deus`, `eis-me-aqui`; capas em `capas.js`.
  - Os jogos já marcam os personagens `abel`, `sansao` e `isaias`, ainda sem ficha no álbum, e o lugar Babel, ainda fora do passaporte: isso é da Parte 4.
  - `NUMERACAO`, em `js/idioma.js`: versículos com outro número na Bíblia em espanhol ou francês. `I18N.numero(ref)` faz a troca, e `gen.js` lê a mesma lista. O robô de referências só acusa versículo que não existe, não o que existe com outro texto.
  - `ferramentas/teste/jogador.js`: `Jogador.jogar('babel')` joga até o fim e revisa cada tela.
- Na v101 saiu a Parte 1 da Fase 11 (cada história leva ao seu jogo):
  - `JOGO_DA_HISTORIA`, no fim de `js/historia.js`, é a lista única de cena e jogo. `jogo(cena)` dá `{ id, nome, proprio }`; `cena(id)` dá `{ n, t }`. Com `~` na frente, o jogo só combina com o tema: vale para as aulas, não para os botões.
  - **Jogo novo de uma cena (Partes 2 e 3): tirar o `~`, pôr o id novo e acrescentar o nome em `NOMES`.** "Jesus cura os doentes" abre `milagres` e pode passar para o paralítico.
  - Quem usa: `botaoJogo` e a mini EBD em `js/app.js`, `js/professores.js`, `js/professor-ferramentas.js` e `Painel.final`.
  - Leitor em tela cheia (`dialog.livro-aberto`): coluna flex, só o `.dl-corpo` rola.
- Na v100 saiu a Parte 4 e **a Fase 10 terminou**:
  - Jornada: 32 capítulos (novos: debora, jonatas, azeite, samaritana, lazaro, emaus). Capítulo feito agora também dá o carimbo do lugar dele.
  - Álbum: 36 personagens (`ALBUM_AT = 21`). Passaporte: 26 lugares. Trilhas: 10. Ao mudar esses números, acertar também `js/nucleo/conquistas.js`.
  - Mapa: um lugar muito perto de outro usa `m: [lon, lat]` para o carimbo ficar ao lado, com uma linha até o ponto certo (Monte Tabor e Betânia).
  - Cabeçalho `#1f78b8` (antes `--sky`, contraste 3:1). `.parte-cab` e `.lombada` escurecem a cor da parte com `oklch(from …)`.
  - `js/idioma.js`: frases com negrito ou link também são achadas na lista `textos`.
  - "Meu progresso" carrega `js/livros.js`, para traduzir as referências.
  - O robô só aceita `tema: 'light'` ou `'dark'`. Antes da v100, algumas rodadas foram feitas com um nome errado e só testaram o tema do computador. O tema claro foi conferido inteiro na v100.
- Na v99 saiu a Parte 3:
  - Aventuras novas: `js/jogos/samaritana.js`, `js/jogos/lazaro.js` e `js/jogos/emaus.js` (as três só com o Painel). Total: 97 jogos.
  - Conquistas `agua-viva`, `vida-de-novo`, `coracao-ardendo`; capas em `capas.js`.
  - Os jogos marcam os personagens `samaritana`, `lazaro` e `cleopas`, ainda sem ficha no álbum (Parte 4). Sicar, Betânia e Emaús também não são lugares do passaporte ainda.
  - Robô de revisão mais rápido: dividir `CATALOGO` em quatro abas com `so: [...]`. Com o navegador oculto, os relógios da página ficam lentos.
- Na v98 saiu a Parte 2:
  - Aventuras novas: `js/jogos/debora.js`, `js/jogos/davi-jonatas.js` e `js/jogos/azeite.js` (cena-busca na rua dos vizinhos). Total: 94 jogos.
  - Conquistas `coragem-de-debora`, `amigo-de-verdade`, `vasilhas-cheias`; capas em `capas.js`.
  - Os jogos já marcam os personagens `debora` e `jonatas`, que ainda não têm ficha no álbum: isso é da Parte 4. O monte Tabor também ainda não é lugar do passaporte.
  - `ferramentas/teste/galeria.js`: `Galeria.abrir('debora')` mostra todas as cenas de um jogo sem jogar.
  - Traduções em francês: instruções com "vous" (Touchez, Reconstituez) e "l’Éternel" no Antigo Testamento.
- Na v97 saiu a Parte 1:
  - `js/i18n/<l>.js` ficou com os textos iniciais; `<l>-jogos.js` tem os que só aparecem em arquivos carregados ao abrir um jogo ou "Meu progresso". Quem separa é `ferramentas/traducao/gen.js`, lendo o código: **ao mudar um texto de lugar (de um jogo para uma página, por exemplo), gere de novo**.
  - `I18N.dosJogos()` dá os arquivos de idioma dos jogos; eles são os primeiros do `COMUM` em `catalogo.js`.
  - `explorador.js` não carrega mais com a vitrine: está em `motores` da Jornada e na fila de "Meu progresso".
- Na v96 saiu a Parte 4 e **a Fase 9 terminou**:
  - Jornada: 26 capítulos (novos: jaco, salomao, naama, tempestade, prodigo, filipe). Capítulo sem cena em `js/historia.js` (naama, filipe) usa a capa do jogo.
  - Álbum: 30 personagens, `ALBUM_AT = 18`. O filho pródigo não entra: é personagem de parábola.
  - Passaporte: 22 lugares (novos Betel e Gaza); a conquista `passaporte-cheio` usa 22. No mapa, `dy` sobe ou desce o nome do lugar.
  - Trilhas: 9 (novas `perdao` e `missoes`); `todas-as-trilhas` usa 9.
- Na v95 saiu a Parte 3 da Fase 9:
  - Aventuras novas: `js/jogos/filho-prodigo.js`, `js/jogos/acalma-mar.js` e `js/jogos/filipe.js` (cena-busca na estrada de Gaza). Total: 91 jogos.
  - Peça nova `Painel.tocar` (em `js/nucleo/painel.js`, CSS `.pt-palco`): tocar em partes do desenho, com teclado e contador. Use essa nos próximos jogos, em vez de um palco próprio.
  - `css/jogos.css`: margem do texto solto em `.painel-jogo` e quadro da cena na proporção 320×200 (nada vaza pelos lados).
  - Conquistas `de-volta-para-casa`, `grande-calmaria`, `estrada-de-gaza`; capas em `capas.js`.
- Na v94 saiu a Parte 2 da Fase 9:
  - Aventuras novas: `js/jogos/jaco.js` (toques próprios `.jc-palco .jc-anjo` na escada de Betel), `js/jogos/naama.js` (toques próprios `.nm-palco .nm-alvo`: sete mergulhos com contador) e `js/jogos/salomao.js` (cena-busca no salão do trono). Total: 88 jogos.
  - Conquistas `casa-de-deus`, `sete-vezes`, `coracao-sabio`; capas em `capas.js`.
- Na v93 saiu a Parte 1 da Fase 9:
  - Aventura nova `js/jogos/ressurreicao.js` (toques próprios em SVG `.rs-palco`: o povo estende capas e ramos; `Painel.ligar` na ceia). A cruz é mostrada como no resto do site: cruzes vazias no monte, sem figura.
  - Conquista `ele-vive`; capa em `capas.js`; Jornada `cruz` com `jogos: ['ressurreicao']`; primeiro passo da Trilha da Páscoa.
  - `js/interacao.js`: o toque de brincadeira (balão e faíscas) não age mais em peças com `role="button"`. Antes, o balão ficava debaixo do dedo e o clique não chegava à peça (afetava Gideão e Pedro e o anjo).
  - Para revisar as artes de um jogo de uma vez, dá para trocar as funções do `Painel` por versões que só guardam `o.arte` e montar uma galeria.
- Na v92 saiu a Parte 4 e **a Fase 8 terminou**:
  - Jornada (`js/jogos/jornada.js`): 20 capítulos (novos: gideao, samuel, zaqueu, igreja; o de Elias ganhou `jogos: ['elias']`).
  - Álbum: `ALBUM` em `catalogo.js` tem 26 personagens, `ALBUM_AT = 15`; fichas novas em `meu-progresso.js` (gideao, samuel, zaqueu).
  - Passaporte: 20 lugares (`LUGARES` em `meu-progresso.js` e `LUGARES_MAPA` em `mapa.js`, novos Siló e Fonte de Harode). A conquista `passaporte-cheio` usa 20: se entrar lugar novo, mude esse número.
  - Trilhas: 7 (novas `herois` e `pentecostes`); `todas-as-trilhas` usa 7. `epocaTrilha()` agora também diz 'pentecostes' (de 39 a 56 dias depois da Páscoa).
- Na v91 saiu a Parte 3 da Fase 8:
  - Aventuras novas: `js/jogos/zaqueu.js` (cena-busca na rua de Jericó e contas de "quatro vezes mais"), `js/jogos/pentecostes.js` (Painel.ligar com os povos de Atos 2:9-11) e `js/jogos/pedro-anjo.js` (toques próprios em SVG `.pa-palco`: as guardas e o portão). Total: 84 jogos.
  - Conquistas `desce-depressa`, `linguas-de-fogo`, `correntes-cairam`; capas em `capas.js`.
  - No desenho de pessoas (`D.P`), o alto da cabeça fica em `-60 × escala` a partir dos pés: use isso para pôr algo sobre a cabeça.
  - Para testar no navegador local: os jogos carregam com `?v=N`; ao mudar um arquivo, recarregue também `arquivo.js?v=N` com `cache: 'reload'`.
- Na v90 saiu a Parte 2 da Fase 8:
  - Aventuras novas: `js/jogos/elias.js` (arcade dos corvos, construir do altar, a chuva em 7 toques), `js/jogos/gideao.js` (toques próprios em SVG `.gd-palco`: o ribeiro e os três grupos) e `js/jogos/samuel.js` (cena-busca na casa do Senhor em Siló). Total: 81 jogos.
  - Conquistas `fogo-do-ceu`, `homem-valente`, `fala-senhor`; capas em `capas.js`.
  - Atenção ao escrever jogos: `som('vitoria')` conta como jogo concluído (`Progresso.vitoria`). Use só no fim; no meio, use `acerto`.
  - Atenção: `erros += await etapa()` guarda o valor de `erros` antes do `await`. Se a etapa soma erros por dentro, use só `await etapa()`; se não, ela tem de devolver um número. Isso fazia Daniel, Neemias e Rute darem sempre 1 estrela (corrigido).
  - Próximo: Parte 3 (Zaqueu, Pentecostes, Pedro e o anjo), v91.
- Na v89 saiu a Parte 1 da Fase 8:
  - O robô `ferramentas/teste/referencias.js` está em docs/TESTING.md. Rode-o antes de publicar.
  - `NUMERACAO` em `js/idioma.js` traz os versículos com outra numeração por língua (por enquanto, só Jonas 1:17 → 2:1 em es e fr).
  - O `abrirCap` (`js/app.js`) passa para o capítulo seguinte quando o versículo passa do fim. Versículos vazios no fim do capítulo não contam.
  - Próximo: Parte 2 (Elias, Gideão e Samuel), v90.
- Na v88: A v88 corrige a tradução dos dados no `abrir` da vitrine: o `I18N.dados()` roda antes de cada script que não é de dados e de novo no fim da fila. Antes, rodava uma vez só, antes do `css/jogos.css`, e os livros ainda não tinham chegado.
- Na v87 saiu a Parte 4 e **a Fase 7 terminou**:
  - `js/jogos/trilhas.js` (id `trilhas`, catálogo em "aventuras"): a lista `TRILHAS` tem os passos `[jogo, dica, opções]`.
    - `{ av: [...] }`: o passo conta pelas provas da Aventura;
    - `{ cena: 'id' }`: escolhe o desafio do Monte seu cenário antes de abrir.
  - Progresso em `bd-trilhas`: `b` guarda as vezes de cada jogo quando a trilha foi aberta; o passo conta quando `vezes` passa disso. Também há `p` ([feitos, total], lido pela vitrine) e `ok`. A trilha completa recebe a marca `trilha-<id>`.
  - A conquista `todas-as-trilhas` usa o número de trilhas (7 desde a v92). Se entrar trilha nova, mude esse número.
  - Na vitrine:
    - `window.epocaTrilha()` diz 'natal', 'pascoa', 'pentecostes' ou '';
    - a entrada `.tr-entrada` fica abaixo da Jornada;
    - `data-trilha` grava `bd-trilha-abrir` (sessionStorage) para abrir a trilha direto;
    - o botão "Voltar à trilha" usa `bd-trilha` = 'trilha:jogo'.
  - Atenção: o passo da Aventura continua marcado depois de "Recomeçar", porque as provas da Aventura não se repetem.
  - Próximo: o dono decide a nova fase.
- Na v86 saiu a Parte 3 da Fase 7:
  - `js/jogos/memoria-versiculos.js`: começo ↔ fim, começo ↔ referência, fim ↔ referência.
  - `js/jogos/simbolos.js`: 3 rodadas temáticas.
  - Os dois usam o `Painel.ligar`. O par ganhou um quinto item opcional, o título da explicação.
  - Atalhos `.pares-mais` no Ligue os pares (`atividades.html`).
  - Conquistas: `palavra-no-coracao` e `leitor-de-simbolos`.
  - O GAME_CATALOG está em dia (125 itens: 94 feitos e 31 fundidos).
- Na v85 saiu a Parte 2 da Fase 7 (revisão e acessibilidade):
  - O robô `ferramentas/teste/revisao.js` está em docs/TESTING.md. Rode-o antes de publicar um jogo novo, nos dois temas.
  - Regras novas no DESIGN_SYSTEM:
    - nada de `color: #fff` em texto solto na página;
    - botões com `#cf3f2b`, `#1f78b8` ou `#2b8044`;
    - texto coral com `var(--coral-t)`.
  - O `html.calmo` agora também liga com o "reduzir movimento" do aparelho.
  - O `cena-busca` tem lupa pelo teclado.
- Na v84 (Fase 7, Parte 1):
  - O estilo dos jogos agora fica em `css/jogos.css`: o CSS de um jogo novo vai no fim desse arquivo, nunca no `estilo.css`.
  - O `jogos.css` entra pelo `COMUM` do catálogo, que também carrega `js/desenhos.js`. O `BD.script` também carrega `.css`.
  - As conquistas foram para `js/nucleo/conquistas.js`, e o `Progresso` carrega esse arquivo se ainda não chegou.
  - A página dos professores tem um link direto para o `jogos.css` (as aulas de domingo e os certificados usam esse estilo).
- Na v83 saiu o lote 9 e **a Fase 6 terminou**. Os jogos novos:
  - `js/jogos/corrida-deserto.js`: motor arcade com o chão rolando (classes `cd-rola`, que param com `.ar.parado`).
  - `bom-pastor.js`: campo próprio de uma tela; as ovelhas seguem o pastor a menos de 80 de distância; o muro do aprisco bloqueia, menos a entrada à direita.
  - `diario.js`: guarda em `bd-diario`, e o `Progresso.exportar` deixa essa chave de fora de propósito.
  - O livro ilustrado é um modo do `quadrinhos.js`: `bd-quadrinhos-modo` vale `'l'` ou `'q'`, o livro fica em `bd-livro` e `LIVRO_TX` tem o texto das páginas das histórias prontas.
  - Atenção: a conquista `bom-pastor` já existia (labirinto), por isso a nova se chama `pastos-verdes`.
  - Próximo: o dono decide a nova fase.
  Na v82 saiu o lote 8 da Fase 6 (música): o motor `js/nucleo/musica.js` (instrumentos sintetizados: `Musica.nota(instr, 'C4', quando, dur, vol)`, `Musica.melodia`, `Musica.teclas(caixa, { pele, notas, instr })` com as peles `pele-harpa`, `pele-flauta` e `pele-teclado`, `Musica.aviso` quando os sons estão desligados e `Musica.DESENHOS` dos instrumentos) e os jogos `instrumento.js`, `instrumentos.js`, `memoria-musical.js` e `melodias.js` (melodias em Dó maior, teclas brancas; só domínio público ou originais). O `app.js` abaixa o louvor enquanto `Musica.tocando()`. Atenção: a classe `.teclado` já é do teclado de letras da forca, por isso as peles têm o prefixo `pele-`. Próximo: lote 9, v83 (o último da Fase 6). Na v81 saiu o lote 7 da Fase 6, todos no motor construir: `js/jogos/templo.js` (vista de frente, `emOrdem` sempre), `tabernaculo.js` (planta vista de cima, ordem de Êxodo 40; tenda fora de escala para caber as peças) e `cidade.js` (sem ordem; a muralha tem um vão onde entra a porta, para a ordem de colocação não esconder nada). O `sete-dias.js` foi reescrito: o desenho se acumula a cada dia e o fim tem o botão "Montar o meu jardim", que grava `d: 'eden'` no estado do `cenario` e abre `#cenario`. Atenção: no Construir, o ícone da bandeja é um recorte do desenho em volta de (x, y) com raio r × 1,25; escolha x, y e r pensando nisso. Próximo: lote 8, v82 (música). Na v80 saiu o lote 6 da Fase 6: `js/jogos/linha-tempo.js` (usa `PARTES` de `historia.js`: escolha da época com a barra `.lt-barra`, "o que veio primeiro" e a linha do tempo completa `.ltc`), `animais.js` (o animal entra na cena ao acertar), `profissoes.js` (Painel.escolha + Painel.ligar para nível 1 e 2) e `objetos.js` (museu; objetos desenhados em `OBJ`). A conquista nova de animais é `animais-da-criacao` (já existia `amigo-dos-animais`, da Missão de Noé). Próximo: lote 7, v81. Na v79 saiu o lote 5 da Fase 6: `js/jogos/sudoku.js` (gera o tabuleiro e fura só onde a solução continua única), `domino.js`, `pontos.js` (a cruz vazia sempre por último) e `escape.js` (cena-busca + Painel.escolha/montar + cadeado próprio). Próximo: lote 6, v80. Na v78: Na v78 saiu o lote 4 da Fase 6: `js/jogos/eden.js` e `jerusalem.js` (motor cena-busca), `completar.js` (Painel.escolha com opções desenhadas; ao acertar, troca a `.jg-arte` pela cena completa), `arqueologo.js` (escavação própria em grade; só achados reais, com lugar, ano e museu) e `misterioso.js` (silhueta com a classe `.mist-silh`, cinco pistas). No CSS, `svg [class^="an-"]` agora usa `transform-box: fill-box` (antes só dentro de `.cena`), o que acertou as asas e o fogo nas cenas de busca. Atenção: `.cena:not(.ativa)` pausa animações; não animar o próprio svg `.cena`, e sim o contêiner. Próximo: lote 5, v79. Na v77: Na v77 saiu o lote 3 da Fase 6: `js/jogos/apostolos.js`, `milagres.js` (12 cenas próprias em `CENAS`), `ensinamentos.js`, `at-nt.js` (cartas que se arrastam, com toque e setas) e `referencias.js` (carrega a Bíblia do idioma com `I18N.biblia()` e limpa colchetes e aspas soltas do texto). Novo no painel: `Painel.ligar(el, { pares: [[esquerda, direita, explica, ref]] })`, o motor de pares. Álbum com 23 personagens (`doze`). Próximo: lote 4, v78. Na v76: Na v76 saiu o lote 2 da Fase 6: `js/jogos/ester.js` (mundo: a porta do rei), `rute.js` (arcade: a colheita) e `neemias.js` (construir: as portas da muralha). Álbum com 22 personagens (`ALBUM_AT = 13`). Cuidado pedido pelo dono: acabamento profissional, nenhum texto ou desenho cortado; conferir em 360 px. Próximo: lote 3 (apóstolos, milagres, parábolas, AT ou NT, referências), v77. Na v75 saiu o lote 1 da Fase 6 (plano de 9 lotes no ROADMAP): `js/jogos/jerico.js` (marcha própria em SVG), `abraao.js` (motor mundo + contar estrelas) e `daniel.js` (arcade + construir). Na Jornada, um capítulo pode ter `cenas` e `jogos` ao mesmo tempo; `feito` = marca `jornada-<id>` ou todos os jogos. Som `trombeta` em `interacao.js`. Próximo: lote 2 (Ester, Rute, Neemias), v76. Na v74 a Fase 5 terminou: álbum com 20 personagens (`ALBUM` em ordem bíblica no `catalogo.js`, `ALBUM_AT` = quantos são do Antigo Testamento; fichas em `FICHAS` no `meu-progresso.js`, com `p2` para dois personagens), conquistas finais (`p.marcas('jornada-')` conta capítulos; 'passaporte-cheio' usa 18 = tamanho de `LUGARES`: se entrar lugar novo, mudar o número), tela final e certificado da Jornada (impressão igual à dos certificados do professor, `#pf-impressao`). Cada capítulo de `CAPS` tem `pers` (personagem do álbum). Próximo: Fase 6, com o plano a apresentar ao dono. Na v73 saiu a Jornada (`js/jogos/jornada.js`, id `jornada`): a lista `CAPS` tem os 16 capítulos (`jogos` = ids do catálogo, ou `cenas` = títulos em português das cenas de `historia.js` + `q` = 3 perguntas). Capítulo curto feito = marca `jornada-<id>` no progresso; o estado do caminho fica em `bd-jornada` (lido pela entrada no topo da vitrine). O jogo aberto pela Jornada recebe o botão "Voltar à Jornada" (sessionStorage `bd-jornada`). Próximo: parte 4 (álbum completo, conquistas finais, tela final e certificado), v74. Atenção: a conquista 'grande-explorador' já existe (terminar todas as atividades). Na v72 saiu o mapa bíblico (`js/nucleo/mapa.js`, carregado por Meu progresso): `Mapa.montar(el)` desenha o mapa (vistas `mundo` e `israel`, por longitude e latitude), com os lugares em `Mapa.lugares` (o nome é o mesmo do carimbo em `Progresso.lugar`). Para a Jornada (parte 3): os lugares com `s: 2` (Jericó e Babilônia) esperam o capítulo deles. Próximo: parte 3, a Jornada (v73). Na v71 começou a Fase 5 (plano aprovado em 20/12/2026, em 4 partes; ver ROADMAP): o explorador (`js/nucleo/explorador.js`, carregado na página Atividades). `Explorador.svg(e, o)`, `Explorador.desenho(e, x, y)` e `Explorador.editor(el, aoTerminar)` servem para o mapa e a Jornada das próximas partes; as escolhas ficam em `Progresso.dados().explorador` (sem nome). O `D.P` ganhou as opções `u` (turbante) e `g` (bolsa). Próximo: parte 2, o mapa bíblico (v72). Na v70 saíram as ferramentas do professor (Fase 4, parte 4), em `js/professor-ferramentas.js` na página Professores (`#ferramentas`; `professores#ferramenta-provas`, `-plano`, `-certificados` e `-familia` abrem direto): gerador de atividades e provas com gabarito (usa QUIZ, VF, VERSICULOS, PARES e QUEM_SOU, carregados só ao abrir, com a tradução `js/i18n/<língua>-atividades.js`), plano de aula por história, idade e tempo, certificados (nomes nunca guardados) e desafio da semana em família. A impressão põe a folha em `#pf-impressao` e a classe `pf-imprimindo` no html (só vale no `@media print`). Com isso a **Fase 4 terminou**. Na v69 saíram os jogos de turma e família (Fase 4, parte 3): Quiz em equipes, Roleta bíblica, Mímica e desenho bíblico, Bingo bíblico e Gincana bíblica (`js/jogos/quiz-equipes.js`, `roleta.js`, `mimica.js`, `bingo.js`, `gincana.js`), quase todos no motor novo `js/nucleo/sorteio.js` (equipes, placar, roleta, relógio, cartas de mímica `MIMICA`, desafios `DESAFIOS` e as provas, que usam QUIZ, VF, QUEM_SOU e VERSICULOS); o bingo usa PARES e gera cada cartela pelo número (semente), para conferir. O **modo apresentação** fica em `js/nucleo/vitrine.js` (classe `apresentando` no html, `zoom` CSS na seção do jogo, tela cheia quando o navegador deixa); 41 jogos e atividades. Na v68 saíram Monte seu cenário (`js/jogos/cenario.js`, 8 desafios) e o Estúdio de quadrinhos (`js/jogos/quadrinhos.js`, 4 histórias prontas e modo apresentar), os dois no palco comum `js/nucleo/palco.js` (fundos, figuras de `js/desenhos.js`, balões, arrastar, salvar e imprimir); 36 jogos e atividades. Para virar imagem, o SVG passa pelo leitor de HTML (`Palco.xml`), porque alguns desenhos de `js/desenhos.js` repetem atributos e o XML recusa. Na v67 começou a Fase 4: o Colorir ganhou pincel, borracha, carimbos, desfazer, tela em branco e pintura por números (6 desenhos com chave de cores em `NUMEROS`, `js/jogos.js`), e saiu o Estúdio de cartões (`js/jogos/cartoes.js`: cartão, marcador e pergaminho; usa `js/versiculo-dia.js`); 34 jogos e atividades. Na v66, Belém ganhou os pastores e os magos na Aventura no tempo de Jesus (`js/aventura.js`: rebanho, versículo, viagem dos magos, presentes; 18 provas; quem já tinha jogado não perde as fases abertas). Com isso a **Fase 3 terminou**. Na v65, mais duas aventuras: As viagens de Paulo (`js/jogos/paulo.js`: navegação pelo mar Egeu no motor mundo, cartas, gravetos de Malta no motor busca) e As parábolas de Jesus (`js/jogos/parabolas.js`: semeador, moeda perdida na busca, bom samaritano no mundo, casa na rocha no construir, filho que voltou no montar); 33 jogos. O mundo ganhou `vestir(svg)`. Na v64, duas grandes aventuras novas: José do Egito (`js/jogos/jose.js`: busca das espigas e mapa dos celeiros) e A jornada de Moisés (`js/jogos/moises.js`: labirinto do deserto no motor mundo, maná no arcade, mandamentos no montar, tabernáculo no construir); 31 jogos. Na v63, o Devocional de hoje tem o céu de `js/ceu.js` na seção inteira (o widget entra com `?embutido=1`, transparente, e avisa a altura por postMessage; o tempo da cidade passa pela localStorage), a criança lendo (`CEU.crianca`) e o mesmo versículo do dia, com `VERSICULO_SOBRE` em `js/extras-dados.js`. Na v62, professores mostra a aula deste domingo no topo e as aulas anteriores no fim (Aula 1 = 4/1/2026). Na v61: Devocional de hoje (junto com o versículo do dia; dados em `DEVOCIONAL_MAIS` e `DEVOCIONAL_TEMA`, em `js/extras-dados.js`, na mesma ordem de `VERSICULOS_DIA`), tempo da cidade no widget (Open-Meteo, só se a pessoa tocar) e aulas de domingo em professores.
- **Fase do roadmap:** 2 concluída (v57 e v58): núcleo dos jogos novos (`jogos.js`, `painel.js`, `arcade.js`, `cena-busca.js`, `construir.js`, `mundo.js`) e 10 jogos. O dono pediu os jogos "o mais realista possível": fiéis à Bíblia e à época, desenhos detalhados e movimento natural (vale para os próximos jogos também). Fase 3 começou na v60 (Davi e o gigante, A aventura de Jonas). As capas da vitrine ficam em `js/nucleo/capas.js`. José do Egito e Moisés saíram na v64; Paulo e as Parábolas, na v65. Belém ampliada na v66: a Fase 3 terminou. Fase 4, plano aprovado em 4 partes: (1) Colorir ampliado e Estúdio de cartões, v67 ✅; (2) Monte seu cenário + Estúdio de quadrinhos, v68 ✅; (3) jogos para turma e família e modo apresentação, v69 ✅; (4) ferramentas do professor, v70 ✅. **Fase 4 concluída.** Fase 5 (A Grande Jornada Bíblica) aprovada em 4 partes: (1) explorador, v71 ✅; (2) mapa bíblico, v72 ✅; (3) a Jornada, v73 ✅; (4) álbum completo, conquistas finais e certificado, v74 ✅. **Fase 5 concluída.**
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
