# Catálogo de atividades

Catálogo completo: o que já existe no site e o que foi proposto. Para cada item proposto há a situação, o motor que ele usa ([GAME_ENGINE.md](GAME_ENGINE.md)) e a fase do [ROADMAP.md](ROADMAP.md).

**Situação**
- ✅ **existe**: já está no site
- 🟡 **parcial**: existe uma parte, falta completar
- 🔀 **fundido**: é duplicado de outro item e entra nele
- 🆕 **novo**: ainda não existe

## 0. O que existe hoje (versão 55)

| Atividade no site | Equivale a | Motor |
|---|---|---|
| Aventura no tempo de Jesus (6 fases, 18 provas) | A01 (mundos 11–14), A14, parte de A15, B01, B02, B03 | mundo |
| Tabuleiro bíblico (1–4 jogadores) | I01 | tabuleiro |
| Quiz ilustrado (com contra o relógio) | E01 | escolha |
| Quem sou eu? | E02 | escolha |
| Complete o versículo | E05 | escolha |
| Livros da Bíblia | E06 | montar |
| Salve os balões (adivinhe a palavra) | — (fora do catálogo; fica) | escolha |
| Verdadeiro ou falso | E04 | escolha |
| Ligue os pares | atalhos para C15 e C10 (jogos próprios desde a v86) | pares |
| Quebra-cabeça | C01 | construir |
| Cruzadinhas | — (fora do catálogo; fica) | — |
| Jogo da memória | C14 (com cenas) | pares |
| Caça-palavras | — (fora do catálogo; fica) | — |
| Ordem da história | C06 | montar |
| Colorir (pintar, salvar, imprimir) | D01 | pintar |
| Monte o versículo | C07 | montar |
| Labirinto da ovelhinha | C03 | labirinto |
| Desafio relâmpago | E01 (modo rápido) | escolha |
| Leituras (7 planos e 20 reflexões) | — (fora do catálogo; fica) | — |
| Mini EBD de domingo (página inicial) | I15 (parcial) | — |
| Aulas para professores (página Professores) | I13 (parcial), I09 (parcial) | gerador |
| Histórias narradas (as 114 cenas com voz) | H08 | — |

Nenhuma atividade atual será removida. As que não estão no catálogo proposto (balões, cruzadinha, caça-palavras, leituras) entram nele como estão.

## A. Grandes aventuras (motor `mundo`)

