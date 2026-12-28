/* Trilhas por tema e por data (Fase 7, parte 4): uma sequência de jogos que já existem, com uma dica em cada passo.
   Natal, Páscoa e Pentecostes aparecem em destaque na época (epocaTrilha, em js/nucleo/vitrine.js).
   Progresso: ao abrir uma trilha, guarda quantas vezes cada jogo já tinha sido concluído (b); um passo conta quando o jogo
   é concluído de novo depois disso. Exceção: { av: [...] } conta as provas feitas da Aventura no tempo de Jesus.
   { cena: 'id' } escolhe o desafio do Monte seu cenário antes de abrir.
   Guarda 'trilhas': { b: { trilha: { jogo: vezes } }, p: { trilha: [feitos, total] }, ok: { trilha: 1 } }; marca 'trilha-<id>' ao completar.
   Certificado: o nome é digitado só para imprimir (não é guardado). */
Jogos.registrar('trilhas', (() => {
  const TRILHAS = [
    { id: 'natal', t: 'Trilha de Natal', ic: '🎄', ref: 'Lucas 2:11', verso: 'Hoje, na cidade de Davi, nasceu para vocês o Salvador, que é Cristo, o Senhor.',
      x: 'Cinco atividades para celebrar o nascimento de Jesus, dos pastores em Belém até os magos do Oriente.',
      passos: [
        ['aventura', 'Jogue a primeira fase, em Belém: junte o rebanho dos pastores, encontre a manjedoura e leve os presentes dos magos.', { av: ['rebanho', 'manjedoura', 'nasceu', 'magos', 'presentes'] }],
        ['cenario', 'Monte a cena do desafio “Nasceu Jesus”, com Maria, José e a manjedoura.', { cena: 'belem' }],
        ['colorir', 'Pinte o desenho “Nasce Jesus” ou “Os magos e a estrela” e salve ou imprima.'],
        ['quadrinhos', 'Escolha a história pronta “O nascimento de Jesus” e conte do seu jeito.'],
        ['cartoes', 'Faça um cartão de Natal com a estrela e um versículo, para dar a alguém.']] },
    { id: 'pascoa', t: 'Trilha da Páscoa', ic: '✝️', ref: 'Mateus 28:6', verso: 'Ele não está aqui; ressuscitou, como tinha dito.',
      x: 'A última semana de Jesus: a entrada em Jerusalém, a ceia, a cruz e o túmulo vazio.',
      passos: [
        ['ressurreicao', 'Viva a última semana de Jesus: a entrada em Jerusalém, a ceia, a cruz e a manhã em que ele ressuscitou.'],
        ['jerusalem', 'Encontre os objetos da última semana de Jesus: os ramos da entrada, o cálice da ceia e os panos do túmulo vazio.'],
        ['tome', 'Tomé queria ver para crer. Encontre Jesus ressuscitado com ele e com os amigos na praia.'],
        ['simbolos', 'Descubra o que querem dizer os símbolos da Bíblia, como o cordeiro, o pão e o cálice.'],
        ['cenario', 'Monte a cena do desafio “O túmulo vazio”.', { cena: 'tumulo' }],
        ['colorir', 'Pinte o desenho “Ele ressuscitou!” e salve ou imprima.'],
        ['cartoes', 'Faça um cartão para contar a alguém que Jesus está vivo.']] },
    { id: 'criacao', t: 'Trilha da Criação', ic: '🌍', ref: 'Gênesis 1:31', verso: 'Deus viu tudo o que havia feito, e era muito bom.',
      x: 'Os sete dias da criação, o jardim do Éden e os animais que Deus fez.',
      passos: [
        ['sete-dias', 'Descubra o que Deus fez em cada um dos sete dias.'],
        ['eden', 'Procure as árvores, os rios e os animais do jardim do Éden.'],
        ['animais', 'Conheça os animais que aparecem nas histórias da Bíblia.'],
        ['cenario', 'Monte a cena do desafio “O jardim do Éden”.', { cena: 'eden' }],
        ['colorir', 'Pinte o desenho “Deus cria o mundo” e salve ou imprima.']] },
    { id: 'jesus', t: 'Trilha da vida de Jesus', ic: '⭐', ref: 'João 20:31', verso: 'Estes foram escritos para que vocês creiam que Jesus é o Cristo, o Filho de Deus.',
      x: 'Os discípulos que Jesus chamou, os milagres que ele fez e as histórias que ele contou.',
      passos: [
        ['apostolos', 'Conheça os doze apóstolos que Jesus chamou para segui-lo.'],
        ['pesca', 'Puxe a rede cheia, como Pedro, quando Jesus mandou lançar a rede de novo.'],
        ['milagres', 'Lembre os milagres de Jesus: a água em vinho, o cego que voltou a ver e outros.'],
        ['paes-peixes', 'Reparta os cinco pães e os dois peixes para a multidão.'],
        ['parabolas', 'Viva as parábolas: o semeador, a moeda perdida, o bom samaritano e outras.'],
        ['ensinamentos', 'Ligue cada história que Jesus contou ao que ela ensina.']] },
    { id: 'pequenos', t: 'Trilha dos pequenos', ic: '🐑', ref: 'Marcos 10:14', verso: 'Deixem vir a mim as crianças, não as impeçam.',
      x: 'Seis atividades fáceis para quem tem de 3 a 6 anos, para fazer junto com um adulto.',
      passos: [
        ['ovelha-perdida', 'Procure a ovelhinha que se perdeu, como o bom pastor.'],
        ['missao-noe', 'Ajude Noé a levar os animais para dentro da arca.'],
        ['memoria', 'Vire as cartas e encontre os pares.'],
        ['animais', 'Descubra os animais da Bíblia.'],
        ['pontos', 'Ligue os pontos e veja o desenho aparecer.'],
        ['colorir', 'Pinte o desenho que você mais gostar.']] },
    { id: 'herois', t: 'Trilha dos heróis da fé', ic: '🛡️', ref: 'Hebreus 11:6', verso: 'Sem fé é impossível agradar a Deus.',
      x: 'Seis aventuras com pessoas que confiaram em Deus, as mesmas que a carta aos Hebreus lembra no capítulo 11.',
      passos: [
        ['abraao', 'Pela fé, Abraão saiu sem saber para onde ia. Viaje com ele até a terra que Deus prometeu.'],
        ['moises', 'Pela fé, Moisés deixou o palácio do Egito. Ajude-o a guiar o povo pelo mar e pelo deserto.'],
        ['jerico', 'Pela fé, as muralhas de Jericó caíram. Marche em volta da cidade com Josué.'],
        ['gideao', 'Gideão confiou em Deus com apenas trezentos homens. Cerque o acampamento com trombetas e tochas.'],
        ['samuel', 'Samuel ouviu Deus desde menino. Responda com ele: “Fala, porque o teu servo ouve”.'],
        ['daniel', 'Pela fé, alguns fecharam a boca de leões. Fique fiel com Daniel na Babilônia.']] },
    { id: 'pentecostes', t: 'Trilha de Pentecostes', ic: '🕊️', ref: 'Atos 1:8', verso: 'Vocês vão receber poder quando o Espírito Santo descer sobre vocês, e serão minhas testemunhas.',
      x: 'O Espírito Santo vem sobre os discípulos e a igreja começa a levar Jesus a todos os povos.',
      passos: [
        ['pentecostes', 'Viva o dia de Pentecostes: o vento, as línguas como de fogo e gente de muitas nações.'],
        ['simbolos', 'Descubra o que querem dizer a pomba e as línguas de fogo, entre outros símbolos da Bíblia.'],
        ['pedro-anjo', 'A igreja orava, e Deus mandou um anjo para tirar Pedro da prisão.'],
        ['paulo', 'Leve o evangelho com Paulo pelas cidades até Roma.'],
        ['cartoes', 'Faça um cartão com Atos 1:8 para contar a alguém que Jesus quer chegar a todos os povos.']] },
    { id: 'perdao', t: 'Trilha do perdão', ic: '🤝', ref: 'Efésios 4:32', verso: 'Perdoem uns aos outros, assim como Deus os perdoou em Cristo.',
      x: 'Histórias de famílias que fizeram as pazes e de pessoas que Deus perdoou.',
      passos: [
        ['jose', 'Os irmãos venderam José, e ele os perdoou. Veja como Deus transformou o mal em bem.'],
        ['jaco', 'Jacó enganou Esaú e fugiu. Anos depois, Esaú correu para abraçá-lo.'],
        ['filho-prodigo', 'Faça o pai correr ao encontro do filho que voltou para casa.'],
        ['zaqueu', 'Zaqueu encontrou Jesus e devolveu o que tinha tirado dos outros.'],
        ['cartoes', 'Faça um cartão para pedir perdão a alguém ou para dizer que você perdoa.']] },
    { id: 'missoes', t: 'Trilha das missões', ic: '🧭', ref: 'Marcos 16:15', verso: 'Vão pelo mundo todo e preguem o evangelho a todas as pessoas.',
      x: 'De Nínive até Roma: a boa notícia de Deus é para todos os povos.',
      passos: [
        ['jonas', 'Deus mandou Jonas a Nínive porque também amava aquela cidade.'],
        ['pentecostes', 'Gente de muitos povos ouviu falar das grandezas de Deus na sua própria língua.'],
        ['filipe', 'Filipe anunciou Jesus a um homem da Etiópia, no caminho de volta para casa.'],
        ['paulo', 'Viaje com Paulo por mar e por terra para anunciar Jesus.'],
        ['cartoes', 'Faça um cartão com um versículo para dar a alguém que ainda não conhece Jesus.']] },
    { id: 'amizade', t: 'Trilha da amizade', ic: '💛', ref: 'Provérbios 17:17', verso: 'O amigo ama em todo o tempo, e na angústia nasce o irmão.',
      x: 'Amigos leais da Bíblia e Jesus, o melhor amigo de todos.',
      passos: [
        ['rute', 'Rute não deixou Noemi sozinha. Ajude-a a recolher as espigas.'],
        ['davi-jonatas', 'Jônatas protegeu Davi do perigo. Dê o sinal das flechas.'],
        ['lazaro', 'Marta, Maria e Lázaro eram amigos de Jesus. Veja o que ele fez por essa família.'],
        ['emaus', 'Dois amigos caminhavam tristes, e Jesus foi andar com eles.'],
        ['cartoes', 'Faça um cartão para dizer a um amigo que você ora por ele.']] },
    { id: 'oracao', t: 'Trilha da oração', ic: '🙏', ref: 'Filipenses 4:6', verso: 'Não fiquem preocupados com nada. Em tudo, apresentem seus pedidos a Deus em oração, com gratidão.',
      x: 'Pessoas da Bíblia que falaram com Deus em casa, no monte, na cova e na prisão. No fim, é a sua vez.',
      passos: [
        ['samuel', 'Ana orou por um filho, e nasceu Samuel. Aprenda com ele a ouvir a Deus.'],
        ['elias', 'No monte Carmelo, Elias fez uma oração simples, e Deus respondeu com fogo.'],
        ['daniel', 'Daniel orava três vezes por dia, mesmo quando era proibido.'],
        ['pedro-anjo', 'A igreja orou por Pedro sem parar. Veja o que Deus fez.'],
        ['filipos', 'Presos e com dor, Paulo e Silas oravam e cantavam à meia-noite.'],
        ['diario', 'Agora é com você: escreva uma oração no seu diário.']] },
    { id: 'esperanca', t: 'Trilha da esperança', ic: '🌅', ref: 'Romanos 15:13', verso: 'Que o Deus da esperança encha vocês de toda alegria e paz na fé.',
      x: 'Deus prometeu, cumpriu e ainda vai cumprir: da promessa do Salvador até o dia em que tudo será novo.',
      passos: [
        ['isaias', 'Isaías anunciou que um menino nasceria para ser o Príncipe da Paz.'],
        ['jeremias', 'Jerusalém estava caindo, e Deus prometeu ao povo um futuro com esperança.'],
        ['maria-gabriel', 'Em Nazaré, a promessa começou a se cumprir: Maria seria a mãe de Jesus.'],
        ['ressurreicao', 'O túmulo está vazio! A nossa esperança é viva porque Jesus vive.'],
        ['jesus-voltara', 'Jesus prometeu voltar. Veja o que Deus vai fazer novo.'],
        ['cartoes', 'Faça um cartão com um versículo de esperança para alguém que está triste.']] },
    { id: 'servico', t: 'Trilha do serviço', ic: '🧺', ref: '1 Pedro 4:10', verso: 'Cada um sirva aos outros com o dom que recebeu de Deus.',
      x: 'Gente que serviu com água, com pão, com agulha e linha. Jesus também veio para servir.',
      passos: [
        ['isaque-rebeca', 'Rebeca tirou água do poço para uma caravana inteira. Ajude-a a dar de beber aos camelos.'],
        ['paes-peixes', 'Um menino deu o seu lanche a Jesus, e uma multidão comeu.'],
        ['marta-maria', 'Marta servia com amor. Descubra o que Jesus ensinou a ela.'],
        ['ressurreicao', 'Na noite da ceia, Jesus lavou os pés dos discípulos. Acompanhe os últimos dias dele.'],
        ['dorcas-cornelio', 'Dorcas costurava para as viúvas de Jope. Use a agulha com ela.'],
        ['cartoes', 'Faça um cartão para agradecer a alguém que serve você todos os dias.']] },
    { id: 'gratidao', t: 'Trilha da gratidão', ic: '💐', ref: '1 Tessalonicenses 5:18', verso: 'Deem graças a Deus em todas as situações.',
      x: 'Gente que se lembrou de dizer obrigado a Deus: depois da chuva, na festa, no templo e no caminho.',
      passos: [
        ['missao-noe', 'Quando saiu da arca, Noé fez um altar para agradecer a Deus. Viva essa aventura com ele.'],
        ['rei-davi', 'Davi cantou e dançou de alegria diante de Deus. Leve a arca para Jerusalém com ele.'],
        ['simeao-ana', 'A profetisa Ana viu o menino Jesus e logo deu graças a Deus.'],
        ['paes-peixes', 'Antes de repartir o pão, Jesus agradeceu ao Pai. Ajude a servir a multidão.'],
        ['dez-leprosos', 'Dez homens foram curados, e um voltou para agradecer. Volte com ele até Jesus.'],
        ['diario', 'Escreva no seu diário três coisas boas que Deus deu a você.']] },
    { id: 'coragem', t: 'Trilha da coragem', ic: '🦁', ref: 'Josué 1:9', verso: 'Seja forte e corajoso, porque o Senhor, o seu Deus, estará com você.',
      x: 'Gente que teve medo e confiou em Deus: diante de gigantes, de um rei e das ondas do mar.',
      passos: [
        ['doze-espias', 'Dez espias voltaram com medo dos gigantes. Descubra por que Josué e Calebe tiveram coragem.'],
        ['davi', 'Davi era só um rapaz, mas enfrentou Golias confiando no nome do Senhor.'],
        ['josafa', 'O rei Josafá teve medo e orou. Ponha o coral na frente do exército com ele.'],
        ['ester', 'Ester arriscou a vida para falar com o rei. Ajude-a a salvar o seu povo.'],
        ['sobre-aguas', 'No meio do mar, Jesus disse: “Coragem! Sou eu. Não tenham medo!” Vá até ele com Pedro.'],
        ['cartoes', 'Faça um cartão com Josué 1:9 para alguém que está com medo.']] },
    { id: 'confianca', t: 'Trilha da confiança', ic: '⚓', ref: 'Provérbios 3:5', verso: 'Confie no Senhor de todo o coração, e não só no que você entende.',
      x: 'Gente que confiou em Deus mesmo sem ver o que ia acontecer.',
      passos: [
        ['abraao', 'Abraão saiu de casa sem saber para onde ia, porque confiou na promessa de Deus.'],
        ['carros-fogo', 'O ajudante de Eliseu só via os soldados. Ore com o profeta e veja quem estava cuidando deles.'],
        ['ezequias', 'O rei Ezequias recebeu uma carta que dava medo. Leve a carta a Deus com ele.'],
        ['centuriao', 'O centurião creu que uma palavra de Jesus bastava. Monte o recado dele.'],
        ['cego-nascenca', 'O cego foi até o tanque de Siloé sem ver nada ainda, só porque Jesus mandou. Vá com ele.'],
        ['diario', 'Escreva no seu diário uma preocupação e entregue a Deus em oração.']] },
    { id: 'bondade', t: 'Trilha da bondade', ic: '🌻', ref: 'Efésios 4:32', verso: 'Sejam bondosos uns com os outros e cheios de compaixão.',
      x: 'Gente que fez o bem sem esperar nada em troca, como Deus faz conosco.',
      passos: [
        ['rute', 'Rute cuidou de Noemi, e Boaz deixou espigas a mais para ela no campo. Colha com ela.'],
        ['mefibosete', 'O rei Davi procurou alguém para fazer o bem. Prepare a mesa para Mefibosete.'],
        ['oferta-viuva', 'Para dar, ninguém precisa ter muito. Descubra presentes que não custam dinheiro.'],
        ['dorcas-cornelio', 'Dorcas fazia roupas para as viúvas da cidade. Costure com ela.'],
        ['onesimo', 'Paulo escreveu uma carta para ajudar um amigo. Prepare a carta com ele.'],
        ['cartoes', 'Faça um cartão com uma palavra boa e entregue a alguém hoje.']] },
    { id: 'uniao', t: 'Trilha da união', ic: '🪢', ref: 'Eclesiastes 4:9-10', verso: 'Dois são melhores do que um, porque, se um cair, o outro o ajuda a levantar.',
      x: 'Ninguém caminha sozinho. Conheça gente da Bíblia que se ajudou.',
      passos: [
        ['maos-erguidas', 'Moisés cansou, e dois amigos seguraram as mãos dele. Ajude Arão e Hur.'],
        ['bezalel', 'Cada pessoa deu um pouco do que sabia fazer, e a tenda ficou pronta. Crie com Bezalel.'],
        ['quatro-amigos', 'Quatro amigos levaram um homem até Jesus. Abra o caminho pelo telhado com eles.'],
        ['barnabe', 'Todos tinham medo de Saulo, menos Barnabé. Veja como um amigo faz diferença.'],
        ['aquila-priscila', 'Um casal e um amigo costuravam tendas juntos. Costure com eles.'],
        ['mimica', 'Agora é com vocês: chame a família ou os amigos e brinquem juntos.']] }
  ];
  const NOME_SITE = 'A Bíblia em Desenhos';

  function iniciar(el, c) {
    const { T, esc } = c;
    const P = window.Progresso;
    let est = Object.assign({ b: {}, p: {}, ok: {} }, c.guarda.ler('trilhas', {}) || {}), acoes = {}, parado = false;
    const guardar = () => c.guarda.por('trilhas', est);
    const nomeJogo = (id) => { const j = CATALOGO.find((x) => x.id === id); return j ? T(j.nome) : id; };
    const vezes = (id) => { const j = P && P.jogo(id); return j ? j.vezes : 0; };
    const provas = () => { const a = c.guarda.ler('aventura', null); return (a && a.feitas) || []; };
    /* passo que entrou na trilha depois que a pessoa já a tinha completado: conta como feito, para o certificado continuar */
    const passoNovo = (tr, p) => !!est.ok[tr.id] && !!est.b[tr.id] && est.b[tr.id][p[0]] === undefined;
    const feitoPasso = (tr, p) => passoNovo(tr, p) || (p[2] && p[2].av ? p[2].av.every((x) => provas().indexOf(x) >= 0) : !!est.b[tr.id] && vezes(p[0]) > (est.b[tr.id][p[0]] || 0));
    const quantos = (tr) => tr.passos.filter((p) => feitoPasso(tr, p)).length;
    const comecar = (tr) => { const b = {}; tr.passos.forEach((p) => { b[p[0]] = vezes(p[0]); }); est.b[tr.id] = b; };
    const epoca = window.epocaTrilha ? epocaTrilha() : '';

    /* ---------- lista das trilhas ---------- */
    function lista() {
      const ordem = TRILHAS.slice().sort((a, b) => (b.id === epoca) - (a.id === epoca));
      el.innerHTML = '<div class="jn">' +
        '<p class="jn-intro">' + esc(T('Cada trilha junta atividades do site sobre um tema, uma depois da outra. Faça na ordem, em casa ou com a turma, e ganhe um certificado no fim.')) + '</p>' +
        '<ul class="jn-caps tr-lista">' + ordem.map((tr) => {
          const n = est.b[tr.id] ? quantos(tr) : 0, de = tr.passos.length, fim = n >= de;
          return '<li class="' + (fim ? 'feito' : tr.id === epoca ? 'atual' : '') + '"><button type="button" data-tr="' + tr.id + '"><span class="jn-ic" aria-hidden="true">' + tr.ic + '</span><span class="jn-tx"><b>' + esc(T(tr.t)) + '</b>' +
            (tr.id === epoca ? '<em class="tr-epoca">' + esc(T('É época!')) + '</em>' : '') +
            '<small>' + esc(est.b[tr.id] ? T('{n} de {t} atividades', { n, t: de }) : T('{t} atividades', { t: de })) + '</small>' +
            '<span class="tr-barra" aria-hidden="true"><i style="width:' + Math.round(n / de * 100) + '%"></i></span></span>' + (fim ? '<span class="jn-ok" aria-label="' + esc(T('Concluída')) + '">✓</span>' : '') + '</button></li>';
        }).join('') + '</ul></div>';
    }

    /* ---------- uma trilha ---------- */
    function trilha(id, celebrar) {
      const tr = TRILHAS.find((x) => x.id === id); if (!tr) { lista(); return; }
      if (!est.b[tr.id]) comecar(tr);
      const de = tr.passos.length, n = quantos(tr), fim = n >= de, atual = tr.passos.findIndex((p) => !feitoPasso(tr, p));
      if (fim && !est.ok[tr.id]) { est.ok[tr.id] = 1; celebrar = true; if (P) P.marcar('trilha-' + tr.id); }
      est.p[tr.id] = [n, de]; guardar();
      el.innerHTML = '<div class="jn"><div class="btns"><button class="btn clara" type="button" data-tr-lista>← ' + esc(T('Todas as trilhas')) + '</button></div>' +
        '<p class="jn-sobre">' + esc(T('{n} de {t} atividades', { n, t: de })) + (fim ? ' · ✓ ' + esc(T('Concluída')) : '') + '</p>' +
        '<h3 class="jn-tit">' + tr.ic + ' ' + esc(T(tr.t)) + '</h3>' +
        '<p class="jn-intro">' + esc(T(tr.x)) + '</p>' +
        '<span class="tr-barra tr-barra-g" role="progressbar" aria-valuemin="0" aria-valuemax="' + de + '" aria-valuenow="' + n + '" aria-label="' + esc(T('Progresso da trilha')) + '"><i style="width:' + Math.round(n / de * 100) + '%"></i></span>' +
        (fim ? fimHtml(tr, celebrar) : '') +
        '<ol class="tr-passos">' + tr.passos.map((p, i) => {
          const f = feitoPasso(tr, p);
          return '<li class="' + (f ? 'feito' : i === atual ? 'atual' : '') + '"><span class="tr-num" aria-hidden="true">' + (f ? '✓' : i + 1) + '</span><div class="tr-passo-tx"><b>' + esc(nomeJogo(p[0])) + '</b><span>' + esc(T(p[1])) + '</span></div>' +
            '<button class="btn ' + (f ? 'clara' : i === atual ? 'sol' : 'azul') + '" type="button" data-tr-jogo="' + i + '">' + esc(T(f ? 'Jogar de novo' : 'Jogar')) + ' →</button>' +
            (f ? '<span class="sr">' + esc(T('Concluída')) + '</span>' : '') + '</li>';
        }).join('') + '</ol>' +
        '<p class="jn-verso">“' + esc(T(tr.verso)) + '”</p><div class="btns">' + c.biblia(tr.ref) + '</div>' +
        '<div class="jn-prof"><small>' + esc(T('Para a turma: use o botão Modo apresentação, no alto, para mostrar a trilha e cada atividade na TV ou no projetor.')) + '</small>' +
        '<button class="btn clara mini" type="button" data-tr-recomecar>↺ ' + esc(T('Recomeçar a trilha')) + '</button></div></div>';
      acoes.trilha = tr;
      const t = el.querySelector('.jn-tit'); t.tabIndex = -1; t.focus({ preventScroll: true });
      if (celebrar && !parado) { c.som('vitoria'); if (c.voz && c.voz.confete) c.voz.confete(120); }
    }
    function fimHtml(tr, novo) {
      return '<div class="jn-fim"><h3>🎉 ' + esc(T(novo ? 'Parabéns! Você completou a trilha.' : 'Trilha completa!')) + '</h3>' +
        '<p>' + esc(T('Agora você pode imprimir o certificado ou começar a trilha de novo com outra pessoa.')) + '</p>' +
        '<div class="btns"><button class="btn sol" type="button" data-tr-cert>🎓 ' + esc(T('Certificado da trilha')) + '</button></div></div>';
    }

    /* ---------- certificado ---------- */
    function htmlCert(tr, nome) {
      const lang = window.I18N ? I18N.html() : 'pt-BR';
      return '<div class="pf-cert jn-cert tr-cert"><div class="pf-cert-in">' +
        '<p class="pf-cert-igreja">' + esc(T(NOME_SITE)) + '</p><h1>' + esc(T('Certificado')) + '</h1>' +
        '<p class="pf-cert-motivo">' + tr.ic + ' ' + esc(T(tr.t)) + '</p><p>' + esc(T('Certificamos que')) + '</p>' +
        '<p class="pf-cert-nome" data-sem-traducao>' + esc(nome || '________________________') + '</p>' +
        '<p>' + esc(T('completou as {n} atividades da trilha e aprendeu mais sobre a Palavra de Deus.', { n: tr.passos.length })) + '</p>' +
        '<blockquote>“' + esc(T(tr.verso)) + '” <cite>' + esc(c.ref(tr.ref)) + '</cite></blockquote>' +
        '<div class="pf-cert-ass"><span>' + esc(new Date().toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' })) + '</span><span class="pf-ass"><i></i>' + esc(T('Assinatura')) + '</span></div></div></div>';
    }
    function imprimir(html) {
      let box = document.getElementById('pf-impressao');
      if (!box) { box = document.createElement('div'); box.id = 'pf-impressao'; document.body.appendChild(box); }
      box.innerHTML = html;
      let st = document.getElementById('pf-pagina');
      if (!st) { st = document.createElement('style'); st.id = 'pf-pagina'; document.head.appendChild(st); }
      st.textContent = '@page{size:A4 landscape;margin:8mm}';
      document.documentElement.classList.add('pf-imprimindo');
      const fim = () => { document.documentElement.classList.remove('pf-imprimindo'); st.textContent = ''; box.innerHTML = ''; window.removeEventListener('afterprint', fim); };
      window.addEventListener('afterprint', fim);
      setTimeout(() => window.print(), 60);
    }
    function certificado(tr) {
      el.innerHTML = '<div class="jn"><div class="btns"><button class="btn clara" type="button" data-tr="' + tr.id + '">← ' + esc(T(tr.t)) + '</button></div>' +
        '<h3 class="jn-tit">🎓 ' + esc(T('Certificado da trilha')) + '</h3>' +
        '<p>' + esc(T('Escreva o nome que vai no certificado. O nome serve só para imprimir: não fica guardado no aparelho e não é enviado para lugar nenhum.')) + '</p>' +
        '<div class="pf-grupo"><label class="pf-leg" for="tr-nome">' + esc(T('Nome')) + '</label><input class="pf-input" id="tr-nome" maxlength="40" autocomplete="off" spellcheck="false"></div>' +
        '<div class="btns"><button class="btn sol" type="button" data-tr-imprimir>🖨️ ' + esc(T('Imprimir o certificado')) + '</button></div>' +
        '<p class="pf-leg">' + esc(T('Como vai ficar')) + '</p><div class="pf-previa pf-previa-cert tr-cert-previa">' + htmlCert(tr, '') + '</div></div>';
      const campo = el.querySelector('#tr-nome'), previa = el.querySelector('.tr-cert-previa');
      campo.oninput = () => { previa.innerHTML = htmlCert(tr, campo.value.trim()); };
      const t = el.querySelector('.jn-tit'); t.tabIndex = -1; t.focus({ preventScroll: true }); el.scrollIntoView({ block: 'start' });
      acoes.imprimir = () => imprimir(htmlCert(tr, campo.value.trim()));
    }

    el.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.tr) { trilha(b.dataset.tr); el.scrollIntoView({ block: 'start' }); return; }
      if (b.hasAttribute('data-tr-lista')) { lista(); return; }
      const tr = acoes.trilha;
      if (b.dataset.trJogo && tr) {
        const p = tr.passos[+b.dataset.trJogo];
        if (p[2] && p[2].cena) { const e2 = c.guarda.ler('cenario', {}) || {}; e2.d = p[2].cena; c.guarda.por('cenario', e2); }
        try { sessionStorage.setItem('bd-trilha', tr.id + ':' + p[0]); } catch (x) { }
        location.hash = p[0]; return;
      }
      if (b.hasAttribute('data-tr-recomecar') && tr) { comecar(tr); delete est.ok[tr.id]; trilha(tr.id); return; }
      if (b.hasAttribute('data-tr-cert') && tr) { certificado(tr); return; }
      if (b.hasAttribute('data-tr-imprimir') && acoes.imprimir) acoes.imprimir();
    };

    /* abre direto: pela entrada da época na vitrine, ou voltando de um passo */
    let abrir = '';
    try { abrir = sessionStorage.getItem('bd-trilha-abrir') || (sessionStorage.getItem('bd-trilha') || '').split(':')[0]; sessionStorage.removeItem('bd-trilha-abrir'); } catch (x) { }
    if (abrir && TRILHAS.some((x) => x.id === abrir)) trilha(abrir); else lista();
    this._parar = () => { parado = true; const box = document.getElementById('pf-impressao'); if (box && !document.documentElement.classList.contains('pf-imprimindo')) box.innerHTML = ''; };
  }
  return { iniciar, parar() { if (this._parar) this._parar(); } };
})());
