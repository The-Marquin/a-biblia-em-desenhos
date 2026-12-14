/* Conteúdo das atividades. Para criar mais, é só acrescentar itens nestas listas. */

/* Quiz: [pergunta, [opções], índice da certa, explicação, referência, título da cena desenhada, tema]
   temas: at (Antigo Testamento), nt (Jesus e a igreja), biblia (Conhecendo a Bíblia) */
var QUIZ = [
  ['Em quantos dias Deus criou o mundo antes de descansar?', ['Três', 'Seis', 'Sete', 'Quarenta'], 1, 'Deus criou tudo em seis dias e descansou no sétimo.', 'Gênesis 2:2', 'Deus cria o mundo', 'at'],
  ['O que Deus colocou nas nuvens como sinal da promessa feita a Noé?', ['Uma estrela', 'Um arco-íris', 'Uma pomba', 'Um relâmpago'], 1, 'O arco-íris é o sinal de que Deus nunca mais destruiria a terra com um dilúvio.', 'Gênesis 9:13', 'A arca de Noé', 'at'],
  ['Qual ave voltou para a arca com uma folha de oliveira no bico?', ['Um corvo', 'Uma pomba', 'Uma águia', 'Um pardal'], 1, 'A pomba trouxe a folha, e Noé soube que as águas tinham baixado.', 'Gênesis 8:11', 'A arca de Noé', 'at'],
  ['Deus disse que a descendência de Abraão seria numerosa como...', ['as estrelas do céu', 'as árvores da floresta', 'os peixes do rio', 'as montanhas'], 0, 'Deus levou Abraão para fora numa noite e mandou contar as estrelas.', 'Gênesis 15:5', 'A promessa a Abraão', 'at'],
  ['Quem ganhou do pai uma túnica colorida?', ['Davi', 'José', 'Moisés', 'Esaú'], 1, 'Jacó amava José e lhe deu uma túnica especial, o que causou inveja nos irmãos.', 'Gênesis 37:3', 'José e a túnica colorida', 'at'],
  ['Onde o bebê Moisés foi escondido?', ['Num barco de pesca', 'Num cesto entre os juncos do rio', 'Numa caverna', 'Num poço'], 1, 'A mãe de Moisés o colocou num cesto à beira do rio Nilo.', 'Êxodo 2:3', 'O bebê no cesto', 'at'],
  ['Como Deus chamou Moisés no deserto?', ['Num sonho', 'De dentro de uma sarça que ardia', 'Por meio de uma pomba', 'Escrevendo na areia'], 1, 'A sarça pegava fogo, mas não se queimava, e Deus falou do meio dela.', 'Êxodo 3:2', 'A sarça que ardia', 'at'],
  ['Quantas pragas Deus enviou sobre o Egito?', ['Sete', 'Dez', 'Doze', 'Três'], 1, 'Foram dez pragas, da água em sangue até a morte dos primogênitos.', 'Êxodo 12:29', 'As dez pragas', 'at'],
  ['Como se chamava o pão que caía do céu no deserto?', ['Maná', 'Fermento', 'Trigo', 'Bolo'], 0, 'O povo chamou aquele alimento de maná.', 'Êxodo 16:31', 'Pão do céu', 'at'],
  ['Quantos mandamentos Deus escreveu nas tábuas de pedra?', ['Dois', 'Sete', 'Dez', 'Doze'], 2, 'Deus deu os Dez Mandamentos no monte Sinai.', 'Êxodo 34:28', 'Os Dez Mandamentos', 'at'],
  ['No sétimo dia, quantas voltas o povo deu ao redor de Jericó?', ['Uma', 'Três', 'Sete', 'Doze'], 2, 'No sétimo dia deram sete voltas, tocaram as trombetas e as muralhas caíram.', 'Josué 6:15', 'As muralhas de Jericó', 'at'],
  ['Com quantos homens Gideão venceu os midianitas?', ['Trezentos', 'Mil', 'Doze', 'Cinco mil'], 0, 'Deus quis mostrar que a vitória vinha dele, e não do tamanho do exército.', 'Juízes 7:7', 'Gideão e os trezentos', 'at'],
  ['Quem disse a Noemi: o teu Deus será o meu Deus?', ['Ester', 'Rute', 'Ana', 'Sara'], 1, 'Rute, a moabita, não abandonou a sogra Noemi.', 'Rute 1:16', 'Rute, a estrangeira fiel', 'at'],
  ['Qual menino ouviu Deus chamar o seu nome durante a noite?', ['Davi', 'Samuel', 'José', 'Daniel'], 1, 'Samuel respondeu: Fala, porque o teu servo ouve.', '1 Samuel 3:10', 'O menino Samuel', 'at'],
  ['Com o que Davi derrubou o gigante Golias?', ['Uma espada', 'Uma pedra e uma funda', 'Uma lança', 'Um arco e flecha'], 1, 'Uma única pedra acertou a testa do gigante.', '1 Samuel 17:49', 'Davi e Golias', 'at'],
  ['O que o rei Salomão pediu a Deus?', ['Riquezas', 'Sabedoria', 'Vida longa', 'Vitória sobre os inimigos'], 1, 'Salomão pediu um coração sábio para governar o povo.', '1 Reis 3:9', 'Salomão e o templo', 'at'],
  ['Como o profeta Elias foi levado ao céu?', ['Por uma escada', 'Num redemoinho, com um carro de fogo', 'Numa nuvem branca', 'Num grande peixe'], 1, 'Um carro de fogo separou Elias e Eliseu, e Elias subiu num redemoinho.', '2 Reis 2:11', 'O carro de fogo', 'at'],
  ['Quanto tempo Jonas ficou dentro do grande peixe?', ['Um dia', 'Três dias e três noites', 'Sete dias', 'Quarenta dias'], 1, 'Lá dentro, Jonas orou, e Deus fez o peixe devolvê-lo à praia.', 'Jonas 1:17', 'Jonas e o grande peixe', 'at'],
  ['Quem foi jogado na cova dos leões por continuar orando?', ['Daniel', 'Jeremias', 'Isaías', 'Neemias'], 0, 'Deus enviou seu anjo e fechou a boca dos leões.', 'Daniel 6:22', 'Daniel na cova dos leões', 'at'],
  ['Quantos homens o rei viu andando dentro da fornalha?', ['Três', 'Quatro', 'Dois', 'Sete'], 1, 'Três foram jogados, mas o rei viu quatro, e o quarto parecia um filho dos deuses.', 'Daniel 3:25', 'A fornalha ardente', 'at'],
  ['Em que cidade Jesus nasceu?', ['Nazaré', 'Jerusalém', 'Belém', 'Cafarnaum'], 2, 'Jesus nasceu em Belém, como o profeta Miqueias tinha anunciado.', 'Lucas 2:4', 'Nasce Jesus', 'nt'],
  ['Qual anjo anunciou a Maria que ela seria mãe de Jesus?', ['Miguel', 'Gabriel', 'Rafael', 'Querubim'], 1, 'O anjo Gabriel foi enviado por Deus a Nazaré.', 'Lucas 1:26', 'O anjo visita Maria', 'nt'],
  ['Que presentes os magos levaram a Jesus?', ['Ouro, incenso e mirra', 'Pão, vinho e azeite', 'Prata, joias e roupas', 'Cordeiros e pombas'], 0, 'Eles abriram seus tesouros e o adoraram.', 'Mateus 2:11', 'Os magos e a estrela', 'nt'],
  ['Em que rio Jesus foi batizado?', ['Nilo', 'Jordão', 'Eufrates', 'Tigre'], 1, 'João Batista batizou Jesus no rio Jordão.', 'Mateus 3:13', 'O batismo no Jordão', 'nt'],
  ['Quantos apóstolos Jesus escolheu?', ['Sete', 'Doze', 'Setenta', 'Três'], 1, 'Depois de orar a noite toda, Jesus escolheu doze.', 'Lucas 6:13', 'Venham, sigam-me', 'nt'],
  ['O menino tinha quantos pães e peixes quando Jesus alimentou a multidão?', ['5 pães e 2 peixes', '7 pães e 3 peixes', '2 pães e 5 peixes', '12 pães e 12 peixes'], 0, 'Com tão pouco, Jesus alimentou cerca de cinco mil homens, e sobraram doze cestos.', 'João 6:9', 'Pães e peixes para todos', 'nt'],
  ['O que Jesus disse ao vento e ao mar durante a tempestade?', ['Vão embora!', 'Cala-te, aquieta-te', 'Esperem um pouco', 'Obedeçam a Pedro'], 1, 'Houve grande calmaria, e os discípulos ficaram admirados.', 'Marcos 4:39', 'Jesus acalma a tempestade', 'nt'],
  ['Por que Zaqueu subiu numa árvore?', ['Para colher frutas', 'Porque era baixinho e queria ver Jesus', 'Para se esconder dos soldados', 'Para pregar à multidão'], 1, 'Jesus parou, olhou para cima e foi à casa dele.', 'Lucas 19:3-4', 'Zaqueu na árvore', 'nt'],
  ['Na parábola, o que o pai fez quando o filho voltou para casa?', ['Mandou embora', 'Correu, abraçou e fez uma festa', 'Deu um castigo', 'Fingiu não ver'], 1, 'Assim é o amor de Deus por quem se arrepende.', 'Lucas 15:20', 'O filho que voltou', 'nt'],
  ['Há quantos dias Lázaro estava no túmulo quando Jesus chegou?', ['Um', 'Três', 'Quatro', 'Sete'], 2, 'Mesmo assim, Jesus chamou: Lázaro, sai para fora!', 'João 11:17', 'Lázaro, sai para fora', 'nt'],
  ['Em que dia Jesus ressuscitou?', ['No mesmo dia', 'No terceiro dia', 'No sétimo dia', 'Depois de quarenta dias'], 1, 'Jesus ressuscitou ao terceiro dia, como tinha anunciado.', 'Lucas 24:7', 'Ele ressuscitou!', 'nt'],
  ['O que apareceu sobre os discípulos no dia de Pentecostes?', ['Línguas como de fogo', 'Uma chuva de maná', 'Uma estrela brilhante', 'Um arco-íris'], 0, 'Eles ficaram cheios do Espírito Santo.', 'Atos 2:3', 'Pentecostes', 'nt'],
  ['Qual era o nome de Paulo antes de encontrar Jesus?', ['Silas', 'Saulo', 'Simão', 'Barnabé'], 1, 'Saulo perseguia os cristãos até que Jesus apareceu a ele no caminho de Damasco.', 'Atos 9:4', 'Saulo encontra Jesus', 'nt'],
  ['Quem sabe o dia e a hora em que Jesus vai voltar?', ['Os anjos', 'Ninguém, só o Pai', 'Os profetas', 'Os apóstolos'], 1, 'Por isso a Bíblia pede que estejamos sempre prontos.', 'Mateus 24:36', 'Jesus vai voltar', 'nt'],
  ['Segundo o Apocalipse, o que Deus fará com as lágrimas do seu povo?', ['Vai guardá-las', 'Vai limpar todas elas', 'Vai transformá-las em chuva', 'Nada'], 1, 'Não haverá mais morte, nem choro, nem dor.', 'Apocalipse 21:4', 'Tudo se fará novo', 'nt'],
  ['Qual é o primeiro livro da Bíblia?', ['Êxodo', 'Gênesis', 'Salmos', 'Mateus'], 1, 'Gênesis quer dizer origem, e começa com a criação.', 'Gênesis 1:1', 'Deus cria o mundo', 'biblia'],
  ['Quantos livros tem a Bíblia usada pelas igrejas evangélicas?', ['39', '27', '66', '73'], 2, 'São 39 no Antigo Testamento e 27 no Novo. A Bíblia católica tem 73.', '', 'Isaías anuncia o Messias', 'biblia'],
  ['Qual livro da Bíblia tem mais capítulos?', ['Isaías', 'Salmos', 'Gênesis', 'Jeremias'], 1, 'Salmos tem 150 capítulos, cada um é um cântico ou oração.', 'Salmos 150:6', 'O rei Davi', 'biblia'],
  ['Quais são os quatro livros que contam a vida de Jesus?', ['Mateus, Marcos, Lucas e João', 'Gênesis, Êxodo, Levítico e Números', 'Atos, Romanos, Gálatas e Efésios', 'Pedro, Tiago, João e Judas'], 0, 'Esses quatro livros são chamados de Evangelhos, que quer dizer boa notícia.', 'Marcos 1:1', 'O Sermão do Monte', 'biblia'],
  ['Qual é o último livro da Bíblia?', ['Malaquias', 'Judas', 'Apocalipse', 'Atos'], 2, 'O Apocalipse fala da vitória final de Jesus e do novo céu e nova terra.', 'Apocalipse 22:20', 'Tudo se fará novo', 'biblia'],
  ['Quem escreveu a maior parte das cartas do Novo Testamento?', ['Pedro', 'Paulo', 'João', 'Tiago'], 1, 'Paulo escreveu treze cartas, de Romanos a Filemom.', 'Romanos 1:1', 'Paulo leva o evangelho', 'biblia'],
  ['Qual versículo diz que Deus amou o mundo e deu o seu Filho?', ['Salmos 23:1', 'João 3:16', 'Gênesis 1:1', 'Romanos 3:23'], 1, 'João 3:16 é um dos versículos mais conhecidos da Bíblia.', 'João 3:16', 'A cruz', 'biblia']
];

