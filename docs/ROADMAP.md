# Roadmap

Ordem de trabalho da plataforma de jogos. Cada fase termina publicada e testada ([TESTING.md](TESTING.md)) antes da próxima começar. Situação de cada item no [GAME_CATALOG.md](GAME_CATALOG.md).

Legenda: ⬜ a fazer · 🔄 em andamento · ✅ feito

## Fase 0 — Auditoria ✅ (dez/2026, v55)

- ✅ Repositório, páginas, scripts e tamanhos analisados ([ARCHITECTURE.md](ARCHITECTURE.md))
- ✅ 19 atividades atuais identificadas
- ✅ Catálogo proposto comparado com o existente, com as duplicidades fundidas (125 itens → ~80 jogos e 13 motores)
- ✅ Arquitetura-alvo, padrão de jogos, testes e diretrizes documentados
- ⬜ **Aprovação do dono** antes da Fase 1 (ela muda a página de Atividades)

## Fase 1 — Fundação ✅ (dez/2026, v56)

Objetivo: a página de Atividades vira um portal, sem perder nenhum jogo.

1. ✅ `js/nucleo/base.js`: helpers comuns e o carregador de scripts (`BD.script`)
2. ✅ `js/nucleo/catalogo.js`: manifesto das 19 atividades, com capas desenhadas em código, lugares, álbum, conquistas e níveis
3. ✅ Jogos carregados sob demanda, pela vitrine (`js/nucleo/vitrine.js`). `Jogos.registrar` fica para os jogos novos da Fase 2 (ver D-010)
4. ✅ As atividades atuais continuam nos arquivos agrupados, mas só carregam quando abertas; separar em `js/jogos/<id>.js` quando cada uma for mexida (D-010)
5. ✅ Vitrine: destaques, continue jogando, favoritos, novidades, categorias, busca e filtros (idade, dificuldade, tema)
6. ✅ `js/nucleo/progresso.js`: XP, níveis de explorador, estrelas, conquistas iniciais, histórico, exportar/importar/apagar
7. ✅ "Meu progresso": conquistas, estrelas, passaporte (vazio no início) e álbum
8. ✅ Ajustes em "Meu progresso": efeitos sonoros e reduzir animações (`Interacao.definirCalmo`); a música segue na barrinha do louvor
9. ⏭️ Adiado para a Fase 2, junto do primeiro jogo novo que precisar dele: `js/nucleo/painel.js`: diálogo, quiz, montar, ordenar e tela final padrão (extraídos da Aventura)
10. ✅ Service worker: guardar os jogos abertos e "baixar para usar sem internet"

**Pronto quando:** todas as 19 atividades abrem pela vitrine; a página carrega menos de 120 KB de JS antes de abrir um jogo; o progresso antigo (`bd-*`) foi migrado sem perder nada; varredura sem quebras nos 4 idiomas.

## Fase 2 — Primeiros jogos novos (validam os motores) — ✅ concluída (v57 e v58)

| # | Jogo | Motor novo que ele cria |
|---|---|---|
| 1 | ✅ A02 A missão de Noé (com G01 Construa a arca) (v58) | `mundo` e `construir` |
| 2 | ✅ B03 Encontre a ovelha perdida (v57) | `cena-busca` |
| 3 | ✅ E08 Sete dias da criação (v57) | — (`montar`) |
| 4 | ✅ B01 Pesca milagrosa (v57) | `arcade` |
| 5 | ✅ F01 Detetive bíblico (v57) | — (`escolha` com pistas) |
| 6 | ✅ E09 Armadura de Deus (v58) | — (`construir`) |
| 7 | ✅ B02 Cinco pães e dois peixes (v58) | — (`arcade`) |
| 8 | ✅ C04 Encontre as diferenças (v58) | — (`cena-busca`, modo diferenças) |
| 9 | ✅ E03 Quem disse isso? (v57) | — (`escolha`) |
| 10 | ✅ E10 Frutos do Espírito (com B18) (v58) | — (`arcade` + `escolha`) |

A "Sequência dos acontecimentos" (C06), pedida na lista original, já existe (Ordem da história). No lugar dela entraram E03 e E10.

## Fase 3 — Grandes aventuras

