# Arquitetura

Documento de referência da plataforma de jogos e atividades. Descreve **como o site é hoje** (auditoria de dezembro de 2026, versão 55) e **para onde ele vai** (arquitetura-alvo). Decisões e justificativas ficam em [DECISIONS.md](DECISIONS.md).

## 1. Como o site é hoje

### Hospedagem

- GitHub Pages, site estático, domínio `abibliaemdesenhos.com.br` (arquivo `CNAME`), `.nojekyll`.
- Sem servidor próprio. A única peça externa é a caixa de sugestões (Cloudflare Worker gratuito em `ferramentas/caixa-sugestoes`), que é opcional.
- Tamanho publicado: ~18 MB. A maior parte são as quatro Bíblias completas (`js/biblia*.js`, ~4 MB cada), carregadas só quando a pessoa abre a leitura.

### Páginas

| Página | O que tem | Scripts |
|---|---|---|
| `index.html` | A história em 102 cenas, vinda e volta, ler a Bíblia, 66 livros, crianças, louvores, devocional, versículo do dia, mini EBD (domingo), filmes | idioma, desenhos, interacao, historia, livros, louvores, gospel, extras-dados, historia-criancas, app, contato, extras |
| `atividades.html` | 19 atividades em abas | idioma, desenhos, interacao, historia, livros, atividades-dados, atividades, colorir-dados, jogos, jogos2, leituras-dados, leituras, historia-criancas, jogos3, jogos4, aventura, tabuleiro, contato (~430 KB, tudo de uma vez) |
| `professores.html` | Aulas de EBD para imprimir ou mandar | idioma, desenhos, historia, livros, extras-dados, professores, contato |
| `creditos.html` | Créditos, licenças, privacidade | — |
| `widget.html` | Versículo do dia para colocar em outros sites, compartilhar como imagem | próprio |

### Tecnologias

- HTML, CSS e JavaScript puro, **sem build e sem dependências**. Cada arquivo é servido como está.
- Desenhos: **SVG gerado em código** (`js/desenhos.js`). Uma cena é uma string de funções (`ceu`, `morros`, `P` para pessoa, `J` para Jesus, `arvore`, `barco`…). Leve, nítido em qualquer tela, animável com CSS e traduzível.
- Jogos com mapa: **Canvas 2D** (`js/aventura.js`).
- Som: Web Audio sintetizado (`Interacao.som`), sem arquivos de áudio. Narração: `speechSynthesis` do navegador (`Interacao.narrar`).
- Idiomas: pt (original), en, es, fr. Textos em `ferramentas/traducao/*.py` → gerados em `js/i18n/*.js`. Função `T('texto', {vars})`. Os dados (histórias, perguntas, versos) são traduzidos por `I18N.dados()`.
- Progresso: `localStorage` com prefixo `bd-` (cada jogo guarda o seu).
- Offline: `sw.js` (cache versionado `bd-N`, apaga caches antigos) e `manifest.webmanifest` (PWA instalável).
- Versão: `?v=N` nos scripts + `var V` em `js/idioma.js` + `VERSAO` em `sw.js`.

### Peças reutilizáveis que já existem

| Peça | Onde | Serve para |
|---|---|---|
| `D.cena(s)` e a biblioteca de desenhos | `js/desenhos.js` | qualquer ilustração, capa de jogo, álbum de personagens |
| `CENAS` / `PARTES` (102 cenas com título, texto, versículo, referência, desenho) | `js/historia.js` | conteúdo de quase todos os jogos |
| `JOGO_DA_HISTORIA` (qual jogo conta cada cena, e a volta) | `js/historia.js` | "Jogar esta história", aulas de domingo, plano de aula e "Ler a história" no fim das aventuras |
| `CENA_DA_SEMANA` (qual cena é a aula de cada domingo) | `js/historia.js` | página dos professores, plano de aula e mini EBD |
| `Interacao` (sons, confete, narração, idade, voz) | `js/interacao.js` | feedback de todos os jogos |
| `I18N` (`t`, `ref`, `dados`) | `js/idioma.js` | traduções |
| `QUIZ`, `QUEM_SOU`, `VERSICULOS`, `PARES`, `VF`, `CRUZADINHAS` | `js/atividades-dados.js` | banco de perguntas |
| Filtro de idade (pequenos, crianças, jovens, adultos) | `interacao.js` + `jogos3.js` | dificuldade |
| Mapa com câmera, colisão, guias e provas | `js/aventura.js` | base do motor de aventuras |
| Painel de prova (quiz, montar versículo, pôr em ordem) | `js/aventura.js` | reaproveitar em tabuleiro, EBD e novos jogos |
| Colorir com salvar e imprimir | `js/jogos.js` | ferramentas criativas |
| Abas com histórico (voltar do navegador) | `js/atividades.js` | navegação |

### Pontos fracos encontrados

1. **Atividades carrega todos os jogos de uma vez** (~430 KB de JS, 18 scripts). Com 100 jogos isso não escala. → carregamento sob demanda.
2. **Não há registro de jogos**: cada jogo é uma aba escrita à mão no HTML, um id em `ABAS` e um bloco de código. → manifesto e catálogo.
3. **Cada jogo guarda o próprio progresso do seu jeito** (`bd-mem-nivel`, `bd-aventura`…). Não existe pontuação geral, conquistas nem exportação. → núcleo de progresso.
4. **Helpers repetidos**: `T`, `esc`, `$`, `guarda`, `embaralhar`, `telaFinal` são redefinidos em vários arquivos. → núcleo comum.
5. Acessibilidade parcial: há `prefers-reduced-motion` em poucos pontos, sem controle separado de música e efeitos, e o mapa da aventura depende de canvas (precisa de alternativa por teclado nos painéis, que já existe, e de descrição).
6. A aba "Atividades" tem 19 botões em fila: no celular vira uma lista longa. → grade de capas com busca e filtros.

