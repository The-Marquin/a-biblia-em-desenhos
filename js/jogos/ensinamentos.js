/* Parábolas e ensinamentos: ligar cada história ou ensinamento de Jesus ao que ele quer dizer (Painel.ligar).
   Três rodadas: parábolas do reino, parábolas do amor de Deus e ensinamentos do Sermão do Monte. */
Jogos.registrar('ensinamentos', (() => {
  const D = window.D;
  /* [história, mensagem, explicação, referência] */
  const RODADAS = [
    [['O semeador', 'Ouvir a Palavra de Deus e deixar que ela dê fruto', 'A semente caiu no caminho, entre pedras, entre espinhos e em terra boa. A terra boa é quem ouve a Palavra, entende e dá fruto.', 'Mateus 13:3-8, 23'],
      ['O grão de mostarda', 'O reino de Deus começa pequeno e cresce muito', 'A mostarda é uma das menores sementes, mas vira uma planta tão grande que os passarinhos fazem ninho nos seus ramos.', 'Mateus 13:31-32'],
      ['O tesouro escondido', 'O reino de Deus vale mais do que tudo', 'Um homem achou um tesouro num campo, vendeu tudo o que tinha, cheio de alegria, e comprou aquele campo.', 'Mateus 13:44'],
      ['As dez virgens', 'Estar preparado para a volta de Jesus', 'Cinco moças levaram óleo de reserva para as lâmpadas e cinco não. Quando o noivo chegou, só as prevenidas entraram na festa.', 'Mateus 25:1-13'],
      ['Os talentos', 'Usar bem o que Deus nos deu', 'Dois servos fizeram render o dinheiro que o senhor deixou. O terceiro enterrou o seu talento por medo e não fez nada com ele.', 'Mateus 25:14-29']],
    [['A ovelha perdida', 'Deus procura cada pessoa que está longe dele', 'O pastor deixou as noventa e nove ovelhas e foi procurar a que estava perdida até encontrá-la. Depois voltou para casa com ela nos ombros, alegre.', 'Lucas 15:4-7'],
      ['O filho que voltou', 'O Pai perdoa e recebe de braços abertos quem volta', 'O filho gastou tudo longe de casa e voltou arrependido. O pai o viu de longe, correu, abraçou e fez uma festa.', 'Lucas 15:11-24'],
      ['O bom samaritano', 'Amar o próximo, mesmo quem é diferente de nós', 'Um sacerdote e um levita passaram longe do homem ferido. Um samaritano parou, cuidou das feridas e pagou a hospedaria.', 'Lucas 10:30-37'],
      ['O fariseu e o cobrador de impostos', 'Orar com humildade, sem se achar melhor que os outros', 'O fariseu se gabava na oração. O cobrador de impostos, de longe, só dizia: "Deus, tem misericórdia de mim, que sou pecador." Ele voltou para casa perdoado.', 'Lucas 18:10-14'],
      ['A moeda perdida', 'Há alegria no céu por quem se arrepende', 'A mulher acendeu a lamparina, varreu a casa e procurou com cuidado até achar a moeda. Depois chamou as amigas para comemorar.', 'Lucas 15:8-10']],
    [['A casa na rocha', 'Praticar o que Jesus ensina', 'A chuva e os ventos bateram nas duas casas. A casa construída sobre a rocha ficou de pé; a construída sobre a areia caiu.', 'Mateus 7:24-27'],
      ['O sal e a luz', 'Mostrar o bem para que as pessoas louvem a Deus', 'Ninguém acende uma lamparina para pôr debaixo de um cesto. Assim as nossas boas obras devem brilhar diante das pessoas.', 'Mateus 5:13-16'],
      ['As aves e os lírios do campo', 'Não ficar ansioso, porque Deus cuida de nós', 'As aves não plantam nem colhem, e o Pai as alimenta. Os lírios não trabalham, e nem o rei Salomão se vestiu como eles.', 'Mateus 6:26-33'],
      ['O Pai Nosso', 'Como Jesus ensinou a orar', 'Jesus ensinou a chamar Deus de Pai, pedir o pão de cada dia, o perdão e a ajuda para não cair na tentação.', 'Mateus 6:9-13'],
      ['A regra de ouro', 'Tratar os outros como queremos ser tratados', 'Jesus disse que isso resume o que a Lei e os Profetas ensinam.', 'Mateus 7:12']]
  ];
  const TITULOS = ['Parábolas do reino', 'Parábolas do amor de Deus', 'O Sermão do Monte'];

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    const tam = [3, 4, 5][nv];
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.morros(110, '#9fcf7a', '#7cb85f') + D.chao(150, '#8fc46a') + D.J(160, 150, { a: 'abertos', s: .75 }) +
          [30, 60, 90, 230, 260, 290].map((x, i) => '<g transform="translate(' + x + ' ' + (188 - (i % 2) * 8) + ')">' + D.P(0, 0, { c: ['#c94f4f', '#7a9a5a', '#c9a24a', '#6a5a8a', '#4f8a7a', '#b06a4a'][i], k: i % 4, h: i % 4, m: i % 2, s: .55 }) + '</g>').join(''),
        titulo: T('Parábolas e ensinamentos'), fala: T('Jesus ensinava com histórias do dia a dia: sementes, ovelhas, moedas, casas. As pessoas ouviam, e quem queria entender descobria verdades sobre Deus e o seu reino.'), ref: 'Marcos 4:33-34', botao: T('Começar') });
      for (let r = 0; r < RODADAS.length; r++) {
        if (!c.vivo()) return;
        const pares = c.sortear(RODADAS[r], tam).map((p) => [T(p[0]), T(p[1]), T(p[2]), p[3]]);
        erros += await Painel.ligar(el, {
          topo: Painel.placar([[T('Rodada'), (r + 1) + '/' + RODADAS.length]]), sub: T(TITULOS[r]),
          titulo: T('O que Jesus quis ensinar?'), texto: T('Toque numa história e depois no que ela ensina.'), pares,
          seguir: r < RODADAS.length - 1 ? T('Próxima rodada') : T('Ver resultado')
        });
      }
      if (!c.vivo()) return;
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 5 ? 2 : 1,
        arte: D.ceu('sunset') + D.chao(150, '#c9b27a') + D.casa(120, 150, 80, 50, '#e7d2a0') +
          '<path d="M100 150 Q160 140 220 150 L230 170 H90Z" fill="#9a8a70" stroke="#22303c" stroke-width="2.5"/>' + D.J(60, 194, { a: 'aponta', s: .8 }),
        titulo: T('Ouvir e praticar'), texto: T('As histórias de Jesus não são só para saber: são para viver. Quem ouve e pratica é como quem constrói a casa sobre a rocha.'),
        verso: T('Quem ouve estas minhas palavras e as pratica é como um homem prudente que construiu a sua casa sobre a rocha.'), ref: 'Mateus 7:24', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar };
})());