- ✅ A03 A jornada de Moisés (maná, labirinto C02, mandamentos E12, tabernáculo), v64
- ✅ A04 Davi e o gigante (rebanho G09), v60
- ✅ A05 A aventura de Jonas, v60
- ✅ A08 José do Egito (celeiros G06), v64
- ✅ A07 As viagens de Paulo (navegação B12, mensageiro B14), v65
- ✅ A15 As parábolas de Jesus (semeador, moeda, samaritano, casa na rocha, dez virgens, tesouro, pérola, mostarda, filho pródigo), v65
- ✅ Ampliar a Aventura no tempo de Jesus (pastores e magos em Belém, A14), v66

## Fase 4 — Criatividade, EBD e família

- ✅ D01 Colorir ampliado (D06 pintura por números, D08 desenho livre), v67
- ✅ D04 Monte seu cenário e D02 Estúdio de quadrinhos (com o modo "apresentar", base do D11), v68
- ✅ D05 Estúdio de cartões (marcador D09, pergaminho D10), v67
- ✅ I08 Gerador para professores (atividades, provas com gabarito, folhas para imprimir), v70
- ✅ I04 Bingo · I03 Roleta · I05 Mímica (com I06) · I02 Quiz em equipes · I07 Gincana, v69
- ✅ I11 Modo apresentação (para todos os jogos), v69
- ✅ I12 Certificados, v70
- ✅ I13 Plano de aula e I15 Desafio em família, a partir das aulas e da mini EBD, v70

## Fase 5 — A Grande Jornada Bíblica

Plano aprovado pelo dono em 20/12/2026, em 4 partes: (1) explorador, v71; (2) mapa bíblico e passaporte no mapa, v72; (3) a Jornada, com capítulos em ordem (um aberto por vez, com o botão "ver todos os capítulos" para o professor) e capítulos curtos (desenhos, narração e 3 perguntas) para as histórias que ainda não têm jogo: Abraão, Jericó, Elias, Daniel, Ester, a cruz e a ressurreição, v73; (4) álbum completo, conquistas finais, tela final com João 3:16 e certificado da Jornada (nome só na hora de imprimir), v74.

- ✅ D03 Crie seu explorador, v71 (`js/nucleo/explorador.js`; sem foto e sem nome)
- ✅ E16 Mapa bíblico: o mapa geral que liga os mundos (as aventuras das fases 2 e 3) e mostra o passaporte, v72 (`js/nucleo/mapa.js`)
- ✅ A01 A Jornada: capítulos de Gênesis a Atos, desbloqueados em ordem, cada um sendo uma aventura existente, v73 (`js/jogos/jornada.js`: 16 capítulos, 10 com jogos e 6 curtos)
- ✅ Álbum completo de personagens (20, em ordem bíblica), conquistas finais, tela final com João 3:16 e certificado da Jornada (nome só na hora de imprimir), v74. **Fase 5 concluída.**

## Fase 6 — Expansão contínua

O restante do catálogo, em lotes de 3 a 5 jogos por versão, sempre por um motor já existente: A06, A09–A13, B04, B07, C05, C08, C09, C12, D07, D11, D12, E07, E11, E13–E15, E17–E20, F02, F03, F08, F10, G02, G04, G05, G10, H01, H04–H06, I14.

Plano aprovado pelo dono em 20/12/2026, em 9 lotes (D11 já existe desde a v68, no modo apresentar do estúdio):

- ✅ Lote 1, v75: A06 As muralhas de Jericó, A09 A jornada de Abraão, A10 Daniel na Babilônia (os capítulos da Jornada ganham o jogo completo)
- ✅ Lote 2, v76: A11 Ester e o reino, A12 A história de Rute (com a colheita, B13), A13 A reconstrução de Jerusalém
- ✅ Lote 3, v77: E11 Os doze apóstolos (álbum), E13 Milagres de Jesus, E14 Parábolas e ensinamentos, E07 Antigo ou Novo Testamento, E20 Desafio de referências
- ✅ Lote 4, v78: F02 Encontre no Éden, F03 Objetos escondidos em Jerusalém, C08 Complete a imagem, F08 Arqueólogo bíblico, F10 O personagem misterioso
- ✅ Lote 5, v79: C05 Sudoku bíblico, C09 Dominó bíblico, D07 Ligue os pontos, C12 Escape room bíblico
- ✅ Lote 6, v80: E17 Profissões, E18 Animais, E19 Objetos, E15 Linha do tempo completa
- ✅ Lote 7, v81: G02 Templo de Salomão, G04 Tabernáculo, G05 Cidade bíblica, G10 Jardim da criação
- ✅ Lote 8, v82: H01 Instrumento virtual, H04 Identifique os instrumentos, H05 Memória musical, H06 Aprenda melodias (só domínio público ou originais)
- ✅ Lote 9, v83: B04 Corrida pelo deserto, B07 O bom pastor, D12 Livro ilustrado, I14 Diário de oração (só no aparelho)

