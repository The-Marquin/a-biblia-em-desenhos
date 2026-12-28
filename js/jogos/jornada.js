/* A Grande Jornada Bíblica (A01, Fase 5): de Gênesis a Apocalipse, um capítulo de cada vez, com o explorador.
   Cada capítulo é um jogo que já existe (jogos) ou um capítulo curto (cenas da história + 3 perguntas).
   O que a pessoa já jogou conta. O botão "ver todos os capítulos" abre qualquer um (para o professor).
   Guarda: marcas 'jornada-<id>' no progresso (capítulos curtos), 'jornada' { vistos, n, de } e 'jornada-todos'. */
(function () {
  /* pers: personagem do álbum que o capítulo dá; cena: título (em português) de uma cena de js/historia.js; lugar: nome do carimbo no passaporte */
  var CAPS = [
    { id: 'criacao', pers: 'adao-eva', t: 'A criação', ic: '🌍', jogos: ['sete-dias'], cena: 'Deus cria o mundo', ref: 'Gênesis 1:1',
      x: 'No princípio, Deus criou os céus e a terra. Descubra o que ele fez em cada um dos sete dias.' },
    { id: 'noe', pers: 'noe', t: 'Noé e a arca', ic: '🚢', jogos: ['missao-noe'], cena: 'A arca de Noé', ref: 'Gênesis 6:14', lugar: 'Monte Ararate',
      x: 'Deus mandou Noé construir uma arca para salvar a família e os animais do dilúvio.' },
    { id: 'babel', pers: 'abel', t: 'Caim, Abel e a torre de Babel', ic: '🧱', jogos: ['babel'], cena: 'A torre de Babel', ref: 'Gênesis 11:9', lugar: 'Babel',
      x: 'Caim teve inveja do irmão, e o orgulho levou um povo inteiro a erguer uma torre. Deus chama as pessoas a amar e a confiar nele.' },
    { id: 'abraao', pers: 'abraao', jogos: ['abraao'], t: 'A promessa a Abraão', ic: '✨', cenas: ['A promessa a Abraão', 'Deus provê o cordeiro'], ref: 'Gênesis 12:1', lugar: 'Harã',
      x: 'Deus chamou Abraão para deixar a sua terra e prometeu fazer dele uma grande família.',
      q: [['O que Deus pediu que Abraão olhasse para entender a promessa?', 'As estrelas do céu', 'Os peixes do mar', 'As árvores do campo'],
        ['Como se chamava o filho que Deus deu a Abraão e Sara?', 'Isaque', 'Moisés', 'Davi'],
        ['No monte, o que Deus deu a Abraão para o sacrifício, no lugar de Isaque?', 'Um carneiro', 'Um leão', 'Uma pomba']] },
    { id: 'agar-ismael', pers: 'agar', t: 'Agar e Ismael', ic: '🏜️', jogos: ['agar-ismael'], cena: 'Agar no deserto', ref: 'Gênesis 16:13', lugar: 'Berseba',
      x: 'Agar ficou sozinha no deserto, e Deus a chamou pelo nome. Quando a água acabou, ele ouviu a voz de Ismael e mostrou um poço.' },
    { id: 'isaque-rebeca', pers: 'rebeca', t: 'Isaque e Rebeca', ic: '🐪', jogos: ['isaque-rebeca'], cena: 'Isaque e Rebeca', ref: 'Gênesis 24:27', lugar: 'Harã',
      x: 'O servo de Abraão orou junto a um poço, e Rebeca chegou com o cântaro. Deus guiou o caminho até ela e Isaque se encontrarem.' },
    { id: 'jaco', pers: 'jaco', t: 'Jacó e a escada de Betel', ic: '🪜', jogos: ['jaco'], cena: 'A escada de Jacó', ref: 'Gênesis 28:15', lugar: 'Betel',
      x: 'Jacó fugia de Esaú quando sonhou com uma escada até o céu. Deus prometeu ficar com ele e trazê-lo de volta.' },
    { id: 'jose', pers: 'jose-egito', t: 'José do Egito', ic: '🌾', jogos: ['jose'], cena: 'José governa o Egito', ref: 'Gênesis 41:41', lugar: 'Egito',
      x: 'José foi vendido pelos irmãos, mas Deus estava com ele e o fez governador do Egito.' },
    { id: 'jo', pers: 'jo', t: 'Jó, confiar na tristeza', ic: '🌧️', jogos: ['jo'], cena: 'Jó confia em Deus', ref: 'Jó 19:25',
      x: 'Jó perdeu quase tudo e chorou muito, mas não deixou de falar com Deus. E Deus ficou perto dele e o consolou.' },
    { id: 'moises', pers: 'moises', t: 'Moisés e a saída do Egito', ic: '🌊', jogos: ['moises'], cena: 'O mar se abre', ref: 'Êxodo 14:21', lugar: 'Monte Sinai',
      x: 'Deus usou Moisés para libertar o seu povo do Egito e guiá-lo pelo deserto até o monte Sinai.' },
    { id: 'maos-erguidas', pers: 'arao', t: 'As mãos erguidas de Moisés', ic: '🙌', jogos: ['maos-erguidas'], cena: 'As mãos erguidas de Moisés', ref: 'Êxodo 17:12', lugar: 'Refidim',
      x: 'Moisés orava no alto do monte, mas os braços dele cansaram. Arão e Hur seguraram as mãos dele, um de cada lado, até o sol se pôr.' },
    { id: 'bezalel', pers: 'bezalel', t: 'Bezalel e as mãos que criam', ic: '🧵', jogos: ['bezalel'], cena: 'Bezalel e as mãos que criam', ref: 'Êxodo 35:31', lugar: 'Monte Sinai',
      x: 'Deus deu a Bezalel habilidade para criar. Com Aoliabe e muita gente do povo, ele fez a tenda onde todos iam adorar a Deus.' },
    { id: 'doze-espias', pers: 'calebe', t: 'Os doze espias', ic: '🍇', jogos: ['doze-espias'], cena: 'Os doze espias', ref: 'Números 13:30', lugar: 'Hebrom',
      x: 'Doze homens foram conhecer a terra prometida. Dez voltaram com medo, mas Josué e Calebe confiaram em Deus.' },
    { id: 'serpente-bronze', pers: 'moises', t: 'A serpente de bronze', ic: '👀', jogos: ['serpente-bronze'], cena: 'A serpente de bronze', ref: 'João 3:14',
      x: 'O povo reclamou no deserto, e apareceram serpentes. Quem olhava para a serpente de bronze vivia. Jesus disse que isso falava dele.' },
    { id: 'raabe', pers: 'raabe', t: 'Raabe e os espias', ic: '🪟', jogos: ['raabe'], cena: 'Raabe e os espias', ref: 'Josué 2:11', lugar: 'Jericó',
      x: 'Raabe escondeu os dois espias de Josué e confiou em Deus. O cordão vermelho na janela foi o sinal, e toda a família dela foi salva.' },
    { id: 'jerico', pers: 'josue', jogos: ['jerico'], t: 'As muralhas de Jericó', ic: '🎺', cenas: ['Quarenta anos no deserto', 'As muralhas de Jericó'], ref: 'Josué 6:20', lugar: 'Jericó',
      x: 'Depois de quarenta anos no deserto, Josué levou o povo para a terra prometida. A primeira cidade era Jericó.',
      q: [['Quem liderou o povo de Israel em Jericó?', 'Josué', 'Moisés', 'Sansão'],
        ['Quantos dias o povo marchou ao redor de Jericó?', 'Sete dias', 'Um dia', 'Quarenta dias'],
        ['O que aconteceu quando as trombetas tocaram e o povo gritou?', 'As muralhas caíram', 'Começou a chover', 'O rio secou']] },
    { id: 'debora', pers: 'debora', t: 'Débora, a juíza', ic: '🌴', jogos: ['debora'], cena: 'Débora, a juíza', ref: 'Juízes 4:14', lugar: 'Monte Tabor',
      x: 'Débora julgava o povo debaixo de uma palmeira. Ela levou a mensagem de Deus a Baraque, e Deus libertou Israel.' },
    { id: 'gideao', pers: 'gideao', t: 'Gideão e os trezentos', ic: '🏺', jogos: ['gideao'], cena: 'Gideão e os trezentos', ref: 'Juízes 7:20', lugar: 'Fonte de Harode',
      x: 'No tempo dos juízes, Deus escolheu Gideão e mostrou que a vitória vem dele, e não do tamanho do exército.' },
    { id: 'sansao', pers: 'sansao', t: 'Sansão, força que vem de Deus', ic: '🦁', jogos: ['sansao'], cena: 'Sansão', ref: 'Juízes 16:28', lugar: 'Gaza',
      x: 'Deus deu a Sansão uma força enorme para começar a libertar Israel. Ele errou muito, mas, quando orou, Deus ouviu.' },
    { id: 'samuel', pers: 'samuel', t: 'O menino Samuel', ic: '👂', jogos: ['samuel'], cena: 'O menino Samuel', ref: '1 Samuel 3:10', lugar: 'Siló',
      x: 'Na casa do Senhor em Siló, Deus chamou o menino Samuel de noite, e ele aprendeu a ouvir a voz de Deus.' },
    { id: 'davi', pers: 'davi', t: 'Davi e o gigante', ic: '🪨', jogos: ['davi'], cena: 'Davi e Golias', ref: '1 Samuel 17:45', lugar: 'Vale de Elá',
      x: 'O jovem pastor Davi enfrentou o gigante Golias confiando no nome do Senhor.' },
    { id: 'jonatas', pers: 'jonatas', t: 'Davi e Jônatas', ic: '🏹', jogos: ['davi-jonatas'], cena: 'Davi e Jônatas', ref: '1 Samuel 20:42',
      x: 'Jônatas era filho do rei Saul e amava Davi como a si mesmo. Os dois fizeram uma promessa de amizade diante de Deus.' },
    { id: 'abigail', pers: 'abigail', t: 'Abigail, a pacificadora', ic: '🕊️', jogos: ['abigail'], cena: 'Abigail traz a paz', ref: '1 Samuel 25:32',
      x: 'Nabal respondeu mal a Davi, e uma guerra ia começar. Abigail correu ao encontro dele com pão e palavras de paz.' },
    { id: 'rei-davi', pers: 'davi', t: 'O rei Davi e a arca', ic: '🎵', jogos: ['rei-davi'], cena: 'O rei Davi', ref: '2 Samuel 6:15', lugar: 'Jerusalém',
      x: 'Davi se tornou rei e levou a arca de Deus para Jerusalém, com música, dança e muita alegria.' },
    { id: 'mefibosete', pers: 'mefibosete', t: 'Mefibosete à mesa do rei', ic: '🍞', jogos: ['mefibosete'], cena: 'Mefibosete à mesa do rei', ref: '2 Samuel 9:7', lugar: 'Jerusalém',
      x: 'Davi cumpriu a promessa feita a Jônatas. Ele chamou Mefibosete, devolveu as terras da família e lhe deu um lugar à sua mesa.' },
    { id: 'salomao', pers: 'salomao', t: 'A sabedoria de Salomão', ic: '⚖️', jogos: ['salomao'], cena: 'Salomão e o templo', ref: '1 Reis 3:9', lugar: 'Jerusalém',
      x: 'O rei Salomão, filho de Davi, podia pedir qualquer coisa a Deus. Ele pediu um coração sábio para cuidar do povo.' },
    { id: 'dois-reinos', t: 'Um povo, dois reinos', ic: '🗺️', jogos: ['dois-reinos'], cena: 'O reino se divide', ref: '1 Reis 12:16', lugar: 'Siquém',
      x: 'Em Siquém, o rei Roboão não quis ouvir o povo. O reino se dividiu em dois: Israel, ao norte, e Judá, ao sul.' },
    { id: 'elias', pers: 'elias', jogos: ['elias'], t: 'Elias e o fogo do céu', ic: '🔥', cenas: ['Elias e o fogo do céu', 'O carro de fogo'], ref: '1 Reis 18:38', lugar: 'Monte Carmelo',
      x: 'O povo estava seguindo o falso deus Baal. No monte Carmelo, Elias mostrou quem é o Deus verdadeiro.',
      q: [['Onde Elias desafiou os profetas de Baal?', 'No monte Carmelo', 'No mar Vermelho', 'Em Belém'],
        ['Como Deus respondeu à oração de Elias?', 'Mandou fogo do céu', 'Mandou um terremoto', 'Ficou em silêncio'],
        ['Como Elias foi levado ao céu?', 'Num redemoinho, com um carro de fogo', 'Num barco', 'Num camelo']] },
    { id: 'josafa', pers: 'josafa', t: 'O rei Josafá e o coral', ic: '🎼', jogos: ['josafa'], cena: 'O rei Josafá e o coral', ref: '2 Crônicas 20:12', lugar: 'Jerusalém',
      x: 'Três povos vinham atacar Judá, e o rei Josafá chamou todos para orar. Um coral foi na frente do exército, louvando a Deus.' },
    { id: 'azeite', pers: 'eliseu', t: 'O azeite da viúva', ic: '🪔', jogos: ['azeite'], cena: 'O azeite da viúva', ref: '2 Reis 4:6',
      x: 'Uma viúva não tinha como pagar uma dívida e pediu ajuda ao profeta Eliseu. Deus fez o pouco azeite dela encher todas as vasilhas.' },
    { id: 'sunamita', pers: 'sunamita', t: 'Eliseu e a sunamita', ic: '🚪', jogos: ['sunamita'], cena: 'Eliseu e a sunamita', ref: '2 Reis 4:10', lugar: 'Suném',
      x: 'Uma mulher de Suném preparou um quarto para o profeta Eliseu. No dia mais triste dela, Deus devolveu a vida ao seu filho.' },
    { id: 'naama', pers: 'naama', t: 'Naamã e Eliseu', ic: '💧', jogos: ['naama'], cena: 'Naamã no rio Jordão', ref: '2 Reis 5:14', lugar: 'Rio Jordão',
      x: 'Eliseu continuou o trabalho de Elias. Por meio dele, Deus curou Naamã, um comandante da Síria, no rio Jordão.' },
    { id: 'machado', pers: 'eliseu', t: 'O machado que flutuou', ic: '🪓', jogos: ['machado'], cena: 'O machado que flutuou', ref: '2 Reis 6:6', lugar: 'Rio Jordão',
      x: 'Um machado emprestado caiu no rio Jordão, e o rapaz ficou preocupado. Eliseu o ajudou, e Deus fez o ferro flutuar.' },
    { id: 'carros-fogo', pers: 'eliseu', t: 'Eliseu e os carros de fogo', ic: '🐎', jogos: ['carros-fogo'], cena: 'Eliseu e os carros de fogo', ref: '2 Reis 6:16', lugar: 'Dotã',
      x: 'Soldados cercaram a cidade de Dotã, e o ajudante de Eliseu teve medo. Eliseu orou, e ele viu o monte cheio de carros de fogo.' },
    { id: 'joas', pers: 'joas', t: 'Joás, o menino rei', ic: '👑', jogos: ['joas'], cena: 'Joás, o menino rei', ref: '2 Reis 11:12', lugar: 'Jerusalém',
      x: 'O pequeno Joás ficou escondido no templo por seis anos. Aos sete, virou rei e, depois de crescer, mandou consertar a casa do Senhor.' },
    { id: 'jonas', pers: 'jonas', t: 'Jonas e o grande peixe', ic: '🐋', jogos: ['jonas'], cena: 'Jonas e o grande peixe', ref: 'Jonas 3:3', lugar: 'Nínive',
      x: 'Jonas fugiu de Deus, mas Deus o salvou dentro de um grande peixe e o mandou a Nínive.' },
    { id: 'isaias', pers: 'isaias', t: 'Isaías e a promessa do Messias', ic: '📯', jogos: ['isaias'], cena: 'Isaías anuncia o Messias', ref: 'Isaías 9:6', lugar: 'Jerusalém',
      x: 'Isaías respondeu: “Eis-me aqui!” Uns 700 anos antes, ele anunciou que Deus mandaria o Salvador.' },
    { id: 'ezequias', pers: 'ezequias', t: 'O rei Ezequias', ic: '📜', jogos: ['ezequias'], cena: 'O rei Ezequias', ref: '2 Reis 20:5', lugar: 'Jerusalém',
      x: 'Ezequias confiou em Deus e levou uma carta com ameaças ao templo para orar. Deus livrou Jerusalém e ouviu o rei também na doença.' },
    { id: 'josias', pers: 'josias', t: 'Josias e o livro perdido', ic: '📖', jogos: ['josias'], cena: 'Josias e o livro perdido', ref: '2 Reis 22:8', lugar: 'Jerusalém',
      x: 'Josias virou rei com oito anos. No templo, acharam o livro da Lei que estava perdido, e o povo voltou a obedecer a Deus.' },
    { id: 'jeremias', pers: 'jeremias', t: 'Jeremias e a esperança', ic: '✉️', jogos: ['jeremias'], cena: 'Jerusalém cai', ref: 'Jeremias 29:11', lugar: 'Jerusalém',
      x: 'Jerusalém caiu, e muita gente foi levada para longe. Por meio de Jeremias, Deus prometeu um futuro com esperança.' },
    { id: 'ezequiel', pers: 'ezequiel', t: 'Ezequiel e o vale dos ossos', ic: '🌬️', jogos: ['ezequiel'], cena: 'Ezequiel e o vale dos ossos', ref: 'Ezequiel 37:5', lugar: 'Babilônia',
      x: 'Longe de casa, o povo tinha perdido a esperança. Deus mostrou a Ezequiel que pode dar vida nova a quem parece não ter mais jeito.' },
    { id: 'daniel', pers: 'daniel', jogos: ['daniel'], t: 'Daniel na cova dos leões', ic: '🦁', cenas: ['A fornalha ardente', 'Daniel na cova dos leões'], ref: 'Daniel 6:22', lugar: 'Babilônia',
      x: 'Longe de casa, na Babilônia, Daniel e seus amigos continuaram fiéis a Deus.',
      q: [['Quantas vezes por dia Daniel orava a Deus?', 'Três vezes', 'Uma vez', 'Nenhuma vez'],
        ['Quem fechou a boca dos leões?', 'Um anjo de Deus', 'O rei', 'Os soldados'],
        ['Quantos amigos de Daniel foram jogados na fornalha?', 'Três', 'Sete', 'Doze']] },
    { id: 'ester', pers: 'ester', jogos: ['ester'], t: 'A rainha Ester', ic: '👑', cenas: ['A rainha Ester'], ref: 'Ester 4:14', lugar: 'Susã',
      x: 'Ester era uma jovem judia que se tornou rainha da Pérsia. Deus a usou para salvar o seu povo.',
      q: [['Quem criou Ester como filha?', 'O seu primo Mardoqueu', 'O rei', 'Daniel'],
        ['O que Ester fez antes de falar com o rei?', 'Jejuou e pediu que o povo jejuasse', 'Fugiu da cidade', 'Fez uma festa'],
        ['Ester arriscou a vida para salvar quem?', 'O seu povo', 'Só a si mesma', 'Os soldados do rei']] },
    { id: 'zacarias', pers: 'zacarias-isabel', t: 'Zacarias e Isabel', ic: '📝', jogos: ['zacarias'], cena: 'Zacarias e Isabel', ref: 'Lucas 1:13', lugar: 'Jerusalém',
      x: 'Zacarias e Isabel já eram idosos e não tinham filhos. Deus ouviu a oração deles e lhes deu João, que ia preparar o caminho do Senhor.' },
    { id: 'maria-gabriel', pers: 'maria', t: 'Maria e o anjo Gabriel', ic: '👼', jogos: ['maria-gabriel'], cena: 'O anjo visita Maria', ref: 'Lucas 1:38', lugar: 'Nazaré',
      x: 'O anjo Gabriel contou a Maria, em Nazaré, que ela seria a mãe do Filho de Deus. Ela creu e obedeceu.' },
    { id: 'jesus', t: 'Jesus, o Salvador', ic: '⭐', jogos: ['aventura'], cena: 'Nasce Jesus', ref: 'Lucas 2:11', lugar: 'Belém',
      x: 'Deus cumpriu a promessa: Jesus, o Salvador, nasceu em Belém. Acompanhe a vida dele, da manjedoura ao túmulo vazio.' },
    { id: 'simeao-ana', pers: 'simeao', t: 'Simeão e Ana no templo', ic: '🕯️', jogos: ['simeao-ana'], cena: 'Simeão e Ana no templo', ref: 'Lucas 2:30', lugar: 'Jerusalém',
      x: 'José e Maria levaram Jesus ao templo. Simeão e Ana esperavam por ele havia muitos anos e louvaram a Deus.' },
    { id: 'cana', pers: 'maria', t: 'O casamento em Caná', ic: '🍇', jogos: ['cana'], cena: 'A água vira vinho', ref: 'João 2:11', lugar: 'Caná',
      x: 'Numa festa de casamento, Jesus transformou água em vinho. Foi o primeiro sinal dele, e os discípulos creram.' },
    { id: 'nicodemos', pers: 'nicodemos', t: 'Nicodemos, a visita à noite', ic: '🌙', jogos: ['nicodemos'], cena: 'Nicodemos visita Jesus à noite', ref: 'João 3:16', lugar: 'Jerusalém',
      x: 'Nicodemos foi conversar com Jesus de noite e ouviu que é preciso nascer de novo.' },
    { id: 'samaritana', pers: 'samaritana', t: 'A mulher samaritana', ic: '⛲', jogos: ['samaritana'], cena: 'A mulher junto ao poço', ref: 'João 4:14', lugar: 'Sicar',
      x: 'Cansado da viagem, Jesus pediu água a uma mulher de Samaria. Ele lhe ofereceu a água viva, e ela chamou a cidade toda.' },
    { id: 'quatro-amigos', pers: 'quatro-amigos', t: 'Os quatro amigos e o telhado', ic: '🤝', jogos: ['quatro-amigos'], cena: 'Os quatro amigos e o telhado', ref: 'Marcos 2:5', lugar: 'Cafarnaum',
      x: 'Quatro amigos abriram o telhado para levar um homem até Jesus, que perdoou os pecados dele e o fez andar.' },
    { id: 'sermao-monte', t: 'O Sermão do Monte', ic: '⛰️', jogos: ['sermao-monte'], cena: 'O Sermão do Monte', ref: 'Mateus 5:16', lugar: 'O monte',
      x: 'Sentado num monte, Jesus ensinou o povo a amar, a orar e a confiar no Pai do céu.' },
    { id: 'centuriao', pers: 'centuriao', t: 'O centurião e a viúva de Naim', ic: '🛡️', jogos: ['centuriao'], cena: 'O centurião e a viúva de Naim', ref: 'Lucas 7:7', lugar: 'Naim',
      x: 'Um centurião creu que bastava uma palavra de Jesus para curar o seu servo. Em Naim, Jesus devolveu a uma viúva o seu único filho.' },
    { id: 'milagres', t: 'Os milagres de Jesus', ic: '🐟', jogos: ['pesca', 'paes-peixes'], cena: 'Pães e peixes para todos', ref: 'João 6:11', lugar: 'Mar da Galileia',
      x: 'Jesus encheu as redes dos pescadores e multiplicou cinco pães e dois peixes. Nada é impossível para ele.' },
    { id: 'tempestade', t: 'Jesus acalma a tempestade', ic: '⛈️', jogos: ['acalma-mar'], cena: 'Jesus acalma a tempestade', ref: 'Marcos 4:39', lugar: 'Mar da Galileia',
      x: 'As ondas enchiam o barco, e Jesus dormia. Com uma palavra, ele fez o vento parar e o mar ficar calmo.' },
    { id: 'filha-jairo', pers: 'jairo', t: 'A filha de Jairo', ic: '🌷', jogos: ['filha-jairo'], cena: 'A filha de Jairo', ref: 'Marcos 5:41', lugar: 'Cafarnaum',
      x: 'Jairo pediu ajuda, e Jesus foi com ele até em casa. Jesus pegou a mão da menina e disse: “Levante-se!”' },
    { id: 'betesda', pers: 'homem-betesda', t: 'O homem do tanque de Betesda', ic: '🚶', jogos: ['betesda'], cena: 'O homem do tanque de Betesda', ref: 'João 5:8', lugar: 'Jerusalém',
      x: 'Um homem não andava havia trinta e oito anos e não tinha quem o ajudasse. Jesus falou com ele, e ele se levantou e andou.' },
    { id: 'parabolas', t: 'As parábolas de Jesus', ic: '🌱', jogos: ['parabolas'], cena: 'O semeador', ref: 'Mateus 13:3', lugar: 'Mar da Galileia',
      x: 'Jesus ensinava com histórias do dia a dia, as parábolas, que mostram como é o reino de Deus.' },
    { id: 'sobre-aguas', t: 'Jesus anda sobre as águas', ic: '🚣', jogos: ['sobre-aguas'], cena: 'Jesus anda sobre as águas', ref: 'Mateus 14:27', lugar: 'Mar da Galileia',
      x: 'De madrugada, Jesus foi até o barco andando sobre o mar. Pedro foi ao encontro dele e, quando afundou, Jesus o segurou.' },
    { id: 'transfiguracao', t: 'A transfiguração', ic: '🏔️', jogos: ['transfiguracao'], cena: 'A transfiguração', ref: 'Mateus 17:5',
      x: 'No alto de um monte, o rosto de Jesus brilhou como o sol. A voz de Deus disse aos três amigos que escutassem o seu Filho amado.' },
    { id: 'marta-maria', pers: 'marta-maria', t: 'Marta e Maria', ic: '🏡', jogos: ['marta-maria'], cena: 'Marta e Maria', ref: 'Lucas 10:42', lugar: 'Betânia',
      x: 'Marta corria com o trabalho da casa, e Maria se sentou para ouvir Jesus. Ele mostrou o que vem em primeiro lugar.' },
    { id: 'cego-nascenca', pers: 'cego-nascenca', t: 'O cego de nascença', ic: '🌈', jogos: ['cego-nascenca'], cena: 'O cego de nascença', ref: 'João 9:25', lugar: 'Jerusalém',
      x: 'Jesus curou um homem que nunca tinha visto nada e disse que a cegueira não era culpa de ninguém. O homem creu nele e o adorou.' },
    { id: 'prodigo', t: 'O filho pródigo', ic: '💍', jogos: ['filho-prodigo'], cena: 'O filho que voltou', ref: 'Lucas 15:20',
      x: 'Jesus contou a história de um filho que foi embora e gastou tudo, e de um pai que correu para abraçá-lo na volta.' },
    { id: 'dez-leprosos', pers: 'samaritano-grato', t: 'Os dez leprosos', ic: '💐', jogos: ['dez-leprosos'], cena: 'Os dez leprosos', ref: 'Lucas 17:15', lugar: 'Samaria',
      x: 'Dez homens doentes pediram ajuda, e Jesus curou todos. Só um voltou para dizer obrigado, e ele era samaritano.' },
    { id: 'criancas-jesus', t: 'Deixem vir as crianças', ic: '🧒', jogos: ['criancas-jesus'], cena: 'Deixem vir as crianças', ref: 'Marcos 10:14',
      x: 'Os discípulos repreenderam quem trazia as crianças, mas Jesus as chamou, pegou no colo e abençoou.' },
    { id: 'bartimeu', pers: 'bartimeu', t: 'O cego Bartimeu', ic: '👀', jogos: ['bartimeu'], cena: 'O cego Bartimeu', ref: 'Marcos 10:52', lugar: 'Jericó',
      x: 'Na saída de Jericó, Bartimeu gritou por Jesus e não se calou. Jesus parou, chamou o cego e lhe deu a visão.' },
    { id: 'zaqueu', pers: 'zaqueu', t: 'Zaqueu encontra Jesus', ic: '🌳', jogos: ['zaqueu'], cena: 'Zaqueu na árvore', ref: 'Lucas 19:10', lugar: 'Jericó',
      x: 'Em Jericó, Zaqueu subiu numa árvore para ver Jesus, mas foi Jesus quem foi procurar Zaqueu.' },
    { id: 'lazaro', pers: 'lazaro', t: 'Lázaro volta a viver', ic: '🌅', jogos: ['lazaro'], cena: 'Lázaro, sai para fora', ref: 'João 11:25', lugar: 'Betânia',
      x: 'Em Betânia, Jesus chorou com os amigos e chamou Lázaro para fora do túmulo. Ele é a ressurreição e a vida.' },
    { id: 'oferta-viuva', pers: 'viuva-pobre', t: 'A oferta da viúva', ic: '🪙', jogos: ['oferta-viuva'], cena: 'A oferta da viúva', ref: 'Marcos 12:43', lugar: 'Jerusalém',
      x: 'Uma viúva pobre deu duas moedinhas, tudo o que tinha. Jesus viu o coração dela e disse que ela deu mais do que todos.' },
    { id: 'cruz', pers: 'maria-madalena', jogos: ['ressurreicao'], t: 'A cruz e a ressurreição', ic: '✝️', cenas: ['A cruz', 'Ele ressuscitou!'], ref: 'Lucas 24:6', lugar: 'Jerusalém',
      x: 'Jesus deu a sua vida na cruz por nós. Mas a história não terminou ali: no terceiro dia, o túmulo estava vazio!',
      q: [['Por que Jesus morreu na cruz?', 'Para nos salvar dos nossos pecados', 'Porque não tinha amigos', 'Porque perdeu uma batalha'],
        ['Em que dia Jesus ressuscitou?', 'No terceiro dia', 'No mesmo dia', 'Depois de um ano'],
        ['O que as mulheres encontraram no túmulo?', 'O túmulo vazio e um anjo', 'Uma porta trancada', 'Uma grande festa']] },
    { id: 'emaus', pers: 'cleopas', t: 'O caminho de Emaús', ic: '🥖', jogos: ['emaus'], cena: 'O caminho de Emaús', ref: 'Lucas 24:32', lugar: 'Emaús',
      x: 'No dia da ressurreição, Jesus andou com dois amigos tristes e lhes explicou as Escrituras. Eles o reconheceram ao partir o pão.' },
    { id: 'tome', pers: 'tome', t: 'Tomé e a refeição na praia', ic: '🤲', jogos: ['tome'], cena: 'Tomé e a refeição na praia', ref: 'João 20:28', lugar: 'Mar da Galileia',
      x: 'Tomé só acreditou quando viu Jesus vivo. Depois, na praia, Jesus serviu pão e peixe aos amigos e chamou Pedro para cuidar das suas ovelhas.' },
    { id: 'igreja', pers: 'pedro', t: 'A igreja nasce', ic: '🕊️', jogos: ['pentecostes', 'pedro-anjo'], cena: 'Pentecostes', ref: 'Atos 2:4', lugar: 'Jerusalém',
      x: 'O Espírito Santo desceu no dia de Pentecostes, e a igreja começou em Jerusalém. Quando Pedro foi preso, a igreja orou, e Deus mandou um anjo.' },
    { id: 'porta-templo', pers: 'homem-da-porta', t: 'O homem na porta do templo', ic: '🙌', jogos: ['porta-templo'], cena: 'O homem na porta do templo', ref: 'Atos 3:6', lugar: 'Jerusalém',
      x: 'Um homem que nunca tinha andado pedia ajuda na porta do templo. Em nome de Jesus, ele se levantou e entrou saltando de alegria.' },
    { id: 'filipe', pers: 'filipe', t: 'Filipe e o etíope', ic: '📜', jogos: ['filipe'], cena: 'Filipe e o etíope', ref: 'Atos 8:35', lugar: 'Gaza',
      x: 'Na estrada de Gaza, Filipe explicou o livro de Isaías a um homem da Etiópia e lhe anunciou Jesus.' },
    { id: 'barnabe', pers: 'barnabe', t: 'Barnabé, o amigo que anima', ic: '🤗', jogos: ['barnabe'], cena: 'Barnabé, o amigo que anima', ref: 'Atos 11:24', lugar: 'Antioquia',
      x: 'Quando todos tinham medo de Saulo, Barnabé acreditou nele. Os dois ensinaram juntos em Antioquia por um ano inteiro.' },
    { id: 'dorcas-cornelio', pers: 'dorcas', t: 'Dorcas e Cornélio', ic: '🧵', jogos: ['dorcas-cornelio'], cena: 'Dorcas e Cornélio', ref: 'Atos 10:34', lugar: 'Jope',
      x: 'Em Jope, Dorcas costurava para as viúvas. De lá, Pedro foi até a casa de Cornélio e entendeu que o evangelho é para todos os povos.' },
    { id: 'timoteo', pers: 'timoteo', t: 'Timóteo, a mãe e a avó', ic: '📜', jogos: ['timoteo'], cena: 'Timóteo, a mãe e a avó', ref: '2 Timóteo 1:5', lugar: 'Listra',
      x: 'Timóteo aprendeu a confiar em Deus com a avó Loide e a mãe Eunice. Em Listra, Paulo o convidou para viajar com ele.' },
    { id: 'filipos', pers: 'silas', t: 'Paulo e Silas na prisão', ic: '🎶', jogos: ['filipos'], cena: 'Paulo e Silas na prisão', ref: 'Atos 16:31', lugar: 'Filipos',
      x: 'Presos em Filipos, Paulo e Silas cantaram a Deus à meia-noite. Naquela noite, o carcereiro e a família dele creram em Jesus.' },
    { id: 'paulo', pers: 'paulo', t: 'Paulo leva o evangelho', ic: '⛵', jogos: ['paulo'], cena: 'Paulo leva o evangelho', ref: 'Atos 1:8', lugar: 'Roma',
      x: 'Jesus mandou levar a boa notícia até os confins da terra. Paulo viajou por mares e cidades anunciando Jesus.' },
    { id: 'aquila-priscila', pers: 'aquila-priscila', t: 'Áquila, Priscila e Apolo', ic: '⛺', jogos: ['aquila-priscila'], cena: 'Áquila, Priscila e Apolo', ref: 'Atos 18:26', lugar: 'Éfeso',
      x: 'Áquila e Priscila faziam tendas com Paulo. Em Éfeso, eles ensinaram Apolo com carinho, e ele ajudou muita gente.' },
    { id: 'onesimo', pers: 'onesimo', t: 'Onésimo volta para casa', ic: '✉️', jogos: ['onesimo'], cena: 'Onésimo volta para casa', ref: 'Filemom 1:16', lugar: 'Colossos',
      x: 'Onésimo era escravo e conheceu Jesus com Paulo, na prisão. Paulo pediu a Filemom que o recebesse como um irmão amado.' },
    { id: 'jesus-voltara', t: 'Jesus vai voltar', ic: '☁️', jogos: ['jesus-voltara'], cena: 'Jesus vai voltar', ref: 'Apocalipse 21:5', lugar: 'Jerusalém',
      x: 'Jesus subiu ao céu e prometeu voltar. A Bíblia termina com essa esperança: Deus fará novas todas as coisas.' }
  ];
  var DE = CAPS.length;

  Jogos.registrar('jornada', {
    iniciar: function (el, c) {
      var T = c.T, esc = c.esc, P = Progresso, g = c.guarda;
      if (window.I18N && I18N.dados) I18N.dados();
      var estado = g.ler('jornada', { vistos: [] }); if (!Array.isArray(estado.vistos)) estado.vistos = [];
      var todos = !!g.ler('jornada-todos', false);
      var nomeJogo = function (id) { var j = CATALOGO.filter(function (x) { return x.id === id; })[0]; return j ? T(j.nome) : id; };
      var cenaPor = function (titulo) {
        for (var i = 0; i < PARTES.length; i++) for (var k = 0; k < PARTES[i].cenas.length; k++) { var s = PARTES[i].cenas[k]; if ((s.tPt || s.t) === titulo) return s; }
        return null;
      };
      /* feito: o selo do capítulo (pela história curta) ou todos os jogos dele terminados */
      var feito = function (cap) {
        if ((P.dados().marcas || []).indexOf('jornada-' + cap.id) >= 0) return true;
        return !!cap.jogos && cap.jogos.every(function (id) { var j = P.jogo(id); return j && j.vezes > 0; });
      };
      var atual = function () { for (var i = 0; i < DE; i++) if (!feito(CAPS[i])) return i; return DE; };
      var aberto = function (i) { return todos || i <= atual() || feito(CAPS[i]); };
      var guardar = function () { var a = atual(); estado.n = Math.min(a + 1, DE); estado.de = DE; estado.fim = a >= DE; g.por('jornada', estado); };
      var parado = false;

      /* ---------- caminho com as estações e o explorador ---------- */
      var PASSO = 92, ALT = 150;
      var pos = function (i) { return [46 + i * PASSO, i % 2 ? 104 : 58]; };
      function trilha(de, para) {
        var w = 46 * 2 + (DE - 1) * PASSO, d = 'M' + pos(0).join(' ');
        for (var i = 1; i < DE; i++) { var a = pos(i - 1), b = pos(i); d += ' C' + (a[0] + PASSO / 2) + ' ' + a[1] + ' ' + (b[0] - PASSO / 2) + ' ' + b[1] + ' ' + b.join(' '); }
        var s = '<path d="' + d + '" fill="none" stroke="#c9a46a" stroke-width="12" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="#fbf3dc" stroke-width="3" stroke-dasharray="8 10" stroke-linecap="round"/>';
        CAPS.forEach(function (cap, i) {
          var p = pos(i), f = feito(cap), ab = aberto(i), cur = i === atual();
          s += '<g class="jn-est' + (cur ? ' atual' : '') + '" data-cap="' + i + '" tabindex="-1">' +
            (cur ? '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="27" fill="none" stroke="#ffc83a" stroke-width="4" class="jn-pulso"/>' : '') +
            '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="21" fill="' + (f ? '#ffc83a' : ab ? '#fffaf0' : '#cfc6b4') + '" stroke="#22303c" stroke-width="3"/>' +
            '<text x="' + p[0] + '" y="' + (p[1] + 7) + '" text-anchor="middle" font-size="19"' + (ab ? '' : ' opacity=".45"') + '>' + cap.ic + '</text>' +
            (f ? '<circle cx="' + (p[0] + 16) + '" cy="' + (p[1] - 16) + '" r="8" fill="#3b8a3b" stroke="#22303c" stroke-width="2"/><path d="M' + (p[0] + 12) + ' ' + (p[1] - 16) + ' l3 3 l5 -6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>' : '') +
            '<text x="' + p[0] + '" y="' + (p[1] + (i % 2 ? 40 : -30)) + '" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">' + (i + 1) + '</text></g>';
        });
        var ex = pos(Math.min(de, DE - 1)), fim = pos(Math.min(para, DE - 1));
        s += '<g class="jn-ex" style="transform:translate(' + (ex[0] - 33) + 'px,' + (ex[1] + 20) + 'px)" data-para="' + (fim[0] - 33) + ',' + (fim[1] + 20) + '">' + Explorador.desenho(null, 0, 0, { s: .62 }) + '</g>';
        return '<div class="jn-trilha" tabindex="0" aria-label="' + esc(T('Caminho da Jornada')) + '"><svg viewBox="0 0 ' + w + ' ' + ALT + '" width="' + w + '" height="' + ALT + '" aria-hidden="true">' + s + '</svg></div>';
      }

      /* ---------- tela principal: caminho e capítulos ---------- */
      function inicio() {
        c.voz && c.voz.parar && c.voz.parar();
        if (!Explorador.tem()) {
          el.innerHTML = '<div class="jn"><h3>' + esc(T('Antes de partir, monte o seu explorador')) + '</h3><p>' + esc(T('Ele vai andar com você pelo caminho da Jornada, de Gênesis a Apocalipse.')) + '</p><div id="jn-ex"></div></div>';
          Explorador.editor(el.querySelector('#jn-ex'), function () { inicio(); });
          return;
        }
        var a = atual(), novos = CAPS.map(function (x, i) { return i; }).filter(function (i) { return feito(CAPS[i]) && estado.vistos.indexOf(CAPS[i].id) < 0; });
        /* o explorador sai do último capítulo que ele já tinha visto concluído e anda até o atual */
        var anda = novos.length && estado.ja, de = anda ? Math.min.apply(null, novos) : a;
        var pct = Math.round(CAPS.filter(feito).length / DE * 100);
        var celebra = anda ? '<div class="jn-selo" role="status"><span aria-hidden="true">🏅</span><div><b>' + esc(T(novos.length > 1 ? '{n} capítulos concluídos!' : 'Capítulo concluído!', { n: novos.length })) + '</b><small>' + esc(novos.map(function (i) { return T(CAPS[i].t); }).join(' · ')) + '</small></div></div>' : '';
        el.innerHTML = '<div class="jn">' +
          '<div class="jn-topo"><span class="jn-fig">' + Explorador.svg(null, { rotulo: T('O seu explorador') }) + '</span><div><b>' + esc(a >= DE ? T('Jornada completa!') : T('Capítulo {n} de {t}', { n: a + 1, t: DE })) + '</b>' +
          '<span class="vt-barra-xp"><i style="width:' + pct + '%"></i></span><small>' + esc(a >= DE ? T('Você viajou por toda a Bíblia, de Gênesis a Apocalipse.') : T('Próximo: {c}', { c: T(CAPS[a].t) })) + '</small></div></div>' +
          celebra + trilha(de, a) +
          (a >= DE ? fimDaJornada() : '<div class="btns"><button class="btn azul" type="button" data-jn-abrir="' + a + '">▶ ' + esc(T('Continuar: {c}', { c: T(CAPS[a].t) })) + '</button></div>') +
          '<h3>' + esc(T('Os capítulos')) + '</h3><ol class="jn-caps">' + CAPS.map(function (cap, i) {
            var f = feito(cap), ab = aberto(i);
            return '<li class="' + (f ? 'feito' : i === a ? 'atual' : ab ? '' : 'fechado') + '"><button type="button" data-jn-abrir="' + i + '"' + (ab ? '' : ' disabled') + '>' +
              '<span class="jn-ic" aria-hidden="true">' + (ab ? cap.ic : '🔒') + '</span><span class="jn-tx"><small>' + esc(T('Capítulo {n}', { n: i + 1 })) + ' · ' + esc(c.ref(cap.ref.replace(/:.*$/, ''))) + '</small><b>' + esc(T(cap.t)) + '</b>' +
              '<small>' + esc(f ? T('Concluído') : i === a ? T('Agora') : ab ? (cap.jogos ? T('Jogo: {j}', { j: cap.jogos.map(nomeJogo).join(' + ') }) + (cap.cenas ? ' · ' + T('História e perguntas') : '') : T('História e perguntas')) : T('Termine o capítulo anterior para abrir')) + '</small></span>' + (f ? '<span class="jn-ok" aria-hidden="true">✓</span>' : '') + '</button></li>';
          }).join('') + '</ol>' +
          '<div class="jn-prof"><button class="chip" type="button" data-jn-todos aria-pressed="' + todos + '">' + (todos ? '🔒 ' + esc(T('Voltar à ordem da Jornada')) : '🔓 ' + esc(T('Ver todos os capítulos'))) + '</button><small>' + esc(T('Para professores e famílias: abre qualquer capítulo, fora da ordem.')) + '</small></div></div>';
        /* animação: o explorador anda pelo caminho até o capítulo atual */
        var ro = el.querySelector('.jn-trilha'), exg = el.querySelector('.jn-ex');
        var centrar = function (i) { if (ro) ro.scrollLeft = pos(Math.min(i, DE - 1))[0] - ro.clientWidth / 2; };
        centrar(de);
        if (de !== a && exg) setTimeout(function () {
          if (parado) return;
          exg.style.transform = 'translate(' + exg.dataset.para.split(',').map(function (n) { return n + 'px'; }).join(',') + ')';
          if (ro && ro.scrollTo) ro.scrollTo({ left: pos(Math.min(a, DE - 1))[0] - ro.clientWidth / 2, behavior: BD.guarda.ler('calmo', false) ? 'auto' : 'smooth' });
          c.som('pessoa'); if (c.voz && c.voz.confete) c.voz.confete(50);
        }, 450);
        var chegou = a >= DE && !estado.fim;
        CAPS.forEach(function (x) { if (feito(x) && estado.vistos.indexOf(x.id) < 0) estado.vistos.push(x.id); });
        estado.ja = true;
        guardar();
        /* cada capítulo feito vale uma marca (para as conquistas), o personagem no álbum e o carimbo no passaporte */
        CAPS.forEach(function (x) { if (!feito(x)) return; P.marcar('jornada-' + x.id); if (x.pers) P.personagem(x.pers); if (x.lugar) P.lugar(x.lugar); if (x.id === 'dorcas-cornelio') { P.personagem('cornelio'); P.lugar('Cesareia'); } if (x.id === 'simeao-ana') P.personagem('ana-profetisa'); if (x.id === 'zacarias') P.personagem('joao-batista'); if (x.id === 'centuriao') { P.personagem('viuva-naim'); P.lugar('Cafarnaum'); } });
        if (a >= DE && !(P.jogo('jornada') || {}).vezes) P.concluir('jornada', { estrelas: 3 });
        if (chegou && !parado) setTimeout(function () { if (parado) return; c.som('pessoa'); if (c.voz && c.voz.confete) c.voz.confete(140); }, 700);
      }
      /* os selos viram imagens pequenas: com dezenas de emojis em texto, o navegador trava ao gerar a impressão */
      function selo(ic) {
        try {
          var cv = document.createElement('canvas'), x = cv.getContext('2d'); cv.width = cv.height = 72;
          x.font = '54px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ic, 36, 39);
          return '<img src="' + cv.toDataURL('image/png') + '" alt="">';
        } catch (e) { return ''; }
      }
      var VERSO = 'Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.';
      /* tela final: João 3:16, os selos, o certificado, o álbum e o passaporte */
      function fimDaJornada() {
        return '<div class="jn-fim"><h3>🎉 ' + esc(T('Parabéns! Você chegou ao fim da Jornada.')) + '</h3>' +
          '<p class="jn-verso">“' + esc(T(VERSO)) + '” <b>' + esc(c.ref('João 3:16')) + '</b></p>' +
          '<p>' + esc(T('Do jardim do Éden até a cidade santa, a Bíblia conta uma história só: Deus ama você e mandou Jesus para salvar. Agora é a sua vez de contar essa boa notícia!')) + '</p>' +
          '<ul class="jn-selos" aria-label="' + esc(T('Os selos da Jornada')) + '">' + CAPS.map(function (cap) { return '<li title="' + esc(T(cap.t)) + '"><span aria-hidden="true">' + cap.ic + '</span><small>' + esc(T(cap.t)) + '</small></li>'; }).join('') + '</ul>' +
          '<div class="btns"><button class="btn sol" type="button" data-jn-cert>🎓 ' + esc(T('Certificado da Jornada')) + '</button>' +
          '<a class="btn clara" href="#album">📗 ' + esc(T('Ver o álbum de personagens')) + '</a><a class="btn clara" href="#mapa">🗺️ ' + esc(T('Ver o passaporte')) + '</a></div></div>';
      }

      /* ---------- certificado: o nome é digitado só para imprimir (não é guardado) ---------- */
      function htmlCert(nome) {
        var lang = window.I18N ? I18N.html() : 'pt-BR';
        return '<div class="pf-cert jn-cert"><div class="pf-cert-in">' +
          '<p class="pf-cert-igreja">' + esc(T('A Bíblia em Desenhos')) + '</p><h1>' + esc(T('Certificado')) + '</h1>' +
          '<p class="pf-cert-motivo">' + esc(T('A Grande Jornada Bíblica')) + '</p><p>' + esc(T('Certificamos que')) + '</p>' +
          '<p class="pf-cert-nome" data-sem-traducao>' + esc(nome || '________________________') + '</p>' +
          '<p>' + esc(T('viajou por toda a Bíblia, de Gênesis a Apocalipse, e completou os {n} capítulos da Grande Jornada Bíblica.', { n: DE })) + '</p>' +
          '<p class="jn-cert-selos" aria-hidden="true">' + CAPS.map(function (x) { return selo(x.ic); }).join(' ') + '</p>' +
          '<blockquote>“' + esc(T(VERSO)) + '” <cite>' + esc(c.ref('João 3:16')) + '</cite></blockquote>' +
          '<div class="pf-cert-ass"><span>' + esc(new Date().toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' })) + '</span><span class="pf-ass"><i></i>' + esc(T('Assinatura')) + '</span></div>' +
          '<span class="jn-cert-ex" aria-hidden="true">' + Explorador.svg(null, {}) + '</span></div></div>';
      }
      function imprimir(html) {
        var box = document.getElementById('pf-impressao');
        if (!box) { box = document.createElement('div'); box.id = 'pf-impressao'; document.body.appendChild(box); }
        box.innerHTML = html;
        var st = document.getElementById('pf-pagina');
        if (!st) { st = document.createElement('style'); st.id = 'pf-pagina'; document.head.appendChild(st); }
        st.textContent = '@page{size:A4 landscape;margin:8mm}';
        document.documentElement.classList.add('pf-imprimindo');
        var fim = function () { document.documentElement.classList.remove('pf-imprimindo'); st.textContent = ''; box.innerHTML = ''; window.removeEventListener('afterprint', fim); };
        window.addEventListener('afterprint', fim);
        setTimeout(function () { window.print(); }, 60);
      }
      function certificado() {
        el.innerHTML = '<div class="jn"><div class="btns"><button class="btn clara" type="button" data-jn-inicio>← ' + esc(T('Caminho da Jornada')) + '</button></div>' +
          '<h3 class="jn-tit">🎓 ' + esc(T('Certificado da Jornada')) + '</h3>' +
          '<p>' + esc(T('Escreva o nome que vai no certificado. O nome serve só para imprimir: não fica guardado no aparelho e não é enviado para lugar nenhum.')) + '</p>' +
          '<div class="pf-grupo"><label class="pf-leg" for="jn-nome">' + esc(T('Nome')) + '</label><input class="pf-input" id="jn-nome" maxlength="40" autocomplete="off" spellcheck="false"></div>' +
          '<div class="btns"><button class="btn sol" type="button" data-jn-imprimir>🖨️ ' + esc(T('Imprimir o certificado')) + '</button></div>' +
          '<p class="pf-leg">' + esc(T('Como vai ficar')) + '</p><div class="pf-previa pf-previa-cert jn-cert-previa">' + htmlCert('') + '</div></div>';
        var campo = el.querySelector('#jn-nome'), previa = el.querySelector('.jn-cert-previa');
        campo.oninput = function () { previa.innerHTML = htmlCert(campo.value.trim()); };
        var t = el.querySelector('.jn-tit'); t.tabIndex = -1; t.focus({ preventScroll: true }); el.scrollIntoView({ block: 'start' });
        acoes.imprimir = function () { imprimir(htmlCert(campo.value.trim())); };
      }

      /* ---------- abertura de um capítulo ---------- */
      function capitulo(i) {
        var cap = CAPS[i], f = feito(cap), cena = cenaPor(cap.cena || (cap.cenas || [])[0]);
        /* sem cena na história: usa a capa do jogo (o arquivo das capas pode ainda não ter chegado) */
        var daCapa = function () { var f = window.CAPAS && CAPAS[cap.jogos[0]]; return f ? f() : ''; };
        if (!cena && cap.jogos) {
          cena = { s: daCapa(), t: T(cap.t) };
          if (!cena.s) BD.script('js/nucleo/capas.js').then(function () { var q = el.querySelector('[data-jn-capa="' + cap.id + '"]'); if (q) q.innerHTML = D.cena(daCapa(), esc(T(cap.t))); }, function () { });
        }
        el.innerHTML = '<div class="jn"><div class="btns"><button class="btn clara" type="button" data-jn-inicio>← ' + esc(T('Caminho da Jornada')) + '</button></div>' +
          '<p class="jn-sobre">' + esc(T('Capítulo {n} de {t}', { n: i + 1, t: DE })) + (f ? ' · ✓ ' + esc(T('Concluído')) : '') + '</p><h3 class="jn-tit">' + cap.ic + ' ' + esc(T(cap.t)) + '</h3>' +
          (cena ? '<div class="jn-cena" data-jn-capa="' + cap.id + '">' + D.cena(cena.s, esc(cena.t)) + '</div>' : '') +
          '<p class="jn-intro">' + esc(T(cap.x)) + '</p>' +
          '<div class="jn-acoes">' + c.biblia(cap.ref) + (cap.lugar ? '<span class="chip jn-lugar">📍 ' + esc(T(cap.lugar)) + '</span>' : '') + '</div>' +
          '<div class="btns">' + (cap.cenas ? '<button class="btn ' + (cap.jogos ? 'clara' : 'azul') + '" type="button" data-jn-historia="' + i + '">📖 ' + esc(T(f ? 'Ver a história de novo' : 'Começar a história')) + '</button>' : '') + (cap.jogos ? cap.jogos.map(function (id) {
            var j = P.jogo(id), ok = j && j.vezes > 0;
            return '<a class="btn ' + (ok ? 'clara' : 'azul') + '" href="#' + id + '" data-jn-jogo="' + cap.jogos.join(',') + '">' + (ok ? '✓ ' : '▶ ') + esc(T(ok ? 'Jogar de novo: {j}' : 'Jogar: {j}', { j: nomeJogo(id) })) + '</a>';
          }).join('') : '') + '</div>' +
          (cap.jogos && cap.cenas ? '<p class="pequeno">' + esc(T('Ganhe o selo deste capítulo com a história e as perguntas ou com o jogo completo.')) + '</p>' : cap.jogos ? '<p class="pequeno">' + esc(T(cap.jogos.length > 1 ? 'Termine os dois jogos para ganhar o selo deste capítulo. Depois, volte à Jornada pelo botão lá em cima.' : 'Termine o jogo para ganhar o selo deste capítulo. Depois, volte à Jornada pelo botão lá em cima.')) + '</p>' : '') + '</div>';
        var t = el.querySelector('.jn-tit'); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); }
        el.scrollIntoView({ block: 'start' });
      }

      /* ---------- capítulo curto: cenas da história e 3 perguntas ---------- */
      function historia(i) {
        var cap = CAPS[i], cenas = cap.cenas.map(cenaPor).filter(Boolean), passo = 0, erros = 0;
        var pequenos = c.idade() === 'pequenos';
        function texto(s) { return pequenos && window.HISTORIA_PEQUENOS && HISTORIA_PEQUENOS[s.t] ? HISTORIA_PEQUENOS[s.t] : s.x; }
        function mostrarCena() {
          var s = cenas[passo];
          el.innerHTML = '<div class="jn"><div class="btns"><button class="btn clara" type="button" data-jn-abrir="' + i + '">← ' + esc(T(cap.t)) + '</button></div>' +
            '<p class="jn-sobre">' + esc(T('Parte {n} de {t}', { n: passo + 1, t: cenas.length + 1 })) + ' · ' + esc(s.r) + '</p><h3 class="jn-tit">' + esc(s.t) + '</h3>' +
            '<div class="jn-cena">' + D.cena(s.s, esc(s.t)) + '</div><p class="jn-texto">' + esc(texto(s)) + '</p>' +
            '<div class="btns">' + (c.voz && c.voz.temVoz && c.voz.temVoz() ? '<button class="btn clara" type="button" data-jn-ouvir>🔊 ' + esc(T('Ouvir')) + '</button>' : '') +
            '<button class="btn azul" type="button" data-jn-proxima>' + esc(T('Continuar')) + ' →</button></div></div>';
          var t = el.querySelector('.jn-tit'); t.tabIndex = -1; t.focus({ preventScroll: true }); el.scrollIntoView({ block: 'start' });
        }
        var qi = 0;
        function pergunta() {
          var q = cap.q[qi], ops = c.embaralhar(q.slice(1));
          el.innerHTML = '<div class="jn"><p class="jn-sobre">' + esc(T('Parte {n} de {t}', { n: cenas.length + 1, t: cenas.length + 1 })) + ' · ' + esc(T('Pergunta {n} de {t}', { n: qi + 1, t: cap.q.length })) + '</p>' +
            '<h3 class="jn-tit">' + esc(T(q[0])) + '</h3><div class="jn-ops">' + ops.map(function (o) { return '<button class="btn clara" type="button" data-jn-resp="' + (o === q[1] ? 1 : 0) + '">' + esc(T(o)) + '</button>'; }).join('') + '</div><p class="jn-retorno" role="status"></p></div>';
          var t = el.querySelector('.jn-tit'); t.tabIndex = -1; t.focus({ preventScroll: true });
        }
        function fim() {
          var primeira = !feito(cap);
          if (window.Progresso) { P.marcar('jornada-' + cap.id); if (cap.lugar) P.lugar(cap.lugar); if (cap.pers) P.personagem(cap.pers); }
          var est = Math.max(1, 3 - erros);
          el.innerHTML = '<div class="jn jn-final"><span class="jn-medalha" aria-hidden="true">🏅</span><h3 class="jn-tit">' + esc(T('Selo conquistado: {c}', { c: T(cap.t) })) + '</h3>' +
            '<p class="jn-estrelas" aria-label="' + esc(T('{n} de 3 estrelas', { n: est })) + '">' + '⭐'.repeat(est) + '<span class="apagada">' + '⭐'.repeat(3 - est) + '</span></p>' +
            '<p>' + esc(T(erros ? 'Muito bem! Você terminou o capítulo.' : 'Perfeito! Você acertou tudo de primeira.')) + '</p>' +
            '<div class="btns"><button class="btn azul" type="button" data-jn-inicio>🧭 ' + esc(T('Continuar a Jornada')) + '</button></div></div>';
          c.som('pessoa'); if (primeira && c.voz && c.voz.confete) c.voz.confete(70);
          var t = el.querySelector('.jn-tit'); t.tabIndex = -1; t.focus({ preventScroll: true }); el.scrollIntoView({ block: 'start' });
        }
        acoes.ouvir = function () { if (c.voz.falando && c.voz.falando()) c.voz.parar(); else c.voz.narrar([cenas[passo].t, texto(cenas[passo])]); };
        acoes.proxima = function () { c.voz.parar && c.voz.parar(); passo++; if (passo < cenas.length) mostrarCena(); else pergunta(); };
        acoes.resp = function (b) {
          var ret = el.querySelector('.jn-retorno');
          if (b.dataset.jnResp === '1') {
            b.classList.add('certa'); el.querySelectorAll('[data-jn-resp]').forEach(function (x) { x.disabled = true; });
            ret.textContent = T('Isso mesmo!'); c.som('pomba');
            setTimeout(function () { if (parado || !c.vivo()) return; qi++; if (qi < cap.q.length) pergunta(); else fim(); }, 1100);
          } else { b.classList.add('errada'); b.disabled = true; erros++; ret.textContent = T('Quase! Tente de novo.'); }
        };
        mostrarCena();
      }

      var acoes = {};
      el.onclick = function (e) {
        var est = e.target.closest('.jn-est'); if (est && aberto(+est.dataset.cap)) { capitulo(+est.dataset.cap); return; }
        var b = e.target.closest('button, a'); if (!b || !el.contains(b)) return;
        if (b.dataset.jnAbrir != null) { var i = +b.dataset.jnAbrir; if (aberto(i)) capitulo(i); return; }
        if (b.hasAttribute('data-jn-inicio')) { inicio(); el.scrollIntoView({ block: 'start' }); return; }
        if (b.hasAttribute('data-jn-todos')) { todos = !todos; g.por('jornada-todos', todos); inicio(); var x = el.querySelector('[data-jn-todos]'); if (x) x.focus(); return; }
        if (b.dataset.jnJogo) { try { sessionStorage.setItem('bd-jornada', b.dataset.jnJogo); } catch (x) { } return; }
        if (b.dataset.jnHistoria != null) { historia(+b.dataset.jnHistoria); return; }
        if (b.hasAttribute('data-jn-cert')) { certificado(); return; }
        if (b.hasAttribute('data-jn-imprimir') && acoes.imprimir) { acoes.imprimir(); return; }
        if (b.hasAttribute('data-jn-ouvir') && acoes.ouvir) acoes.ouvir();
        if (b.hasAttribute('data-jn-proxima') && acoes.proxima) acoes.proxima();
        if (b.dataset.jnResp != null && acoes.resp) acoes.resp(b);
      };
      el.querySelector && inicio();
      this._parar = function () { parado = true; var box = document.getElementById('pf-impressao'); if (box && !document.documentElement.classList.contains('pf-imprimindo')) box.innerHTML = ''; };
    },
    parar: function () { if (this._parar) this._parar(); }
  });
})();
