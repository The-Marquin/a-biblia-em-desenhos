/* Registro de jogos e atividades: a vitrine, os filtros, o carregamento sob demanda, o passaporte,
   o álbum e as conquistas são montados a partir daqui. As capas desenhadas ficam em js/nucleo/capas.js
   (carregado depois que a vitrine aparece). Padrão em docs/GAME_ENGINE.md.
   Cada jogo: id (vira atividades#id), nome, desc, cat, idades (p pequenos, c crianças, t jovens e adultos),
   arquivos (carregados quando o jogo abre), refs, novo (aaaa-mm), destaque. */
var CATALOGO = (function () {
  /* o que quase todo jogo usa (carregado uma vez): o estilo dos jogos, os desenhos e os dados */
  var COMUM = (window.I18N && I18N.dosJogos ? I18N.dosJogos() : []).concat(['css/jogos.css', 'js/desenhos.js', 'js/historia.js', 'js/livros.js', 'js/historia-criancas.js', 'js/atividades-dados.js']);

  var JOGOS = [
    { id: 'jornada', nome: 'A Grande Jornada Bíblica', cat: 'aventuras', idades: 'pct', destaque: true, novo: '2026-12',
      desc: 'Viaje pela Bíblia de Gênesis a Apocalipse com o seu explorador: um capítulo de cada vez, com histórias, jogos e selos.', refs: 'Gênesis 1 · Apocalipse 21', arquivo: 'js/jogos/jornada.js', motores: ['js/nucleo/explorador.js'],
    },
    { id: 'trilhas', nome: 'Trilhas por tema', cat: 'aventuras', idades: 'pct', novo: '2026-12',
      desc: 'Natal, Páscoa, Pentecostes, Criação, vida de Jesus, heróis da fé, perdão, missões, amizade, oração, esperança, serviço, gratidão, coragem, confiança, bondade, união e uma trilha para os pequenos: atividades do site em sequência, com progresso e certificado.', refs: 'Gênesis 1 · Lucas 2 · Mateus 28', arquivo: 'js/jogos/trilhas.js'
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
    { id: 'memoria-versiculos', nome: 'Memória de versículos', cat: 'conhecimento', idades: 'ct', novo: '2026-12',
      desc: 'Ligue o começo de cada versículo ao fim dele e à sua referência: o Salmo 23, João 3, Filipenses 4 e outros que vale a pena guardar no coração.', refs: 'Salmos 119:11', arquivo: 'js/jogos/memoria-versiculos.js'
    },
    { id: 'simbolos', nome: 'Associação de símbolos', cat: 'conhecimento', idades: 'ct', novo: '2026-12',
      desc: 'O cordeiro, a pomba, o arco-íris, a videira: ligue cada símbolo da Bíblia ao que ele quer dizer.', refs: 'Gênesis 9 · João 1–15 · Efésios 6', arquivo: 'js/jogos/simbolos.js'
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
      desc: 'As ovelhas conhecem a voz do pastor. Leve o rebanho aos pastos verdes, espante o lobo e traga todas de volta ao aprisco.', refs: 'João 10 · Salmos 23', arquivo: 'js/jogos/bom-pastor.js'
    },
    { id: 'pesca', nome: 'Pesca milagrosa', cat: 'agilidade', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Pedro não pegou nada a noite toda. Agora, obedecendo a Jesus, mova a rede e pegue o máximo de peixes!', refs: 'Lucas 5:1-11', arquivo: 'js/jogos/pesca.js', motores: ['js/nucleo/arcade.js'],
    },
    { id: 'missao-noe', nome: 'A missão de Noé', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Construa a arca peça por peça, ande pelo mapa levando os animais de dois em dois e a comida, e veja a promessa do arco-íris.', refs: 'Gênesis 6–9', arquivo: 'js/jogos/missao-noe.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/construir.js', 'js/nucleo/mundo.js'],
    },
    { id: 'abraao', nome: 'A jornada de Abraão', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Leve a caravana de Harã até Canaã levantando altares, conte as estrelas da promessa, receba os visitantes em Manre e suba o monte Moriá.', refs: 'Gênesis 12–22', arquivo: 'js/jogos/abraao.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js', 'js/nucleo/mundo.js']
    },
    { id: 'agar-ismael', nome: 'Agar e Ismael', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Siga as pegadas de Agar até a fonte, ouça a promessa do anjo e ache o poço que salvou Ismael. Conheça o Deus que vê cada pessoa.', refs: 'Gênesis 16 · 21', arquivo: 'js/jogos/agar-ismael.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'doze-espias', nome: 'Os doze espias', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Ande por Canaã com Josué e Calebe, colha o cacho de uvas gigante no vale de Escol e aprenda a confiar em Deus na hora do medo.', refs: 'Números 13–14', arquivo: 'js/jogos/doze-espias.js', motores: ['js/nucleo/epoca.js']
    },
    { id: 'maos-erguidas', nome: 'As mãos erguidas de Moisés', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Suba o morro com Moisés, Arão e Hur, traga a pedra e ajude os amigos a segurar as mãos dele até o pôr do sol.', refs: 'Êxodo 17:8-16', arquivo: 'js/jogos/maos-erguidas.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'bezalel', nome: 'Bezalel e as mãos que criam', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Receba os presentes do povo, teça a cortina colorida, dê forma ao candelabro de ouro e monte o tabernáculo com Bezalel.', refs: 'Êxodo 31:1-11 · Êxodo 35–36', arquivo: 'js/jogos/bezalel.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'serpente-bronze', nome: 'A serpente de bronze', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Lembre os presentes de Deus no deserto, ajude Moisés a moldar o bronze e descubra o que Jesus ensinou com esta história.', refs: 'Números 21:4-9 · João 3:14-15', arquivo: 'js/jogos/serpente-bronze.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'raabe', nome: 'Raabe e os espias', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Esconda os espias debaixo do linho, desça pela corda da muralha e reúna a família de Raabe na casa do cordão vermelho.', refs: 'Josué 2', arquivo: 'js/jogos/raabe.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'jerico', nome: 'As muralhas de Jericó', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Ajude Raabe a esconder os espias, atravesse o Jordão com a arca e rodeie a cidade durante sete dias até as muralhas caírem.', refs: 'Josué 1–6', arquivo: 'js/jogos/jerico.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'rute', nome: 'A história de Rute', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Volte com Noemi para Belém, recolha as espigas no campo de Boaz durante a colheita da cevada e veja Deus colocar Rute na família do rei Davi.', refs: 'Rute 1–4', arquivo: 'js/jogos/rute.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js', 'js/nucleo/arcade.js']
    },
    { id: 'davi', nome: 'Davi e o gigante', cat: 'aventuras', idades: 'pct', novo: '2027-01', destaque: true,
      desc: 'Cuide do rebanho e livre as ovelhas do leão e do urso, escolha cinco pedras lisas no ribeiro e enfrente Golias com a funda, confiando em Deus.', refs: '1 Samuel 16–17', arquivo: 'js/jogos/davi.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/mundo.js', 'js/nucleo/cena-busca.js']
    },
    { id: 'jonas', nome: 'A aventura de Jonas', cat: 'aventuras', idades: 'pct', novo: '2027-01', destaque: true,
      desc: 'Fuja da tempestade jogando a carga ao mar, ore dentro do grande peixe e leve a mensagem de Deus pela grande cidade de Nínive.', refs: 'Jonas 1–4', arquivo: 'js/jogos/jonas.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/arcade.js', 'js/nucleo/mundo.js']
    },
    { id: 'ezequiel', nome: 'Ezequiel e o vale dos ossos', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Veja a visão que Deus mostrou a Ezequiel longe de casa, chame os quatro ventos e descubra a promessa de uma vida nova.', refs: 'Ezequiel 36–37', arquivo: 'js/jogos/ezequiel.js', motores: ['js/nucleo/epoca.js']
    },
    { id: 'daniel', nome: 'Daniel na Babilônia', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Escolha os legumes e a água, monte a estátua do sonho do rei, veja quem anda no meio do fogo e confie em Deus na cova dos leões.', refs: 'Daniel 1–6', arquivo: 'js/jogos/daniel.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js', 'js/nucleo/arcade.js', 'js/nucleo/construir.js']
    },
    { id: 'ester', nome: 'Ester e o reino', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Descubra com Mardoqueu o plano contra o rei, ajude Ester a ter coragem diante do cetro de ouro e veja o dia de tristeza virar a festa de Purim.', refs: 'Ester 2–9', arquivo: 'js/jogos/ester.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js', 'js/nucleo/mundo.js']
    },
    { id: 'neemias', nome: 'A reconstrução de Jerusalém', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Ore com Neemias diante do rei, reconstrua as portas da muralha de Jerusalém com cada família e não desista diante dos inimigos.', refs: 'Neemias 1–8', arquivo: 'js/jogos/neemias.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js', 'js/nucleo/construir.js']
    },
    { id: 'elias', nome: 'Elias e o fogo do céu', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Pegue o pão que os corvos trazem, monte o altar no monte Carmelo e veja o fogo do Senhor cair, a chuva voltar e o carro de fogo levar Elias.', refs: '1 Reis 17–19 · 2 Reis 2', arquivo: 'js/jogos/elias.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js', 'js/nucleo/arcade.js', 'js/nucleo/construir.js']
    },
    { id: 'gideao', nome: 'Gideão e os trezentos', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Veja o sinal da lã, escolha os homens que bebem a água com a mão e cerque o acampamento com trombetas, jarros e tochas.', refs: 'Juízes 6–7', arquivo: 'js/jogos/gideao.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'samuel', nome: 'Samuel, o menino que ouviu Deus', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Ore com Ana em Siló, encontre as coisas da casa do Senhor e ajude Samuel a responder quando Deus o chama de noite.', refs: '1 Samuel 1–3', arquivo: 'js/jogos/samuel.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js', 'js/nucleo/cena-busca.js']
    },
    { id: 'isaque-rebeca', nome: 'Isaque e Rebeca', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Prepare a caravana, monte a oração do servo junto ao poço e dê água aos camelos com Rebeca. Veja como Deus guiou cada passo.', refs: 'Gênesis 24', arquivo: 'js/jogos/isaque-rebeca.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'jo', nome: 'Jó, confiar na tristeza', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Conheça a família de Jó, traga os amigos para perto no dia triste e veja as maravilhas que Deus mostrou do meio do redemoinho.', refs: 'Jó 1–2 · Jó 38 · Jó 42', arquivo: 'js/jogos/jo.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'jaco', nome: 'Jacó e a escada de Betel', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'O prato de lentilhas, a fuga para Harã, o sonho da escada com os anjos subindo e descendo, os anos com Labão e o abraço de Esaú na volta para casa.', refs: 'Gênesis 25–33', arquivo: 'js/jogos/jaco.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'sunamita', nome: 'Eliseu e a sunamita', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Arrume um quarto para o profeta, suba com a mãe ao monte Carmelo e conte os sete espirros do menino que Deus devolveu à vida.', refs: '2 Reis 4:8-37', arquivo: 'js/jogos/sunamita.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'naama', nome: 'Naamã e Eliseu', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Uma menina fala do profeta de Israel, e o comandante Naamã viaja até Eliseu. Mergulhe com ele sete vezes no rio Jordão e veja Deus curá-lo de graça.', refs: '2 Reis 5', arquivo: 'js/jogos/naama.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'mefibosete', nome: 'Mefibosete à mesa do rei', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Leve Mefibosete de Lo-Debar até Jerusalém, prepare os campos da família e ponha a mesa com o rei Davi, que cumpriu uma promessa.', refs: '2 Samuel 9', arquivo: 'js/jogos/mefibosete.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'salomao', nome: 'A sabedoria de Salomão', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Escolha com Salomão o que pedir a Deus, ajude o rei num caso difícil, complete os provérbios e encontre os presentes da rainha de Sabá no salão do trono.', refs: '1 Reis 3 · 1 Reis 10', arquivo: 'js/jogos/salomao.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js', 'js/nucleo/cena-busca.js']
    },
    { id: 'babel', nome: 'Caim, Abel e a torre de Babel', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Conheça os dois irmãos e o aviso que Deus deu a Caim. Depois erga a torre, andar por andar, e veja o que acontece quando ninguém mais se entende.', refs: 'Gênesis 4 · Gênesis 11', arquivo: 'js/jogos/babel.js'
    },
    { id: 'sansao', nome: 'Sansão, força que vem de Deus', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Ouça a promessa do anjo, arrebente as cordas dos filisteus, mova o moinho na prisão e descubra de onde vinha a força de Sansão.', refs: 'Juízes 13–16', arquivo: 'js/jogos/sansao.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'isaias', nome: 'Isaías e a promessa do Messias', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Ouça os serafins cantarem no templo, acenda as lamparinas da promessa e ligue o que Isaías escreveu ao que aconteceu com Jesus, uns 700 anos depois.', refs: 'Isaías 6 · Isaías 9 · Isaías 53', arquivo: 'js/jogos/isaias.js'
    },
    { id: 'abigail', nome: 'Abigail, a pacificadora', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Proteja o rebanho com os homens de Davi, carregue os jumentos com Abigail e use palavras calmas para impedir uma guerra.', refs: '1 Samuel 25', arquivo: 'js/jogos/abigail.js', motores: ['js/nucleo/epoca.js']
    },
    { id: 'rei-davi', nome: 'O rei Davi e a arca', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Leve a arca a Jerusalém nos ombros dos levitas, chame os músicos, reparta o pão com o povo e monte dois salmos.', refs: '2 Samuel 6 · Salmos 23 · Salmos 24', arquivo: 'js/jogos/rei-davi.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'dois-reinos', nome: 'Um povo, dois reinos', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Ouça o pedido do povo, compare os dois conselhos que o rei Roboão recebeu e descubra no mapa como Israel se dividiu.', refs: '1 Reis 11–12 · 2 Crônicas 7', arquivo: 'js/jogos/dois-reinos.js'
    },
    { id: 'jeremias', nome: 'Jeremias e a esperança', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Escreva o rolo com Baruque, ajude a tirar o profeta da cisterna e leia a carta de esperança para quem foi morar na Babilônia.', refs: 'Jeremias 29 · Jeremias 36 · Jeremias 38 · Lamentações 3', arquivo: 'js/jogos/jeremias.js'
    },
    { id: 'josafa', nome: 'O rei Josafá e o coral', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Chame as cidades de Judá para orar, monte a oração do rei e ponha o coral na frente do exército. A batalha era de Deus.', refs: '2 Crônicas 20', arquivo: 'js/jogos/josafa.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'machado', nome: 'O machado que flutuou', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Corte a madeira na beira do rio Jordão, ajude o rapaz que perdeu o ferro emprestado e construa a casa nova com Eliseu.', refs: '2 Reis 6:1-7', arquivo: 'js/jogos/machado.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'carros-fogo', nome: 'Eliseu e os carros de fogo', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Avise o rei a tempo, ore com Eliseu e veja o monte cheio de carros de fogo. No fim, sirva um banquete para os soldados.', refs: '2 Reis 6:8-23', arquivo: 'js/jogos/carros-fogo.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'joas', nome: 'Joás, o menino rei', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Esconda o bebê no templo, veja Joás crescer, ponha os guardas em volta dele e ajude o rei a consertar a casa do Senhor.', refs: '2 Reis 11–12', arquivo: 'js/jogos/joas.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'ezequias', nome: 'O rei Ezequias', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Limpe o templo, cave um túnel para levar água à cidade, ore com o rei e veja a sombra voltar dez degraus.', refs: '2 Reis 18–20', arquivo: 'js/jogos/ezequias.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'josias', nome: 'Josias e o livro perdido', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Conheça o menino que virou rei aos oito anos, conserte o templo, ache o livro da Lei e ajude o povo a voltar para Deus.', refs: '2 Reis 22–23 · 2 Crônicas 34', arquivo: 'js/jogos/josias.js'
    },
    { id: 'zacarias', nome: 'Zacarias e Isabel', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Prepare o altar do incenso, ouça a boa notícia do anjo e escreva na tábua o nome do bebê. Deus ouve as orações!', refs: 'Lucas 1', arquivo: 'js/jogos/zacarias.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'maria-gabriel', nome: 'Maria e o anjo Gabriel', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Conheça a casa de Maria em Nazaré, ouça a notícia do anjo, caminhe até as montanhas de Judá e monte o cântico de Maria.', refs: 'Lucas 1', arquivo: 'js/jogos/maria-gabriel.js'
    },
    { id: 'nicodemos', nome: 'Nicodemos, a visita à noite', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Acenda as lamparinas das ruas de Jerusalém, veja o que o vento faz e descubra com Nicodemos o que é nascer de novo.', refs: 'João 3 · João 7 · João 19', arquivo: 'js/jogos/nicodemos.js'
    },
    { id: 'sermao-monte', nome: 'O Sermão do Monte', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Sente-se na grama para ouvir Jesus: as bem-aventuranças, o sal e a luz, o Pai Nosso, as aves e os lírios do campo.', refs: 'Mateus 5–7', arquivo: 'js/jogos/sermao-monte.js'
    },
    { id: 'sobre-aguas', nome: 'Jesus anda sobre as águas', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Reme contra o vento, ouça a voz de Jesus na madrugada e caminhe com Pedro sobre as águas do mar da Galileia.', refs: 'Mateus 14 · Marcos 6', arquivo: 'js/jogos/sobre-aguas.js'
    },
    { id: 'criancas-jesus', nome: 'Deixem vir as crianças', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Uma aventura calma para os pequenos: chame as famílias, leve cada criança até Jesus e descubra como ele as recebeu.', refs: 'Marcos 10 · Lucas 18', arquivo: 'js/jogos/criancas-jesus.js'
    },
    { id: 'centuriao', nome: 'O centurião e a viúva de Naim', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Construa a sinagoga, monte o recado do centurião e veja Jesus trazer alegria de volta para uma mãe em Naim.', refs: 'Lucas 7:1-17', arquivo: 'js/jogos/centuriao.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'filha-jairo', nome: 'A filha de Jairo', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Abra caminho na multidão com Jesus e Jairo, veja quem entrou no quarto, monte "Talita cumi" e prepare a comida da menina.', refs: 'Marcos 5 · Lucas 8', arquivo: 'js/jogos/filha-jairo.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'betesda', nome: 'O homem do tanque de Betesda', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Conte os cinco corredores do tanque, enrole a esteira e dê os primeiros passos com o homem que Jesus curou.', refs: 'João 5:1-15', arquivo: 'js/jogos/betesda.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'marta-maria', nome: 'Marta e Maria', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Ajude Marta com o trabalho da casa, sente-se com Maria para ouvir Jesus e entregue a Deus cada preocupação.', refs: 'Lucas 10 · João 12', arquivo: 'js/jogos/marta-maria.js'
    },
    { id: 'dorcas-cornelio', nome: 'Dorcas e Cornélio', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Costure túnicas com Dorcas em Jope, veja o lençol que desceu do céu e vá com Pedro até a casa do centurião Cornélio.', refs: 'Atos 9–10', arquivo: 'js/jogos/dorcas-cornelio.js'
    },
    { id: 'jesus-voltara', nome: 'Jesus vai voltar', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Do monte das Oliveiras à cidade santa: a missão dos discípulos, a promessa de Jesus e o dia em que Deus fará tudo novo.', refs: 'Atos 1 · João 14 · Apocalipse 21–22', arquivo: 'js/jogos/jesus-voltara.js'
    },
    { id: 'debora', nome: 'Débora, a juíza', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Conheça a juíza que ouvia a Deus debaixo da palmeira. Leve a mensagem a Baraque, chame as tribos ao monte Tabor e cante a vitória que Deus deu a Israel.', refs: 'Juízes 4–5', arquivo: 'js/jogos/debora.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'davi-jonatas', nome: 'Davi e Jônatas', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Uma amizade de verdade: entregue os presentes de Jônatas, atire as três flechas do sinal secreto e veja como o rei Davi cumpriu a promessa feita ao amigo.', refs: '1 Samuel 18–20 · 2 Samuel 9', arquivo: 'js/jogos/davi-jonatas.js'
    },
    { id: 'azeite', nome: 'O azeite da viúva', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Uma mãe tinha só um pouco de azeite em casa. Encontre as vasilhas dos vizinhos, encha todas e descubra como Deus cuidou daquela família.', refs: '2 Reis 4:1-7', arquivo: 'js/jogos/azeite.js', motores: ['js/nucleo/cena-busca.js']
    },
    { id: 'simeao-ana', nome: 'Simeão e Ana no templo', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Caminhe com José e Maria até o templo, monte a oração de Simeão e espalhe com Ana a notícia de que o Salvador chegou.', refs: 'Lucas 2:21-40', arquivo: 'js/jogos/simeao-ana.js', motores: ['js/nucleo/epoca.js']
    },
    { id: 'cego-nascenca', nome: 'O cego de nascença', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Acenda as luzes da rua, vá até o tanque de Siloé e descubra as cores com o homem que viu pela primeira vez.', refs: 'João 9', arquivo: 'js/jogos/cego-nascenca.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'dez-leprosos', nome: 'Os dez leprosos', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Ouça o pedido dos dez homens, veja cada um ser curado no caminho e volte com o samaritano para dizer obrigado a Jesus.', refs: 'Lucas 17:11-19', arquivo: 'js/jogos/dez-leprosos.js', motores: ['js/nucleo/epoca.js']
    },
    { id: 'bartimeu', nome: 'O cego Bartimeu', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Descubra os sons da estrada de Jericó, grite com Bartimeu por Jesus e veja com ele o mundo pela primeira vez depois da cura.', refs: 'Marcos 10:46-52', arquivo: 'js/jogos/bartimeu.js', motores: ['js/nucleo/epoca.js']
    },
    { id: 'zaqueu', nome: 'Zaqueu encontra Jesus', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Encontre Zaqueu no sicômoro na rua de Jericó, ouça Jesus chamá-lo pelo nome e ajude Zaqueu a devolver quatro vezes mais.', refs: 'Lucas 19:1-10', arquivo: 'js/jogos/zaqueu.js', motores: ['js/nucleo/cena-busca.js', 'js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'tome', nome: 'Tomé e a refeição na praia', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Esteja com Tomé quando Jesus aparece, puxe a rede cheia de peixes e coma pão e peixe com Jesus na praia.', refs: 'João 20 · 21', arquivo: 'js/jogos/tome.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'porta-templo', nome: 'O homem na porta do templo', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Suba ao templo com Pedro e João, monte as palavras de Pedro e pule de alegria com o homem que Jesus curou.', refs: 'Atos 3', arquivo: 'js/jogos/porta-templo.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'pentecostes', nome: 'O dia de Pentecostes', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Espere com os discípulos em Jerusalém, veja o vento e as línguas como de fogo, descubra de onde vinha a multidão e ouça Pedro anunciar Jesus.', refs: 'Atos 1–2', arquivo: 'js/jogos/pentecostes.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'filho-prodigo', nome: 'O filho pródigo', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Acompanhe o filho que saiu de casa e gastou tudo. Faça o pai correr ao encontro dele, entregue a melhor roupa, o anel e as sandálias e descubra o que Jesus ensinou.', refs: 'Lucas 15:11-32', arquivo: 'js/jogos/filho-prodigo.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'acalma-mar', nome: 'Jesus acalma a tempestade', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Tire a água do barco com os discípulos, acorde Jesus no meio da tempestade e veja o vento e o mar obedecerem à sua palavra.', refs: 'Marcos 4:35-41', arquivo: 'js/jogos/acalma-mar.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'filipe', nome: 'Filipe e o etíope', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Encontre a carruagem na estrada de Gaza, leia o rolo de Isaías com Filipe e descubra como o profeta já falava de Jesus.', refs: 'Atos 8:26-40', arquivo: 'js/jogos/filipe.js', motores: ['js/nucleo/cena-busca.js', 'js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'cana', nome: 'O casamento em Caná', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'O vinho da festa acabou! Encha as seis talhas de pedra até a borda, leve um pouco ao mestre do banquete e descubra o primeiro sinal de Jesus.', refs: 'João 2', arquivo: 'js/jogos/cana.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'quatro-amigos', nome: 'Os quatro amigos e o telhado', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'A casa está cheia e a porta, fechada pela multidão. Abra o telhado, baixe a maca com as cordas e veja o que Jesus faz pelo homem que não podia andar.', refs: 'Marcos 2', arquivo: 'js/jogos/quatro-amigos.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'samaritana', nome: 'A mulher samaritana', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Ao meio-dia, junto ao poço de Jacó, Jesus pede água a uma mulher. Puxe o balde, descubra o que é a água viva e chame a cidade inteira para conhecer Jesus.', refs: 'João 4', arquivo: 'js/jogos/samaritana.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'lazaro', nome: 'Lázaro, venha para fora!', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Marta e Maria estão tristes, e Jesus chora com elas. Ajude a rolar a pedra, ouça Jesus chamar Lázaro e solte as faixas do amigo que voltou a viver.', refs: 'João 11', arquivo: 'js/jogos/lazaro.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'emaus', nome: 'O caminho de Emaús', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Dois amigos tristes andam pela estrada, e um viajante se junta a eles. Caminhe com os três, ligue as profecias e descubra quem ele é quando o pão é partido.', refs: 'Lucas 24:13-35', arquivo: 'js/jogos/emaus.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'ressurreicao', nome: 'A cruz e a ressurreição', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'A última semana de Jesus: prepare o caminho com ramos, descubra o que a ceia ensina, ore no Getsêmani, fique junto à cruz e veja o túmulo vazio na manhã de domingo.', refs: 'Mateus 21–28 · João 13–20', arquivo: 'js/jogos/ressurreicao.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'pedro-anjo', nome: 'Pedro e o anjo', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'A igreja ora, as correntes caem e o portão de ferro se abre sozinho. Siga o anjo para fora da prisão e bata à porta da casa de Maria.', refs: 'Atos 12', arquivo: 'js/jogos/pedro-anjo.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'jose', nome: 'José do Egito', cat: 'aventuras', idades: 'pct', novo: '2027-01', destaque: true,
      desc: 'Do poço ao palácio: descubra os sonhos, encha os celeiros do Egito nos anos de fartura e veja José perdoar os irmãos.', refs: 'Gênesis 37–50', arquivo: 'js/jogos/jose.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/mundo.js', 'js/nucleo/cena-busca.js']
    },
    { id: 'moises', nome: 'A jornada de Moisés', cat: 'aventuras', idades: 'pct', novo: '2027-01', destaque: true,
      desc: 'Do cesto no Nilo ao monte Sinai: siga a coluna de nuvem pelo deserto, recolha o maná, aprenda os dez mandamentos e monte o tabernáculo.', refs: 'Êxodo 2–40', arquivo: 'js/jogos/moises.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/mundo.js', 'js/nucleo/arcade.js', 'js/nucleo/construir.js']
    },
    { id: 'transfiguracao', nome: 'A transfiguração', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Suba o monte com Pedro, Tiago e João, veja o rosto de Jesus brilhar como o sol e escute a voz que veio da nuvem.', refs: 'Mateus 17:1-9 · Lucas 9:28-36', arquivo: 'js/jogos/transfiguracao.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'oferta-viuva', nome: 'A oferta da viúva', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Conheça o pátio do templo, veja as duas moedinhas da viúva e descubra por que, para Deus, o coração vale mais do que o dinheiro.', refs: 'Marcos 12:41-44', arquivo: 'js/jogos/oferta-viuva.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'barnabe', nome: 'Barnabé, o amigo que anima', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Reparta com quem precisa, apresente Saulo aos apóstolos, vá buscá-lo em Tarso e dê uma segunda chance a João Marcos.', refs: 'Atos 4; 9; 11; 15', arquivo: 'js/jogos/barnabe.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'aquila-priscila', nome: 'Áquila, Priscila e Apolo', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Costure a tenda, atravesse o mar até Éfeso e descubra como ensinar um amigo com carinho.', refs: 'Atos 18', arquivo: 'js/jogos/aquila-priscila.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'timoteo', nome: 'Timóteo, a mãe e a avó', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Abra os rolos com a vovó Loide, viaje com Paulo e acenda as cinco luzes de um bom exemplo.', refs: 'Atos 16; 1 e 2 Timóteo', arquivo: 'js/jogos/timoteo.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'onesimo', nome: 'Onésimo volta para casa', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Siga a viagem de Onésimo, prepare a carta de Paulo e acenda as lâmpadas na casa de Filemom, onde todos são irmãos.', refs: 'Filemom', arquivo: 'js/jogos/onesimo.js', motores: ['js/nucleo/epoca.js', 'js/nucleo/reinos.js']
    },
    { id: 'filipos', nome: 'Paulo e Silas: louvor na prisão', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'À meia-noite, na cela mais funda, dois presos cantam a Deus. Leve o louvor às outras celas, sinta o terremoto e ouça a pergunta do carcereiro.', refs: 'Atos 16', arquivo: 'js/jogos/filipos.js'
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
      desc: 'As 114 cenas da história da Bíblia em 9 épocas, da criação à volta de Jesus. Descubra em que época aconteceu cada cena.', refs: 'Gênesis a Apocalipse', arquivo: 'js/jogos/linha-tempo.js'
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
/* em ordem bíblica: os 40 primeiros são do Antigo Testamento (ALBUM_AT) */
var ALBUM = [['adao-eva', 'Adão e Eva'], ['abel', 'Abel'], ['noe', 'Noé'], ['abraao', 'Abraão'], ['agar', 'Agar'], ['rebeca', 'Rebeca'], ['jaco', 'Jacó'], ['jose-egito', 'José do Egito'], ['jo', 'Jó'], ['moises', 'Moisés'], ['arao', 'Arão'], ['bezalel', 'Bezalel'], ['calebe', 'Calebe'], ['raabe', 'Raabe'], ['josue', 'Josué'], ['debora', 'Débora'], ['gideao', 'Gideão'], ['sansao', 'Sansão'], ['rute', 'Rute'], ['samuel', 'Samuel'], ['davi', 'Davi'], ['jonatas', 'Jônatas'], ['abigail', 'Abigail'], ['mefibosete', 'Mefibosete'], ['salomao', 'Salomão'], ['elias', 'Elias'], ['josafa', 'Josafá'], ['eliseu', 'Eliseu'], ['sunamita', 'A sunamita'], ['naama', 'Naamã'], ['joas', 'Joás'], ['jonas', 'Jonas'], ['isaias', 'Isaías'], ['ezequias', 'Ezequias'], ['josias', 'Josias'], ['jeremias', 'Jeremias'], ['ezequiel', 'Ezequiel'], ['daniel', 'Daniel'], ['ester', 'Ester'], ['neemias', 'Neemias'],
  ['zacarias-isabel', 'Zacarias e Isabel'], ['maria', 'Maria, mãe de Jesus'], ['jose', 'José de Nazaré'], ['pastores', 'Os pastores'], ['simeao', 'Simeão'], ['ana-profetisa', 'A profetisa Ana'], ['magos', 'Os magos'], ['joao-batista', 'João Batista'], ['pedro', 'Pedro'], ['doze', 'Os doze apóstolos'], ['nicodemos', 'Nicodemos'], ['samaritana', 'A mulher samaritana'], ['quatro-amigos', 'Os quatro amigos'], ['centuriao', 'O centurião'], ['viuva-naim', 'A viúva de Naim'], ['jairo', 'Jairo'], ['homem-betesda', 'O homem do tanque'], ['menino', 'O menino do lanche'], ['marta-maria', 'Marta e Maria'], ['cego-nascenca', 'O cego de nascença'], ['samaritano-grato', 'O samaritano grato'], ['bartimeu', 'Bartimeu'], ['zaqueu', 'Zaqueu'], ['lazaro', 'Lázaro'], ['viuva-pobre', 'A viúva pobre'], ['maria-madalena', 'Maria Madalena'], ['cleopas', 'Cléopas'], ['tome', 'Tomé'], ['jesus', 'Jesus'], ['homem-da-porta', 'O homem na porta do templo'], ['filipe', 'Filipe'], ['barnabe', 'Barnabé'], ['dorcas', 'Dorcas'], ['cornelio', 'Cornélio'], ['paulo', 'Paulo'], ['silas', 'Silas'], ['timoteo', 'Timóteo'], ['aquila-priscila', 'Áquila e Priscila'], ['onesimo', 'Onésimo']]
  .map(function (a) { return { id: a[0], nome: a[1] }; });
var ALBUM_AT = 40;

/* as conquistas ficam em js/nucleo/conquistas.js (carregado depois) */

/* níveis do explorador (o XP vem de terminar atividades; nada é comprado) */
var NIVEIS = ['Iniciante', 'Aprendiz', 'Explorador', 'Peregrino', 'Discípulo', 'Mensageiro', 'Sábio', 'Mestre da Palavra'];