**Fase 6 concluída na v83 (21/12/2026).** O próximo passo é o dono decidir a nova fase.

## Fase 7 — Acabamento e uso na igreja

Plano aprovado pelo dono em 22/12/2026, em 4 partes:

- ✅ Parte 1, v84: site mais leve. O estilo dos jogos foi para `css/jogos.css`, carregado só quando um jogo ou "Meu progresso" abre. Os desenhos (`js/desenhos.js`) e as conquistas (`js/nucleo/conquistas.js`) carregam depois que a vitrine aparece. Resultado: 108 KB de JS no início (meta 120) e 130 KB de CSS (meta 150).
- ✅ Parte 2, v85: revisão geral dos 76 jogos com o robô `ferramentas/teste/revisao.js` (3 larguras, 4 idiomas, tema claro e escuro). Corrigidos:
  - texto branco invisível no tema claro em cerca de 30 jogos, e o início do Tabuleiro no tema escuro;
  - contraste dos botões e do texto coral;
  - caça-palavras no celular;
  - "encontre na cena" pelo teclado;
  - desenhos decorativos fora do leitor de tela;
  - "reduzir animações" do aparelho.
- ✅ Parte 3, v86: C15 Memória de versículos (`js/jogos/memoria-versiculos.js`) e C10 Associação de símbolos (`js/jogos/simbolos.js`), jogos próprios no `Painel.ligar`, com atalho no Ligue os pares. GAME_CATALOG em dia: os 125 itens resolvidos.
- ✅ Parte 4, v87: Trilhas por tema (`js/jogos/trilhas.js`): Natal, Páscoa, Criação, vida de Jesus e pequenos, só com jogos que já existem. Cada passo tem uma dica, a trilha tem progresso e certificado, e o modo apresentação serve para a turma. Na época, a trilha de Natal ou de Páscoa aparece em destaque no topo da vitrine (`epocaTrilha` em `js/nucleo/vitrine.js`).

**Fase 7 concluída.** A próxima fase é decisão do dono.

## Fase 8 — Novas histórias e revisão bíblica

Plano aprovado pelo dono em 22/12/2026, em 4 partes:

- ✅ Parte 1, v89: robô que confere todas as referências bíblicas dos jogos (livro, capítulo e versículo existem) e compara as citações com o texto da Bíblia do site; corrigir o que estiver errado.
- ✅ Parte 2, v90: aventuras novas do Antigo Testamento: Elias (fogo do céu no Carmelo e o carro de fogo), Gideão (os 300, tochas e jarros) e Samuel (o menino que ouve Deus no templo).
- ✅ Parte 3, v91: aventuras novas do Novo Testamento: Zaqueu, Pentecostes (Atos 2) e Pedro e o anjo na prisão (Atos 12).
- ✅ Parte 4, v92: os jogos novos entram na Grande Jornada (o capítulo de Elias vira jogo), no álbum e no passaporte; trilhas novas "Heróis da fé" e "Pentecostes".

**Fase 8 concluída.** A próxima fase é decisão do dono.

## Fase 9 — Páscoa, mais histórias e família

Plano aprovado pelo dono em 22/12/2026, em 4 partes:

- ✅ Parte 1, v93: aventura "A cruz e a ressurreição" (entrada em Jerusalém, ceia, Getsêmani, cruz contada com respeito, túmulo vazio, Maria Madalena); o último capítulo curto da Jornada vira jogo e entra na Trilha da Páscoa.
- ✅ Parte 2, v94: aventuras do Antigo Testamento: Jacó (Gênesis 25–33), Naamã e Eliseu (2 Reis 5) e a sabedoria de Salomão (1 Reis 3).
- ✅ Parte 3, v95: aventuras do Novo Testamento: o filho pródigo (Lucas 15), Jesus acalma a tempestade (Marcos 4) e Filipe e o etíope (Atos 8).
- ✅ Parte 4, v96 (**Fase 9 concluída**): os jogos novos entram na Jornada, no álbum e no passaporte; trilhas "Perdão" e "Missões"; revisão de velocidade e acessibilidade.

