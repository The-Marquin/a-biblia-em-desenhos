/* Devocional diário, filmes e séries e aulas para professores.
   Os textos estão em português; as traduções ficam em ferramentas/traducao/ui_extras.py. */

/* [tema, versículo, capítulo para ler, pergunta para pensar, oração] */
var DEVOCIONAL = [
  ['O amor de Deus', 'João 3:16', '1 João 4', 'Como você pode mostrar hoje o amor que recebeu de Deus?', 'Senhor, obrigado por me amar primeiro. Ensina-me a amar como tu amas.'],
  ['Paz no coração', 'Filipenses 4:7', 'Filipenses 4', 'O que está tirando a sua paz? Entregue isso a Deus em oração.', 'Pai, entrego a ti as minhas preocupações. Guarda o meu coração com a tua paz.'],
  ['Confiar em Deus', 'Provérbios 3:5', 'Provérbios 3', 'Em que parte da sua vida você precisa confiar mais em Deus?', 'Senhor, quero confiar em ti de todo o coração, mesmo quando não entendo.'],
  ['Forças renovadas', 'Isaías 40:31', 'Isaías 40', 'Onde você está cansado? Como Deus pode renovar as suas forças?', 'Deus, renova as minhas forças hoje.'],
  ['Perdoar', 'Efésios 4:32', 'Mateus 18', 'Há alguém que você precisa perdoar?', 'Pai, assim como tu me perdoaste, ajuda-me a perdoar.'],
  ['Gratidão', '1 Tessalonicenses 5:18', 'Salmos 103', 'Diga três coisas pelas quais você é grato hoje.', 'Obrigado, Senhor, por tudo o que tens feito por mim.'],
  ['O bom pastor', 'João 10:11', 'Salmos 23', 'Como Jesus tem cuidado de você?', 'Jesus, meu pastor, guia os meus passos hoje.'],
  ['Sem medo', 'Isaías 41:10', 'Salmos 91', 'Que medo você pode entregar a Deus hoje?', 'Senhor, quando eu tiver medo, lembra-me de que estás comigo.'],
  ['Fé', 'Hebreus 11:1', 'Hebreus 11', 'Qual promessa de Deus você está esperando com fé?', 'Aumenta a minha fé, Senhor.'],
  ['Tempo com Deus', 'Mateus 6:6', 'Mateus 6', 'Como está o seu tempo a sós com Deus?', 'Pai, ensina-me a orar e a ouvir a tua voz.'],
  ['Salvos pela graça', 'Efésios 2:8', 'Efésios 2', 'O que significa para você ser salvo pela graça?', 'Obrigado pela tua graça, que eu não mereço.'],
  ['Esperança', 'Romanos 15:13', 'Romanos 8', 'Onde você precisa de esperança hoje?', 'Deus da esperança, enche-me de alegria e de paz.'],
  ['Servir', 'Filipenses 2:3', 'Filipenses 2', 'Como você pode servir alguém hoje?', 'Jesus, dá-me um coração humilde como o teu.'],
  ['A Palavra de Deus', '2 Timóteo 3:16', 'Salmos 119', 'Que lugar a Bíblia tem tido no seu dia a dia?', 'Senhor, que a tua Palavra seja luz para o meu caminho.'],
  ['Alegria', 'Neemias 8:10', 'Habacuque 3', 'O que rouba a sua alegria? Onde está a alegria verdadeira?', 'A alegria do Senhor é a minha força.'],
  ['Amar o próximo', '1 Coríntios 13:4', '1 Coríntios 13', 'Que atitude de amor você pode ter hoje em casa?', 'Senhor, faz de mim alguém paciente e bondoso.'],
  ['Primeiro o Reino', 'Mateus 6:33', 'Lucas 12', 'O que você tem buscado em primeiro lugar?', 'Pai, ajuda-me a buscar primeiro o teu Reino.'],
  ['Um novo começo', '2 Coríntios 5:17', 'João 3', 'O que Deus está fazendo de novo em você?', 'Faz de mim uma nova criatura, Senhor.'],
  ['Descanso', 'Mateus 11:28', 'Salmos 62', 'Que peso você precisa entregar a Jesus?', 'Jesus, venho a ti cansado. Dá-me descanso.'],
  ['Sabedoria', 'Tiago 1:5', 'Tiago 1', 'Que decisão você precisa tomar com a sabedoria de Deus?', 'Senhor, dá-me sabedoria para hoje.'],
  ['Família', 'Josué 24:15', 'Colossenses 3', 'Como você pode abençoar alguém da sua família hoje?', 'Senhor, abençoa a minha casa. Que nós te sirvamos.'],
  ['Luz do mundo', 'Mateus 5:16', 'Mateus 5', 'Como a sua vida pode mostrar Jesus às pessoas hoje?', 'Que a minha vida brilhe para a tua glória.'],
  ['Paciência', 'Romanos 12:12', 'Romanos 12', 'Em que você precisa ser mais paciente?', 'Senhor, ensina-me a esperar no teu tempo.'],
  ['A cruz', 'Romanos 5:8', 'Isaías 53', 'O que a cruz de Jesus diz sobre o seu valor para Deus?', 'Jesus, obrigado por dar a tua vida por mim.'],
  ['Ressurreição', 'João 11:25', '1 Coríntios 15', 'Como a ressurreição de Jesus muda o jeito de ver a vida?', 'Senhor, obrigado pela vida eterna em ti.'],
  ['O fruto do Espírito', 'Gálatas 5:22', 'Gálatas 5', 'Qual fruto do Espírito você mais precisa hoje?', 'Espírito Santo, produz em mim o teu fruto.'],
  ['Deus é fiel', 'Lamentações 3:23', 'Lamentações 3', 'Lembre-se de uma vez em que Deus foi fiel com você.', 'Grande é a tua fidelidade, Senhor.'],
  ['Generosidade', '2 Coríntios 9:7', 'Atos 4', 'Com quem você pode repartir algo hoje?', 'Senhor, faz de mim alguém generoso.'],
  ['Jesus vai voltar', 'João 14:3', 'João 14', 'Como viver hoje esperando a volta de Jesus?', 'Vem, Senhor Jesus. Prepara o meu coração.'],
  ['Louvar a Deus', 'Hebreus 13:15', 'Salmos 150', 'Separe um momento hoje só para louvar a Deus.', 'Tudo o que tem fôlego louve ao Senhor!']
];