| Id | Nome | Situação | Observação | Fase |
|---|---|---|---|---|
| A01 | A Grande Jornada Bíblica | ✅ feito (v73) | `js/jogos/jornada.js`: 16 capítulos de Gênesis a Atos (20 desde a v92, com Gideão, Samuel, Zaqueu e a igreja); 10 abrem jogos que já existem e 6 são capítulos curtos (cenas de `historia.js` + 3 perguntas); v74: tela final, certificado e álbum de 20 personagens | 5 |
| A02 | A missão de Noé | ✅ feito (v58) | `js/jogos/missao-noe.js`: absorve B06, F04 e G01 (arca, pares de animais, construção) | 2 |
| A03 | A jornada de Moisés | ✅ feito (v64) | absorve B05 (maná), C02 (labirinto), F05, F07, G04 (tabernáculo), G07 (acampamento) e E12 (mandamentos), como provas | 3 |
| A04 | Davi e o gigante | ✅ feito (v60) | absorve G09 (cuide do rebanho) | 3 |
| A05 | A aventura de Jonas | ✅ feito (v60) | | 3 |
| A06 | As muralhas de Jericó | ✅ feito (v75) | `js/jogos/jerico.js`: Raabe, o Jordão e a marcha de sete dias | 6 |
| A07 | As viagens de Paulo | ✅ feito (v65) | absorve B12 (navegação), B14 (mensageiro) e G08 | 3 |
| A08 | José do Egito | ✅ feito (v64) | absorve G06 (celeiros) | 3 |
| A09 | A jornada de Abraão | ✅ feito (v75) | `js/jogos/abraao.js`: motor mundo (Harã → Siquém → Betel → Hebrom), estrelas, Manre e Moriá | 6 |
| A10 | Daniel na Babilônia | ✅ feito (v75) | `js/jogos/daniel.js`: arcade (legumes e água), construir (a estátua), fornalha e cova dos leões | 6 |
| A11 | Ester e o reino | ✅ feito (v76) | `js/jogos/ester.js`: mundo (a porta do rei), o cetro, a noite sem sono e Purim | 6 |
| A12 | A história de Rute | ✅ feito (v76) | `js/jogos/rute.js`: arcade (a colheita no campo de Boaz), a porta da cidade e Obede | 6 |
| A13 | A reconstrução de Jerusalém | ✅ feito (v76) | `js/jogos/neemias.js`: construir (as portas da muralha), trabalhar e vigiar, Esdras lê a Lei | 6 |
| A16 | Elias e o fogo do céu | ✅ feito (v90) | `js/jogos/elias.js`: arcade (os corvos), Sarepta, construir (o altar do Carmelo), a chuva, o Horebe e o carro de fogo | 6 |
| A17 | Gideão e os trezentos | ✅ feito (v90) | `js/jogos/gideao.js`: o sinal da lã, escolher no ribeiro, trombetas, jarros e tochas | 6 |
| A18 | Samuel, o menino que ouviu Deus | ✅ feito (v90) | `js/jogos/samuel.js`: cena-busca (a casa do Senhor em Siló) e o chamado de noite | 6 |
| A19 | Zaqueu encontra Jesus | ✅ feito (v91) | `js/jogos/zaqueu.js`: cena-busca (a rua de Jericó), o chamado de Jesus e as contas de "quatro vezes mais" | 6 |
| A20 | O dia de Pentecostes | ✅ feito (v91) | `js/jogos/pentecostes.js`: o vento e as línguas de fogo, ligar os povos de Atos 2, a pregação de Pedro e a primeira igreja | 6 |
| A21 | Pedro e o anjo | ✅ feito (v91) | `js/jogos/pedro-anjo.js`: a cela, a ordem do anjo, as guardas, o portão de ferro e Rode | 6 |
| A22 | A cruz e a ressurreição | ✅ feito (v93) | `js/jogos/ressurreicao.js`: a entrada em Jerusalém, a ceia, o Getsêmani, a cruz, o túmulo vazio e Maria Madalena | 9 |
| A23 | Jacó e a escada de Betel | ✅ feito (v94) | `js/jogos/jaco.js`: as lentilhas, o sonho da escada com os anjos, Raquel, a família de Jacó e o abraço de Esaú | 9 |
| A24 | Naamã e Eliseu | ✅ feito (v94) | `js/jogos/naama.js`: a menina de Israel, o conselho dos servos, os sete mergulhos no Jordão e Eliseu recusando presentes | 9 |
| A25 | A sabedoria de Salomão | ✅ feito (v94) | `js/jogos/salomao.js`: o pedido em Gibeom, as duas mães, os provérbios e cena-busca no salão do trono com a rainha de Sabá | 9 |
| A26 | O filho pródigo | ✅ feito (v95) | `js/jogos/filho-prodigo.js`: a herança, os porcos, o pai que corre, a roupa, o anel e as sandálias, o irmão mais velho | 9 |
| A27 | Jesus acalma a tempestade | ✅ feito (v95) | `js/jogos/acalma-mar.js`: tirar a água do barco, acordar Jesus, a calmaria e as promessas para os momentos difíceis | 9 |
| A28 | Filipe e o etíope | ✅ feito (v95) | `js/jogos/filipe.js`: cena-busca na estrada de Gaza, o rolo de Isaías 53 e o batismo | 9 |
| A29 | Débora, a juíza | ✅ feito (v98) | `js/jogos/debora.js`: a palmeira, a mensagem para Baraque, as tribos no monte Tabor, o ribeiro de Quisom e o cântico | 10 |
| A30 | Davi e Jônatas | ✅ feito (v98) | `js/jogos/davi-jonatas.js`: os presentes do príncipe, o sinal das flechas, a promessa e Mefibosete à mesa do rei | 10 |
| A31 | O azeite da viúva | ✅ feito (v98) | `js/jogos/azeite.js`: cena-busca das vasilhas, encher uma por uma, pagar a dívida e os usos do azeite | 10 |
| A32 | A mulher samaritana | ✅ feito (v99) | `js/jogos/samaritana.js`: puxar o balde do poço de Jacó, a água viva e a cidade de Sicar que vem até Jesus | 10 |
| A33 | Lázaro | ✅ feito (v99) | `js/jogos/lazaro.js`: o recado, Jesus que chora, rolar a pedra e soltar as faixas | 10 |
| A34 | O caminho de Emaús | ✅ feito (v99) | `js/jogos/emaus.js`: a caminhada, as profecias, a mesa e o pão partido | 10 |
| A35 | Caim, Abel e a torre de Babel | ✅ feito (v102) | `js/jogos/babel.js`: as ofertas, o aviso de Deus, os andares da torre e a palavra "tijolo" em línguas antigas | 11 |
| A36 | Sansão | ✅ feito (v102) | `js/jogos/sansao.js`: o anjo, o leão, as cordas, o moinho e as duas colunas | 11 |
| A37 | Isaías e a promessa do Messias | ✅ feito (v102) | `js/jogos/isaias.js`: os serafins, o chamado, as lamparinas e as promessas cumpridas | 11 |
| A38 | O casamento em Caná | ✅ feito (v103) | `js/jogos/cana.js`: as seis talhas de pedra, o servente e o mestre do banquete | 11 |
| A39 | Os quatro amigos e o telhado | ✅ feito (v103) | `js/jogos/quatro-amigos.js`: abrir o telhado, baixar a maca e sair andando | 11 |
| A40 | Paulo e Silas na prisão | ✅ feito (v103) | `js/jogos/filipos.js`: o louvor nas celas, o terremoto e o carcereiro | 11 |
| A41 | O rei Davi e a arca | ✅ feito (v105) | `js/jogos/rei-davi.js`: a arca nos ombros dos levitas, os músicos, o pão para o povo e os Salmos 23 e 24 | 12 |
| A42 | Um povo, dois reinos | ✅ feito (v105) | `js/jogos/dois-reinos.js`: o pedido do povo, os dois conselhos, a capa de Aías e o mapa | 12 |
| A43 | Jeremias e a esperança | ✅ feito (v105) | `js/jogos/jeremias.js`: o rolo, a cisterna, o campo comprado e a carta à Babilônia | 12 |
| A44 | Maria e o anjo Gabriel | ✅ feito (v106) | `js/jogos/maria-gabriel.js`: a casa em Nazaré, a promessa, a viagem até Isabel e o cântico | 12 |
| A45 | Nicodemos, a visita à noite | ✅ feito (v106) | `js/jogos/nicodemos.js`: as ruas à noite, o vento, a serpente de bronze e João 3:16 | 12 |
| A46 | O Sermão do Monte | ✅ feito (v106) | `js/jogos/sermao-monte.js`: bem-aventuranças, sal e luz, Pai Nosso, aves e lírios | 12 |
| A47 | Jesus anda sobre as águas | ✅ feito (v107) | `js/jogos/sobre-aguas.js`: os remos contra o vento, a voz de Jesus e os passos de Pedro | 12 |
| A48 | Deixem vir as crianças | ✅ feito (v107) | `js/jogos/criancas-jesus.js`: aventura calma: as famílias, a bênção e as crianças da Bíblia | 12 |
| A49 | Jesus vai voltar | ✅ feito (v107) | `js/jogos/jesus-voltara.js`: a subida ao céu, a missão, a promessa e a cidade santa | 12 |
| A50 | Isaque e Rebeca | ✅ feito (v110) | `js/jogos/isaque-rebeca.js`: a caravana, a oração junto ao poço, a água para os camelos e o encontro | 13 |
| A51 | Jó, confiar na tristeza | ✅ feito (v110) | `js/jogos/jo.js`: a família, os amigos, as maravilhas de Deus e o consolo, com cuidado para as crianças | 13 |
| A52 | Josias e o livro perdido | ✅ feito (v110) | `js/jogos/josias.js`: o templo consertado, o livro da Lei, Hulda, os ídolos e a Páscoa | 13 |
| A53 | A filha de Jairo | ✅ feito (v111) | `js/jogos/filha-jairo.js`: a multidão, a notícia triste, quem entrou, "Talita cumi" e a comida da menina, com cuidado para as crianças | 13 |
| A54 | Marta e Maria | ✅ feito (v111) | `js/jogos/marta-maria.js`: as tarefas, Maria aos pés de Jesus, a boa parte e as preocupações entregues | 13 |
| A55 | Dorcas e Cornélio | ✅ feito (v111) | `js/jogos/dorcas-cornelio.js`: as túnicas, a oração de Pedro, o lençol do céu e a casa de Cornélio | 13 |
| A56 | Os doze espias | ✅ feito (v114) | `js/jogos/doze-espias.js`: observar a terra, o cacho de Escol, o medo do povo, a fala de Josué e Calebe | 14 |
| A57 | Abigail, a pacificadora | ✅ feito (v114) | `js/jogos/abigail.js`: a guarda do rebanho, a grosseria de Nabal, os jumentos carregados, o encontro com Davi | 14 |
| A58 | Ezequiel e o vale dos ossos | ✅ feito (v114) | `js/jogos/ezequiel.js`: o rio Quebar, a visão (desenho sóbrio), os quatro ventos, o coração novo, a volta para casa | 14 |
| A59 | Simeão e Ana no templo | ✅ feito (v115) | `js/jogos/simeao-ana.js`: a viagem, a oferta das rolinhas, a oração de Simeão, Ana espalha a notícia | 14 |
| A60 | O cego Bartimeu | ✅ feito (v115) | `js/jogos/bartimeu.js`: os sons da estrada, o grito, a capa, a cura, como tratar quem não enxerga | 14 |
| A61 | Os dez leprosos | ✅ feito (v115) | `js/jogos/dez-leprosos.js`: o pedido de longe, a cura no caminho, o samaritano grato, diga obrigado | 14 |
| A62 | Agar e Ismael | ✅ feito (v118) | `js/jogos/agar-ismael.js`: as pegadas até a fonte, a promessa, o Deus que me vê, o poço no deserto | 15 |
| A63 | Eliseu e a sunamita | ✅ feito (v118) | `js/jogos/sunamita.js`: o quarto do profeta, a viagem ao Carmelo, a oração, os sete espirros | 15 |
| A64 | O rei Josafá e o coral | ✅ feito (v118) | `js/jogos/josafa.js`: as cidades de Judá, a oração do rei, o coral na frente do exército (sem violência) | 15 |
| A65 | Zacarias e Isabel | ✅ feito (v119) | `js/jogos/zacarias.js`: o altar do incenso, a boa notícia do anjo, os vizinhos, o nome na tábua | 15 |
| A66 | Tomé e a refeição na praia | ✅ feito (v119) | `js/jogos/tome.js`: a dúvida de Tomé, a rede cheia, o café da manhã na praia, as três perguntas a Pedro | 15 |
| A67 | O homem na porta do templo | ✅ feito (v119) | `js/jogos/porta-templo.js`: a escada do templo, as palavras de Pedro, os pulos de alegria, a boa notícia | 15 |
| A68 | Eliseu e os carros de fogo | ✅ feito (v122) | `js/jogos/carros-fogo.js`: os avisos ao rei, a oração de Eliseu, o monte cheio de carros de fogo, o banquete | 16 |
| A69 | Joás, o menino rei | ✅ feito (v122) | `js/jogos/joas.js`: o esconderijo no templo, os seis anos, os guardas, a coroação, o cofre e a obra (sem violência) | 16 |
| A70 | O rei Ezequias | ✅ feito (v122) | `js/jogos/ezequias.js`: a limpeza do templo, o túnel, a carta diante de Deus, a sombra que voltou (sem guerra) | 16 |
| A71 | O centurião e a viúva de Naim | ✅ feito (v123) | `js/jogos/centuriao.js`: a sinagoga, o recado, as ordens aos soldados, a alegria em Naim | 16 |
| A72 | O homem do tanque de Betesda | ✅ feito (v123) | `js/jogos/betesda.js`: os cinco corredores vistos de cima, a ordem de Jesus, a esteira, os primeiros passos | 16 |
| A73 | O cego de nascença | ✅ feito (v123) | `js/jogos/cego-nascenca.js`: as luzes da rua, o caminho até Siloé, o tanque, as cores pela primeira vez (sem culpa nem castigo) | 16 |
| A74 | Raabe e os espias | ✅ feito (v126) | `js/jogos/raabe.js`: os espias debaixo do linho, a fé de Raabe, a corda, o cordão vermelho, a família reunida | 17 |
| A75 | A serpente de bronze | ✅ feito (v126) | `js/jogos/serpente-bronze.js`: os presentes esquecidos, o bronze no fogo, olhar para o alto, Jesus e Nicodemos (sem assustar) | 17 |
| A76 | Mefibosete à mesa do rei | ✅ feito (v126) | `js/jogos/mefibosete.js`: a promessa a Jônatas, a viagem, os campos, a mesa do rei (deficiência com respeito) | 17 |
| A77 | A transfiguração | ✅ feito (v127) | `js/jogos/transfiguracao.js`: a subida do monte, os amigos com sono, Moisés e Elias, a nuvem brilhante (Deus não é desenhado) | 17 |
| A78 | A oferta da viúva | ✅ feito (v127) | `js/jogos/oferta-viuva.js`: o pátio do templo, as duas moedinhas, presentes que não custam dinheiro (sem pedir dinheiro) | 17 |
| A79 | Onésimo volta para casa | ✅ feito (v127) | `js/jogos/onesimo.js`: a viagem, a carta de Paulo, a igreja na casa de Filemom (escravidão mostrada como injusta) | 17 |
| A80 | As mãos erguidas de Moisés | ✅ feito (v130) | `js/jogos/maos-erguidas.js`: a subida do morro, a pedra, Arão e Hur seguram as mãos, o altar (sem mostrar violência) | 18 |
| A81 | Bezalel e as mãos que criam | ✅ feito (v130) | `js/jogos/bezalel.js`: os presentes do povo, o tear, o candelabro de ouro, o tabernáculo montado (sem pedir dinheiro) | 18 |
| A82 | O machado que flutuou | ✅ feito (v130) | `js/jogos/machado.js`: a madeira no Jordão, o ferro emprestado, o galho na água, a casa nova | 18 |
| A83 | Barnabé, o amigo que anima | ✅ feito (v131) | `js/jogos/barnabe.js`: repartir, apresentar Saulo, a viagem a Tarso, o barco para Chipre, a segunda chance de João Marcos | 18 |
| A84 | Áquila, Priscila e Apolo | ✅ feito (v131) | `js/jogos/aquila-priscila.js`: a costura da tenda, o mar Egeu, ensinar com carinho, a carta dos irmãos | 18 |
| A85 | Timóteo, a mãe e a avó | ✅ feito (v131) | `js/jogos/timoteo.js`: os rolos da avó, a viagem com Paulo, as cinco luzes de 1 Timóteo 4:12 | 18 |
| A14 | O nascimento de Jesus | ✅ feito (v66) | fase 1 da Aventura (Belém), ampliada com os pastores e os magos; absorve F06 | — |
| A15 | As parábolas de Jesus | ✅ feito (v65) | coleção de mini-aventuras: semeador (B09), ovelha perdida (B03), moeda perdida (B08), bom samaritano (B11), casa na rocha (B10), dez virgens (B15), tesouro (B19), pérola (B20), semente de mostarda (B17), filho pródigo | 3 |