**Fase 9 concluída.**

## Fase 10 — Site mais leve em outros idiomas e histórias de amizade

Plano aprovado pelo dono em 22/12/2026, em 4 partes:

- ✅ Parte 1, v97: textos dos jogos separados do arquivo inicial do idioma (fr: de ~605 para ~191 KB) e vitrine mais leve (~111 KB).
- ✅ Parte 2, v98: aventuras do Antigo Testamento: Débora (Juízes 4–5), Davi e Jônatas (1 Samuel 18–20; 2 Samuel 9) e o azeite da viúva (2 Reis 4:1-7).
- ✅ Parte 3, v99: aventuras do Novo Testamento: a mulher samaritana (João 4), Lázaro (João 11) e o caminho de Emaús (Lucas 24:13-35).
- ✅ Parte 4, v100: os jogos novos entram na Jornada, no álbum, no passaporte e no mapa; "Trilha da amizade"; revisão geral.

**Fase 10 concluída.**

## Fase 11 — A história e os jogos juntos

Plano aprovado pelo dono em 22/12/2026, em 4 partes:

- ✅ Parte 1, v101: "Jogar esta história" nas cenas da página inicial; aula de domingo com o jogo da própria história; "Ler a história" no fim das aventuras (`JOGO_DA_HISTORIA`, em `js/historia.js`).
- ✅ Parte 2, v102: aventuras do Antigo Testamento: Caim e Abel e a torre de Babel (Gênesis 4 e 11), Sansão (Juízes 13–16) e Isaías e a promessa do Messias (Isaías 6, 9 e 53).
- ✅ Parte 3, v103: aventuras do Novo Testamento: a água vira vinho (João 2), o paralítico e os quatro amigos (Marcos 2) e Paulo e Silas na prisão (Atos 16).
- ✅ Parte 4, v104 (Fase 11 concluída): as histórias novas entram na Jornada, no álbum, no passaporte e no mapa; "Trilha da oração"; teste do uso sem internet, do certificado em PDF e das telas largas.

## Fase 12 — Todas as 72 cenas com o seu jogo

Plano aprovado pelo dono em 23/12/2026, em 4 partes:

- ✅ Parte 1, v105: o rei Davi leva a arca a Jerusalém (2 Samuel 6; Salmos), o reino se divide (1 Reis 12) e Jerusalém cai (2 Reis 25; Jeremias 29; Lamentações 3, sem cenas violentas).
- ✅ Parte 2, v106: o anjo visita Maria (Lucas 1), Nicodemos (João 3) e o Sermão do Monte (Mateus 5–7, sem a casa na rocha, que já tem jogo).
- ✅ Parte 3, v107: Jesus anda sobre as águas (Mateus 14), Deixem vir as crianças (Marcos 10, para os pequenos) e Jesus vai voltar (uma aventura para as três últimas cenas: Atos 1, João 14, Apocalipse 21–22, sem datas nem suposições).
- ✅ Parte 4, v108 (Fase 12 concluída): histórias novas na Jornada, álbum, passaporte e mapa; "Trilha da esperança"; testar "Baixar todas as atividades" e pôr o botão também na página dos professores; revisão geral.

## Fase 13 — Páginas novas na história

Plano aprovado pelo dono em 23/12/2026, em 4 partes. A história vai de 72 para 84 cenas:

- ✅ Parte 1, v109: cenas para os jogos que não tinham: o azeite da viúva (2 Reis 4), Naamã (2 Reis 5), os quatro amigos (Marcos 2), Emaús (Lucas 24), Filipe e o etíope (Atos 8), Pedro e o anjo (Atos 12). As aulas de domingo que já saíram ficaram fixas.
- ✅ Parte 2, v110: Antigo Testamento, cada um com cena e aventura: Isaque e Rebeca (Gênesis 24), Jó (Jó 1–2, 38 e 42, com cuidado para as crianças) e o rei Josias (2 Reis 22–23).
- ✅ Parte 3, v111: Novo Testamento, cada um com cena e aventura: a filha de Jairo (Marcos 5), Marta e Maria (Lucas 10), Dorcas e Cornélio (Atos 9–10).
- ✅ Parte 4, v112 (Fase 13 concluída): as seis aventuras novas na Jornada (53 capítulos), personagens no álbum, Jope e Cesareia no passaporte e no mapa, "Trilha do serviço" e revisão geral.