/* Cruzadinhas: cada tema tem [resposta, dica, referência]. Respostas sem acento. */
var CRUZADINHAS = [
  { id: 'genesis', n: 'No princípio', palavras: [
    ['SERPENTE', 'Enganou Eva no jardim', 'Gênesis 3:1'],
    ['ARCOIRIS', 'Sinal da promessa de Deus nas nuvens', 'Gênesis 9:13'],
    ['ABRAAO', 'Deus mandou que ele contasse as estrelas', 'Gênesis 15:5'],
    ['ISAQUE', 'O filho prometido de Abraão e Sara', 'Gênesis 21:3'],
    ['BABEL', 'Torre onde as línguas foram confundidas', 'Gênesis 11:9'],
    ['JACO', 'Sonhou com uma escada até o céu', 'Gênesis 28:12'],
    ['JOSE', 'Ganhou uma túnica colorida', 'Gênesis 37:3'],
    ['EDEN', 'Jardim onde Deus colocou Adão e Eva', 'Gênesis 2:8'],
    ['ARCA', 'Barco que Noé construiu', 'Gênesis 6:14'],
    ['NOE', 'Homem justo que obedeceu e construiu a arca', 'Gênesis 6:9'],
    ['ABEL', 'Pastor de ovelhas, irmão de Caim', 'Gênesis 4:2']
  ] },
  { id: 'herois', n: 'Heróis da fé', palavras: [
    ['MOISES', 'Abriu o mar com a vara estendida', 'Êxodo 14:21'],
    ['JOSUE', 'Liderou o povo em Jericó', 'Josué 6:2'],
    ['GIDEAO', 'Venceu com trezentos homens', 'Juízes 7:7'],
    ['SANSAO', 'Tinha muita força e cabelo comprido', 'Juízes 16:17'],
    ['RUTE', 'Estrangeira fiel à sogra Noemi', 'Rute 1:16'],
    ['SAMUEL', 'Menino que ouviu Deus chamar à noite', '1 Samuel 3:10'],
    ['GOLIAS', 'Gigante filisteu', '1 Samuel 17:4'],
    ['ELIAS', 'Fogo caiu do céu quando ele orou', '1 Reis 18:38'],
    ['DANIEL', 'Passou a noite com os leões', 'Daniel 6:16'],
    ['ESTER', 'Rainha que salvou o seu povo', 'Ester 4:14'],
    ['JONAS', 'Foi engolido por um grande peixe', 'Jonas 1:17'],
    ['DAVI', 'Pastor que se tornou rei', '1 Samuel 16:13']
  ] },
  { id: 'jesus', n: 'A vida de Jesus', palavras: [
    ['MANJEDOURA', 'Onde Jesus foi deitado ao nascer', 'Lucas 2:7'],
    ['GABRIEL', 'Anjo que visitou Maria', 'Lucas 1:26'],
    ['BELEM', 'Cidade onde Jesus nasceu', 'Lucas 2:4'],
    ['JORDAO', 'Rio onde Jesus foi batizado', 'Mateus 3:13'],
    ['PEDRO', 'Pescador que se tornou discípulo', 'Mateus 4:18'],
    ['ZAQUEU', 'Subiu numa árvore para ver Jesus', 'Lucas 19:4'],
    ['LAZARO', 'Amigo que Jesus ressuscitou', 'João 11:43'],
    ['CEIA', 'Última refeição de Jesus com os discípulos', 'Lucas 22:14'],
    ['CRUZ', 'Onde Jesus morreu por nós', 'João 19:17'],
    ['TUMULO', 'Estava vazio no domingo de manhã', 'Lucas 24:2'],
    ['PASTOR', 'Jesus disse: eu sou o bom...', 'João 10:11'],
    ['PAO', 'Jesus disse: eu sou o ... da vida', 'João 6:35']
  ] }
];