## B. Minijogos e arcade (motor `arcade`, salvo indicação)

| Id | Nome | Situação | Observação | Fase |
|---|---|---|---|---|
| B01 | Pesca milagrosa | ✅ feito (v57) | `js/jogos/pesca.js`: hoje é coleta na Aventura; vira arcade com rede | 2 |
| B02 | Cinco pães e dois peixes | ✅ feito (v58) | `js/jogos/paes-peixes.js`: hoje é coleta na Aventura; vira jogo de distribuir | 2 |
| B03 | Encontre a ovelha perdida | ✅ feito (v57) | `js/jogos/ovelha-perdida.js`: `cena-busca`; absorve o C03 novo (o labirinto já existe) | 2 |
| B04 | Corrida pelo deserto | ✅ feito (v83) | `js/jogos/corrida-deserto.js` (motor arcade): três trechos de Êxodo 15–17 | 6 |
| B05 | Colheita de maná | 🔀 → A03 | também jogável sozinho, como arcade | 3 |
| B06 | Animais da arca | 🔀 → A02 | | — |
| B07 | O bom pastor | ✅ feito (v83) | `js/jogos/bom-pastor.js`: rebanho que segue o pastor, lobo e aprisco (João 10, Salmo 23) | 6 |
| B08 | A moeda perdida | 🔀 → A15 | `cena-busca` | 3 |
| B09 | O semeador | 🔀 → A15 | | 3 |
| B10 | A casa sobre a rocha | 🔀 → A15 | `construir` | 3 |
| B11 | O bom samaritano | 🔀 → A15 | | 3 |
| B12 | Navegação bíblica | 🔀 → A07 | | — |
| B13 | Colheita de Rute | 🔀 → A12 | | — |
| B14 | O mensageiro | 🔀 → A07 | | — |
| B15 | As dez virgens | 🔀 → A15 | | 3 |
| B16 | Caminhos do deserto | 🔀 → C02 | é labirinto | — |
| B17 | A pequena semente | 🔀 → A15 | semente de mostarda | 3 |
| B18 | Frutos do Espírito | 🔀 → E10 | arcade de coleta como modo do E10 | 2 |
| B19 | O tesouro escondido | 🔀 → A15 | | 3 |
| B20 | A pérola de grande valor | 🔀 → A15 | | 3 |