## Fase 14 — Jogos antigos renovados e seis histórias novas

Plano aprovado pelo dono em 23/12/2026, em 4 partes. A história vai de 84 para 90 cenas, e o site de 121 para 127 atividades:

- ✅ Parte 1, v113: rever Noé, Davi, Jonas, José e Moisés (roupas, cenários e objetos da época, movimento mais natural), sem perder o progresso guardado; jogar todas as aventuras antigas do começo ao fim e corrigir o que aparecer. Se um desenho precisar ser refeito por inteiro, avisar o dono.
- ✅ Parte 2, v114: Antigo Testamento, cada um com cena e aventura: os doze espias (Números 13–14), Abigail e Davi (1 Samuel 25) e Ezequiel e o vale dos ossos (Ezequiel 37, desenho sóbrio).
- ✅ Parte 3, v115: Novo Testamento, cada um com cena e aventura: Simeão e Ana (Lucas 2:21-38), o cego Bartimeu (Marcos 10:46-52) e os dez leprosos (Lucas 17:11-19).
- ✅ Parte 4, v116 (Fase 14 concluída): as seis histórias na Jornada (59 capítulos), álbum, mapa e passaporte; "Trilha da gratidão" (14ª) com certificado; revisão geral.

## Fase 15 — Histórias de coragem e consolo

Plano aprovado pelo dono em 24/12/2026, em 4 partes. A história vai de 90 para 96 cenas, e o site de 127 para 133 atividades:

- ✅ Parte 1, v117: rever Abraão, Jericó, Rute, Daniel, Ester e Neemias (roupas, casas, palácios e objetos da época, movimento mais natural), sem mudar textos nem perder o progresso guardado.
- ✅ Parte 2, v118: Antigo Testamento, cada um com cena e aventura: Agar e Ismael (Gênesis 16 e 21), Eliseu e a sunamita (2 Reis 4:8-37) e o rei Josafá (2 Crônicas 20, sem violência).
- ✅ Parte 3, v119: Novo Testamento, cada um com cena e aventura: Zacarias e Isabel (Lucas 1), Tomé e a refeição na praia (João 20–21) e o homem na porta do templo (Atos 3).
- ✅ Parte 4, v120 (Fase 15 concluída): as seis histórias na Jornada (65 capítulos), álbum, mapa e passaporte; "Trilha da coragem" (15ª, Josué 1:9) com certificado; revisão geral.

## Fase 16 — Histórias de fé e confiança

Plano aprovado pelo dono em 24/12/2026, em 4 partes. A história vai de 96 para 102 cenas, e o site de 133 para 139 atividades:

- ✅ Parte 1, v121: rever Jacó, Gideão, Sansão, Samuel, Salomão e Elias (roupas, casas e objetos da época, movimento mais natural), sem mudar textos nem perder o progresso guardado.
- ✅ Parte 2, v122: Antigo Testamento, cada um com cena e aventura: Eliseu e os carros de fogo (2 Reis 6:8-23), Joás, o menino rei (2 Reis 11–12; a parte triste contada com cuidado) e o rei Ezequias (2 Reis 18–20: o túnel, a carta e a oração, sem guerra).
- ✅ Parte 3, v123: Novo Testamento, cada um com cena e aventura: o centurião e a viúva de Naim (Lucas 7:1-17), o homem do tanque de Betesda (João 5:1-15) e o cego de nascença (João 9).
- ✅ Parte 4, v124 (Fase 16 concluída): as seis histórias na Jornada (71 capítulos), álbum, mapa e passaporte (Dotã e Naim, 39 lugares); "Trilha da confiança" (16ª, Provérbios 3:5) com certificado; revisão geral.

## Fase 17 — Histórias de graça e bondade

Plano aprovado pelo dono em 26/12/2026, em 4 partes. A história vai de 102 para 108 cenas, e o site de 139 para 145 atividades:

