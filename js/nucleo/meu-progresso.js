/* Núcleo: a página "Meu progresso" (nível, conquistas, passaporte, álbum, histórico, ajustes e dados).
   Carregada só quando a pessoa abre atividades#meu-progresso. */
/* passaporte: lugares que as aventuras carimbam (os que ainda não têm jogo aparecem como "em breve") */
var LUGARES = [
  ['Belém', 'Lucas 2:4'], ['Nazaré', 'Lucas 2:51'], ['Rio Jordão', 'Mateus 3:13'], ['Mar da Galileia', 'Lucas 5:1'],
  ['O monte', 'João 6:3'], ['Jerusalém', 'Mateus 21:10'],
  ['Monte Ararate', 'Gênesis 8:4'], ['Vale de Elá', '1 Samuel 17:2'], ['Nínive', 'Jonas 3:3'],
  ['Egito', 'Gênesis 41:41'], ['Monte Sinai', 'Êxodo 19:2'], ['Atenas', 'Atos 17:22'], ['Roma', 'Atos 28:16'], ['Jericó', 'Josué 6:20'], ['Babilônia', 'Daniel 6:22'],
  ['Harã', 'Gênesis 12:4'], ['Monte Carmelo', '1 Reis 18:38'], ['Susã', 'Ester 4:16'], ['Siló', '1 Samuel 3:3'], ['Fonte de Harode', 'Juízes 7:1'],
  ['Betel', 'Gênesis 28:19'], ['Gaza', 'Atos 8:26'],
  ['Monte Tabor', 'Juízes 4:6'], ['Sicar', 'João 4:5'], ['Betânia', 'João 11:1'], ['Emaús', 'Lucas 24:13'],
  ['Babel', 'Gênesis 11:9'], ['Caná', 'João 2:1'], ['Cafarnaum', 'Marcos 2:1'], ['Filipos', 'Atos 16:25'],
  ['Siquém', '1 Reis 12:1'], ['Jope', 'Atos 9:36'], ['Cesareia', 'Atos 10:1'],
  ['Hebrom', 'Números 13:22'], ['Samaria', 'Lucas 17:11'],
  ['Berseba', 'Gênesis 21:14'], ['Suném', '2 Reis 4:8'],
  ['Dotã', '2 Reis 6:13'], ['Naim', 'Lucas 7:11'],
  ['Colossos', 'Colossenses 1:2'],
  ['Refidim', 'Êxodo 17:8'], ['Antioquia', 'Atos 11:26'], ['Listra', 'Atos 16:1'], ['Éfeso', 'Atos 18:24']
];

