/* Leituras: planos de leitura e textos para refletir.
   Leitura do dia: abreviações dos livros (como em livros.js), separadas por ";".
   Exemplos: "Gn 1-2", "Sl 23", "Gn 12; Gn 15", "Sl 119:1-48". */
var PLANOS = [
  { id: 'historia', t: 'A grande história da Bíblia', d: 'Os momentos principais, da criação até o céu novo e a terra nova. Combina com os desenhos do site.', cor: '#e8503a', dias: [
    'Gn 1-2', 'Gn 3', 'Gn 6-9', 'Gn 12; Gn 15', 'Gn 22', 'Gn 37', 'Gn 41', 'Gn 45', 'Êx 3', 'Êx 12', 'Êx 14', 'Êx 20', 'Js 6', 'Rt 1-4', '1Sm 16-17',
    '1Rs 18', 'Jn 1-4', 'Is 53', 'Dn 6', 'Lc 1-2', 'Mt 5-7', 'Mc 4', 'Lc 15', 'Jo 11', 'Lc 22-23', 'Jo 20', 'At 2', 'At 9', 'Rm 8', 'Ap 21-22'] },
  { id: 'passos', t: 'Primeiros passos na fé', d: 'Para quem está conhecendo Jesus agora: quem Ele é, o que fez por nós e como seguir com Ele.', cor: '#7cc36b', dias: [
    'Jo 1', 'Jo 3', 'Lc 15', 'Rm 3', 'Rm 5', 'Ef 2', 'Jo 10', 'Jo 14', 'Jo 15', 'Mt 6', 'At 2', 'Rm 12', 'Fp 4', '1Jo 1'] },
  { id: 'marcos', t: 'Conhecendo Jesus em Marcos', d: 'O evangelho mais curto, cheio de ação: um capítulo por dia.', cor: '#d23f2f', dias: Array.from({ length: 16 }, (_, i) => 'Mc ' + (i + 1)) },
  { id: 'salmos', t: 'Salmos de esperança', d: 'Orações e cânticos para dias alegres e dias difíceis.', cor: '#c9962c', dias: [
    'Sl 1', 'Sl 8', 'Sl 16', 'Sl 19', 'Sl 23', 'Sl 27', 'Sl 32', 'Sl 34', 'Sl 37', 'Sl 40', 'Sl 46', 'Sl 51', 'Sl 62', 'Sl 84', 'Sl 90', 'Sl 91', 'Sl 100', 'Sl 103', 'Sl 121', 'Sl 139'] },
  { id: 'proverbios', t: 'Provérbios: sabedoria para cada dia', d: 'Um capítulo por dia do mês, com conselhos para a vida toda.', cor: '#3aa6dd', dias: Array.from({ length: 31 }, (_, i) => 'Pv ' + (i + 1)) },
  { id: 'nt90', t: 'Novo Testamento em 90 dias', d: 'De Mateus até Apocalipse, cerca de três capítulos por dia.', gerar: [39, 65, 90], cor: '#2f9a8a' },
  { id: 'ano', t: 'A Bíblia inteira em 1 ano', d: 'Todos os 1.189 capítulos, de Gênesis a Apocalipse, em 365 dias.', gerar: [0, 65, 365], cor: '#8b5aa8' }
];