## 2. Arquitetura-alvo

Princípio: **evoluir o que existe, sem reescrever**. Continua sem build, sem framework e sem dependência externa. Todo jogo antigo continua funcionando durante a migração.

### Estrutura de pastas

```
/
├── index.html, atividades.html, professores.html, creditos.html, widget.html
├── css/estilo.css                 identidade visual (páginas e vitrine)
├── css/jogos.css                  estilo dos jogos (carregado quando um jogo abre; desde a v84)
├── js/
│   ├── idioma.js, desenhos.js, interacao.js, historia.js, …   (como hoje)
│   ├── nucleo/                    NOVO: peças compartilhadas
│   │   ├── base.js                T, esc, $, embaralhar, sortear, guarda, aguardar
│   │   ├── progresso.js           XP, níveis, estrelas, conquistas, passaporte, álbum, histórico, exportar/importar
│   │   ├── catalogo.js            REGISTRO: manifesto de todos os jogos
│   │   ├── capas.js               capas desenhadas da vitrine (carregadas depois dela)
│   │   ├── vitrine.js             vitrine, rotas (atividades#id) e carregamento sob demanda
│   │   ├── meu-progresso.js       página "Meu progresso", fichas do álbum e passaporte (carregada só quando aberta)
│   │   ├── baixar.js              "Baixar todas as atividades" (Meu progresso e professores)
│   │   ├── jogos.js               Jogos.registrar / abrir / parar e o contexto de cada jogo
│   │   ├── cena-busca.js          motor "encontre na cena" e diferenças
│   │   ├── epoca.js               desenhos de época (tendas, Egito, Nínive, posições de joelhos e curvado)
│   │   ├── reinos.js              desenhos de época de Jericó, Babilônia, Pérsia e Judá, e pessoas deitadas ou abraçadas (precisa do epoca.js)
│   │   ├── painel.js              caixa de diálogo, quiz, montar, ordenar, tela final (tirados de aventura.js)
│   │   ├── mundo.js               motor de mapa: câmera, movimento, colisão, toque/teclado, fila que segue quem joga
│   │   ├── construir.js           motor de encaixar peças num desenho (arrastar ou tocar)
│   │   ├── arcade.js              laço de jogo, pontos, tempo, pausa, controles na tela
│   │   ├── ajustes.js             música, efeitos, narração, reduzir animações, idade
│   │   └── imprimir.js            folhas para imprimir/PDF pelo navegador
│   ├── jogos/                     NOVO: um arquivo por jogo novo (id.js)
│   └── i18n/                      gerado
├── docs/                          esta documentação
├── ferramentas/                   geradores (traduções, louvores) e a caixa de sugestões
└── sw.js, manifest.webmanifest
```

Os jogos atuais (`atividades.js`, `jogos.js` … `jogos4.js`, `leituras.js`, `aventura.js`, `tabuleiro.js`) migram aos poucos para `js/jogos/`, um por arquivo, quando forem tocados. Não há "dia da grande mudança".

### Fluxo de um jogo

1. `catalogo.js` lista todos os jogos (manifesto, ver [GAME_ENGINE.md](GAME_ENGINE.md)).
2. `atividades.html` mostra a **vitrine**: destaques, continue jogando, favoritos, categorias, busca e filtros. Tudo é montado a partir do catálogo.
3. Ao tocar numa capa, o endereço vira `atividades#<id>` (o voltar do navegador funciona) e `vitrine.js` busca os arquivos da atividade uma única vez (`BD.script`). Os jogos antigos recebem o evento `abaAtividade`; os novos usarão `js/jogos/<id>.js` (D-010).
4. O arquivo do jogo chama `Jogos.registrar('<id>', { iniciar(el, ctx), parar() })`.
5. O jogo usa `ctx.progresso` para estrelas, XP e conquistas, e `ctx.painel` para diálogos e provas.
6. Ao concluir, a tela final mostra a referência bíblica, as estrelas ganhas e o que foi desbloqueado.

### Armazenamento

- **`localStorage`** para progresso, preferências e conquistas: são poucos KB e a leitura é imediata. Chave única versionada `bd-progresso` (`{ versao, xp, jogos: {id: {estrelas, melhor, salvo, vezes, ultima}}, conquistas, passaporte, album, favoritos, historico }`), com migração por versão.
- **IndexedDB** só para o que é grande: desenhos, quadrinhos e cartões criados pela pessoa.
- Exportar progresso (JSON), importar com validação e apagar tudo, na área "Meu progresso".
- Se o armazenamento não estiver disponível (aba anônima, cota cheia), o jogo funciona normalmente e avisa que não vai guardar.
- Nenhum dado sai do aparelho. Não há conta, login nem sincronização.

### Desempenho

- A página de Atividades carrega só o núcleo (alvo: < 120 KB de JS) e a vitrine. Cada jogo vem quando é aberto.
- Ilustrações continuam em SVG gerado: zero imagens por jogo, na maioria dos casos.
- O service worker guarda o que a pessoa já abriu; "Baixar todas as atividades" (`js/nucleo/baixar.js`) guarda de uma vez as páginas, os jogos, a Bíblia e os textos da língua escolhida.
- Orçamento detalhado em [PERFORMANCE.md](PERFORMANCE.md).

### O que não vamos usar (e por quê)

Phaser, PixiJS, Fabric.js, TypeScript, bibliotecas de PDF e qualquer build: ver [DECISIONS.md](DECISIONS.md). Resumo: o site já faz tudo isso com código próprio pequeno, o Phaser sozinho pesa mais que todos os jogos atuais juntos, e um passo de build atrapalharia a edição direta e a publicação simples no GitHub Pages.