## C. Raciocínio e quebra-cabeças

| Id | Nome | Situação | Observação | Fase |
|---|---|---|---|---|
| C01 | Quebra-cabeças bíblicos | ✅ existe | acrescentar mais dificuldades | 6 |
| C02 | Labirinto de Moisés | ✅ dentro de A03 (v64) | feito no motor mundo (caminhos do deserto), dentro da Jornada de Moisés; absorve B16 | 3 |
| C03 | Labirinto da ovelha perdida | ✅ existe | é o Labirinto da ovelhinha | — |
| C04 | Encontre as diferenças | ✅ feito (v58) | `js/jogos/diferencas.js`: duas cenas SVG com diferenças geradas | 2 |
| C05 | Sudoku bíblico | ✅ feito (v79) | 4×4 (crianças) e 6×6 com símbolos | 6 |
| C06 | Sequência dos acontecimentos | ✅ existe | é a Ordem da história | — |
| C07 | Versículo embaralhado | ✅ existe | é o Monte o versículo | — |
| C08 | Complete a imagem | ✅ feito (v78) | `cena-busca` | 6 |
| C09 | Dominó bíblico | ✅ feito (v79) | `pares` | 6 |
| C10 | Associação de símbolos | ✅ feito (v86) | `js/jogos/simbolos.js`: Painel.ligar, 3 rodadas (Jesus; o Espírito e a Palavra; sinais e promessas); atalho no Ligue os pares | 6 |
| C11 | Enigmas bíblicos | 🔀 → F10 | mesmo mecanismo de pistas | — |
| C12 | Escape room bíblico | ✅ feito (v79) | junta motores (`cena-busca`, `montar`, `escolha`) | 6 |
| C13 | Memória sonora | 🔀 → H05 | mesmo motor `sequencia-som` | — |
| C14 | Memória de personagens | ✅ existe | Jogo da memória (acrescentar baralho só de personagens) | 6 |
| C15 | Memória de versículos | ✅ feito (v86) | `js/jogos/memoria-versiculos.js`: Painel.ligar: começo ↔ fim, começo ↔ referência, fim ↔ referência; atalho no Ligue os pares | 6 |