/* Filmes e séries. [título, título original, ano, para quem (c = crianças, j = jovens, f = família),
   descrição, link gratuito (ou '' para procurar onde assistir), 's' se for série] */
var FILMES = [
  ['Superbook', 'Superbook', 2011, 'c', 'Três amigos viajam no tempo e vivem as histórias da Bíblia.', '#criancas', 's'],
  ['A Casa Voadora', 'The Flying House', 1982, 'c', 'Desenho clássico em que crianças viajam até o tempo de Jesus.', '#criancas', 's'],
  ['3 Palavrinhas', '3 Palavrinhas', 2011, 'c', 'Músicas e desenhos para os pequenos aprenderem sobre Deus.', '#criancas', 's'],
  ['A história de Jesus para crianças', 'The Story of Jesus for Children', 2000, 'c', 'A vida de Jesus contada do ponto de vista de crianças da época.', 'https://www.jesusfilm.org', ''],
  ['A Estrela de Belém', 'The Star', 2017, 'c', 'Um burrinho e seus amigos vivem a história do primeiro Natal.', '', ''],
  ['O Príncipe do Egito', 'The Prince of Egypt', 1998, 'f', 'Animação sobre Moisés e a libertação do povo de Israel.', '', ''],
  ['O Peregrino', 'The Pilgrim\'s Progress', 2019, 'f', 'Animação do livro clássico sobre a jornada de um cristão até a Cidade Celestial.', '', ''],
  ['As Crônicas de Nárnia: O Leão, a Feiticeira e o Guarda-Roupa', 'The Chronicles of Narnia: The Lion, the Witch and the Wardrobe', 2005, 'f', 'Quatro irmãos chegam a Nárnia, onde o leão Aslam dá a vida para salvar um deles.', '', ''],
  ['Jesus', 'Jesus', 1979, 'f', 'A vida de Jesus segundo o Evangelho de Lucas, dublada em centenas de línguas.', 'https://www.jesusfilm.org', ''],
  ['The Chosen: Os Escolhidos', 'The Chosen', 2019, 'j', 'Série sobre Jesus e as pessoas que andaram com ele.', 'https://www.thechosen.tv', 's'],
  ['Desafiando Gigantes', 'Facing the Giants', 2006, 'j', 'Um técnico de futebol americano aprende a confiar em Deus em meio às derrotas.', '', ''],
  ['Eu Só Posso Imaginar', 'I Can Only Imagine', 2018, 'j', 'A história real por trás de uma das canções cristãs mais conhecidas.', '', ''],
  ['A Revolução de Jesus', 'Jesus Revolution', 2023, 'j', 'Jovens dos anos 1970 encontram Jesus num grande despertar espiritual.', '', ''],
  ['Quarto de Guerra', 'War Room', 2015, 'f', 'Uma família em crise descobre o poder da oração.', '', ''],
  ['Corajosos', 'Courageous', 2011, 'f', 'Quatro policiais assumem o compromisso de serem pais presentes.', '', ''],
  ['Milagres do Paraíso', 'Miracles from Heaven', 2016, 'f', 'A história real de uma menina e da fé da sua família durante uma doença.', '', ''],
  ['O Céu é de Verdade', 'Heaven Is for Real', 2014, 'f', 'Um menino conta ao pai o que viu durante uma cirurgia.', '', ''],
  ['Superação: O Milagre da Fé', 'Breakthrough', 2019, 'f', 'A história real de um menino que caiu num lago congelado e da mãe que não parou de orar.', '', ''],
  ['A Paixão de Cristo', 'The Passion of the Christ', 2004, 'j', 'As últimas horas de Jesus, da oração no Getsêmani à cruz e à ressurreição. Tem cenas fortes: para jovens e adultos.', '', '']
];