/* fichas do álbum de personagens (a ordem e os nomes estão em ALBUM, no catalogo.js): desenho, resumo, acontecimentos, referências e o que aprendemos */
var FICHAS = [
  { id: 'adao-eva', nome: 'Adão e Eva', p: { c: '#a0784a', k: 1, h: 1, d: true }, p2: { c: '#b98a5a', m: 1, k: 1, h: 1, f: true }, resumo: 'O primeiro homem e a primeira mulher. Deus os criou à sua imagem e os colocou no jardim do Éden.',
    fatos: ['Deus formou o homem do pó da terra e soprou nele o fôlego de vida', 'Adão deu nome a todos os animais', 'Desobedeceram a Deus, mas Deus prometeu que um dia venceria o mal'], refs: 'Gênesis 1:27 · Gênesis 2:7–20 · Gênesis 3:15',
    ensino: 'Deus nos criou com amor e, mesmo quando erramos, tem um plano para nos salvar.' },
  { id: 'abraao', nome: 'Abraão', p: { c: '#8a6a4a', b: '#c9a46a', k: 1, h: 3, d: true, u: '#e8dcc0' }, resumo: 'Homem de fé que deixou a sua terra quando Deus o chamou. Deus prometeu que a sua família seria tão numerosa como as estrelas.',
    fatos: ['Saiu de Harã sem saber para onde ia', 'Olhou as estrelas e creu na promessa de Deus', 'Já bem velho, recebeu o filho Isaque'], refs: 'Gênesis 12–22 · Hebreus 11:8',
    ensino: 'Confiar em Deus e obedecer, mesmo sem ver o caminho todo.' },
  { id: 'josue', nome: 'Josué', p: { c: '#6a7a5a', b: '#c94f4f', k: 1, h: 1, d: true }, resumo: 'Ajudante de Moisés que depois guiou o povo de Israel na entrada da terra prometida.',
    fatos: ['Foi um dos espias que confiaram em Deus', 'Atravessou o rio Jordão com o povo', 'Viu as muralhas de Jericó caírem'], refs: 'Números 14:6–9 · Josué 1–6',
    ensino: 'Ser forte e corajoso, porque Deus está conosco por onde formos.' },
  { id: 'elias', nome: 'Elias', p: { c: '#7a5a3a', b: '#4a3a2a', k: 1, h: 1, d: true }, resumo: 'Profeta corajoso que chamou o povo de volta para o Deus verdadeiro.',
    fatos: ['Foi alimentado por corvos junto ao riacho', 'Orou, e Deus mandou fogo do céu no monte Carmelo', 'Foi levado ao céu num redemoinho'], refs: '1 Reis 17–18 · 2 Reis 2:11',
    ensino: 'Só o Senhor é Deus, e ele ouve a oração de quem confia nele.' },
  { id: 'daniel', nome: 'Daniel', p: { c: '#3a6aa0', b: '#ffc83a', k: 1, h: 0 }, resumo: 'Jovem levado para a Babilônia que continuou fiel a Deus, mesmo longe de casa.',
    fatos: ['Não quis comer a comida do rei para não desobedecer a Deus', 'Explicou os sonhos do rei Nabucodonosor', 'Orava três vezes por dia e foi salvo da cova dos leões'], refs: 'Daniel 1–6',
    ensino: 'Ser fiel a Deus em todo lugar, mesmo quando ninguém mais é.' },
  { id: 'ester', nome: 'Ester', p: { c: '#9a4ab0', b: '#ffc83a', m: 1, k: 1, h: 0, r: 1 }, resumo: 'Jovem judia que se tornou rainha da Pérsia e arriscou a vida para salvar o seu povo.',
    fatos: ['Foi criada pelo primo Mardoqueu', 'Jejuou e pediu que o povo jejuasse', 'Falou com o rei e salvou os judeus'], refs: 'Ester 2–8',
    ensino: 'Deus nos coloca no lugar certo, na hora certa, para fazer o bem.' },
  { id: 'rute', nome: 'Rute', p: { c: '#c9774a', m: 1, v: '#e9d8b4', k: 2, h: 1 }, resumo: 'Moabita que não abandonou a sogra Noemi e escolheu o Deus de Israel. Foi bisavó do rei Davi.',
    fatos: ['Disse a Noemi: o seu Deus será o meu Deus', 'Recolheu espigas no campo de Boaz em Belém', 'Casou-se com Boaz e foi mãe de Obede, avô de Davi'], refs: 'Rute 1–4 · Mateus 1:5',
    ensino: 'Ser fiel e bondoso com a família, e confiar no cuidado de Deus.' },
  { id: 'neemias', nome: 'Neemias', p: { c: '#2f6f6a', b: '#d9b13b', k: 1, h: 1, d: true, u: '#efe3c8' }, resumo: 'Copeiro do rei da Pérsia que voltou a Jerusalém para reconstruir a muralha da cidade.',
    fatos: ['Orou antes de falar com o rei', 'Organizou o povo para reconstruir a muralha', 'A obra ficou pronta em 52 dias, com a ajuda de Deus'], refs: 'Neemias 1–8',
    ensino: 'Orar e trabalhar juntos, sem desistir quando aparecem dificuldades.' },
  { id: 'pastores', nome: 'Os pastores', p: { c: '#a08a6a', b: 1 }, resumo: 'Homens simples que cuidavam das ovelhas no campo, perto de Belém, na noite em que Jesus nasceu.',
    fatos: ['Um anjo lhes anunciou o nascimento do Salvador', 'Ouviram muitos anjos louvando a Deus', 'Foram depressa e contaram a todos o que viram'], refs: 'Lucas 2:8–20',
    ensino: 'Deus anuncia a boa notícia também aos humildes, e quem encontra Jesus conta aos outros.' },
  { id: 'magos', nome: 'Os magos', p: { c: '#7a3a8a', b: 1 }, resumo: 'Sábios que vieram do Oriente seguindo uma estrela para adorar o rei que tinha nascido.',
    fatos: ['Viram a estrela e fizeram uma longa viagem', 'Adoraram o menino e lhe deram ouro, incenso e mirra', 'Avisados em sonho, voltaram por outro caminho'], refs: 'Mateus 2:1–12',
    ensino: 'Jesus é o Rei de todos os povos, e vale a pena procurá-lo e adorá-lo.' },
  { id: 'jose', nome: 'José de Nazaré', p: { c: '#c98a52', b: 1 }, resumo: 'Carpinteiro de Nazaré, marido de Maria. Cuidou de Jesus desde o nascimento.',
    fatos: ['Obedeceu ao anjo e recebeu Maria como esposa', 'Levou a família para Belém e depois para o Egito', 'Ensinou a Jesus o trabalho de carpinteiro'], refs: 'Mateus 1:20–24 · Lucas 2:4 · Mateus 13:55',
    ensino: 'Obedecer a Deus mesmo quando não entendemos tudo.' },
  { id: 'joao-batista', nome: 'João Batista', p: { c: '#8a6a4a', b: 1 }, resumo: 'Profeta que preparou o caminho para Jesus, pregando no deserto e batizando no rio Jordão.',
    fatos: ['Chamou o povo ao arrependimento', 'Batizou Jesus no rio Jordão', 'Disse: Eis o Cordeiro de Deus'], refs: 'Mateus 3:1–17 · João 1:29',
    ensino: 'Apontar para Jesus, e não para nós mesmos.' },
  { id: 'pedro', nome: 'Pedro', p: { c: '#4f7a9a', b: 1 }, resumo: 'Pescador da Galileia chamado por Jesus para ser pescador de gente. Tornou-se um dos líderes da igreja.',
    fatos: ['Deixou as redes para seguir Jesus', 'Andou sobre as águas', 'Pregou no dia de Pentecostes'], refs: 'Lucas 5:1–11 · Mateus 14:29 · Atos 2:14',
    ensino: 'Jesus perdoa e dá uma nova chance a quem volta para ele.' },
  { id: 'doze', nome: 'Os doze apóstolos', p: { c: '#5a7a9a', b: '#a0702c', k: 1, h: 2, d: true }, p2: { c: '#c94f4f', k: 2, h: 1, d: true, f: true }, resumo: 'Os doze homens que Jesus escolheu para andar com ele, aprender e depois levar a boa notícia ao mundo.',
    fatos: ['Jesus orou a noite toda antes de escolhê-los', 'Eram pescadores, um cobrador de impostos e gente simples', 'Matias ficou no lugar de Judas'], refs: 'Marcos 3:13-19 · Lucas 6:12-16 · Atos 1:26',
    ensino: 'Jesus chama pessoas comuns para segui-lo e anunciar o seu amor.' },
  { id: 'menino', nome: 'O menino do lanche', p: { c: '#f4c66a', k: 1 }, resumo: 'Um menino que tinha cinco pães e dois peixes e os entregou a Jesus.',
    fatos: ['Entregou o pouco que tinha', 'Jesus multiplicou o lanche', 'Mais de cinco mil pessoas comeram'], refs: 'João 6:9–13',
    ensino: 'Nas mãos de Jesus, o pouco se torna muito.' },
  { id: 'maria-madalena', nome: 'Maria Madalena', p: { c: '#9fc7e0', m: 1 }, resumo: 'Seguidora de Jesus que esteve junto à cruz e foi a primeira a vê-lo ressuscitado.',
    fatos: ['Seguiu Jesus e o ajudou', 'Ficou perto da cruz', 'Encontrou o túmulo vazio e anunciou: Vi o Senhor!'], refs: 'Lucas 8:2 · João 20:1–18',
    ensino: 'Contar a boa notícia de que Jesus está vivo.' },
  { id: 'noe', nome: 'Noé', p: { c: '#8a6a4a', b: 1 }, resumo: 'Homem justo que obedeceu a Deus: construiu a arca e salvou a família e os animais do dilúvio.',
    fatos: ['Construiu a arca como Deus mandou', 'Levou para a arca um casal de cada animal', 'Viu o arco-íris, sinal da promessa de Deus'], refs: 'Gênesis 6:9–9:17',
    ensino: 'Obedecer a Deus, mesmo quando os outros não entendem.' },
  { id: 'davi', nome: 'Davi', p: { c: '#d9b56a', b: '#8a5a32', h: '#b5562a', k: 1 }, resumo: 'Jovem pastor de Belém, escolhido por Deus para ser rei. Venceu o gigante Golias confiando no Senhor.',
    fatos: ['Livrou as ovelhas do leão e do urso', 'Foi ungido rei pelo profeta Samuel', 'Venceu Golias com uma funda e uma pedra'], refs: '1 Samuel 16–17',
    ensino: 'Com Deus, não precisamos ter medo dos gigantes.' },
  { id: 'jonas', nome: 'Jonas', p: { c: '#6c8fb3', b: '#5a3a1a', k: 1 }, resumo: 'Profeta que fugiu de Deus, passou três dias dentro de um grande peixe e depois levou a mensagem de Deus a Nínive.',
    fatos: ['Fugiu num navio para Társis', 'Orou dentro do grande peixe', 'Pregou em Nínive, e a cidade se arrependeu'], refs: 'Jonas 1–4',
    ensino: 'Deus é misericordioso e ama todas as pessoas.' },
  { id: 'jose-egito', nome: 'José do Egito', p: { c: '#7f6bb0', b: '#ffc83a', k: 1 }, resumo: 'Filho de Jacó, vendido pelos irmãos como escravo. Deus estava com ele, e José se tornou governador do Egito.',
    fatos: ['Recebeu de Jacó uma túnica longa e enfeitada', 'Explicou os sonhos do faraó e encheu os celeiros', 'Perdoou os irmãos e salvou a família da fome'], refs: 'Gênesis 37–50',
    ensino: 'Deus pode transformar o mal em bem, e o perdão restaura a família.' },
  { id: 'moises', nome: 'Moisés', p: { c: '#8a6a4a', b: '#c94f4f', k: 1, h: 3, d: true }, resumo: 'Salvo das águas quando bebê, foi chamado por Deus na sarça ardente para tirar o povo de Israel do Egito.',
    fatos: ['Falou com Deus na sarça que ardia sem se queimar', 'Estendeu a mão, e o mar se abriu', 'Recebeu os dez mandamentos no monte Sinai'], refs: 'Êxodo 2–40',
    ensino: 'Deus guia o seu povo e cuida dele em cada passo.' },
  { id: 'paulo', nome: 'Paulo', p: { c: '#5e7a6a', b: '#c9a46a', k: 1, h: 0, d: true }, resumo: 'Antes se chamava Saulo e perseguia os cristãos. Encontrou Jesus no caminho de Damasco e se tornou o grande missionário da igreja.',
    fatos: ['Viu uma luz do céu e ouviu a voz de Jesus', 'Navegou pelo mar levando o evangelho a muitas cidades', 'Escreveu cartas às igrejas e chegou a Roma'], refs: 'Atos 9–28',
    ensino: 'Jesus muda a vida de quem o encontra, e o evangelho é para todos os povos.' },
  { id: 'jesus', nome: 'Jesus', jesus: true, resumo: 'O Filho de Deus, que nasceu em Belém, ensinou, curou, morreu na cruz por nós e ressuscitou.',
    fatos: ['Nasceu em Belém', 'Foi batizado no rio Jordão', 'Morreu na cruz e ressuscitou ao terceiro dia'], refs: 'Lucas 2:7 · Mateus 3:16 · Mateus 28:6',
    ensino: 'Deus amou o mundo de tal maneira que deu o seu Filho.' },
  { id: 'gideao', nome: 'Gideão', p: { c: '#8a6a3a', b: '#c94f4f', k: 1, h: 3, d: true }, resumo: 'Homem que se achava o menor da família, mas Deus o chamou de homem valente e livrou Israel dos midianitas.',
    fatos: ['Malhava o trigo escondido no lagar quando o anjo apareceu', 'Pediu a Deus o sinal da lã molhada e da lã seca', 'Venceu com trezentos homens, trombetas, jarros e tochas'], refs: 'Juízes 6–7',
    ensino: 'Deus usa quem confia nele, mesmo quando a pessoa se acha pequena.' },
  { id: 'samuel', nome: 'Samuel', p: { c: '#f2ead6', b: '#3a6aa0', k: 1, h: 1 }, resumo: 'Filho da oração de Ana. Cresceu servindo na casa do Senhor e se tornou profeta de Israel.',
    fatos: ['Ana pediu um filho a Deus e o entregou para servir ao Senhor', 'Quando menino, ouviu Deus chamar o seu nome de noite', 'Respondeu: “Fala, porque o teu servo ouve”'], refs: '1 Samuel 1–3',
    ensino: 'Desde pequenos podemos ouvir a voz de Deus e obedecer.' },
  { id: 'zaqueu', nome: 'Zaqueu', p: { c: '#2f8a7a', b: '#d9b13b', k: 1, h: 0, d: true, u: '#e8dcc0' }, resumo: 'Chefe dos cobradores de impostos de Jericó. Era rico e baixo, e a sua vida mudou quando encontrou Jesus.',
    fatos: ['Subiu num sicômoro para ver Jesus passar', 'Jesus o chamou pelo nome e foi à sua casa', 'Deu metade dos bens aos pobres e devolveu quatro vezes mais'], refs: 'Lucas 19:1-10',
    ensino: 'Jesus veio buscar e salvar quem estava perdido, e quem o encontra muda de vida.' },
  { id: 'jaco', nome: 'Jacó', p: { c: '#6b8a5a', b: '#c9a46a', k: 1, h: 1, d: true, u: '#e8dcc0' }, resumo: 'Filho de Isaque e irmão gêmeo de Esaú. Deus mudou o seu nome para Israel, e dos seus doze filhos veio o povo de Israel.',
    fatos: ['Sonhou em Betel com uma escada que ia até o céu', 'Trabalhou para o tio Labão, em Harã', 'Fez as pazes com Esaú, que correu para abraçá-lo'], refs: 'Gênesis 25–33 · Gênesis 35:10',
    ensino: 'Deus não desiste de nós: ele nos acompanha, nos corrige e cumpre as suas promessas.' },
  { id: 'salomao', nome: 'Salomão', p: { c: '#3a4fa0', b: '#d9b13b', k: 1, h: 1, d: true, r: 1 }, resumo: 'Filho de Davi e rei de Israel. Pediu a Deus um coração sábio e construiu o templo de Jerusalém.',
    fatos: ['Pediu sabedoria, e não riquezas', 'Descobriu quem era a mãe verdadeira do bebê', 'Construiu o templo do Senhor em Jerusalém'], refs: '1 Reis 3 · 1 Reis 6 · 1 Reis 10',
    ensino: 'A sabedoria vem de Deus, e ele a dá a quem pede.' },
  { id: 'naama', nome: 'Naamã', p: { c: '#8a3a2a', b: '#d9b13b', k: 2, h: 0, d: true, u: '#c9a24a' }, resumo: 'Comandante do exército da Síria, curado da lepra quando obedeceu à palavra de Deus dita por Eliseu.',
    fatos: ['Ouviu falar do profeta por uma menina de Israel', 'Mergulhou sete vezes no rio Jordão', 'Voltou para agradecer e reconheceu o Deus verdadeiro'], refs: '2 Reis 5 · Lucas 4:27',
    ensino: 'Deus pede um coração humilde, que confia e obedece.' },
  { id: 'filipe', nome: 'Filipe', p: { c: '#3a7a8a', b: '#c9a46a', k: 1, h: 0, d: true }, resumo: 'Um dos sete homens escolhidos para servir a igreja de Jerusalém. É chamado de Filipe, o evangelista (não é o apóstolo de mesmo nome).',
    fatos: ['Anunciou Jesus na Samaria', 'Explicou Isaías a um homem da Etiópia e o batizou', 'Tinha quatro filhas que profetizavam'], refs: 'Atos 6:5 · Atos 8 · Atos 21:8-9',
    ensino: 'Quando Deus nos manda falar com alguém, vale a pena ir, mesmo que seja por uma só pessoa.' },
  { id: 'debora', nome: 'Débora', p: { c: '#8a4a6a', b: '#d9b13b', m: 1, v: '#efe0bc', k: 1, h: 1 }, resumo: 'Profetisa e juíza de Israel. O povo ia até ela, debaixo de uma palmeira, para resolver os seus problemas.',
    fatos: ['Levou a Baraque a mensagem de Deus', 'Foi com ele quando Baraque não quis ir sozinho', 'Cantou louvores a Deus depois da vitória'], refs: 'Juízes 4–5',
    ensino: 'Deus chama homens e mulheres, e quem ouve a voz dele encoraja os outros.' },
  { id: 'jonatas', nome: 'Jônatas', p: { c: '#3f6b57', b: '#d9b13b', k: 1, h: 0, d: true }, resumo: 'Filho do rei Saul e o melhor amigo de Davi. Ficou feliz com o que Deus fazia na vida do amigo, sem inveja.',
    fatos: ['Deu a Davi o seu manto, a espada, o arco e o cinto', 'Avisou Davi do perigo com o sinal das flechas', 'Fez com Davi uma aliança diante do Senhor'], refs: '1 Samuel 18:1-4 · 1 Samuel 20 · 2 Samuel 9',
    ensino: 'O amigo de verdade é leal e quer o bem do outro.' },
  { id: 'eliseu', nome: 'Eliseu', p: { c: '#7a6a4a', b: '#4a3a2a', k: 1, h: 3, d: true }, resumo: 'Profeta que seguiu Elias e continuou o trabalho dele em Israel. Por meio dele, Deus ajudou muita gente.',
    fatos: ['Arava a terra com bois quando Elias o chamou', 'Ajudou uma viúva: Deus multiplicou o azeite dela', 'Mandou Naamã mergulhar sete vezes no rio Jordão'], refs: '1 Reis 19:19-21 · 2 Reis 2–5',
    ensino: 'Deus se importa com o problema de cada pessoa, em casa e no palácio.' },
  { id: 'samaritana', nome: 'A mulher samaritana', p: { c: '#d98a3a', b: '#8a3a4a', m: 1, v: '#b5483a', k: 2, h: 1 }, resumo: 'Mulher da cidade de Sicar que encontrou Jesus junto ao poço de Jacó e descobriu que ele é o Messias.',
    fatos: ['Foi buscar água ao meio-dia', 'Ouviu Jesus falar da água viva', 'Deixou o vaso e chamou a cidade para conhecer Jesus'], refs: 'João 4:1-42',
    ensino: 'Jesus conhece toda a nossa vida e, mesmo assim, nos recebe com amor.' },
  { id: 'lazaro', nome: 'Lázaro', p: { c: '#e9dfc6', k: 1, h: 0, d: true }, resumo: 'Irmão de Marta e Maria, da aldeia de Betânia. Era amigo de Jesus, que o chamou de volta à vida.',
    fatos: ['Ficou doente, e as irmãs mandaram avisar Jesus', 'Estava no túmulo havia quatro dias quando Jesus o chamou', 'Depois, jantou com Jesus em Betânia'], refs: 'João 11:1-44 · João 12:1-2',
    ensino: 'Jesus chora com quem chora e tem poder até sobre a morte.' },
  { id: 'cleopas', nome: 'Cléopas', p: { c: '#6b8a5a', b: '#6b4a2c', k: 1, h: 0, d: true }, resumo: 'Discípulo que ia triste para Emaús com um amigo quando Jesus ressuscitado começou a andar com eles.',
    fatos: ['Não reconheceu Jesus no caminho', 'Convidou Jesus para ficar, porque já era tarde', 'Voltou na mesma hora a Jerusalém para contar que Jesus está vivo'], refs: 'Lucas 24:13-35',
    ensino: 'Jesus anda com a gente, mesmo quando estamos tristes e não percebemos.' },
  { id: 'abel', nome: 'Abel', p: { c: '#d9c08a', b: '#8a5a32', k: 1, h: 1 }, resumo: 'Segundo filho de Adão e Eva e pastor de ovelhas. Ofereceu a Deus o melhor que tinha, com fé.',
    fatos: ['Cuidava das ovelhas', 'Levou a Deus os primeiros e melhores do rebanho', 'É lembrado pela fé na carta aos Hebreus'], refs: 'Gênesis 4:1-10 · Hebreus 11:4',
    ensino: 'Deus olha para o coração de quem oferece.' },
  { id: 'sansao', nome: 'Sansão', p: { c: '#b5652f', b: '#5a3a1c', m: 1, k: 1, h: 1, d: true }, resumo: 'Juiz de Israel, separado para Deus desde antes de nascer. A sua força vinha do Senhor.',
    fatos: ['O anjo anunciou o seu nascimento aos pais', 'Não podia cortar o cabelo, sinal da promessa', 'Orou a Deus na sua última hora, e Deus ouviu'], refs: 'Juízes 13–16 · Hebreus 11:32',
    ensino: 'A força de verdade vem de Deus, e ele ouve quem volta para ele.' },
  { id: 'isaias', nome: 'Isaías', p: { c: '#7a5a9a', b: '#d9b13b', k: 1, h: 3, d: true }, resumo: 'Profeta em Jerusalém. Anunciou a chegada do Messias uns 700 anos antes de Jesus nascer.',
    fatos: ['Viu o trono do Senhor numa visão no templo', 'Respondeu a Deus: “Eis-me aqui, envia-me!”', 'Falou do menino que seria o Príncipe da Paz'], refs: 'Isaías 6 · Isaías 9:6 · Isaías 53',
    ensino: 'Quando Deus chama, podemos responder: eis-me aqui!' },
  { id: 'maria', nome: 'Maria, mãe de Jesus', p: { c: '#4a7ab0', b: '#d9c7a0', m: 1, v: '#e9f0f7', k: 1, h: 0 }, resumo: 'Jovem de Nazaré escolhida por Deus para ser a mãe de Jesus. Confiou no que Deus disse e obedeceu.',
    fatos: ['O anjo Gabriel lhe anunciou o nascimento de Jesus', 'Em Caná, disse: “Façam tudo o que ele mandar”', 'Orava com os discípulos depois que Jesus subiu ao céu'], refs: 'Lucas 1:26-38 · João 2:1-5 · Atos 1:14',
    ensino: 'Confiar em Deus é dizer sim ao que ele pede.' },
  { id: 'quatro-amigos', nome: 'Os quatro amigos', p: { c: '#c9774a', b: '#5a3a1c', k: 1, h: 1, d: true }, p2: { c: '#5a7ab0', b: '#5a3a1c', k: 0, h: 2, f: true }, resumo: 'Homens que, em Cafarnaum, levaram a Jesus um amigo que não podia andar. A Bíblia não conta o nome deles.',
    fatos: ['Carregaram o amigo numa maca', 'Abriram o telhado porque a porta estava cheia de gente', 'Jesus viu a fé deles'], refs: 'Marcos 2:1-12 · Lucas 5:17-26',
    ensino: 'Um bom amigo não desiste e ajuda a gente a chegar a Jesus.' },
  { id: 'silas', nome: 'Silas', p: { c: '#b07a3f', b: '#5a3a1c', k: 2, h: 0, d: true }, resumo: 'Irmão respeitado na igreja de Jerusalém. Foi o companheiro de Paulo na segunda viagem.',
    fatos: ['Levou a carta da igreja de Jerusalém a Antioquia', 'Cantou hinos com Paulo na prisão de Filipos', 'Também é chamado de Silvano nas cartas'], refs: 'Atos 15:22-40 · Atos 16:19-40 · 1 Tessalonicenses 1:1',
    ensino: 'É bom ter alguém que ora e canta com a gente nos dias difíceis.' },
  { id: 'jeremias', nome: 'Jeremias', p: { c: '#6a5a4a', b: '#a8874a', k: 1, h: 2, d: true }, resumo: 'Profeta em Jerusalém nos anos antes de a cidade cair. Deus o chamou quando ele ainda era bem jovem.',
    fatos: ['Achava que era novo demais, e Deus prometeu estar com ele', 'Baruque escreveu num rolo as palavras que ele ditou', 'Foi tirado de uma cisterna cheia de lama por Ebede-Meleque'], refs: 'Jeremias 1:4-8 · Jeremias 29:11 · Jeremias 36 · Jeremias 38:6-13',
    ensino: 'Mesmo nos dias mais tristes, Deus prepara um futuro com esperança.' },
  { id: 'nicodemos', nome: 'Nicodemos', p: { c: '#5a3a8a', b: '#f4c66a', k: 1, h: 3, d: '#c4c4c4', u: '#efe6d0' }, resumo: 'Fariseu e mestre em Israel. Foi conversar com Jesus de noite e aprendeu sobre nascer de novo.',
    fatos: ['Ouviu de Jesus as palavras de João 3', 'Pediu aos líderes que ouvissem Jesus antes de julgá-lo', 'Levou mirra e aloés para o sepultamento de Jesus'], refs: 'João 3:1-21 · João 7:50-52 · João 19:39-40',
    ensino: 'Podemos levar as nossas perguntas a Jesus.' },
  { id: 'rebeca', nome: 'Rebeca', p: { c: '#b5485a', b: '#f0d9a4', m: 1, v: '#f2e6cc', k: 1, h: 0 }, resumo: 'Moça da família de Abraão que morava perto de Harã. Casou com Isaque e foi mãe de Esaú e Jacó.',
    fatos: ['Deu água ao servo de Abraão e a todos os camelos dele', 'Aceitou ir para uma terra que não conhecia', 'Consolou Isaque, que sentia falta da mãe'], refs: 'Gênesis 24 · Gênesis 25:20-26',
    ensino: 'Um gesto de bondade pode fazer parte de um plano grande de Deus.' },
  { id: 'jo', nome: 'Jó', p: { c: '#4a6a9a', b: '#d9b13b', d: '#d5d0c6', h: 3, k: 1 }, resumo: 'Homem honesto da terra de Uz, que amava a Deus. Passou por uma tristeza muito grande e continuou a falar com ele.',
    fatos: ['Perdeu os rebanhos, os filhos e a saúde', 'Disse: “Eu sei que o meu Redentor vive”', 'Orou pelos amigos, e Deus o abençoou de novo'], refs: 'Jó 1–2 · Jó 19:25 · Jó 42:10-17',
    ensino: 'Podemos chorar e contar a Deus o que dói. Ele não nos abandona.' },
  { id: 'josias', nome: 'Josias', p: { c: '#3a5aa8', b: '#f4c66a', r: 1, k: 1, h: 1 }, resumo: 'Rei de Judá que começou a reinar com oito anos e buscou a Deus ainda bem jovem.',
    fatos: ['Mandou consertar o templo', 'Leu para o povo o livro da Lei, que estava perdido', 'Celebrou uma grande Páscoa'], refs: '2 Reis 22–23 · 2 Crônicas 34–35',
    ensino: 'Ninguém é novo demais para buscar a Deus e fazer o que é certo.' },
  { id: 'jairo', nome: 'Jairo', p: { c: '#3f6a8a', b: '#e0c48a', d: true, h: 1, k: 1, u: '#f2ead6' }, resumo: 'Um dos chefes da sinagoga. Pediu a Jesus que ajudasse a sua única filha, de doze anos.',
    fatos: ['Ajoelhou-se aos pés de Jesus na frente de todos', 'Ouviu de Jesus: “Não tenha medo; apenas creia”', 'Viu a filha se levantar e andar'], refs: 'Marcos 5:21-43 · Lucas 8:40-56',
    ensino: 'Quando o medo chega, podemos continuar andando com Jesus.' },
  { id: 'marta-maria', nome: 'Marta e Maria', p: { c: '#5a8a7a', b: '#8a5a32', m: 1, v: '#efe0bc', k: 1, h: 1 }, p2: { c: '#8b5aa8', b: '#d9c08a', m: 1, v: '#e0c8ec', k: 1, h: 0, f: true }, resumo: 'Irmãs de Lázaro, da aldeia de Betânia. Eram amigas de Jesus e o recebiam em casa.',
    fatos: ['Maria se sentou aos pés de Jesus para ouvir', 'Marta disse: “Eu creio que tu és o Cristo, o Filho de Deus”', 'Maria derramou perfume nos pés de Jesus'], refs: 'Lucas 10:38-42 · João 11:27 · João 12:1-3',
    ensino: 'Servir é bom, e ouvir Jesus vem primeiro.' },
  { id: 'dorcas', nome: 'Dorcas', p: { c: '#3a8a8a', b: '#f0d9a4', m: 1, v: '#fbe9d0', k: 1, h: 1 }, resumo: 'Discípula de Jesus na cidade de Jope, também chamada de Tabita. Fazia roupas para as viúvas e ajudava os pobres.',
    fatos: ['Fazia muitas coisas boas com as próprias mãos', 'Morreu, e Deus lhe deu vida outra vez quando Pedro orou', 'Muita gente de Jope creu em Jesus por causa disso'], refs: 'Atos 9:36-42',
    ensino: 'O que sabemos fazer pode virar amor para quem precisa.' },
  { id: 'cornelio', nome: 'Cornélio', p: { c: '#a8322a', b: '#d9b13b', k: 0, h: 1 }, resumo: 'Centurião romano que morava em Cesareia. Orava sempre e dava ajuda aos pobres, mesmo antes de Pedro ir falar de Jesus a ele.',
    fatos: ['Um anjo mandou que ele chamasse Pedro', 'Juntou parentes e amigos para ouvir a palavra de Deus', 'Recebeu o Espírito Santo e foi batizado com os de sua casa'], refs: 'Atos 10 · Atos 11:12-18',
    ensino: 'Deus recebe gente de todos os povos.' },
  { id: 'calebe', nome: 'Calebe', p: { c: '#3f7a6a', b: '#e6d3a4', k: 2, h: 0, d: true, u: '#e0c48a' }, resumo: 'Um dos doze espias que Moisés mandou conhecer Canaã. Ele e Josué confiaram na promessa de Deus.',
    fatos: ['Pediu que o povo não tivesse medo', 'Entrou na terra prometida, quarenta anos depois', 'Com 85 anos, ainda tinha força e recebeu Hebrom como herança'], refs: 'Números 13–14 · Josué 14:6-15',
    ensino: 'Confiar em Deus é mais forte do que seguir o medo dos outros.' },
  { id: 'abigail', nome: 'Abigail', p: { c: '#2f7f8a', b: '#f0d9a4', m: 1, v: '#f4ead2', k: 1, h: 0 }, resumo: 'Mulher sábia que vivia em Maom, casada com Nabal, um homem rico e grosseiro. Ela evitou uma guerra com palavras de paz.',
    fatos: ['Levou pão, frutas e carne para Davi e os homens dele', 'Pediu a Davi que não fizesse vingança', 'Davi agradeceu a Deus por ela ter vindo'], refs: '1 Samuel 25',
    ensino: 'Uma palavra calma pode parar uma briga.' },
  { id: 'ezequiel', nome: 'Ezequiel', p: { c: '#f1ead6', b: '#7a4a8a', d: '#8d867c', h: 3, k: 1, u: '#d9c9a8' }, resumo: 'Sacerdote e profeta que foi levado para a Babilônia com o povo. Deus lhe mostrou muitas visões.',
    fatos: ['Morava com os exilados junto ao rio Quebar', 'Viu um vale de ossos secos ganhar vida', 'Anunciou que Deus daria um coração novo ao seu povo'], refs: 'Ezequiel 1–3 · Ezequiel 36:26 · Ezequiel 37:1-14',
    ensino: 'Para Deus, nada está perdido demais.' },
  { id: 'simeao', nome: 'Simeão', p: { c: '#5b6fa0', b: '#d9b56a', d: '#ece8de', k: 1, h: 3, u: '#efe6cc' }, resumo: 'Homem justo de Jerusalém que esperava o Salvador. O Espírito Santo lhe disse que ele não morreria antes de vê-lo.',
    fatos: ['Foi ao templo guiado pelo Espírito Santo', 'Pegou o menino Jesus nos braços', 'Chamou Jesus de luz para todos os povos'], refs: 'Lucas 2:25-35',
    ensino: 'Vale a pena esperar pelas promessas de Deus.' },
  { id: 'ana-profetisa', nome: 'A profetisa Ana', p: { c: '#7d5a86', b: '#d9c7a0', m: 1, v: '#ddd3e4', k: 1, h: 3 }, resumo: 'Viúva já bem idosa, que servia a Deus no templo de dia e de noite, com jejum e oração.',
    fatos: ['Era filha de Fanuel, da tribo de Aser', 'Chegou na mesma hora em que Jesus estava no templo', 'Falou do menino a todos os que esperavam o Salvador'], refs: 'Lucas 2:36-38',
    ensino: 'Em qualquer idade podemos falar de Jesus.' },
  { id: 'samaritano-grato', nome: 'O samaritano grato', p: { c: '#b06a4a', b: '#5a3a1c', k: 1, h: 0, d: true }, resumo: 'Um dos dez homens com lepra que Jesus curou. Foi o único que voltou para agradecer.',
    fatos: ['Pediu ajuda a Jesus de longe, com os outros nove', 'Voltou louvando a Deus em voz alta', 'Ouviu de Jesus: “Levante-se e vá; a sua fé salvou você”'], refs: 'Lucas 17:11-19',
    ensino: 'Depois de receber algo bom, vale a pena voltar e dizer obrigado a Deus.' },
  { id: 'bartimeu', nome: 'Bartimeu', p: { c: '#b08a5a', b: '#6b4423', k: 2, h: 1, d: true }, resumo: 'Homem cego que pedia ajuda sentado à beira da estrada de Jericó, filho de Timeu.',
    fatos: ['Gritou por Jesus, mesmo quando mandaram que se calasse', 'Deixou a capa para trás e foi depressa até ele', 'Voltou a ver e seguiu Jesus pelo caminho'], refs: 'Marcos 10:46-52',
    ensino: 'Jesus ouve quem o chama, mesmo no meio do barulho.' },
  { id: 'agar', nome: 'Agar', p: { c: '#b5533c', b: '#e3b23c', m: 1, v: '#f1ead6', k: 2, h: 0 }, resumo: 'Serva egípcia na casa de Abraão e mãe de Ismael. Duas vezes, Deus cuidou dela no deserto.',
    fatos: ['Chamou Deus de “o Deus que me vê”', 'Encontrou um poço quando a água tinha acabado', 'Viu Ismael crescer, porque Deus estava com ele'], refs: 'Gênesis 16 · Gênesis 21:8-21',
    ensino: 'Deus vê cada um de nós, mesmo longe de casa.' },
  { id: 'josafa', nome: 'Josafá', p: { c: '#5a4a9a', b: '#e3b23c', k: 1, h: 0, d: true, r: 1 }, resumo: 'Rei de Judá que buscou a Deus de todo o coração.',
    fatos: ['Mandou ensinar a Lei de Deus nas cidades de Judá', 'Chamou o povo para jejuar e orar quando teve medo', 'Pôs cantores na frente do exército'], refs: '2 Crônicas 17:3-9 · 2 Crônicas 20:1-30',
    ensino: 'Quando não sabemos o que fazer, podemos olhar para Deus.' },
  { id: 'sunamita', nome: 'A sunamita', p: { c: '#a8486a', b: '#f0d9a4', m: 1, v: '#f6ead0', k: 1, h: 0 }, resumo: 'Mulher rica e bondosa da cidade de Suném, que recebia o profeta Eliseu em casa.',
    fatos: ['Preparou um quarto no terraço para Eliseu', 'Viajou até o monte Carmelo para pedir ajuda', 'Viu o filho voltar a viver'], refs: '2 Reis 4:8-37 · 2 Reis 8:1-6',
    ensino: 'Abrir a porta para alguém é um jeito de servir a Deus.' },
  { id: 'zacarias-isabel', nome: 'Zacarias e Isabel', p: { c: '#fbf8ee', b: '#8a3f7a', d: '#e8e4da', k: 1, h: 3, u: '#ffffff' }, p2: { c: '#5f7f9a', b: '#d9b56a', m: 1, v: '#efe6d2', k: 1, h: 3, f: true }, resumo: 'Casal já idoso que obedecia a Deus. Eles foram os pais de João Batista.',
    fatos: ['O anjo Gabriel disse a Zacarias que a oração dele tinha sido ouvida', 'Isabel ficou cheia do Espírito Santo quando Maria a visitou', 'Zacarias escreveu numa tábua: “O nome dele é João”'], refs: 'Lucas 1:5-25 · Lucas 1:39-45 · Lucas 1:57-80',
    ensino: 'Deus ouve as orações, mesmo quando a resposta demora.' },
  { id: 'tome', nome: 'Tomé', p: { c: '#4f8a6a', b: '#d9b56a', k: 1, h: 0, d: true }, resumo: 'Um dos doze apóstolos, também chamado Dídimo, que quer dizer gêmeo.',
    fatos: ['Quis ir com Jesus, mesmo com perigo no caminho', 'Só acreditou quando viu Jesus ressuscitado', 'Disse a Jesus: “Senhor meu e Deus meu!”'], refs: 'João 11:16 · João 20:24-29 · João 21:1-14',
    ensino: 'Podemos contar as nossas dúvidas a Jesus.' },
  { id: 'homem-da-porta', nome: 'O homem na porta do templo', p: { c: '#a08a5a', b: '#6b4423', k: 2, h: 0, d: true }, resumo: 'Ele nunca tinha andado e pedia ajuda todos os dias na porta do templo chamada Formosa.',
    fatos: ['Tinha mais de quarenta anos', 'Pedro o segurou pela mão, e ele ficou de pé em nome de Jesus', 'Entrou no templo andando, saltando e louvando a Deus'], refs: 'Atos 3:1-16 · Atos 4:22',
    ensino: 'O nome de Jesus vale mais do que ouro e prata.' },
  { id: 'joas', nome: 'Joás', p: { c: '#c05a3a', b: '#e3b23c', k: 1, h: 0, r: 1 }, resumo: 'Menino que ficou escondido no templo e virou rei de Judá aos sete anos.',
    fatos: ['A tia Jeoseba o salvou quando ele era bebê', 'O sacerdote Joiada pôs a coroa na cabeça dele', 'Mandou consertar o templo com as ofertas do povo'], refs: '2 Reis 11–12 · 2 Crônicas 24:1-14',
    ensino: 'Deus também conta com as crianças.' },
  { id: 'ezequias', nome: 'Ezequias', p: { c: '#2f6a9a', b: '#f2cf5b', k: 1, h: 0, d: true, r: 1 }, resumo: 'Rei de Judá que confiou no Senhor e abriu de novo as portas do templo.',
    fatos: ['Mandou cavar um túnel para levar água a Jerusalém', 'Abriu diante de Deus a carta do rei da Assíria', 'Orou quando ficou doente, e Deus lhe deu mais quinze anos'], refs: '2 Reis 18–20 · 2 Crônicas 29:1-3',
    ensino: 'Podemos levar a Deus tudo o que nos preocupa.' },
  { id: 'centuriao', nome: 'O centurião', p: { c: '#b8362e', b: '#cfa04a', k: 0, h: 1 }, svg: '<g transform="translate(0 0) scale(1 1)"><g class="an-resp"><ellipse cx="2" cy="0" rx="15" ry="3.2" fill="#000" opacity=".16"/><path d="M-8 -37 Q0 -41 8 -37 L13 0 L-13 0Z" fill="#b8362e" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M4 -38 L13 0 L5 0Z" fill="#000" opacity=".13"/><path d="M-12.4 -4.5 L12.4 -4.5" stroke="#fff" stroke-width="1.8" opacity=".3"/><path d="M-4.5 -38.6 L0 -33.5 L4.5 -38.6" fill="none" stroke="#22303c" stroke-width="1.3" stroke-linejoin="round" opacity=".75"/><path d="M-9.5 0.2 q0 -3.2 4.2 -3 q2.4 .2 2.4 3Z M2.9 0.2 q0 -3.2 4.2 -3 q2.6 .2 2.6 3Z" fill="#7a4a24" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.4"/><path d="M-6 -36 L-9 -6" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/><path d="M-10 -22 L10 -24" stroke="#6b4423" stroke-width="4" stroke-linecap="round"/><path d="M-6 -34 L-10 -16" fill="none" stroke="#22303c" stroke-width="7.5" stroke-linecap="round"/><path d="M-6 -34 L-10 -16" fill="none" stroke="#b8362e" stroke-width="4" stroke-linecap="round"/><path d="M6 -34 L10 -16" fill="none" stroke="#22303c" stroke-width="7.5" stroke-linecap="round"/><path d="M6 -34 L10 -16" fill="none" stroke="#b8362e" stroke-width="4" stroke-linecap="round"/><circle cx="-10" cy="-16" r="3.6" fill="#e8b48a" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"/><circle cx="10" cy="-16" r="3.6" fill="#e8b48a" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"/><circle cx="0" cy="-47" r="9.5" fill="#e8b48a" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-3.2" cy="-47.5" r="1.5" fill="#22303c"/><circle cx="3.2" cy="-47.5" r="1.5" fill="#22303c"/><circle cx="-2.7" cy="-48" r=".5" fill="#fff"/><circle cx="3.7" cy="-48" r=".5" fill="#fff"/><path d="M-5.2 -50.6 q2 -1.3 3.8 0 M1.4 -50.6 q2 -1.3 3.8 0" stroke="#22303c" stroke-width="1.1" fill="none" stroke-linecap="round" opacity=".7"/><path d="M.2 -46.4 q1.3 1.4 -.3 2.2" stroke="#22303c" stroke-width="1" fill="none" stroke-linecap="round" opacity=".55"/><path d="M3 -53 a9.5 9.5 0 0 1 5.6 7" stroke="#000" stroke-width="2.4" fill="none" opacity=".1"/><path d="M-2.5 -42.5 q2.5 2 5 0" stroke="#22303c" stroke-width="1.3" fill="none"/><circle cx="-5.5" cy="-44" r="1.8" fill="#ff8a7a" opacity=".45"/><circle cx="5.5" cy="-44" r="1.8" fill="#ff8a7a" opacity=".45"/><path d="M-9.5 -48 Q-8 -58 0 -57.5 Q8 -58 9.5 -48 Q6 -52 0 -52 Q-6 -52 -9.5 -48Z" fill="#2a1a10" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6"/><path d="M-5 -55 q4 -2.2 8 -.6" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".3"/><path d="M-11.6 -12 H11.6 L12.3 -4 H-12.3Z" fill="#8a5a32" stroke="#22303c" stroke-width="1.1"/><path d="M-8 -12 L-8.5 -4 M-4 -12 V-4 M0 -12 V-4 M4 -12 V-4 M8 -12 L8.5 -4" stroke="#e8c88a" stroke-width="1.3"/><path d="M-6.6 -37.6 Q0 -33 6.6 -37.6 L7.6 -20 Q0 -17.5 -7.6 -20Z" fill="#cfa04a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-6.8 -32 Q0 -29 6.8 -32 M-7.1 -27.5 Q0 -24.5 7.1 -27.5 M-7.4 -23.5 Q0 -20.5 7.4 -23.5" stroke="#8a5f1a" stroke-width="1.2" fill="none"/><circle cx="-3.4" cy="-29.5" r="1.7" fill="#f6e3a0" stroke="#22303c" stroke-width=".800"/><circle cx="3.4" cy="-29.5" r="1.7" fill="#f6e3a0" stroke="#22303c" stroke-width=".800"/><path d="M-15 -58 Q-14 -75 0 -75 Q14 -75 15 -58 Q8 -65 0 -65 Q-8 -65 -15 -58Z" fill="#c8402f" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-11 -62 L-12.5 -68 M-6 -65 L-7 -72.5 M0 -65.5 V-74 M6 -65 L7 -72.5 M11 -62 L12.5 -68" stroke="#7a2018" stroke-width="1.2"/><path d="M-10.8 -47 Q-12 -63 0 -63 Q12 -63 10.8 -47 L8.4 -41 L8 -50.5 Q4 -53 0 -53 Q-4 -53 -8 -50.5 L-8.4 -41Z" fill="#d9b45a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-9.8 -54.5 Q0 -58 9.8 -54.5" stroke="#8a5f1a" stroke-width="1.5" fill="none"/></g></g>', resumo: 'Chefe de cem soldados romanos em Cafarnaum. Ele amava o povo de Israel e cuidava bem do seu servo.',
    fatos: ['Mandou construir uma sinagoga', 'Não se achava digno de receber Jesus em casa', 'Jesus ficou admirado com a fé dele'], refs: 'Lucas 7:1-10 · Mateus 8:5-13',
    ensino: 'Ter fé é confiar na palavra de Jesus.' },
  { id: 'viuva-naim', nome: 'A viúva de Naim', p: { c: '#5a5468', b: '#a9a2bb', m: 1, v: '#7d768e', k: 1, h: 2 }, resumo: 'Mãe que tinha perdido o marido e o único filho.',
    fatos: ['Encontrou Jesus na porta da cidade', 'Jesus teve pena dela e disse: “Não chore”', 'Recebeu de volta o filho, vivo'], refs: 'Lucas 7:11-17',
    ensino: 'Jesus vê quem está triste e chega perto.' },
  { id: 'homem-betesda', nome: 'O homem do tanque', p: { c: '#8f7a5a', b: '#5e4a2c', k: 1, h: 3, d: true }, resumo: 'Homem que esperava ajuda junto ao tanque de Betesda, em Jerusalém.',
    fatos: ['Fazia trinta e oito anos que não andava', 'Não tinha ninguém para ajudá-lo', 'Levantou-se e saiu carregando a sua esteira'], refs: 'João 5:1-15',
    ensino: 'Jesus se importa com quem está sozinho.' },
  { id: 'cego-nascenca', nome: 'O cego de nascença', p: { c: '#5f8f8a', b: '#356360', k: 2, h: 0 }, resumo: 'Homem que nunca tinha visto nada, até lavar os olhos no tanque de Siloé.',
    fatos: ['Jesus disse que a cegueira não era culpa de ninguém', 'Contou a verdade, mesmo quando os líderes ficaram bravos', 'Creu em Jesus e o adorou'], refs: 'João 9',
    ensino: 'Podemos contar aos outros o que Jesus fez por nós.' },
  { id: 'raabe', nome: 'Raabe', p: { c: '#b5562a', b: '#e0b04a', m: 1, v: '#e9d8b4', k: 1, h: 1 }, resumo: 'Mulher de Jericó que morava numa casa na muralha e confiou no Deus de Israel.',
    fatos: ['Escondeu os dois espias debaixo dos talos de linho', 'Pôs um cordão vermelho na janela, e toda a sua família foi salva', 'Foi mãe de Boaz e fez parte da família de Jesus'], refs: 'Josué 2 · Josué 6:22-25 · Mateus 1:5',
    ensino: 'Deus recebe quem confia nele, venha de onde vier.' },
  { id: 'mefibosete', nome: 'Mefibosete', p: { c: '#5a8296', b: '#c9a46a', k: 1, h: 0, d: true }, svg: '<g transform="scale(1.2)"><g transform="translate(0 0)"><g transform="translate(0 0) scale(1 1)"><g class="an-resp"><ellipse cx="2" cy="0" rx="15" ry="3.2" fill="#000" opacity=".16"/><path d="M-8 -37 Q0 -41 8 -37 L13 0 L-13 0Z" fill="#5a8296" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M4 -38 L13 0 L5 0Z" fill="#000" opacity=".13"/><path d="M-12.4 -4.5 L12.4 -4.5" stroke="#fff" stroke-width="1.8" opacity=".3"/><path d="M-4.5 -38.6 L0 -33.5 L4.5 -38.6" fill="none" stroke="#22303c" stroke-width="1.3" stroke-linejoin="round" opacity=".75"/><path d="M-9.5 0.2 q0 -3.2 4.2 -3 q2.4 .2 2.4 3Z M2.9 0.2 q0 -3.2 4.2 -3 q2.6 .2 2.6 3Z" fill="#7a4a24" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.4"/><path d="M-6 -36 L-9 -6" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/><path d="M-10 -22 L10 -24" stroke="#c9a46a" stroke-width="4" stroke-linecap="round"/><path d="M-6 -34 L-10 -16" fill="none" stroke="#22303c" stroke-width="7.5" stroke-linecap="round"/><path d="M-6 -34 L-10 -16" fill="none" stroke="#5a8296" stroke-width="4" stroke-linecap="round"/><path d="M6 -34 L10 -16" fill="none" stroke="#22303c" stroke-width="7.5" stroke-linecap="round"/><path d="M6 -34 L10 -16" fill="none" stroke="#5a8296" stroke-width="4" stroke-linecap="round"/><circle cx="-10" cy="-16" r="3.6" fill="#c98d62" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"/><circle cx="10" cy="-16" r="3.6" fill="#c98d62" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"/><circle cx="0" cy="-47" r="9.5" fill="#c98d62" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-3.2" cy="-47.5" r="1.5" fill="#22303c"/><circle cx="3.2" cy="-47.5" r="1.5" fill="#22303c"/><circle cx="-2.7" cy="-48" r=".5" fill="#fff"/><circle cx="3.7" cy="-48" r=".5" fill="#fff"/><path d="M-5.2 -50.6 q2 -1.3 3.8 0 M1.4 -50.6 q2 -1.3 3.8 0" stroke="#22303c" stroke-width="1.1" fill="none" stroke-linecap="round" opacity=".7"/><path d="M.2 -46.4 q1.3 1.4 -.3 2.2" stroke="#22303c" stroke-width="1" fill="none" stroke-linecap="round" opacity=".55"/><path d="M3 -53 a9.5 9.5 0 0 1 5.6 7" stroke="#000" stroke-width="2.4" fill="none" opacity=".1"/><path d="M-2.5 -42.5 q2.5 2 5 0" stroke="#22303c" stroke-width="1.3" fill="none"/><circle cx="-5.5" cy="-44" r="1.8" fill="#ff8a7a" opacity=".45"/><circle cx="5.5" cy="-44" r="1.8" fill="#ff8a7a" opacity=".45"/><path d="M-9.5 -48 Q-8 -58 0 -57.5 Q8 -58 9.5 -48 Q6 -52 0 -52 Q-6 -52 -9.5 -48Z" fill="#4a2c17" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6"/><path d="M-5 -55 q4 -2.2 8 -.6" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".3"/><path d="M-8.5 -45 Q-7 -33 0 -32 Q7 -33 8.5 -45 Q5 -40 2.5 -41 Q0 -39 -2.5 -41 Q-5 -40 -8.5 -45Z" fill="#4a2c17" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.5"/><path d="M-11.7 -10 H11.7 L12.5 -4 H-12.5Z" fill="#38566a" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" stroke-width="1"/><path d="M-10.5 -5.5 l2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3 2.1 -3 2.1 3" stroke="#f0dfae" stroke-width="1.2" fill="none"/><path d="M-11.5 -3.2 v2.4 M-8.2 -3.2 v2 M-1.6 -3.2 v2.6 M1.6 -3.2 v2.6 M8.2 -3.2 v2 M11.5 -3.2 v2.4" stroke="#38566a" stroke-width="1.5"/></g></g><g transform="translate(0 0) scale(-1 1)"><path d="M19 1 L9 -35 M5 -34 L13 -36.5" stroke="#22303c" stroke-width="5" stroke-linecap="round"/><path d="M19 1 L9 -35 M5 -34 L13 -36.5" stroke="#a0703f" stroke-width="2.6" stroke-linecap="round"/><circle cx="13.5" cy="-18" r="3.6" fill="#c68a5c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></g><g transform="translate(0 0) scale(1 1)"><path d="M19 1 L9 -35 M5 -34 L13 -36.5" stroke="#22303c" stroke-width="5" stroke-linecap="round"/><path d="M19 1 L9 -35 M5 -34 L13 -36.5" stroke="#a0703f" stroke-width="2.6" stroke-linecap="round"/><circle cx="13.5" cy="-18" r="3.6" fill="#c68a5c" stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></g></g></g>', resumo: 'Filho de Jônatas e neto do rei Saul. Ele se machucou aos cinco anos e andava com dificuldade.',
    fatos: ['Morava longe, em Lo-Debar, quando o rei Davi o chamou', 'Recebeu de volta as terras do avô', 'Comia sempre à mesa do rei, como um dos seus filhos'], refs: '2 Samuel 4:4 · 2 Samuel 9',
    ensino: 'Deus nos chama pelo nome e tem um lugar para cada um.' },
  { id: 'viuva-pobre', nome: 'A viúva pobre', p: { c: '#75808c', b: '#5a5348', m: 1, v: '#b5b1a6', k: 1, h: 2 }, resumo: 'Mulher que quase ninguém notou no templo, mas Jesus viu.',
    fatos: ['Pôs duas moedinhas na caixa das ofertas', 'Deu tudo o que tinha', 'Jesus chamou os discípulos para falar dela'], refs: 'Marcos 12:41-44 · Lucas 21:1-4',
    ensino: 'Deus olha para o coração, e não para o tamanho do presente.' },
  { id: 'onesimo', nome: 'Onésimo', p: { c: '#c79a5e', b: '#6a4420', k: 2, h: 0 }, resumo: 'Homem que era escravo na casa de Filemom e passou a crer em Jesus quando conheceu Paulo.',
    fatos: ['O nome dele quer dizer “útil”', 'Paulo o chamava de filho e pediu que fosse recebido como irmão amado', 'Voltou a Colossos com Tíquico'], refs: 'Filemom · Colossenses 4:7-9',
    ensino: 'Na família de Deus, todos têm o mesmo valor.' },
  { id: 'arao', nome: 'Arão', p: { c: '#5e6e86', b: '#c9a46a', k: 1, h: 3, d: true }, resumo: 'Irmão mais velho de Moisés. Ele falava bem e ajudou o irmão a levar as palavras de Deus ao povo.',
    fatos: ['Foi ao encontro de Moisés e se alegrou ao vê-lo', 'Com Hur, segurou as mãos cansadas do irmão até o pôr do sol', 'Foi o primeiro sumo sacerdote de Israel'], refs: 'Êxodo 4:14-16 · Êxodo 17:8-13 · Êxodo 28:1',
    ensino: 'Quando alguém se cansa, podemos ficar ao lado e ajudar.' },
  { id: 'bezalel', nome: 'Bezalel', p: { c: '#3f7f8a', b: '#5a3a1c', k: 1, h: 1, d: true }, resumo: 'Artesão que Deus chamou pelo nome para fazer o tabernáculo no deserto.',
    fatos: ['Trabalhava com ouro, prata, bronze, pedras e madeira', 'Fez a arca da aliança', 'Deus também lhe deu o dom de ensinar os outros'], refs: 'Êxodo 31:1-11 · Êxodo 35:30-35 · Êxodo 37:1',
    ensino: 'A habilidade das nossas mãos é presente de Deus para servir.' },
  { id: 'barnabe', nome: 'Barnabé', p: { c: '#c06a3c', b: '#f0dca8', k: 1, h: 1, d: true, u: '#3f7a9a' }, resumo: 'Homem bom da ilha de Chipre. O nome dele era José, mas os apóstolos o chamavam de filho da consolação.',
    fatos: ['Vendeu um campo para ajudar quem precisava', 'Apresentou Saulo aos apóstolos quando todos tinham medo dele', 'Deu uma segunda chance a João Marcos'], refs: 'Atos 4:36-37 · Atos 9:26-28 · Atos 11:22-26 · Atos 15:36-39',
    ensino: 'Uma palavra de ânimo pode mudar o dia de alguém.' },
  { id: 'timoteo', nome: 'Timóteo', p: { c: '#3f8f8a', b: '#f0dca8', k: 1, h: 0 }, resumo: 'Jovem de Listra que aprendeu as Escrituras desde pequeno e viajou com Paulo.',
    fatos: ['Aprendeu a confiar em Deus com a avó Loide e a mãe Eunice', 'Era bem falado pelos irmãos de Listra e de Icônio', 'Recebeu duas cartas de Paulo, que estão na Bíblia'], refs: 'Atos 16:1-3 · 1 Timóteo 4:12 · 2 Timóteo 1:5',
    ensino: 'Mesmo jovem, você pode ser um bom exemplo.' },
  { id: 'aquila-priscila', nome: 'Áquila e Priscila', p: { c: '#5f8a5a', b: '#e0c48a', k: 1, h: 0, d: true }, p2: { c: '#b0527a', b: '#f0dca8', m: 1, v: '#f3e6c8', k: 1, h: 0, f: true }, resumo: 'Casal que fazia tendas e trabalhou com Paulo em Corinto.',
    fatos: ['Ensinaram Apolo com carinho, em particular', 'A igreja se reunia na casa deles', 'Arriscaram a própria vida por Paulo'], refs: 'Atos 18:1-3 · Atos 18:24-28 · Romanos 16:3-5',
    ensino: 'Quem ensina com carinho ajuda o outro a crescer.' }
];