## D. Criatividade (motor `pintar` ou `construir`)

| Id | Nome | Situação | Observação | Fase |
|---|---|---|---|---|
| D01 | Desenhos para colorir | ✅ ampliado (v67) | balde, pincel, borracha, carimbos, desfazer e tela em branco | 4 |
| D02 | Estúdio de quadrinhos | ✅ feito (v68) | `js/jogos/quadrinhos.js`: 1 a 4 quadros, balões, 4 histórias prontas, apresentar; usa `js/nucleo/palco.js` | 4 |
| D03 | Crie seu explorador | ✅ feito (v71) | `js/nucleo/explorador.js`, em Meu progresso (`atividades#explorador`); sem foto e sem nome | 5 |
| D04 | Monte seu cenário bíblico | ✅ feito (v68) | `js/jogos/cenario.js` com o palco comum `js/nucleo/palco.js` (11 fundos, 55 figuras, 8 desafios); base do D02 e do D11 | 4 |
| D05 | Cartões bíblicos | ✅ feito (v67) | "Estúdio de cartões" (`js/jogos/cartoes.js`), com D09 e D10 | 4 |
| D06 | Pintura por números | ✅ v67 → D01 | modo do Colorir, em 6 desenhos (`NUMEROS` em `js/jogos.js`) | 4 |
| D07 | Ligue os pontos | ✅ feito (v79) | | 6 |
| D08 | Desenho livre | ✅ v67 → D01 | "Tela em branco" com pincel e carimbos | 4 |
| D09 | Marcador de Bíblia | ✅ v67 → D05 | | 4 |
| D10 | Pergaminho | ✅ v67 → D05 | | 4 |
| D11 | Teatro bíblico | 🔀 → D02 | modo "apresentar" do estúdio (feito na v68) | 6 |
| D12 | Livro ilustrado | ✅ feito (v83), dentro de D02 | modo "Livro ilustrado" do Estúdio de quadrinhos: até 8 páginas com texto, capa, imprimir | 6 |