/* Textos para refletir: título, referência, parágrafos, pergunta e oração */
var REFLEXOES = [
  { t: 'Deus cuida de você', r: 'Mateus 6:26', p: [
    'Jesus pediu que as pessoas olhassem para os passarinhos. Eles não plantam, não colhem e não guardam comida em celeiros, mas Deus dá a eles o alimento de cada dia.',
    'Se Deus cuida de um passarinho tão pequeno, imagine o cuidado que Ele tem com você. Você não é esquecido. Deus conhece o seu nome, as suas necessidades e até as preocupações que você não conta para ninguém.',
    'Preocupar-se não acrescenta um minuto à nossa vida. Confiar em Deus, sim, traz paz ao coração.'],
    q: 'O que tem deixado você preocupado? Que tal entregar isso a Deus hoje?', o: 'Pai, obrigado porque cuidas de mim. Ensina-me a confiar em Ti em vez de me preocupar. Amém.' },
  { t: 'Amado do jeito que você é', r: 'Romanos 5:8', p: [
    'Muita gente pensa que precisa ficar perfeita para Deus gostar dela. Mas a Bíblia diz o contrário: Cristo morreu por nós quando ainda éramos pecadores.',
    'Deus não esperou que a gente melhorasse para nos amar. Ele nos amou primeiro, no nosso pior momento, e deu o que tinha de mais precioso: o seu Filho.',
    'Esse amor não é um prêmio que se ganha. É um presente que se recebe.'],
    q: 'Você já recebeu esse presente? O que muda saber que Deus ama você agora, e não só quando você acertar tudo?', o: 'Senhor Jesus, obrigado por me amar antes de eu fazer qualquer coisa. Eu recebo o teu amor e o teu perdão. Amém.' },
  { t: 'O Senhor é o meu pastor', r: 'Salmos 23:1-3', p: [
    'Davi foi pastor de ovelhas quando era menino. Ele sabia que uma ovelha sozinha fica perdida e indefesa, mas com um bom pastor ela tem comida, água e proteção.',
    'Quando ele escreveu "o Senhor é o meu pastor", estava dizendo: Deus faz por mim o que eu fazia pelas minhas ovelhas, e muito mais.',
    'Jesus também disse que é o bom pastor, que conhece cada ovelha pelo nome e dá a vida por elas.'],
    q: 'Em que parte da sua vida você precisa que Deus seja o seu pastor hoje?', o: 'Bom Pastor, guia os meus passos. Quando eu me perder, vem me buscar. Amém.' },
  { t: 'Não tenha medo', r: 'Isaías 41:10', p: [
    'O medo aparece em todo mundo: criança, adulto, idoso. Medo do escuro, de ficar doente, de perder alguém, do futuro.',
    'Deus não diz apenas "não tenha medo". Ele diz por quê: "eu estou com você". A coragem não vem de sermos fortes, mas de sabermos quem está do nosso lado.',
    'Ele promete fortalecer, ajudar e segurar com a sua mão. Nenhum medo é maior do que essa mão.'],
    q: 'Qual é o seu maior medo hoje? Conte para Deus em oração.', o: 'Deus, quando eu tiver medo, lembra-me de que Tu estás comigo. Segura a minha mão. Amém.' },
  { t: 'Uma luz para o caminho', r: 'Salmos 119:105', p: [
    'Antigamente não havia postes nas ruas. Quem andava à noite levava uma lamparina, que iluminava só um pouquinho à frente, o suficiente para o próximo passo.',
    'A Palavra de Deus é assim. Nem sempre ela mostra o caminho todo de uma vez, mas sempre mostra o próximo passo certo.',
    'Ler a Bíblia um pouquinho todo dia é como acender essa luz antes de sair de casa.'],
    q: 'Que tal escolher um plano de leitura aqui do site e começar hoje?', o: 'Senhor, que a tua Palavra ilumine o meu caminho. Dá-me vontade de ler e de obedecer. Amém.' },
  { t: 'O amor que não desiste', r: 'Lucas 15:20', p: [
    'Na história do filho que foi embora, o rapaz gastou tudo, passou fome e decidiu voltar, pensando em pedir para ser apenas um empregado.',
    'Mas o pai estava olhando a estrada. Quando viu o filho ainda de longe, correu, abraçou e beijou. Não houve sermão: houve festa.',
    'Jesus contou essa história para mostrar como Deus é. Não importa o quanto alguém se afastou: o Pai está esperando de braços abertos.'],
    q: 'Existe algo que faz você achar que está longe demais de Deus? Ele está esperando por você.', o: 'Pai, eu quero voltar para os teus braços. Obrigado porque Tu me recebes com alegria. Amém.' },
  { t: 'Perdoar como fomos perdoados', r: 'Efésios 4:32', p: [
    'Perdoar é difícil, principalmente quando a ferida é grande. Às vezes parece que guardar a mágoa é uma forma de nos proteger.',
    'Mas a mágoa guardada pesa no coração de quem guarda. Perdoar não é dizer que o erro não importa; é entregar a Deus a justiça e soltar o peso.',
    'Conseguimos perdoar porque fomos perdoados primeiro. Deus nos perdoou uma dívida que nunca conseguiríamos pagar.'],
    q: 'Tem alguém que você precisa perdoar? Peça a Deus ajuda para dar o primeiro passo.', o: 'Senhor, Tu me perdoaste tanto. Ajuda-me a perdoar também e a ser bondoso com os outros. Amém.' },
  { t: 'Força para hoje', r: 'Filipenses 4:13', p: [
    'Paulo escreveu esta frase quando estava preso. Ele já tinha passado fome e já tinha tido fartura, e aprendeu a ficar contente nas duas situações.',
    '"Posso todas as coisas em Cristo" não quer dizer que vamos conseguir qualquer coisa que quisermos. Quer dizer que, em qualquer situação, Cristo nos dá forças para passar por ela.',
    'A força não está em nós. Está naquele que nos fortalece.'],
    q: 'Que situação difícil você está enfrentando? Peça a força de Cristo para hoje.', o: 'Jesus, eu sou fraco, mas Tu és forte. Dá-me forças para viver este dia contigo. Amém.' },
  { t: 'Descanso para o cansado', r: 'Mateus 11:28-29', p: [
    'Jesus fez um convite para todos que estão cansados e carregando peso: venham a mim.',
    'Existe um cansaço que uma noite de sono resolve, e existe um cansaço na alma: culpa, tristeza, preocupações que não saem da cabeça. É desse descanso que Jesus fala.',
    'Ele não diz "esforce-se mais". Ele diz "venha", e promete ser manso e humilde com quem chega.'],
    q: 'O que tem pesado na sua alma? Que tal levar isso a Jesus agora?', o: 'Jesus, eu venho a Ti com o meu cansaço. Dá descanso para a minha alma. Amém.' },
  { t: 'Um coração agradecido', r: '1 Tessalonicenses 5:16-18', p: [
    'A Bíblia nos convida a agradecer em todas as circunstâncias. Não por tudo que acontece, mas em tudo, porque Deus continua bom mesmo quando o dia é ruim.',
    'Gratidão é um jeito de enxergar. Quem agradece começa a perceber presentes que antes passavam despercebidos: o ar, a comida, um abraço, uma conversa.',
    'Um bom exercício é terminar o dia lembrando três coisas pelas quais agradecer.'],
    q: 'Quais são três coisas pelas quais você pode agradecer hoje?', o: 'Obrigado, Senhor, por tantas coisas boas que eu nem percebo. Ensina-me a ter um coração agradecido. Amém.' },
  { t: 'Pedir sabedoria', r: 'Tiago 1:5', p: [
    'Todo dia tomamos decisões: o que falar, como reagir, que caminho seguir. Nem sempre sabemos qual é a melhor escolha.',
    'Deus promete dar sabedoria a quem pede, e dar com generosidade, sem humilhar ninguém por não saber.',
    'Sabedoria não é só saber muitas coisas. É saber viver bem, do jeito que agrada a Deus.'],
    q: 'Que decisão você precisa tomar? Já pediu sabedoria a Deus sobre ela?', o: 'Deus, eu não sei tudo. Dá-me sabedoria para escolher o que é certo. Amém.' },
  { t: 'Amar uns aos outros', r: '1 João 4:7', p: [
    'João, que andou com Jesus, escreveu que o amor vem de Deus. Quem ama mostra que conhece a Deus.',
    'Amar não é só um sentimento. É paciência, gentileza, ajudar quem precisa, ouvir, pedir desculpas, dividir.',
    'Às vezes o jeito mais simples de mostrar o amor de Deus é um gesto pequeno feito com carinho.'],
    q: 'Quem precisa de um gesto de carinho seu hoje?', o: 'Senhor, enche o meu coração do teu amor, para que eu ame as pessoas como Tu amas. Amém.' },
  { t: 'Começar de novo', r: 'Lamentações 3:22-23', p: [
    'Jeremias escreveu estas palavras num dos piores momentos da história do seu povo: a cidade estava destruída.',
    'Mesmo assim, ele lembrou que as misericórdias de Deus não têm fim e se renovam a cada manhã.',
    'Ontem pode ter sido um dia difícil, cheio de erros. Mas cada manhã é uma nova chance de recomeçar com Deus.'],
    q: 'O que você gostaria de deixar no dia de ontem e começar de novo hoje?', o: 'Senhor, obrigado porque o teu amor se renova toda manhã. Hoje eu quero recomeçar contigo. Amém.' },
  { t: 'Jesus é o caminho', r: 'João 14:6', p: [
    'Na última ceia, os discípulos estavam confusos. Tomé perguntou: como vamos saber o caminho?',
    'Jesus não deu um mapa. Ele disse: "Eu sou o caminho, a verdade e a vida". O caminho para Deus não é uma lista de regras, é uma pessoa.',
    'Seguir Jesus é andar com Ele todos os dias, conversando, aprendendo e confiando.'],
    q: 'O que significa para você seguir Jesus como o seu caminho?', o: 'Jesus, eu quero andar contigo. Sê o meu caminho, a minha verdade e a minha vida. Amém.' },
  { t: 'Quando a tempestade vem', r: 'Marcos 4:39-40', p: [
    'Os discípulos estavam no barco quando veio uma tempestade enorme. As ondas enchiam o barco, e Jesus dormia.',
    'Com medo, eles o acordaram. Jesus falou com o vento e o mar, e tudo ficou calmo. Depois perguntou: por que vocês têm tanto medo?',
    'As tempestades da vida chegam para todos. A diferença é saber quem está no barco com a gente.'],
    q: 'Qual tempestade você está atravessando? Lembre-se de que Jesus está no barco.', o: 'Jesus, acalma as tempestades do meu coração. Eu confio em Ti. Amém.' },
  { t: 'Nada pode nos separar', r: 'Romanos 8:38-39', p: [
    'Paulo fez uma lista de tudo que poderia nos afastar de Deus: a morte, a vida, os anjos, o presente, o futuro, as alturas, as profundezas.',
    'E a conclusão dele é firme: nada, absolutamente nada, pode nos separar do amor de Deus que está em Cristo Jesus.',
    'Esse amor é mais forte que qualquer erro, qualquer distância e qualquer dor.'],
    q: 'Como seria viver cada dia com a certeza de que nada separa você do amor de Deus?', o: 'Pai, obrigado porque o teu amor me segura e nunca me solta. Amém.' },
  { t: 'Seja luz', r: 'Mateus 5:14-16', p: [
    'Jesus disse aos seus seguidores: vocês são a luz do mundo. Ninguém acende uma lâmpada para esconder debaixo de uma caixa.',
    'Ser luz é deixar o amor de Deus aparecer no jeito como tratamos as pessoas, em casa, na escola, no trabalho.',
    'Quando as pessoas veem boas obras feitas com amor, elas dão glória a Deus.'],
    q: 'Onde você pode ser luz hoje?', o: 'Senhor, que a minha vida brilhe e mostre o teu amor para as pessoas ao meu redor. Amém.' },
  { t: 'Ele vai voltar', r: 'João 14:2-3', p: [
    'Antes de ir para a cruz, Jesus fez uma promessa: vou preparar um lugar para vocês e voltarei para buscá-los.',
    'A história da Bíblia não termina com dor. Termina com Jesus voltando, enxugando toda lágrima e fazendo novas todas as coisas.',
    'Essa esperança muda o presente: vivemos cada dia sabendo que o melhor ainda vai chegar.'],
    q: 'Como a promessa da volta de Jesus pode trazer esperança para o seu dia de hoje?', o: 'Vem, Senhor Jesus! Enquanto esperamos, ajuda-me a viver com fé e esperança. Amém.' },
  { t: 'Confiar de todo o coração', r: 'Provérbios 3:5-6', p: [
    'Confiar de todo o coração é diferente de confiar só um pouquinho e guardar um plano B escondido.',
    'O provérbio diz para não nos apoiarmos apenas no nosso próprio entendimento. Nem tudo nós conseguimos explicar, mas podemos confiar em quem sabe tudo.',
    'Quando reconhecemos Deus em todos os nossos caminhos, Ele endireita as nossas veredas.'],
    q: 'Em que área da sua vida está mais difícil confiar em Deus?', o: 'Senhor, eu quero confiar em Ti de todo o coração. Dirige os meus caminhos. Amém.' },
  { t: 'Deus ouve a oração', r: 'Jeremias 33:3', p: [
    'Jeremias estava preso quando Deus falou com ele: clame a mim, e eu responderei.',
    'Orar é simplesmente conversar com Deus. Não precisa de palavras difíceis nem de hora marcada. Dá para orar no quarto, no ônibus, na fila, em silêncio.',
    'Deus ouve cada oração. Às vezes a resposta é sim, às vezes é espere, às vezes é tenho algo melhor. Mas Ele sempre ouve.'],
    q: 'Sobre o que você quer conversar com Deus hoje?', o: 'Pai, obrigado porque Tu me ouves. Ensina-me a conversar contigo todos os dias. Amém.' }
];
