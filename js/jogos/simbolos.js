/* Associação de símbolos (C10): ligar cada símbolo da Bíblia ao que ele representa (Painel.ligar).
   Três rodadas: símbolos de Jesus, o Espírito Santo e a Palavra, sinais e promessas de Deus.
   Só símbolos que a própria Bíblia explica; cada par traz a explicação e a referência. */
Jogos.registrar('simbolos', (() => {
  const D = window.D;
  /* [símbolo, significado, explicação, referência] */
  const RODADAS = [
    [['🐑 O cordeiro', 'Jesus, que se entregou para tirar o pecado', 'João Batista viu Jesus chegando e disse: "Vejam o Cordeiro de Deus, que tira o pecado do mundo!"', 'João 1:29'],
      ['🍞 O pão', 'Jesus, que sustenta a nossa vida', 'Jesus disse: "Eu sou o pão da vida. Quem vem a mim nunca terá fome."', 'João 6:35'],
      ['🕯️ A luz', 'Jesus, que tira as pessoas da escuridão', 'Jesus disse: "Eu sou a luz do mundo. Quem me segue não andará nas trevas."', 'João 8:12'],
      ['🚪 A porta', 'Jesus, o caminho para entrar na salvação', 'Jesus disse: "Eu sou a porta. Quem entrar por mim será salvo."', 'João 10:9'],
      ['🍇 A videira', 'Jesus, e nós somos os ramos ligados a ele', 'Jesus disse: "Eu sou a videira, vocês são os ramos. Quem permanece em mim dá muito fruto."', 'João 15:5'],
      ['🦁 O leão', 'Jesus, o rei vencedor da tribo de Judá', 'No Apocalipse, João ouve: "O Leão da tribo de Judá venceu."', 'Apocalipse 5:5']],
    [['🕊️ A pomba', 'O Espírito Santo descendo sobre Jesus', 'Quando Jesus foi batizado, o Espírito de Deus desceu sobre ele como uma pomba.', 'Mateus 3:16'],
      ['🔥 As línguas de fogo', 'O Espírito Santo enchendo os discípulos', 'No dia de Pentecostes apareceram línguas como de fogo sobre cada um, e todos ficaram cheios do Espírito Santo.', 'Atos 2:3-4'],
      ['💧 A água viva', 'A vida que Jesus dá e nunca acaba', 'Jesus disse à mulher samaritana: "Quem beber da água que eu der nunca mais terá sede."', 'João 4:14'],
      ['⚔️ A espada', 'A Palavra de Deus', 'Na armadura de Deus, a espada do Espírito é a Palavra de Deus.', 'Efésios 6:17'],
      ['🌱 A semente', 'A Palavra de Deus plantada no coração', 'Jesus explicou a parábola do semeador: "A semente é a Palavra de Deus."', 'Lucas 8:11'],
      ['🛡️ O escudo', 'A fé, que protege dos ataques do mal', 'Na armadura de Deus, o escudo da fé apaga as flechas de fogo do maligno.', 'Efésios 6:16']],
    [['🌈 O arco-íris', 'A promessa de Deus de não mandar outro dilúvio', 'Depois do dilúvio, Deus pôs o arco nas nuvens como sinal da sua aliança com a terra.', 'Gênesis 9:13-15'],
      ['🌿 O ramo de oliveira', 'As águas do dilúvio tinham baixado', 'A pomba voltou para a arca com uma folha de oliveira no bico, e Noé entendeu que as águas tinham baixado.', 'Gênesis 8:11'],
      ['⭐ A estrela', 'O sinal que guiou os magos até Jesus', 'A estrela que os magos viram no Oriente foi adiante deles e parou sobre o lugar onde estava o menino.', 'Mateus 2:9'],
      ['🐍 A serpente de bronze', 'Jesus levantado na cruz para salvar', 'Quem olhava para a serpente de bronze ficava curado. Jesus disse que, do mesmo modo, ele seria levantado para dar vida.', 'João 3:14-15'],
      ['🍷 O cálice', 'O sangue de Jesus e a nova aliança', 'Na última ceia, Jesus pegou o cálice e disse: "Este cálice é a nova aliança no meu sangue."', 'Lucas 22:20'],
      ['🧂 O sal', 'Os discípulos que dão sabor ao mundo', 'Jesus disse aos discípulos: "Vocês são o sal da terra."', 'Mateus 5:13'],
      ['👑 A coroa', 'A vida eterna para quem é fiel', 'Jesus diz: "Seja fiel até a morte, e eu lhe darei a coroa da vida."', 'Apocalipse 2:10']]
  ];
  const TITULOS = ['Símbolos de Jesus', 'O Espírito Santo e a Palavra', 'Sinais e promessas de Deus'];
  const TEXTOS = ['Jesus usou figuras do dia a dia para dizer quem ele é. Toque num símbolo e depois no que ele quer dizer.',
    'Toque num símbolo e depois no que ele representa.', 'Deus deu sinais e promessas ao seu povo. Toque num símbolo e depois no que ele significa.'];

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    const tam = [3, 4, 5][nv];
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.morros(120, '#9fcf7a', '#7cb85f') + D.chao(152, '#8fc46a') + D.arcoiris(160, 150, 120) + D.pomba(250, 60, 1) + D.ovelha(96, 186, 1.1),
        titulo: T('Associação de símbolos'), fala: T('A Bíblia usa figuras para ensinar: um cordeiro, uma pomba, um arco-íris. Cada uma mostra algo de Deus. Vamos descobrir o que elas querem dizer?'), ref: 'João 10:11' });
      for (let r = 0; r < RODADAS.length; r++) {
        if (!c.vivo()) return;
        const pares = c.sortear(RODADAS[r], tam).map((p) => [T(p[0]), T(p[1]), T(p[2]), p[3]]);
        erros += await Painel.ligar(el, {
          topo: Painel.placar([[T('Rodada'), (r + 1) + '/' + RODADAS.length]]), sub: T(TITULOS[r]),
          titulo: T('O que este símbolo quer dizer?'), texto: T(TEXTOS[r]), pares,
          seguir: r < RODADAS.length - 1 ? T('Próxima rodada') : T('Ver resultado')
        });
      }
      if (!c.vivo()) return;
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 5 ? 2 : 1,
        arte: D.ceu('sunset') + D.chao(150, '#c9b27a') + D.cruz(160, 150, 1) + D.arcoiris(160, 160, 130),
        titulo: T('Figuras que falam de Deus'), texto: T('Quando ler a Bíblia, preste atenção nas figuras: elas ajudam a lembrar das verdades de Deus.'),
        verso: T('Eu sou o bom pastor. O bom pastor dá a sua vida pelas ovelhas.'), ref: 'João 10:11', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar };
})());