## E. Conhecimento (motor `escolha`, `montar` ou `pares`)

| Id | Nome | Situação | Observação | Fase |
|---|---|---|---|---|
| E01 | Quiz bíblico | ✅ existe | acrescentar dificuldades por idade (já filtra por tema) | — |
| E02 | Quem sou eu? | ✅ existe | | — |
| E03 | Quem disse isso? | ✅ feito (v57) | `js/jogos/quem-disse.js`: `escolha` | 2 |
| E04 | Verdadeiro ou falso | ✅ existe | | — |
| E05 | Complete o versículo | ✅ existe | | — |
| E06 | Livros da Bíblia | ✅ existe | | — |
| E07 | Antigo ou Novo Testamento | ✅ feito (v77) | arrastar para dois lados | 6 |
| E08 | Sete dias da criação | ✅ feito (v57; desenho que se forma na v81) | `montar` com desenho que vai se formando | 2 |
| E09 | Armadura de Deus | ✅ feito (v58) | `js/jogos/armadura.js`: `construir` (vestir a peça e ler o versículo de Efésios 6) | 2 |
| E10 | Frutos do Espírito | ✅ feito (v58) | `js/jogos/frutos.js`: absorve B18 | 2 |
| E11 | Os doze apóstolos | ✅ feito (v77) | `pares`; alimenta o álbum | 6 |
| E12 | Os dez mandamentos | 🔀 → A03 | também sozinho, como `montar` | 3 |
| E13 | Milagres de Jesus | ✅ feito (v77) | `escolha` com as cenas | 6 |
| E14 | Parábolas e ensinamentos | ✅ feito (v77) | `pares` (história ↔ mensagem) | 6 |
| E15 | Linha do tempo bíblica | ✅ feito (v80) | a Ordem da história com todas as 114 cenas e eras | 6 |
| E16 | Mapa bíblico interativo | ✅ feito (v72) | `js/nucleo/mapa.js`, em Meu progresso (`atividades#mapa`); é a tela do passaporte | 5 |
| E17 | Profissões bíblicas | ✅ feito (v80) | | 6 |
| E18 | Animais da Bíblia | ✅ feito (v80) | absorve H07 (sons da criação) | 6 |
| E19 | Objetos da Bíblia | ✅ feito (v80) | | 6 |
| E20 | Desafio de referências | ✅ feito (v77) | usa a Bíblia completa que já está no site | 6 |

