/* Registro de jogos e atividades: a vitrine, os filtros, o carregamento sob demanda, o passaporte,
   o álbum e as conquistas são montados a partir daqui. As capas desenhadas ficam em js/nucleo/capas.js
   (carregado depois que a vitrine aparece). Padrão em docs/GAME_ENGINE.md.
   Cada jogo: id (vira atividades#id), nome, desc, cat, idades (p pequenos, c crianças, t jovens e adultos),
   arquivos (carregados quando o jogo abre), refs, novo (aaaa-mm), destaque. */
var CATALOGO = (function () {
  /* arquivos de dados que quase todo jogo usa (carregados uma vez) */
  var COMUM = ['js/historia.js', 'js/livros.js', 'js/historia-criancas.js', 'js/atividades-dados.js'];

  var JOGOS = [
    { id: 'jornada', nome: 'A Grande Jornada Bíblica', cat: 'aventuras', idades: 'pct', destaque: true, novo: '2026-12',
      desc: 'Viaje pela Bíblia de Gênesis a Atos com o seu explorador: um capítulo de cada vez, com histórias, jogos e selos.', refs: 'Gênesis 1 · Atos 28', arquivo: 'js/jogos/jornada.js',
    },
    { id: 'aventura', nome: 'Aventura no tempo de Jesus', cat: 'aventuras', idades: 'ct', destaque: true, novo: '2026-12',
      desc: 'Ande por Belém, Nazaré, o rio Jordão, o mar da Galileia e Jerusalém. Em Belém, ajude os pastores e os magos. Em cada lugar, um guia conta a história e você enfrenta provas: perguntas, versículos, coisas para juntar e a ordem dos acontecimentos.',
      refs: 'Lucas 2 · Mateus 2 · Mateus 3 · Lucas 5 · João 6 · Mateus 28', arquivos: ['js/aventura.js'],
    },
    { id: 'tabuleiro', nome: 'Tabuleiro bíblico', cat: 'familia', idades: 'ct', destaque: true, novo: '2026-12',
      desc: 'De 1 a 4 jogadores no mesmo aparelho. Jogue o dado, ande pelas casas e responda às perguntas da Bíblia. Quem chegar primeiro à Nova Jerusalém vence!',
      refs: 'Apocalipse 21:5', arquivos: ['js/tabuleiro.js'],
    },
    { id: 'quiz', nome: 'Quiz', cat: 'conhecimento', idades: 'ct', destaque: true,
      desc: 'Perguntas ilustradas sobre toda a Bíblia, por tema, com modo contra o relógio.',
      refs: 'Gênesis a Apocalipse', arquivos: ['js/atividades.js'],
    },
    { id: 'quem', nome: 'Quem sou eu?', cat: 'conhecimento', idades: 'ct',
      desc: 'Leia as dicas e descubra o personagem da Bíblia. Quanto menos dicas, mais pontos!', arquivos: ['js/jogos2.js'],
    },
    { id: 'versiculo', nome: 'Complete o versículo', cat: 'conhecimento', idades: 'ct',
      desc: 'Escolha a palavra que falta nos versículos mais conhecidos da Bíblia.', arquivos: ['js/jogos2.js'],
    },
    { id: 'livros', nome: 'Livros da Bíblia', cat: 'conhecimento', idades: 'ct',
      desc: 'Aprenda os 66 livros: em qual Testamento estão e em que ordem aparecem.', arquivos: ['js/jogos2.js'],
    },
    { id: 'baloes', nome: 'Salve os balões', cat: 'raciocinio', idades: 'ct',
      desc: 'Descubra a palavra bíblica pela dica. Cada letra errada estoura um balão!', arquivos: ['js/jogos2.js'],
    },
    { id: 'vf', nome: 'Verdadeiro ou falso', cat: 'conhecimento', idades: 'pct',
      desc: 'Leia a frase sobre a Bíblia e diga se ela é verdadeira ou falsa.', arquivos: ['js/jogos3.js'],
    },
    { id: 'pares', nome: 'Ligue os pares', cat: 'raciocinio', idades: 'ct',
      desc: 'Cada personagem da Bíblia combina com uma coisa da sua história. Ligue os dois!', arquivos: ['js/jogos3.js'],
    },
    { id: 'quebra', nome: 'Quebra-cabeça', cat: 'raciocinio', idades: 'pct',
      desc: 'Monte os desenhos da história da Bíblia trocando as peças de lugar.', arquivos: ['js/jogos3.js'],
    },
    { id: 'cruzadinha', nome: 'Cruzadinha', cat: 'raciocinio', idades: 'ct',
      desc: 'Toque numa casinha ou numa dica e escreva. As respostas não têm acento. Toque de novo na mesma casinha para mudar entre horizontal e vertical.', arquivos: ['js/atividades.js'],
    },
    { id: 'memoria', nome: 'Memória', cat: 'raciocinio', idades: 'pct',
      desc: 'Vire duas cartas por vez e encontre as cenas iguais da Bíblia.', arquivos: ['js/colorir-dados.js', 'js/jogos.js'],
    },
    { id: 'caca', nome: 'Caça-palavras', cat: 'raciocinio', idades: 'ct',
      desc: 'Encontre as palavras escondidas no meio das letras, na horizontal, na vertical e na diagonal.', arquivos: ['js/colorir-dados.js', 'js/jogos.js'],
    },
    { id: 'ordem', nome: 'Ordem da história', cat: 'raciocinio', idades: 'ct',
      desc: 'O que aconteceu primeiro? Monte a linha do tempo da Bíblia.', arquivos: ['js/colorir-dados.js', 'js/jogos.js'],
    },
    { id: 'colorir', nome: 'Colorir', cat: 'criar', idades: 'pc', destaque: true,
      desc: 'São 15 desenhos e uma tela em branco. Pinte as partes, desenhe com o pincel, use carimbos ou pinte pelos números; depois salve a imagem ou imprima.', arquivos: ['js/colorir-dados.js', 'js/jogos.js'],
    },
    { id: 'pontos', nome: 'Ligue os pontos', cat: 'criar', idades: 'pct', novo: '2026-12',
      desc: 'Toque nos pontos na ordem dos números e descubra a figura: a arca, a estrela de Belém, as tábuas da Lei e a cruz vazia.', refs: 'Gênesis a 1 Coríntios', arquivo: 'js/jogos/pontos.js'
    },
    { id: 'cartoes', nome: 'Estúdio de cartões', cat: 'criar', idades: 'pct', destaque: true, novo: '2027-01',
      desc: 'Faça um cartão, um marcador de Bíblia ou um pergaminho com um versículo, um desenho e a cor que quiser. Salve a imagem ou imprima para dar de presente.', refs: 'Salmos 119:105', arquivo: 'js/jogos/cartoes.js', motores: ['js/versiculo-dia.js'],
    },
    { id: 'instrumento', nome: 'Toque um instrumento', cat: 'criar', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'A harpa de dez cordas de Davi, a flauta, o teclado e a percussão (tamborim, címbalos, shofar e campainhas de ouro). Toque à vontade.', refs: 'Salmos 150', arquivo: 'js/jogos/instrumento.js', motores: ['js/nucleo/musica.js']
    },
    { id: 'melodias', nome: 'Aprenda melodias', cat: 'criar', idades: 'pct', novo: '2026-12',
      desc: 'Ouça uma melodia e aprenda a tocar seguindo a luz das teclas. Só melodias antigas, em domínio público, ou feitas para o site.', refs: 'Salmos 23, 100 e 150', arquivo: 'js/jogos/melodias.js', motores: ['js/nucleo/musica.js']
    },
    { id: 'templo', nome: 'Construa o templo de Salomão', cat: 'criar', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'No monte Moriá, construa o templo parte por parte: o alicerce, as paredes, o pórtico, as colunas Jaquim e Boaz e o mar de bronze.', refs: '1 Reis 5–8', arquivo: 'js/jogos/templo.js', motores: ['js/nucleo/construir.js']
    },
    { id: 'tabernaculo', nome: 'Monte o tabernáculo', cat: 'criar', idades: 'pct', novo: '2026-12',
      desc: 'A planta do tabernáculo vista de cima: ponha a arca, o véu, a mesa, o candelabro e os altares no lugar, na ordem que Deus mostrou a Moisés.', refs: 'Êxodo 25–40', arquivo: 'js/jogos/tabernaculo.js', motores: ['js/nucleo/construir.js']
    },
    { id: 'cidade', nome: 'Construa uma cidade bíblica', cat: 'criar', idades: 'pct', novo: '2026-12',
      desc: 'A muralha, a porta onde os anciãos julgavam, as casas de teto plano, o poço e a eira: monte uma cidade do tempo dos reis.', refs: 'Rute a Marcos', arquivo: 'js/jogos/cidade.js', motores: ['js/nucleo/construir.js']
    },
    { id: 'cenario', nome: 'Monte seu cenário', cat: 'criar', idades: 'pct', destaque: true, novo: '2027-01',
      desc: 'Escolha um fundo e arraste pessoas, animais, árvores e casas para montar uma cena da Bíblia. Há 8 desafios com o que cada história precisa ter.', refs: 'Gênesis 2 · Lucas 2 · Mateus 28', arquivo: 'js/jogos/cenario.js', motores: ['js/nucleo/palco.js'],
    },
    { id: 'quadrinhos', nome: 'Estúdio de quadrinhos', cat: 'criar', idades: 'ct', destaque: true, novo: '2027-01',
      desc: 'Crie uma história em até 4 quadros, com figuras e balões de fala, ou um livro ilustrado de até 8 páginas, com texto em cada página. Comece do zero ou de uma história pronta da Bíblia; depois apresente, salve ou imprima.', refs: 'Lucas 2 · Marcos 4 · Lucas 19 · Jonas 1–3', arquivo: 'js/jogos/quadrinhos.js', motores: ['js/nucleo/palco.js'],
    },
    { id: 'quiz-equipes', nome: 'Quiz em equipes', cat: 'familia', idades: 'ct', destaque: true, novo: '2027-01',
      desc: 'De 2 a 4 equipes respondem às perguntas do Quiz, uma de cada vez, com placar. Se a equipe errar, a pergunta passa para a próxima. Ótimo para a sala da EBD.', refs: 'Gênesis a Apocalipse', arquivo: 'js/jogos/quiz-equipes.js', motores: ['js/nucleo/sorteio.js'],
    },
    { id: 'roleta', nome: 'Roleta bíblica', cat: 'familia', idades: 'ct', destaque: true, novo: '2027-01',
      desc: 'Cada equipe gira a roleta e faz a prova em que ela parar: pergunta, verdadeiro ou falso, quem sou eu, versículo, mímica, desenho, desafio ou bônus.', refs: 'Salmos 133:1', arquivo: 'js/jogos/roleta.js', motores: ['js/nucleo/sorteio.js'],
    },
    { id: 'mimica', nome: 'Mímica e desenho bíblico', cat: 'familia', idades: 'pct', novo: '2027-01',
      desc: 'Uma pessoa vê a carta escondida e faz a mímica ou o desenho de uma história da Bíblia. A equipe tem que adivinhar antes de o tempo acabar.', refs: 'Gênesis 6 · Jonas 1 · Lucas 19', arquivo: 'js/jogos/mimica.js', motores: ['js/nucleo/sorteio.js'],
    },
    { id: 'bingo', nome: 'Bingo bíblico', cat: 'familia', idades: 'pct', novo: '2027-01',
      desc: 'Imprima cartelas numeradas com personagens da Bíblia. A tela sorteia uma dica, e quem tiver o personagem marca. Dá para conferir cada cartela pelo número.', refs: 'Gênesis a Atos', arquivo: 'js/jogos/bingo.js',
    },
    { id: 'gincana', nome: 'Gincana bíblica', cat: 'familia', idades: 'ct', novo: '2027-01',
      desc: 'O professor escolhe as provas e as rodadas, e as equipes disputam perguntas, mímicas, desenhos e desafios. O placar aceita pontos à mão para provas fora da tela.', refs: 'Salmos 133:1', arquivo: 'js/jogos/gincana.js', motores: ['js/nucleo/sorteio.js'],
    },
    { id: 'montar', nome: 'Monte o versículo', cat: 'conhecimento', idades: 'ct',
      desc: 'Coloque as peças na ordem certa e monte os versículos mais conhecidos da Bíblia.', arquivos: ['js/jogos4.js'],
    },
    { id: 'labirinto', nome: 'Labirinto', cat: 'raciocinio', idades: 'pct',
      desc: 'Uma ovelhinha se perdeu! Ajude-a a achar o caminho de volta para casa, como o bom pastor que vai atrás de cada uma.', arquivos: ['js/jogos4.js'],
      refs: 'Lucas 15:4',
    },
    { id: 'relampago', nome: 'Desafio relâmpago', cat: 'conhecimento', idades: 'ct',
      desc: 'Verdadeiro ou falso contra o relógio: quantas frases você consegue acertar?', arquivos: ['js/jogos4.js'],
    },
    { id: 'leituras', nome: 'Leituras', cat: 'leitura', idades: 'pct',
      desc: 'Planos para ler a Bíblia um pouco por dia e textos curtos para refletir.', arquivos: ['js/leituras-dados.js', 'js/leituras.js'],
    },
    { id: 'diario', nome: 'Diário de oração', cat: 'leitura', idades: 'ct', novo: '2026-12',
      desc: 'Escreva os seus pedidos, agradecimentos e louvores e marque quando Deus responder. Fica só neste aparelho: nada é enviado.', refs: 'Filipenses 4:6', arquivo: 'js/jogos/diario.js'
    },
    /* ---------- Fase 2: jogos novos, um arquivo cada (js/jogos/) ---------- */
    { id: 'sete-dias', nome: 'Sete dias da criação', cat: 'conhecimento', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Descubra o que Deus criou em cada dia: o desenho vai se formando, da luz até o descanso do sétimo dia. No fim, monte o seu jardim do Éden.', refs: 'Gênesis 1–2', arquivo: 'js/jogos/sete-dias.js',
    },
    { id: 'detetive', nome: 'Detetive bíblico', cat: 'raciocinio', idades: 'ct', novo: '2026-12',
      desc: 'Abra as pistas uma de cada vez e descubra quem é. Com menos pistas, você ganha mais pontos!', refs: 'Gênesis a Marcos', arquivo: 'js/jogos/detetive.js',
    },
    { id: 'misterioso', nome: 'O personagem misterioso', cat: 'raciocinio', idades: 'ct', novo: '2026-12',
      desc: 'Uma silhueta e cinco pistas, da mais difícil para a mais fácil. Descubra quem é com o menor número de pistas!', refs: 'Gênesis a Atos', arquivo: 'js/jogos/misterioso.js'
    },
    { id: 'quem-disse', nome: 'Quem disse isso?', cat: 'conhecimento', idades: 'ct', novo: '2026-12',
      desc: 'Frases famosas da Bíblia: descubra quem falou cada uma.', refs: 'Gênesis a Filipenses', arquivo: 'js/jogos/quem-disse.js',
    },
    { id: 'apostolos', nome: 'Os doze apóstolos', cat: 'conhecimento', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Conheça os doze que Jesus escolheu: ligue cada apóstolo ao que a Bíblia conta dele, de Pedro, o pescador, a Matias.', refs: 'Marcos 3:13-19 · Lucas 6:12-16 · Atos 1', arquivo: 'js/jogos/apostolos.js'
    },
    { id: 'milagres', nome: 'Milagres de Jesus', cat: 'conhecimento', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Olhe a cena e descubra o milagre: a água que virou vinho, a tempestade que se acalmou, Lázaro saindo do túmulo e muitos outros.', refs: 'Mateus · Marcos · Lucas · João', arquivo: 'js/jogos/milagres.js'
    },
    { id: 'ensinamentos', nome: 'Parábolas e ensinamentos', cat: 'conhecimento', idades: 'pct', novo: '2026-12',
      desc: 'Ligue cada história que Jesus contou ao que ela ensina: o semeador, o filho que voltou, a casa na rocha, o Pai Nosso e outras.', refs: 'Mateus 5–7, 13, 25 · Lucas 10–18', arquivo: 'js/jogos/ensinamentos.js'
    },
    { id: 'at-nt', nome: 'Antigo ou Novo Testamento?', cat: 'conhecimento', idades: 'pct', novo: '2026-12',
      desc: 'Arraste cada história para o lado certo da Bíblia: antes de Jesus ou depois que ele veio?', refs: 'Gênesis a Apocalipse', arquivo: 'js/jogos/at-nt.js'
    },
    { id: 'referencias', nome: 'Desafio de referências', cat: 'conhecimento', idades: 'ct', novo: '2026-12',
      desc: 'Aprenda a achar versículos na Bíblia: o livro, o capítulo e o versículo, com o texto da Bíblia completa na sua língua.', refs: 'Salmos 119:105', arquivo: 'js/jogos/referencias.js'
    },
    { id: 'ovelha-perdida', nome: 'Encontre a ovelha perdida', cat: 'raciocinio', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Uma ovelhinha se perdeu! Procure por ela no pasto, entre as pedras, perto do rio e de noite.', refs: 'Lucas 15:3-7', arquivo: 'js/jogos/ovelha-perdida.js', motores: ['js/nucleo/cena-busca.js'],
    },
    { id: 'eden', nome: 'Encontre no Éden', cat: 'raciocinio', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Explore o jardim que Deus plantou: ache os animais que Adão nomeou, o rio, o ouro e a pedra de ônix.', refs: 'Gênesis 2–3', arquivo: 'js/jogos/eden.js', motores: ['js/nucleo/cena-busca.js'],
    },
    { id: 'jerusalem', nome: 'Objetos escondidos em Jerusalém', cat: 'raciocinio', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'A última semana de Jesus em quatro cenas: a entrada na cidade, o templo, a última ceia e o túmulo vazio. Ache os objetos de cada uma.', refs: 'Mateus 21–28 · João 13 e 20', arquivo: 'js/jogos/jerusalem.js', motores: ['js/nucleo/cena-busca.js'],
    },
    { id: 'corrida-deserto', nome: 'Corrida pelo deserto', cat: 'agilidade', idades: 'pct', novo: '2026-12',
      desc: 'Siga a coluna de nuvem com o povo de Israel: recolha a água, o maná e as codornizes e desvie das serpentes, dos escorpiões e das pedras.', refs: 'Êxodo 13–17', arquivo: 'js/jogos/corrida-deserto.js', motores: ['js/nucleo/arcade.js']
    },
    { id: 'bom-pastor', nome: 'O bom pastor', cat: 'agilidade', idades: 'pct', novo: '2026-12',
      desc: 'As ovelhas conhecem a voz do pastor. Leve o rebanho aos pastos verdes, espante o lobo e traga todas de volta ao aprisco.', refs: 'João 10 · Salmo 23', arquivo: 'js/jogos/bom-pastor.js'
    },
    { id: 'pesca', nome: 'Pesca milagrosa', cat: 'agilidade', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Pedro não pegou nada a noite toda. Agora, obedecendo a Jesus, mova a rede e pegue o máximo de peixes!', refs: 'Lucas 5:1-11', arquivo: 'js/jogos/pesca.js', motores: ['js/nucleo/arcade.js'],
    },
    { id: 'missao-noe', nome: 'A missão de Noé', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Construa a arca peça por peça, ande pelo mapa levando os animais de dois em dois e a comida, e veja a promessa do arco-íris.', refs: 'Gênesis 6–9', arquivo: 'js/jogos/missao-noe.js', motores: ['js/nucleo/construir.js', 'js/nucleo/mundo.js'],
    },
    { id: 'abraao', nome: 'A jornada de Abraão', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Leve a caravana de Harã até Canaã levantando altares, conte as estrelas da promessa, receba os visitantes em Manre e suba o monte Moriá.', refs: 'Gênesis 12–22', arquivo: 'js/jogos/abraao.js', motores: ['js/nucleo/mundo.js']
    },
    { id: 'jerico', nome: 'As muralhas de Jericó', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Ajude Raabe a esconder os espias, atravesse o Jordão com a arca e rodeie a cidade durante sete dias até as muralhas caírem.', refs: 'Josué 1–6', arquivo: 'js/jogos/jerico.js'
    },
    { id: 'rute', nome: 'A história de Rute', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Volte com Noemi para Belém, recolha as espigas no campo de Boaz durante a colheita da cevada e veja Deus colocar Rute na família do rei Davi.', refs: 'Rute 1–4', arquivo: 'js/jogos/rute.js', motores: ['js/nucleo/arcade.js']
    },
    { id: 'davi', nome: 'Davi e o gigante', cat: 'aventuras', idades: 'pct', novo: '2027-01', destaque: true,
      desc: 'Cuide do rebanho e livre as ovelhas do leão e do urso, escolha cinco pedras lisas no ribeiro e enfrente Golias com a funda, confiando em Deus.', refs: '1 Samuel 16–17', arquivo: 'js/jogos/davi.js', motores: ['js/nucleo/mundo.js', 'js/nucleo/cena-busca.js']
    },
    { id: 'jonas', nome: 'A aventura de Jonas', cat: 'aventuras', idades: 'pct', novo: '2027-01', destaque: true,
      desc: 'Fuja da tempestade jogando a carga ao mar, ore dentro do grande peixe e leve a mensagem de Deus pela grande cidade de Nínive.', refs: 'Jonas 1–4', arquivo: 'js/jogos/jonas.js', motores: ['js/nucleo/arcade.js', 'js/nucleo/mundo.js']
    },
    { id: 'daniel', nome: 'Daniel na Babilônia', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Escolha os legumes e a água, monte a estátua do sonho do rei, veja quem anda no meio do fogo e confie em Deus na cova dos leões.', refs: 'Daniel 1–6', arquivo: 'js/jogos/daniel.js', motores: ['js/nucleo/arcade.js', 'js/nucleo/construir.js']
    },
    { id: 'ester', nome: 'Ester e o reino', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Descubra com Mardoqueu o plano contra o rei, ajude Ester a ter coragem diante do cetro de ouro e veja o dia de tristeza virar a festa de Purim.', refs: 'Ester 2–9', arquivo: 'js/jogos/ester.js', motores: ['js/nucleo/mundo.js']
    },
    { id: 'neemias', nome: 'A reconstrução de Jerusalém', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Ore com Neemias diante do rei, reconstrua as portas da muralha de Jerusalém com cada família e não desista diante dos inimigos.', refs: 'Neemias 1–8', arquivo: 'js/jogos/neemias.js', motores: ['js/nucleo/construir.js']
    },
    { id: 'jose', nome: 'José do Egito', cat: 'aventuras', idades: 'pct', novo: '2027-01', destaque: true,
      desc: 'Do poço ao palácio: descubra os sonhos, encha os celeiros do Egito nos anos de fartura e veja José perdoar os irmãos.', refs: 'Gênesis 37–50', arquivo: 'js/jogos/jose.js', motores: ['js/nucleo/mundo.js', 'js/nucleo/cena-busca.js']
    },
    { id: 'moises', nome: 'A jornada de Moisés', cat: 'aventuras', idades: 'pct', novo: '2027-01', destaque: true,
      desc: 'Do cesto no Nilo ao monte Sinai: siga a coluna de nuvem pelo deserto, recolha o maná, aprenda os dez mandamentos e monte o tabernáculo.', refs: 'Êxodo 2–40', arquivo: 'js/jogos/moises.js', motores: ['js/nucleo/mundo.js', 'js/nucleo/arcade.js', 'js/nucleo/construir.js']
    },
    { id: 'paulo', nome: 'As viagens de Paulo', cat: 'aventuras', idades: 'pct', novo: '2027-01', destaque: true,
      desc: 'Do caminho de Damasco até Roma: navegue pelo mar Egeu, leve as cartas às igrejas e junte gravetos em Malta depois do naufrágio.', refs: 'Atos 9–28', arquivo: 'js/jogos/paulo.js', motores: ['js/nucleo/mundo.js', 'js/nucleo/cena-busca.js']
    },
    { id: 'parabolas', nome: 'As parábolas de Jesus', cat: 'aventuras', idades: 'pct', novo: '2027-01', destaque: true,
      desc: 'O semeador, a moeda perdida, o bom samaritano, a casa na rocha, o filho que voltou e outras histórias que Jesus contou, cada uma com um jeito de jogar.', refs: 'Mateus 7–25 · Lucas 10–15', arquivo: 'js/jogos/parabolas.js', motores: ['js/nucleo/mundo.js', 'js/nucleo/cena-busca.js', 'js/nucleo/construir.js']
    },
    { id: 'armadura', nome: 'Armadura de Deus', cat: 'criar', idades: 'pct', novo: '2026-12',
      desc: 'Vista o soldado com o cinto da verdade, o escudo da fé, a espada do Espírito e as outras peças, e aprenda o que cada uma significa.', refs: 'Efésios 6:10-18', arquivo: 'js/jogos/armadura.js', motores: ['js/nucleo/construir.js'],
    },
    { id: 'paes-peixes', nome: 'Cinco pães e dois peixes', cat: 'agilidade', idades: 'pct', novo: '2026-12',
      desc: 'Um menino entregou o seu lanche, e Jesus o multiplicou! Pegue com o cesto os pães e os peixes para alimentar o povo.', refs: 'João 6:1-14', arquivo: 'js/jogos/paes-peixes.js', motores: ['js/nucleo/arcade.js'],
    },
    { id: 'diferencas', nome: 'Encontre as diferenças', cat: 'raciocinio', idades: 'pct', novo: '2026-12',
      desc: 'Duas cenas da Bíblia quase iguais. Você consegue achar todas as diferenças?', refs: 'Marcos 4 · Lucas 2 · Gênesis 2', arquivo: 'js/jogos/diferencas.js', motores: ['js/nucleo/cena-busca.js'],
    },
    { id: 'completar', nome: 'Complete a imagem', cat: 'raciocinio', idades: 'pct', novo: '2026-12',
      desc: 'Falta uma parte em cada desenho de uma história da Bíblia. Escolha a peça certa e veja a cena completa.', refs: 'Gênesis a Lucas', arquivo: 'js/jogos/completar.js'
    },
    { id: 'memoria-musical', nome: 'Memória musical', cat: 'raciocinio', idades: 'pct', novo: '2026-12',
      desc: 'Os instrumentos tocam uma sequência que cresce a cada rodada. Ouça com atenção e repita na mesma ordem.', refs: 'Salmos 96:1', arquivo: 'js/jogos/memoria-musical.js', motores: ['js/nucleo/musica.js']
    },
    { id: 'sudoku', nome: 'Sudoku bíblico', cat: 'raciocinio', idades: 'pct', novo: '2026-12',
      desc: 'Complete o tabuleiro com peixes, estrelas, pães, pombas, uvas e candeias, sem repetir nenhum na linha, na coluna ou no quadrado.', refs: 'Lucas 5 · Mateus 2 · João 6', arquivo: 'js/jogos/sudoku.js'
    },
    { id: 'domino', nome: 'Dominó bíblico', cat: 'raciocinio', idades: 'pct', novo: '2026-12',
      desc: 'Encaixe as peças: cada coisa da ponta combina com o personagem da história dela, de Noé a Paulo.', refs: 'Gênesis a Atos', arquivo: 'js/jogos/domino.js'
    },
    { id: 'escape', nome: 'Escape room bíblico', cat: 'raciocinio', idades: 'ct', novo: '2026-12', destaque: true,
      desc: 'A porta da sala dos rolos está trancada! Ache os objetos, resolva os enigmas da Bíblia e descubra o código do cadeado.', refs: 'João 8:32', arquivo: 'js/jogos/escape.js', motores: ['js/nucleo/cena-busca.js']
    },
    { id: 'arqueologo', nome: 'Arqueólogo bíblico', cat: 'conhecimento', idades: 'ct', novo: '2026-12', destaque: true,
      desc: 'Escave com o pincel e encontre peças de verdade, como o Grande Rolo de Isaías e a Pedra de Pilatos, e saiba em que museu elas estão.', refs: 'Isaías 40:8', arquivo: 'js/jogos/arqueologo.js'
    },
    { id: 'instrumentos', nome: 'Identifique os instrumentos', cat: 'conhecimento', idades: 'pct', novo: '2026-12',
      desc: 'Ouça o som e descubra o instrumento: harpa, flauta, shofar, tamborim, címbalos ou as campainhas de ouro do sacerdote.', refs: 'Gênesis a Salmos', arquivo: 'js/jogos/instrumentos.js', motores: ['js/nucleo/musica.js']
    },
    { id: 'linha-tempo', nome: 'Linha do tempo bíblica', cat: 'conhecimento', idades: 'ct', novo: '2026-12', destaque: true,
      desc: 'As 72 cenas da história da Bíblia em 9 épocas, da criação à volta de Jesus. Descubra em que época aconteceu cada cena.', refs: 'Gênesis a Apocalipse', arquivo: 'js/jogos/linha-tempo.js'
    },
    { id: 'animais', nome: 'Animais da Bíblia', cat: 'conhecimento', idades: 'pct', novo: '2026-12',
      desc: 'Em cada história falta um animal: a pomba de Noé, a jumenta de Balaão, os corvos de Elias, o galo de Pedro. Escolha o animal certo.', refs: 'Gênesis a Lucas', arquivo: 'js/jogos/animais.js'
    },
    { id: 'profissoes', nome: 'Profissões bíblicas', cat: 'conhecimento', idades: 'pct', novo: '2026-12',
      desc: 'Pescador, pastor, médico, juíza, copeiro do rei: descubra o trabalho de cada pessoa da Bíblia.', refs: 'Êxodo a Atos', arquivo: 'js/jogos/profissoes.js'
    },
    { id: 'objetos', nome: 'Objetos da Bíblia', cat: 'conhecimento', idades: 'pct', novo: '2026-12',
      desc: 'Um museu com objetos das histórias da Bíblia: a funda de Davi, o cesto de Moisés, as talhas de Caná. Em que história aparece cada um?', refs: 'Gênesis a João', arquivo: 'js/jogos/objetos.js'
    },
    { id: 'frutos', nome: 'Frutos do Espírito', cat: 'agilidade', idades: 'pct', novo: '2026-12',
      desc: 'Colha os nove frutos do Espírito, fuja do que não é fruto dele e descubra cada fruto no dia a dia.', refs: 'Gálatas 5:22-23', arquivo: 'js/jogos/frutos.js', motores: ['js/nucleo/arcade.js'],
    },
  ];
  /* jogos novos: núcleo dos jogos + motores que usam + o arquivo do jogo */
  JOGOS.forEach(function (j) {
    j.carregar = j.arquivo ? COMUM.concat(['js/nucleo/jogos.js', 'js/nucleo/painel.js'], j.motores || [], [j.arquivo]) : COMUM.concat(j.arquivos);
  });
  return JOGOS;
})();