/* Quem sou eu? [nome, [dicas, da mais difícil para a mais fácil], referência, título da cena desenhada] */
var QUEM_SOU = [
  ['Noé', ['Construí uma coisa enorme longe do mar.', 'Deus me mandou levar animais de cada espécie.', 'Choveu quarenta dias e quarenta noites.', 'Depois do dilúvio, vi um arco-íris no céu.'], 'Gênesis 6:14', 'A arca de Noé'],
  ['Abraão', ['Saí da minha terra sem saber para onde ia.', 'Deus me pediu para olhar para o céu e contar as estrelas.', 'Fui pai quando já era bem velhinho.', 'Meu filho se chamava Isaque.'], 'Gênesis 12:1', 'A promessa a Abraão'],
  ['José', ['Eu tinha onze irmãos.', 'Ganhei do meu pai uma túnica especial.', 'Fui vendido e levado para o Egito.', 'Expliquei os sonhos do faraó e virei governador.'], 'Gênesis 37:3', 'José e a túnica colorida'],
  ['Moisés', ['Quando era bebê, fui colocado num cesto no rio.', 'Vi um arbusto pegando fogo que não se queimava.', 'Levantei meu cajado e o mar se abriu.', 'Recebi de Deus os Dez Mandamentos.'], 'Êxodo 14:21', 'O mar se abre'],
  ['Samuel', ['Minha mãe orou muito para eu nascer.', 'Cresci no templo, ajudando o sacerdote Eli.', 'Ouvi Deus me chamar no meio da noite.', 'Respondi: fala, Senhor, que o teu servo ouve.'], '1 Samuel 3:10', 'O menino Samuel'],
  ['Davi', ['Eu cuidava das ovelhas do meu pai.', 'Tocava harpa e escrevi muitos salmos.', 'Venci um gigante com uma funda e uma pedra.', 'Me tornei rei de Israel.'], '1 Samuel 17:50', 'Davi e Golias'],
  ['Rute', ['Eu não era israelita: vim de Moabe.', 'Não quis deixar minha sogra sozinha.', 'Eu disse: o teu povo será o meu povo.', 'Colhia espigas no campo de Boaz.'], 'Rute 1:16', 'Rute, a estrangeira fiel'],
  ['Elias', ['Fui alimentado por corvos.', 'Desafiei os profetas de Baal no monte Carmelo.', 'Orei e desceu fogo do céu.', 'Subi ao céu num carro de fogo.'], '1 Reis 18:38', 'Elias e o fogo do céu'],
  ['Jonas', ['Deus me mandou ir a Nínive.', 'Fugi num navio na direção contrária.', 'Fui jogado no mar durante uma tempestade.', 'Fiquei três dias dentro de um grande peixe.'], 'Jonas 1:17', 'Jonas e o grande peixe'],
  ['Daniel', ['Fui levado para a Babilônia quando era jovem.', 'Não quis comer a comida do rei.', 'Orava três vezes por dia, com a janela aberta.', 'Passei uma noite inteira com os leões.'], 'Daniel 6:22', 'Daniel na cova dos leões'],
  ['Ester', ['Fui criada pelo meu primo Mardoqueu.', 'Me tornei rainha da Pérsia.', 'Arrisquei a vida para falar com o rei.', 'Ajudei a salvar o meu povo.'], 'Ester 4:16', 'A rainha Ester'],
  ['Maria', ['Eu era noiva de um carpinteiro.', 'O anjo Gabriel me trouxe uma notícia.', 'Viajei até Belém e lá não havia lugar na hospedaria.', 'Sou a mãe de Jesus.'], 'Lucas 1:30', 'O anjo visita Maria'],
  ['Pedro', ['Eu era pescador no mar da Galileia.', 'Andei sobre as águas por um momento.', 'Neguei Jesus três vezes, e depois fui perdoado.', 'Preguei no dia de Pentecostes.'], 'Mateus 4:18', 'Venham, sigam-me'],
  ['Zaqueu', ['Eu era cobrador de impostos.', 'Era muito rico.', 'Era baixinho e não conseguia ver por cima da multidão.', 'Subi numa árvore para ver Jesus passar.'], 'Lucas 19:4', 'Zaqueu na árvore'],
  ['Paulo', ['Eu perseguia os cristãos.', 'Uma luz forte me deixou cego no caminho de Damasco.', 'Meu nome antes era Saulo.', 'Viajei muito e escrevi várias cartas da Bíblia.'], 'Atos 9:3', 'Saulo encontra Jesus']
];