## F. Investigação e exploração (motor `cena-busca` ou `mundo`)

| Id | Nome | Situação | Observação | Fase |
|---|---|---|---|---|
| F01 | Detetive bíblico | ✅ feito (v57) | `js/jogos/detetive.js`: pistas → qual é a história | 2 |
| F02 | Encontre no Éden | ✅ feito (v78) | `cena-busca` | 6 |
| F03 | Objetos escondidos em Jerusalém | ✅ feito (v78) | `cena-busca` | 6 |
| F04 | Mistérios da arca | 🔀 → A02 | | — |
| F05 | Explorador do Egito | 🔀 → A03 / A08 | | — |
| F06 | Explorador de Belém | 🔀 → A14 | | — |
| F07 | Explorador do deserto | 🔀 → A03 | | — |
| F08 | Arqueólogo bíblico | ✅ feito (v78) | sempre separando achado arqueológico real de enfeite do jogo (ver diretrizes) | 6 |
| F09 | Fragmentos do pergaminho | 🔀 → C07 | modo do Monte o versículo | — |
| F10 | O personagem misterioso | ✅ feito (v78) | é o Quem sou eu? com pistas progressivas; absorve C11 | 6 |

## G. Construção e simulação (motor `construir`)

| Id | Nome | Situação | Observação | Fase |
|---|---|---|---|---|
| G01 | Construa a arca de Noé | ✅ feito (v58) | `js/jogos/missao-noe.js`: dentro da Missão de Noé | 2 |
| G02 | Construa o templo de Salomão | ✅ feito (v81) | | 6 |
| G03 | Reconstrua Jerusalém | 🔀 → A13 | | — |
| G04 | Monte o tabernáculo | ✅ feito (v81) | também sozinho | 6 |
| G05 | Construa uma cidade bíblica | ✅ feito (v81) | | 6 |
| G06 | Celeiros do Egito | 🔀 → A08 | | — |
| G07 | Acampamento no deserto | 🔀 → A03 | | — |
| G08 | Construa uma embarcação | 🔀 → A07 | | — |
| G09 | Cuide do rebanho | 🔀 → A04 | | — |
| G10 | Jardim da criação | ✅ feito (v81, no E08) | modo livre depois dos sete dias | 6 |

## H. Música e sons (motor `sequencia-som`)