var MeuProgresso = (function () {
  var T = BD.T, esc = BD.esc, $ = BD.$, P = Progresso;
  var meu = document.getElementById('meu-progresso');
  var el = null, porId = {}, estrelas = function () { return ''; }, editando = false;
  /* o explorador: cartão com o desenho, ou o editor aberto (atividades#explorador abre direto no editor) */
  function cartaoExplorador() {
    if (!window.Explorador) return '';
    if (editando) return '<section class="ex-cartao aberto" id="ex-cartao"><h3>' + esc(T(Explorador.tem() ? 'Mudar o explorador' : 'Crie seu explorador')) + '</h3><div id="ex-area"></div></section>';
    var tem = Explorador.tem();
    return '<section class="ex-cartao" id="ex-cartao"><span class="ex-fig' + (tem ? '' : ' falta') + '">' + Explorador.svg(null, { rotulo: tem ? T('O seu explorador') : '' }) + '</span><div>' +
      '<b>' + esc(T(tem ? 'Meu explorador' : 'Crie seu explorador')) + '</b><small>' + esc(T(tem ? 'Ele vai com você pelas histórias da Bíblia.' : 'Monte o personagem que vai com você pelas histórias da Bíblia.')) + '</small>' +
      '<div class="btns"><button class="btn ' + (tem ? 'clara' : 'azul') + '" type="button" data-ex-abrir>' + esc(T(tem ? 'Mudar o explorador' : 'Criar meu explorador')) + '</button></div></div></section>';
  }
  function abrirEditor() {
    var area = document.getElementById('ex-area'); if (!area) return;
    Explorador.editor(area, function () {
      editando = false;
      if (location.hash === '#explorador') history.replaceState(history.state, '', '#meu-progresso');
      desenhar(el, { porId: porId, estrelas: estrelas });
      var c = document.getElementById('ex-cartao'); if (c) { c.scrollIntoView({ block: 'nearest' }); var b = c.querySelector('button'); if (b) b.focus({ preventScroll: true }); }
    });
  }
  function figura(c) {
    if (c.svg) return '<svg viewBox="-25 -78 50 80" aria-hidden="true">' + c.svg + '</svg>'; /* figura pronta (o centurião, com o capacete) */
    if (c.p2) return '<svg viewBox="-30 -66 60 68" aria-hidden="true">' + D.P(-12, 0, Object.assign({ s: .8 }, c.p)) + D.P(12, 0, Object.assign({ s: .8 }, c.p2)) + '</svg>';
    return '<svg viewBox="' + (c.p && c.p.r ? '-24 -68 48 70' : '-21 -60 42 62') + '" aria-hidden="true">' + (c.jesus ? D.J(0, 0, {}) : D.P(0, 0, c.p)) + '</svg>';
  }
  /* uma figurinha do álbum: aberta (com a ficha) ou ainda escondida */
  function figurinha(a, d) {
    var c = FICHAS.filter(function (f) { return f.id === a.id; })[0] || a;
    if (d.album.indexOf(c.id) < 0) return '<li class="falta"><span class="mp-fig">?</span><b>???</b></li>';
    return '<li><details><summary><span class="mp-fig">' + figura(c) + '</span><b>' + esc(T(c.nome)) + '</b></summary><div class="mp-ficha"><p>' + esc(T(c.resumo)) + '</p><ul>' +
      c.fatos.map(function (f) { return '<li>' + esc(T(f)) + '</li>'; }).join('') + '</ul><p class="pequeno">' + esc(window.I18N ? I18N.ref(c.refs) : c.refs) + '</p><p class="mp-ensino">💡 ' + esc(T(c.ensino)) + '</p></div></details></li>';
  }
  function desenhar(alvo, o) {
    el = alvo; porId = o.porId; estrelas = o.estrelas;
    if (location.hash === '#explorador') editando = true;
    var d = P.dados(), n = P.nivel(), pct = n.ate > n.de ? Math.round((n.xp - n.de) / (n.ate - n.de) * 100) : 100;
    var feitas = CATALOGO.filter(function (j) { return P.jogo(j.id) && P.jogo(j.id).vezes; }).length;
    var data = function (t) { return new Date(t).toLocaleDateString(window.I18N ? I18N.html() : 'pt-BR', { day: 'numeric', month: 'short' }); };
    var ok = function (v) { return '<span class="mp-ok" aria-hidden="true">' + (v ? '✓' : '') + '</span>'; };
    el.innerHTML =
      '<div class="vt-barra-jogo"><a class="btn clara" href="#">← ' + esc(T('Todas as atividades')) + '</a></div>' +
      '<h2>' + esc(T('Meu progresso')) + '</h2>' +
      (P.funciona ? '' : '<p class="mp-alerta">' + esc(T('Este navegador não deixa guardar o progresso (por exemplo, numa aba anônima). Os jogos funcionam, mas nada fica salvo.')) + '</p>') +
      '<div class="mp-nivel"><span class="vt-nivel grande">' + n.n + '</span><div><b>' + esc(T('Nível {n}: {t}', { n: n.n, t: T(n.nome) })) + '</b><span class="vt-barra-xp"><i style="width:' + pct + '%"></i></span>' +
      '<small>' + esc(T('{x} pontos de experiência', { x: n.xp })) + (n.ate > n.de ? ' · ' + esc(T('faltam {f} para o próximo nível', { f: n.ate - n.xp })) : '') + '</small></div>' +
      '<ul class="mp-numeros"><li><b>' + feitas + '/' + CATALOGO.length + '</b>' + esc(T('atividades feitas')) + '</li><li><b>⭐ ' + P.totalEstrelas() + '</b>' + esc(T('estrelas')) + '</li><li><b>🏅 ' + d.conquistas.length + '</b>' + esc(T('conquistas')) + '</li><li><b>🛂 ' + d.lugares.length + '</b>' + esc(T('lugares')) + '</li></ul></div>' +

      cartaoExplorador() +
      '<h3>' + esc(T('Conquistas')) + '</h3><ul class="mp-conq">' + CONQUISTAS.map(function (c) {
        var tem = d.conquistas.indexOf(c[0]) >= 0;
        return '<li class="' + (tem ? 'tem' : c[4] ? '' : 'breve') + '"><span class="mp-ico" aria-hidden="true">' + c[3] + '</span><b>' + esc(T(c[1])) + '</b><small>' + esc(T(c[2])) + '</small>' + ok(tem) + '</li>';
      }).join('') + '</ul>' +

      '<h3 id="mp-passaporte">' + esc(T('Passaporte bíblico')) + '</h3><p class="pequeno">' + esc(T('Cada lugar visitado nas aventuras ganha um carimbo no mapa. Toque nos lugares para saber o que aconteceu ali.')) + '</p>' +
      '<div id="mp-mapa" class="mapa"><p class="vt-carregando" role="status">' + esc(T('Carregando...')) + '</p></div>' +
      '<details class="mp-lista"><summary>' + esc(T('Ver os carimbos em lista')) + '</summary><ul class="mp-pass">' + LUGARES.map(function (l) {
        var tem = d.lugares.indexOf(l[0]) >= 0;
        return '<li class="' + (tem ? 'tem' : l[2] ? 'breve' : '') + '"><b>' + esc(T(l[0])) + '</b><small>' + (tem ? esc(window.I18N ? I18N.ref(l[1]) : l[1]) : esc(T(l[2] ? 'em breve' : 'ainda não visitado'))) + '</small></li>';
      }).join('') + '</ul></details>' +

      '<h3 id="mp-album">' + esc(T('Álbum de personagens')) + '</h3><p class="pequeno">' + esc(T('Os personagens entram no álbum quando você os encontra nas aventuras e na Grande Jornada Bíblica.')) + ' <b>' +
      esc(T('{n} de {t} personagens', { n: ALBUM.filter(function (a) { return d.album.indexOf(a.id) >= 0; }).length, t: ALBUM.length })) + '</b></p>' +
      '<h4 class="mp-sub">' + esc(T('Antigo Testamento')) + '</h4><ul class="mp-album">' + ALBUM.slice(0, ALBUM_AT).map(function (a) { return figurinha(a, d); }).join('') + '</ul>' +
      '<h4 class="mp-sub">' + esc(T('Novo Testamento')) + '</h4><ul class="mp-album">' + ALBUM.slice(ALBUM_AT).map(function (a) { return figurinha(a, d); }).join('') + '</ul>' +

      (d.historico.length ? '<h3>' + esc(T('Atividades recentes')) + '</h3><ol class="mp-hist">' + d.historico.slice(0, 8).map(function (h) {
        var j = porId[h[0]]; return j ? '<li><a href="#' + j.id + '">' + esc(T(j.nome)) + '</a><span>' + estrelas(h[2]) + ' · ' + esc(data(h[1])) + '</span></li>' : '';
      }).join('') + '</ol>' : '') +

      '<h3>' + esc(T('Ajustes')) + '</h3><div class="mp-ajustes">' +
      '<label><input type="checkbox" id="mp-sons"' + (Interacao.sons() ? ' checked' : '') + '> ' + esc(T('Efeitos sonoros dos jogos')) + '</label>' +
      '<label><input type="checkbox" id="mp-calmo"' + (BD.guarda.ler('calmo', false) ? ' checked' : '') + '> ' + esc(T('Reduzir animações (sem confete nem movimentos)')) + '</label>' +
      '<p class="pequeno">' + esc(T('A música dos louvores tem o próprio controle, na barrinha embaixo da tela.')) + '</p></div>' +

      '<h3>' + esc(T('Usar sem internet')) + '</h3><p class="pequeno">' + esc(T('As atividades que você já abriu funcionam sem internet. Para guardar todas de uma vez, junto com a Bíblia, use o Wi-Fi: são cerca de 3 MB. Os vídeos do YouTube só tocam com internet.')) + '</p>' +
      '<div class="btns"><button class="btn azul" type="button" id="mp-baixar">' + esc(T('Baixar todas as atividades')) + '</button></div><p class="pequeno" id="mp-baixar-msg" role="status"></p>' +

      '<h3>' + esc(T('Meus dados')) + '</h3><p class="pequeno">' + esc(T('Tudo fica só neste aparelho: não há conta nem cadastro. Você pode guardar uma cópia, trazer de outro aparelho ou apagar.')) + '</p>' +
      '<div class="btns"><button class="btn clara" type="button" id="mp-exportar">' + esc(T('Guardar uma cópia')) + '</button>' +
      '<label class="btn clara" for="mp-importar">' + esc(T('Trazer uma cópia')) + '</label><input type="file" id="mp-importar" accept="application/json,.json" hidden>' +
      '<button class="btn" type="button" id="mp-apagar">' + esc(T('Apagar meu progresso')) + '</button></div><p class="pequeno" id="mp-dados-msg" role="status"></p>';
    BD.script('js/nucleo/baixar.js').then(function () { var b = document.getElementById('mp-baixar'); if (b) Baixar.ligar(b, document.getElementById('mp-baixar-msg')); }, function () { });
    if (editando) abrirEditor();
    /* atividades#mapa e atividades#album rolam até o passaporte ou o álbum, depois que o mapa (que fica acima) está pronto */
    var ir = location.hash === '#mapa' ? 'mp-passaporte' : location.hash === '#album' ? 'mp-album' : '';
    if (ir) history.replaceState(history.state, '', '#meu-progresso');
    var rolar = function () { var h = ir && document.getElementById(ir); if (h) h.scrollIntoView(); };
    var mapa = function () { var c = document.getElementById('mp-mapa'); if (c && window.Mapa) Mapa.montar(c); rolar(); };
    if (window.Mapa) mapa(); else BD.script('js/nucleo/mapa.js').then(mapa, function () { var c = document.getElementById('mp-mapa'); if (c) c.innerHTML = ''; rolar(); });
  }
  meu.addEventListener('change', function (e) {
    if (e.target.id === 'mp-sons') Interacao.definirSons(e.target.checked);
    if (e.target.id === 'mp-calmo') Interacao.definirCalmo(e.target.checked);
    if (e.target.id === 'mp-importar' && e.target.files[0]) {
      var r = new FileReader();
      r.onload = function () { var ok = P.importar(String(r.result)); $('#mp-dados-msg').textContent = T(ok ? 'Cópia trazida! Recarregando...' : 'Este arquivo não é uma cópia válida do progresso.'); if (ok) setTimeout(function () { location.reload(); }, 900); };
      r.readAsText(e.target.files[0]);
    }
  });
  meu.addEventListener('click', function (e) {
    if (e.target.closest('[data-ex-abrir]')) {
      editando = true; desenhar(el, { porId: porId, estrelas: estrelas });
      var c = document.getElementById('ex-cartao'); c.scrollIntoView({ block: 'start' }); var p = c.querySelector('.ex-opcoes button'); if (p) p.focus({ preventScroll: true });
      return;
    }
    if (e.target.closest('#mp-exportar')) {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([P.exportar()], { type: 'application/json' }));
      a.download = 'biblia-em-desenhos-progresso.json'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    }
    if (e.target.closest('#mp-apagar') && confirm(T('Apagar todo o progresso dos jogos neste aparelho? Isso não pode ser desfeito.'))) { P.apagar(); desenhar(el, { porId: porId, estrelas: estrelas }); $('#mp-dados-msg').textContent = T('Progresso apagado.'); }
  });

  return { desenhar: desenhar };
})();