/* Complete o versículo (Bíblia Livre): [referência, texto, palavra escondida, 3 opções erradas] */
var VERSICULOS = [
  ['João 3:16', 'Porque Deus amou o mundo de tal maneira, que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.', 'amou', ['criou', 'chamou', 'olhou']],
  ['Salmos 23:1', 'O SENHOR é meu pastor, nada me faltará.', 'pastor', ['rei', 'amigo', 'guarda']],
  ['Gênesis 1:1', 'No princípio criou Deus os céus e a terra.', 'céus', ['mares', 'anjos', 'montes']],
  ['Filipenses 4:13', 'Posso todas as coisas em Cristo que me fortalece.', 'fortalece', ['chama', 'ensina', 'escuta']],
  ['Salmos 119:105', 'Tua palavra é lâmpada para os meus pés e luz para o meu caminho.', 'lâmpada', ['estrela', 'ponte', 'música']],
  ['Mateus 5:14', 'Vós sois a luz do mundo; não se pode esconder uma cidade fundada sobre o monte.', 'luz', ['sal', 'flor', 'voz']],
  ['João 14:6', 'Jesus lhe disse: Eu sou o caminho, a verdade, e a vida. Ninguém vem ao Pai, senão por mim.', 'caminho', ['pastor', 'pão', 'rei']],
  ['Provérbios 3:5', 'Confia no SENHOR com todo o teu coração, e não te apoies no teu próprio entendimento.', 'coração', ['força', 'dinheiro', 'voz']],
  ['1 João 4:8', 'Aquele que não ama não conhece a Deus, porque Deus é amor.', 'amor', ['luz', 'paz', 'vida']],
  ['Isaías 41:10', 'Não temas, porque eu estou contigo; não te assombres, porque eu sou teu Deus.', 'temas', ['chores', 'corras', 'durmas']],
  ['Mateus 11:28', 'Vinde a mim todos vós que estais cansados e sobrecarregados, e eu vos farei descansar.', 'descansar', ['trabalhar', 'correr', 'esperar']],
  ['Josué 1:9', 'Olha que te mando que te esforces e sejas valente: não temas nem desmaies, porque o SENHOR teu Deus será contigo onde quer que fores.', 'valente', ['rico', 'calado', 'sozinho']],
  ['Salmos 46:1', 'Deus é nosso refúgio e fortaleza, um socorro bem presente na angústia.', 'refúgio', ['segredo', 'juiz', 'caminho']],
  ['Lucas 2:11', 'Que hoje, na cidade de Davi, vos nasceu o Salvador, que é Cristo, o Senhor.', 'Salvador', ['profeta', 'guerreiro', 'sacerdote']],
  ['Mateus 28:6', 'Ele não está aqui, pois já ressuscitou, como disse. Vinde ver o lugar onde o Senhor jazia.', 'ressuscitou', ['dormiu', 'viajou', 'saiu']],
  ['Hebreus 11:1', 'Ora, a fé é a certeza das coisas que se esperam, e a prova das coisas que não se veem.', 'fé', ['paz', 'alegria', 'força']],
  ['Mateus 19:14', 'Mas Jesus disse: Deixai as crianças, e não as impeçais de vir a mim, porque delas é o Reino dos céus.', 'crianças', ['ovelhas', 'flores', 'estrelas']],
  ['Efésios 2:8', 'Porque pela graça sois salvos, por meio da fé; e isto não vem de vós; é dom de Deus.', 'graça', ['força', 'lei', 'obra']],
  ['1 Pedro 5:7', 'Lançando sobre ele toda a vossa ansiedade; porque ele tem cuidado de vós.', 'cuidado', ['pressa', 'medo', 'raiva']],
  ['Salmos 118:24', 'Este é o dia que o SENHOR fez; jubilemos e nos alegremos nele.', 'dia', ['ano', 'céu', 'mar']],
  ['João 8:32', 'E conhecereis a verdade, e a verdade vos libertará.', 'verdade', ['força', 'lei', 'estrada']],
  ['Atos 16:31', 'Crê no Senhor Jesus Cristo, e serás salvo, tu e a tua casa.', 'salvo', ['rico', 'sábio', 'forte']]
];