| Id | Nome | Situação | Observação | Fase |
|---|---|---|---|---|
| H01 | Piano virtual | ✅ feito (v82) | "Toque um instrumento": harpa de dez cordas, flauta, teclado e percussão | 6 |
| H02 | Harpa de Davi | ✅ feito (v82), dentro de H01 | | 6 |
| H03 | Desafio de ritmo | 🔀 → H05 | | — |
| H04 | Identifique os instrumentos | ✅ feito (v82) | sons sintetizados, sem gravações | 6 |
| H05 | Memória musical | ✅ feito (v82) | absorve C13 e H03 | 6 |
| H06 | Aprenda melodias | ✅ feito (v82) | 5 melodias: 3 em domínio público (Brilha estrelinha, Hino da alegria, Noite feliz) e 2 originais | 6 |
| H07 | Sons da criação | 🔀 → E18 | | — |
| H08 | Histórias narradas | ✅ existe | as 114 cenas com narração e texto na tela | — |

## I. Família, igrejas e EBD

| Id | Nome | Situação | Observação | Fase |
|---|---|---|---|---|
| I01 | Tabuleiro bíblico | ✅ existe | | — |
| I02 | Quiz em equipes | ✅ feito (v69) | `js/jogos/quiz-equipes.js`: placar, repasse para a próxima equipe, relógio opcional | 4 |
| I03 | Roleta bíblica | ✅ feito (v69) | `js/jogos/roleta.js`: 8 tipos de prova no motor `sorteio` | 4 |
| I04 | Bingo bíblico | ✅ feito (v69) | `js/jogos/bingo.js`: cartelas numeradas para imprimir, sorteio de dicas, conferir pelo número | 4 |
| I05 | Mímica bíblica | ✅ feito (v69) | `js/jogos/mimica.js`: 45 cartas em 3 níveis | 4 |
| I06 | Desenhe e adivinhe | ✅ → I05 (v69) | mesmo sorteio, outro modo | 4 |
| I07 | Gincana bíblica | ✅ feito (v69) | `js/jogos/gincana.js`: o professor escolhe as provas e as rodadas; pontos à mão no placar | 4 |
| I08 | Gerador de atividades | ✅ feito (v70) | `js/professor-ferramentas.js`: 6 tipos de parte, folha de atividades ou prova | 4 |
| I09 | Atividades para imprimir | ✅ feito (v70) | colorir, aulas, gerador, bingo e cartões imprimem | 4 |
| I10 | Gerador de provas | ✅ → I08 (v70) | com gabarito em folha separada | 4 |
| I11 | Modo apresentação | ✅ feito (v69) | botão na barra de todos os jogos (`js/nucleo/vitrine.js`): tela cheia, zoom A−/A+ | 4 |
| I12 | Certificados | ✅ feito (v70) | pelo professor, nomes só para imprimir (não guardados) | 4 |
| I13 | Plano de aula | ✅ feito (v70) | por história, idade e tempo da aula | 4 |
| I14 | Diário de oração | ✅ feito (v83) | `js/jogos/diario.js`: só no aparelho (bd-diario), fora da cópia de segurança; baixar em texto, imprimir e apagar | 6 |
| I15 | Desafio bíblico em família | ✅ feito (v70) | folha da semana (imprimir ou WhatsApp) e a mini EBD | 4 |

## Resumo

- **Itens propostos:** 125 (A15, B20, C15, D12, E20, F10, G10, H8, I15)
- **Situação na v86:** todos os 125 itens estão resolvidos: **94 feitos** (jogos próprios, modos ou ferramentas) e **31 fundidos** em outro item. Não sobrou nenhum parcial nem novo.
- Fase 8 (v90 e v91): entraram A16 a A21 (Elias, Gideão, Samuel, Zaqueu, Pentecostes e Pedro e o anjo), fora da lista original.
- Fase 9 (v93 a v95): entraram A22 (A cruz e a ressurreição), A23 a A25 (Jacó, Naamã e Salomão) e A26 a A28 (filho pródigo, tempestade e Filipe).
- Fase 10 (v98 e v99): entraram A29 a A31 (Débora, Davi e Jônatas e o azeite da viúva) e A32 a A34 (samaritana, Lázaro e Emaús).
- No ar: **112 jogos** na página Atividades, mais as ferramentas do professor, apoiados nos motores de [GAME_ENGINE.md](GAME_ENGINE.md).
- O plano original (v55) era: 13 existentes, 12 parciais, 42 fundidos e 57 novos; alguns fundidos viraram jogos próprios depois.