- ✅ Parte 1, v125: rever Isaque e Rebeca, Jó, Débora, O rei Davi, Naamã e O filho pródigo (roupas, casas e objetos da época, movimento mais natural), sem mudar textos nem perder o progresso guardado.
- ✅ Parte 2, v126: Antigo Testamento, cada um com cena e aventura: Raabe e os espias (Josué 2), a serpente de bronze (Números 21:4-9, ligada a João 3:14-15, sem assustar) e Mefibosete à mesa do rei (2 Samuel 9, com respeito à deficiência).
- ✅ Parte 3, v127: Novo Testamento, cada um com cena e aventura: a transfiguração (Mateus 17:1-9), a oferta da viúva (Marcos 12:41-44, sobre o coração, sem pedir dinheiro) e Onésimo volta para casa (Filemom; a escravidão explicada com cuidado, como injusta).
- ✅ Parte 4, v128 (Fase 17 concluída): as seis histórias na Jornada (77 capítulos), álbum (74 personagens), mapa e passaporte (Colossos, 40 lugares); "Trilha da bondade" (17ª, Efésios 4:32) com certificado; revisão geral.

## Fase 18 — Ninguém caminha sozinho

Plano aprovado pelo dono em 26/12/2026, em 4 partes. A história vai de 108 para 114 cenas, e o site de 145 para 151 atividades:

- ✅ Parte 1, v129: rever Caná, Os quatro amigos, A filha de Jairo, Zaqueu, Lázaro e O caminho de Emaús (roupas, casas e objetos da época, movimento mais natural), sem mudar textos nem perder o progresso guardado.
- ✅ Parte 2, v130: Antigo Testamento, cada um com cena e aventura: as mãos erguidas de Moisés (Êxodo 17:8-16, sem mostrar violência), Bezalel e as mãos que criam (Êxodo 35–36, sem pedir dinheiro) e o machado que flutuou (2 Reis 6:1-7).
- ✅ Parte 3, v131: Novo Testamento, cada um com cena e aventura: Barnabé, o amigo que anima (Atos 4, 9, 11 e 15), Áquila, Priscila e Apolo (Atos 18) e Timóteo, a mãe e a avó (Atos 16:1-3; 2 Timóteo 1:5; 3:15).
- ✅ Parte 4, v132 (Fase 18 concluída): as seis histórias na Jornada (83 capítulos), álbum (79 personagens: Arão, Bezalel, Barnabé, Áquila e Priscila, Timóteo), mapa e passaporte (Refidim, Antioquia, Éfeso e Listra, 44 lugares); "Trilha da união" (18ª, Eclesiastes 4:9-10) com certificado; revisão geral.

## Fase 19 — Deus cuida de cada um

Plano aprovado pelo dono em 31/12/2026, em 4 partes. A história vai de 114 para 120 cenas, e o site de 151 para 157 atividades:

- ✅ Parte 1, v133: rever Pentecostes, Pedro e o anjo, A cruz e a ressurreição (sóbria), Jesus acalma a tempestade, Filipe e o etíope e A mulher samaritana (roupas, casas e objetos da época, movimento mais natural), sem mudar textos nem perder o progresso guardado.
- ⬜ Parte 2, v134: Antigo Testamento, cada um com cena e aventura: Jetro, o bom conselho (Êxodo 18), Balaão e a jumenta (Números 22–24, mostrando que bater no animal foi errado) e as cinco filhas de Zelofeade (Números 27:1-11).
- ⬜ Parte 3, v135: Novo Testamento, cada um com cena e aventura: a mulher que tocou no manto (Marcos 5:25-34, a doença contada com delicadeza), Êutico, o jovem da janela (Atos 20:7-12, sem desenhar a queda) e João na ilha de Patmos (Apocalipse 1–3, em tom de esperança).
- ⬜ Parte 4, v136: as seis histórias na Jornada (89 capítulos), álbum (84 personagens: Jetro, as filhas de Zelofeade, a mulher que tocou no manto, Êutico e o apóstolo João; Balaão fica de fora), mapa e passaporte (Campos de Moabe, Trôade e Patmos, 47 lugares); "Trilha do cuidado" (19ª, 1 Pedro 5:7) com certificado; revisão geral.

## Fora do plano (decidido)

- Multiplayer online, chat, contas, sincronização entre aparelhos, publicidade, compras.
- Chinês e mandarim (em segundo plano, só se o dono pedir).