/* Aulas para professores de escola bíblica, uma para cada parte da história.
   [parte (índice em PARTES), objetivo, versículo para decorar, perguntas, atividade, para levar para casa] */
var AULAS = [
  [0, 'Mostrar que Deus criou tudo com amor e que o pecado nos afastou dele.', 'Gênesis 1:1', ['O que Deus criou em cada dia?', 'Por que Adão e Eva se esconderam de Deus?', 'Como Deus cuidou de Noé e da sua família?'], 'Peça para cada criança desenhar a parte da criação de que mais gosta e montem juntos um mural.', 'Agradecer a Deus por uma coisa que ele criou.'],
  [1, 'Aprender que Deus cumpre as suas promessas, mesmo quando demora.', 'Gênesis 50:20', ['O que Deus prometeu a Abraão?', 'Como José tratou os irmãos que o venderam?', 'Você já esperou muito por alguma coisa?'], 'Faça a túnica colorida de José com retalhos de papel colorido.', 'Perdoar alguém, como José perdoou os irmãos.'],
  [2, 'Ver que Deus ouve o clamor do seu povo e o liberta.', 'Êxodo 14:14', ['Por que o povo de Israel clamou a Deus?', 'Como Deus abriu o mar Vermelho?', 'Quais são os Dez Mandamentos que você lembra?'], 'Encenem a travessia do mar Vermelho com dois lençóis azuis fazendo as águas.', 'Escolher um mandamento para praticar durante a semana.'],
  [3, 'Mostrar que Deus é fiel e dá vitória a quem confia nele.', 'Josué 1:9', ['O que aconteceu com as muralhas de Jericó?', 'Como Rute mostrou que era leal a Noemi?', 'Do que você tem medo? Deus está com você?'], 'Construam as muralhas de Jericó com caixas e derrubem com um grito de louvor.', 'Lembrar de Josué 1:9 quando tiver medo.'],
  [4, 'Aprender que Deus olha o coração e usa quem confia nele.', '1 Samuel 16:7', ['Por que Deus escolheu Davi, o menor dos irmãos?', 'Como Davi venceu Golias?', 'O que Salomão pediu a Deus?'], 'Joguem "Davi e Golias": cada criança diz um "gigante" (medo) e o derruba com uma bolinha de papel.', 'Orar por coragem para enfrentar um "gigante".'],
  [5, 'Ver que Deus fala por meio dos profetas e cuida de quem o obedece.', 'Jonas 2:9', ['Por que Jonas fugiu de Deus?', 'Como Deus alimentou Elias?', 'O que Deus prometeu sobre o Messias?'], 'Façam um grande peixe de papel e coloquem dentro a oração de Jonas.', 'Obedecer logo da primeira vez em casa.'],
  [6, 'Aprender a ser fiel a Deus mesmo longe de casa e em tempos difíceis.', 'Daniel 6:22', ['Por que Daniel foi jogado na cova dos leões?', 'Como Ester ajudou o seu povo?', 'O que Neemias reconstruiu?'], 'Montem a cova dos leões com bichos de papel e contem a história de novo.', 'Orar todo dia, como Daniel.'],
  [7, 'Conhecer Jesus, o Filho de Deus, que veio nos salvar.', 'João 3:16', ['Onde Jesus nasceu?', 'Qual milagre de Jesus você acha mais incrível?', 'Por que Jesus morreu na cruz e ressuscitou?'], 'Façam uma linha do tempo da vida de Jesus com desenhos, do nascimento à ressurreição.', 'Contar para alguém o que Jesus fez por nós.'],
  [8, 'Ver como a igreja nasceu e esperar com alegria a volta de Jesus.', 'Atos 1:8', ['O que aconteceu no dia de Pentecostes?', 'Como Paulo mudou depois de encontrar Jesus?', 'Como será quando Jesus voltar?'], 'Escrevam cartas como Paulo: cada criança escreve um bilhete de ânimo para um colega.', 'Convidar um amigo para ouvir sobre Jesus.']
];