/* categorias da vitrine, na ordem em que aparecem */
var CATEGORIAS = [
  ['aventuras', 'Aventuras', '#e8503a'],
  ['conhecimento', 'Conhecimento bíblico', '#3aa6dd'],
  ['raciocinio', 'Raciocínio e quebra-cabeças', '#8b5aa8'],
  ['agilidade', 'Agilidade', '#2f86c6'],
  ['criar', 'Criatividade', '#f08a3a'],
  ['familia', 'Família e EBD', '#3b8a3b'],
  ['leitura', 'Leitura e reflexão', '#a66a3a']
];

/* nomes dos personagens do álbum (as fichas completas e o passaporte ficam em js/nucleo/meu-progresso.js) */
/* em ordem bíblica: os 13 primeiros são do Antigo Testamento (ALBUM_AT) */
var ALBUM = [['adao-eva', 'Adão e Eva'], ['noe', 'Noé'], ['abraao', 'Abraão'], ['jose-egito', 'José do Egito'], ['moises', 'Moisés'], ['josue', 'Josué'], ['rute', 'Rute'], ['davi', 'Davi'], ['elias', 'Elias'], ['jonas', 'Jonas'], ['daniel', 'Daniel'], ['ester', 'Ester'], ['neemias', 'Neemias'],
  ['jose', 'José de Nazaré'], ['pastores', 'Os pastores'], ['magos', 'Os magos'], ['joao-batista', 'João Batista'], ['pedro', 'Pedro'], ['doze', 'Os doze apóstolos'], ['menino', 'O menino do lanche'], ['maria-madalena', 'Maria Madalena'], ['jesus', 'Jesus'], ['paulo', 'Paulo']]
  .map(function (a) { return { id: a[0], nome: a[1] }; });