/* Ligue os pares: [personagem, o que combina com ele, referência] */
var PARES = [
  ['Noé', 'A arca e os animais', 'Gênesis 7:9'],
  ['Abraão', 'Contar as estrelas do céu', 'Gênesis 15:5'],
  ['José', 'A túnica colorida', 'Gênesis 37:3'],
  ['Moisés', 'As tábuas dos Dez Mandamentos', 'Êxodo 34:29'],
  ['Josué', 'As muralhas de Jericó', 'Josué 6:20'],
  ['Gideão', 'Os trezentos homens', 'Juízes 7:7'],
  ['Sansão', 'O cabelo comprido', 'Juízes 16:17'],
  ['Rute', 'As espigas no campo', 'Rute 2:2'],
  ['Samuel', 'A voz de Deus à noite', '1 Samuel 3:10'],
  ['Davi', 'A funda e a pedra', '1 Samuel 17:49'],
  ['Salomão', 'O templo de Jerusalém', '1 Reis 6:14'],
  ['Elias', 'O fogo do céu', '1 Reis 18:38'],
  ['Jonas', 'O grande peixe', 'Jonas 1:17'],
  ['Daniel', 'A cova dos leões', 'Daniel 6:16'],
  ['Ester', 'A coroa de rainha', 'Ester 2:17'],
  ['Neemias', 'Reconstruir os muros', 'Neemias 2:17'],
  ['Maria', 'A visita do anjo Gabriel', 'Lucas 1:26'],
  ['João Batista', 'O batismo no rio Jordão', 'Mateus 3:13'],
  ['Pedro', 'A rede de pesca', 'Lucas 5:6'],
  ['Zaqueu', 'Subir na árvore', 'Lucas 19:4'],
  ['Lázaro', 'Saiu do túmulo', 'João 11:44'],
  ['O bom samaritano', 'Cuidou do homem ferido', 'Lucas 10:34'],
  ['Paulo', 'A luz no caminho de Damasco', 'Atos 9:3'],
  ['Tomé', 'Tocar nas marcas de Jesus', 'João 20:27']
];