var ALBUM_AT = 13;

/* conquistas: id, nome, como ganhar, ícone, teste (recebe o progresso) */
var CONQUISTAS = [
  ['primeiros-passos', 'Primeiros passos', 'Termine uma atividade.', '👣', function (p) { return p.feitos() >= 1; }],
  ['explorador-biblico', 'Explorador bíblico', 'Termine 5 atividades diferentes.', '🧭', function (p) { return p.feitos() >= 5; }],
  ['guardiao-da-palavra', 'Guardião da Palavra', 'Termine Monte o versículo e Complete o versículo.', '📜', function (p) { return p.fez('montar') && p.fez('versiculo'); }],
  ['bom-pastor', 'Bom pastor', 'Leve a ovelhinha para casa no Labirinto.', '🐑', function (p) { return p.fez('labirinto'); }],
  ['mestre-dos-enigmas', 'Mestre dos enigmas', 'Termine o Quebra-cabeça, a Cruzadinha e o Caça-palavras.', '🧩', function (p) { return p.fez('quebra') && p.fez('cruzadinha') && p.fez('caca'); }],
  ['artista-biblico', 'Artista bíblico', 'Salve ou imprima um desenho pintado.', '🎨', function (p) { return p.fez('colorir'); }],
  ['carteiro-da-palavra', 'Carteiro da Palavra', 'Faça um cartão, um marcador ou um pergaminho com um versículo.', '💌', function (p) { return p.fez('cartoes'); }],
  ['construtor-de-cenas', 'Construtor de cenas', 'Complete 3 desafios do Monte seu cenário.', '🏞️', function (p) { return p.estrelas('cenario') >= 2; }],
  ['contador-de-historias', 'Contador de histórias', 'Faça e apresente, salve ou imprima uma história em quadrinhos.', '💬', function (p) { return p.fez('quadrinhos'); }],
  ['mensageiro-da-paz', 'Mensageiro da paz', 'Complete a Aventura no tempo de Jesus, até o túmulo vazio.', '🕊️', function (p) { return p.temPersonagem('jesus'); }],
  ['viajante-biblico', 'Viajante bíblico', 'Carimbe 6 lugares no passaporte.', '🗺️', function (p) { return p.lugares() >= 6; }],
  ['conhecedor-das-escrituras', 'Conhecedor das Escrituras', 'Ganhe 3 estrelas no Quiz.', '📖', function (p) { return p.estrelas('quiz') >= 3; }],
  ['familia-reunida', 'Família reunida', 'Termine uma partida do Tabuleiro bíblico.', '🎲', function (p) { return p.fez('tabuleiro'); }],
  ['turma-unida', 'Turma unida', 'Termine uma partida em equipes: Quiz em equipes, Roleta, Mímica ou Gincana.', '🤝', function (p) { return p.fez('quiz-equipes') || p.fez('roleta') || p.fez('mimica') || p.fez('gincana'); }],
  ['animador-da-ebd', 'Animador da EBD', 'Faça um Bingo bíblico e uma Gincana bíblica.', '🎉', function (p) { return p.fez('bingo') && p.fez('gincana'); }],
  ['pronto-para-a-jornada', 'Pronto para a jornada', 'Crie o seu explorador.', '🎒', function (p) { return p.marcou('explorador'); }],
  ['amigo-dos-animais', 'Amigo dos animais', 'Leve todos os animais para a arca na Missão de Noé.', '🦁', function (p) { return p.marcou('animais-na-arca'); }],
  ['construtor-da-arca', 'Construtor da arca', 'Construa a arca na Missão de Noé.', '🚢', function (p) { return p.marcou('arca-construida'); }],
  ['soldado-da-fe', 'Soldado da fé', 'Vista toda a armadura de Deus.', '🛡️', function (p) { return p.fez('armadura'); }],
  ['vencedor-de-gigantes', 'Vencedor de gigantes', 'Vença Golias com a fé de Davi.', '🪨', function (p) { return p.fez('davi'); }],
  ['mensageiro-de-deus', 'Mensageiro de Deus', 'Leve a mensagem de Deus a Nínive com Jonas.', '🐋', function (p) { return p.fez('jonas'); }],
  ['guardiao-dos-celeiros', 'Guardião dos celeiros', 'Encha os celeiros do Egito com José.', '🌾', function (p) { return p.fez('jose'); }],
  ['guia-no-deserto', 'Guia no deserto', 'Siga a coluna de nuvem até o monte Sinai com Moisés.', '⛰️', function (p) { return p.fez('moises'); }],
  ['viajante-missionario', 'Viajante missionário', 'Leve o evangelho até Roma com Paulo.', '⛵', function (p) { return p.fez('paulo'); }],
  ['conhecedor-das-parabolas', 'Conhecedor das parábolas', 'Ouça todas as parábolas de Jesus.', '🌱', function (p) { return p.fez('parabolas'); }],
  ['forte-e-corajoso', 'Forte e corajoso', 'Derrube as muralhas de Jericó com Josué.', '🎺', function (p) { return p.fez('jerico'); }],
  ['amigo-de-deus', 'Amigo de Deus', 'Siga a jornada de Abraão até o monte Moriá.', '⭐', function (p) { return p.fez('abraao'); }],
  ['fiel-na-babilonia', 'Fiel na Babilônia', 'Passe pela cova dos leões com Daniel.', '🦁', function (p) { return p.fez('daniel'); }],
  ['momento-como-este', 'Para um momento como este', 'Ajude a rainha Ester a salvar o seu povo.', '👑', function (p) { return p.fez('ester'); }],
  ['colheita-de-rute', 'A colheita de Rute', 'Recolha as espigas no campo de Boaz com Rute.', '🧺', function (p) { return p.fez('rute'); }],
  ['construtor-de-muralhas', 'Construtor de muralhas', 'Reconstrua a muralha de Jerusalém com Neemias.', '🧱', function (p) { return p.fez('neemias'); }],
  ['pescador-de-gente', 'Pescador de gente', 'Conheça os doze apóstolos de Jesus.', '🛶', function (p) { return p.fez('apostolos'); }],
  ['testemunha-dos-milagres', 'Testemunha dos milagres', 'Descubra os milagres de Jesus.', '✨', function (p) { return p.fez('milagres'); }],
  ['casa-na-rocha', 'Casa na rocha', 'Ligue as parábolas e os ensinamentos ao que Jesus quis dizer.', '🏠', function (p) { return p.fez('ensinamentos'); }],
  ['dois-testamentos', 'Os dois Testamentos', 'Separe as histórias do Antigo e do Novo Testamento.', '📚', function (p) { return p.fez('at-nt'); }],
  ['pesquisador-da-palavra', 'Pesquisador da Palavra', 'Complete o desafio de referências da Bíblia.', '🔎', function (p) { return p.fez('referencias'); }],
  ['explorador-do-eden', 'Explorador do Éden', 'Explore o jardim do Éden.', '🌳', function (p) { return p.fez('eden'); }],
  ['testemunha-em-jerusalem', 'Testemunha em Jerusalém', 'Acompanhe a última semana de Jesus em Jerusalém.', '🌿', function (p) { return p.fez('jerusalem'); }],
  ['olhos-atentos', 'Olhos atentos', 'Complete as imagens das histórias da Bíblia.', '🧩', function (p) { return p.fez('completar'); }],
  ['arqueologo-da-biblia', 'Arqueólogo da Bíblia', 'Encontre peças de verdade numa escavação.', '🏺', function (p) { return p.fez('arqueologo'); }],
  ['mente-organizada', 'Mente organizada', 'Complete o Sudoku bíblico.', '🔢', function (p) { return p.fez('sudoku'); }],
  ['mestre-do-domino', 'Mestre do dominó', 'Monte a fileira do Dominó bíblico.', '🔗', function (p) { return p.fez('domino'); }],
  ['traco-a-traco', 'Traço a traço', 'Ligue os pontos de todas as figuras.', '✏️', function (p) { return p.fez('pontos'); }],
  ['saida-encontrada', 'Saída encontrada', 'Abra a porta do Escape room bíblico.', '🔓', function (p) { return p.fez('escape'); }],
  ['viajante-do-tempo', 'Viajante do tempo', 'Passe pelas 9 épocas da Linha do tempo bíblica.', '⏳', function (p) { return p.fez('linha-tempo'); }],
  ['animais-da-criacao', 'Animais da criação', 'Complete Animais da Bíblia.', '🐑', function (p) { return p.fez('animais'); }],
  ['trabalho-para-deus', 'Trabalho para Deus', 'Complete Profissões bíblicas.', '🔨', function (p) { return p.fez('profissoes'); }],
  ['guardiao-do-museu', 'Guardião do museu', 'Complete Objetos da Bíblia.', '🏺', function (p) { return p.fez('objetos'); }],
  ['construtor-do-templo', 'Construtor do templo', 'Construa o templo de Salomão.', '🏛️', function (p) { return p.fez('templo'); }],
  ['morada-de-deus', 'Morada no meio do povo', 'Monte o tabernáculo.', '⛺', function (p) { return p.fez('tabernaculo'); }],
  ['cidade-sobre-o-monte', 'Cidade sobre o monte', 'Construa uma cidade bíblica.', '🏘️', function (p) { return p.fez('cidade'); }],
  ['harpa-de-davi', 'Harpa de Davi', 'Toque um instrumento.', '🎵', function (p) { return p.fez('instrumento'); }],
  ['ouvido-de-musico', 'Ouvido de músico', 'Complete Identifique os instrumentos.', '👂', function (p) { return p.fez('instrumentos'); }],
  ['memoria-de-musico', 'Memória de músico', 'Complete a Memória musical.', '🥁', function (p) { return p.estrelas('memoria-musical') >= 2; }],
  ['nada-faltou', 'Nada faltou', 'Termine a Corrida pelo deserto.', '☁️', function (p) { return p.fez('corrida-deserto'); }],
  ['pastos-verdes', 'Pastos verdes', 'Leve o rebanho ao pasto e de volta ao aprisco em O bom pastor.', '🌿', function (p) { return p.fez('bom-pastor'); }],
  ['autor-de-livro', 'Autor de livro', 'Apresente, salve ou imprima um livro ilustrado.', '📖', function (p) { return p.marcou('livro-ilustrado'); }],
  ['coracao-que-ora', 'Coração que ora', 'Escreva uma oração no diário.', '🙏', function (p) { return p.fez('diario'); }],
  ['primeira-melodia', 'Primeira melodia', 'Toque uma melodia inteira.', '🎼', function (p) { return p.fez('melodias'); }],
  ['detetive-da-biblia', 'Detetive da Bíblia', 'Descubra os personagens misteriosos.', '🕵️', function (p) { return p.fez('misterioso'); }],
  ['caminhante-fiel', 'Caminhante fiel', 'Termine 8 capítulos da Grande Jornada Bíblica.', '🥾', function (p) { return p.marcas('jornada-') >= 8; }],
  ['de-genesis-a-atos', 'De Gênesis a Atos', 'Termine todos os capítulos da Grande Jornada Bíblica.', '🌟', function (p) { return p.fez('jornada'); }],
  ['album-completo', 'Álbum completo', 'Encontre todos os personagens do álbum.', '📗', function (p) { return ALBUM.every(function (a) { return p.temPersonagem(a.id); }); }],
  ['passaporte-cheio', 'Passaporte cheio', 'Carimbe todos os lugares do passaporte.', '🛂', function (p) { return p.lugares() >= 18; /* os 18 lugares de LUGARES, em meu-progresso.js */ }],
  ['grande-explorador', 'Grande explorador', 'Termine todas as atividades.', '🏆', function (p) { return p.feitos() >= CATALOGO.length; }]
];

/* níveis do explorador (o XP vem de terminar atividades; nada é comprado) */
var NIVEIS = ['Iniciante', 'Aprendiz', 'Explorador', 'Peregrino', 'Discípulo', 'Mensageiro', 'Sábio', 'Mestre da Palavra'];