/* Verdadeiro ou falso: [frase, é verdadeira?, explicação, referência] */
var VF = [
  ['Deus criou o mundo em seis dias e descansou no sétimo.', true, 'Gênesis conta que Deus descansou no sétimo dia.', 'Gênesis 2:2'],
  ['Noé levou só os animais grandes para a arca.', false, 'Entraram animais de todas as espécies, grandes e pequenos.', 'Gênesis 7:14'],
  ['O sinal da promessa de Deus a Noé foi o arco-íris.', true, 'Deus colocou o arco nas nuvens como sinal.', 'Gênesis 9:13'],
  ['José foi vendido pelos próprios irmãos.', true, 'Os irmãos o venderam a mercadores que iam para o Egito.', 'Gênesis 37:28'],
  ['Moisés abriu o rio Jordão com o cajado.', false, 'Foi o mar Vermelho que se abriu quando Moisés estendeu a mão.', 'Êxodo 14:21'],
  ['No deserto, Deus mandou maná do céu para o povo comer.', true, 'O maná caía todas as manhãs.', 'Êxodo 16:15'],
  ['As muralhas de Jericó caíram depois que o povo gritou e tocou as trombetas.', true, 'O povo rodeou a cidade por sete dias.', 'Josué 6:20'],
  ['Davi venceu Golias com uma espada enorme.', false, 'Davi usou uma funda e uma pedra.', '1 Samuel 17:50'],
  ['Jonas ficou três dias dentro de um grande peixe.', true, 'Depois o peixe o deixou na praia.', 'Jonas 1:17'],
  ['Daniel foi jogado numa fornalha de fogo.', false, 'Daniel foi jogado na cova dos leões. Na fornalha estavam seus três amigos.', 'Daniel 6:16'],
  ['Jesus nasceu em Belém.', true, 'Maria e José viajaram até Belém, onde Jesus nasceu.', 'Lucas 2:4'],
  ['Os magos seguiram uma estrela até Jesus.', true, 'A estrela parou sobre o lugar onde estava o menino.', 'Mateus 2:9'],
  ['Jesus foi batizado no mar da Galileia.', false, 'Jesus foi batizado por João no rio Jordão.', 'Mateus 3:13'],
  ['Jesus transformou água em vinho numa festa de casamento.', true, 'Foi em Caná da Galileia, o primeiro sinal de Jesus.', 'João 2:11'],
  ['Jesus escolheu sete discípulos.', false, 'Jesus escolheu doze discípulos.', 'Marcos 3:14'],
  ['Com cinco pães e dois peixes, Jesus alimentou uma multidão.', true, 'Cerca de cinco mil homens comeram, e ainda sobraram doze cestos.', 'João 6:13'],
  ['Zaqueu subiu numa árvore porque era baixinho.', true, 'Ele queria ver Jesus passar.', 'Lucas 19:4'],
  ['Na parábola, o filho que voltou foi expulso pelo pai.', false, 'O pai correu, abraçou o filho e fez uma festa.', 'Lucas 15:20'],
  ['Jesus ressuscitou no terceiro dia.', true, 'O túmulo estava vazio no primeiro dia da semana.', 'Lucas 24:6'],
  ['Jesus disse que ia voltar.', true, 'Ele prometeu preparar um lugar e voltar para buscar os seus.', 'João 14:3'],
  ['A Bíblia tem 66 livros.', true, 'São 39 no Antigo Testamento e 27 no Novo.', ''],
  ['O primeiro livro do Novo Testamento é Apocalipse.', false, 'O primeiro é Mateus. Apocalipse é o último.', 'Mateus 1:1'],
  ['O Salmo 23 começa com: o Senhor é meu pastor.', true, 'É um dos salmos mais conhecidos, escrito por Davi.', 'Salmos 23:1'],
  ['Saulo, que perseguia os cristãos, passou a se chamar Paulo e anunciou Jesus.', true, 'Ele encontrou Jesus no caminho de Damasco.', 'Atos 9:3']
];
