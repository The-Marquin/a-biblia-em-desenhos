/* Os doze apóstolos (Marcos 3:13-19; Lucas 6:12-16; Atos 1:13-26). Ligar cada apóstolo ao que a Bíblia conta dele.
   1. Jesus passa a noite orando no monte e escolhe doze (Lc 6:12-13).
   2. Pedro e André, Tiago e João deixam as redes: "pescadores de gente" (Mc 1:16-20).
   3. Três rodadas de pares (Painel.ligar). Natanael é, pela tradição, o Bartolomeu das listas (Jo 1:45; Mt 10:3).
   4. Matias fica no lugar de Judas (At 1:26), e Jesus envia os discípulos ao mundo (Mt 28:19-20).
   Alimenta o álbum com o cartão "Os doze apóstolos". */
Jogos.registrar('apostolos', (() => {
  const D = window.D;
  const RODADAS = [
    [['Pedro', 'Pescador que disse a Jesus: "Tu és o Cristo, o Filho do Deus vivo"', 'Jesus mudou o nome de Simão para Pedro, que quer dizer "pedra". Mesmo depois de negar Jesus, Pedro foi perdoado e pregou com coragem.', 'Mateus 16:16'],
      ['André', 'Irmão de Pedro, que levou o irmão até Jesus', 'André conheceu Jesus primeiro e foi correndo contar ao irmão: "Encontramos o Messias!"', 'João 1:40-42'],
      ['João', 'O discípulo que cuidou de Maria, a mãe de Jesus', 'Da cruz, Jesus pediu a João que cuidasse da sua mãe. João também escreveu um Evangelho e três cartas.', 'João 19:26-27'],
      ['Tiago', 'Irmão de João, filho de Zebedeu; Jesus chamou os dois de "filhos do trovão"', 'Tiago e João consertavam as redes com o pai quando Jesus os chamou, e eles o seguiram na mesma hora.', 'Marcos 3:17']],
    [['Mateus', 'Cobrador de impostos que se levantou e seguiu Jesus', 'Mateus estava sentado na coletoria de impostos. Depois ofereceu um banquete para Jesus e escreveu um dos Evangelhos.', 'Mateus 9:9'],
      ['Tomé', 'Viu as marcas dos cravos e disse: "Senhor meu e Deus meu!"', 'Tomé não estava lá quando Jesus apareceu aos discípulos. Oito dias depois, Jesus mostrou as mãos a ele.', 'João 20:27-28'],
      ['Filipe', 'Chamou o amigo dizendo: "Venha e veja!"', 'Filipe era de Betsaida, a cidade de André e Pedro. Foi ele que Jesus testou perguntando onde comprar pão para a multidão.', 'João 1:43-46'],
      ['Natanael', 'Jesus o viu debaixo da figueira antes de ele chegar', 'Natanael se espantou e disse: "Mestre, tu és o Filho de Deus!" Muitos acreditam que ele é o Bartolomeu das listas dos doze.', 'João 1:48-49']],
    [['Simão', 'Era chamado de "zelote"', 'Havia dois Simões entre os doze: Simão Pedro e Simão, o zelote.', 'Lucas 6:15'],
      ['Tadeu', 'Também chamado Judas, filho de Tiago; fez uma pergunta a Jesus na última ceia', 'Ele perguntou por que Jesus ia se mostrar aos discípulos e não ao mundo. Jesus respondeu falando do amor e da obediência.', 'João 14:22-23'],
      ['Tiago, filho de Alfeu', 'Tinha o mesmo nome de outro apóstolo, o irmão de João', 'Por isso as listas dos doze o chamam de "Tiago, filho de Alfeu", para não confundir os dois.', 'Marcos 3:18'],
      ['Judas Iscariotes', 'Traiu Jesus por trinta moedas de prata', 'Judas cuidava da bolsa do dinheiro do grupo. Depois de trair Jesus, ele se arrependeu, mas não voltou para Jesus.', 'Mateus 26:14-16']]
  ];
  const PEDRO = (s, a, f) => D.P(0, 0, { c: '#5a7a9a', b: '#a0702c', k: 1, h: 2, d: true, a: a || 'baixo', s: s || .6, f });
  const ANDRE = (s, a, f) => D.P(0, 0, { c: '#a0784a', b: '#5e4a3c', k: 1, h: 1, d: true, a: a || 'baixo', s: s || .6, f });
  const DOZE = () => [...Array(12)].map((_, i) => '<g transform="translate(' + (26 + i * 24 + (i > 5 ? 14 : 0)) + ' ' + (188 - (i % 2) * 6) + ')">' +
    D.P(0, 0, { c: ['#5a7a9a', '#a0784a', '#c94f4f', '#3a6aa0', '#7a9a5a', '#c9a24a', '#6a5a8a', '#8a6a4a', '#4f8a7a', '#b06a4a', '#7a7a7a', '#5e4a3c'][i], k: i % 4, h: i % 4, d: i % 3 !== 0, s: .5 }) + '</g>').join('');
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('night') + D.estrelas(30, 3, 100) + D.lua(270, 30) + D.morros(120, '#3b4a5e', '#2f3c4c') + D.chao(160, '#4a5a3e') + D.J(160, 160, { a: 'ora', s: .8 }),
        titulo: T('Os doze apóstolos'), fala: T('Jesus subiu a um monte e passou a noite inteira orando a Deus. Quando amanheceu, chamou os seus discípulos e escolheu doze deles, a quem chamou de apóstolos.'), ref: 'Lucas 6:12-13', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('dawn') + D.mar(120) + D.barco(200, 140, .9) + '<g transform="translate(186 132)">' + PEDRO(.55, 'segura') + '</g><g transform="translate(218 132)">' + ANDRE(.55, 'segura', true) + '</g>' +
          D.chao(170, '#d9c08a') + D.J(80, 194, { a: 'aponta', s: .75 }),
        titulo: T('Pescadores de gente'), quem: T('Jesus'), fala: T('Sigam-me, e eu farei de vocês pescadores de gente.'), ref: 'Marcos 1:16-18', botao: T('Continuar') });
      if (!c.vivo()) return;
      const tam = nv === 0 ? 3 : 4;
      const ordem = nv === 0 ? [0, 1] : [0, 1, 2];
      for (let r = 0; r < ordem.length; r++) {
        const pares = c.sortear(RODADAS[ordem[r]], tam).map((p) => [T(p[0]), T(p[1]), T(p[2]), p[3]]);
        erros += await Painel.ligar(el, {
          topo: Painel.placar([[T('Rodada'), (r + 1) + '/' + ordem.length]]),
          titulo: T('Quem é quem?'), texto: T('Toque num apóstolo e depois no que a Bíblia conta dele.'), pares,
          seguir: r < ordem.length - 1 ? T('Próxima rodada') : T('Continuar')
        });
        if (!c.vivo()) return;
        if (r === 0) {
          const ops = [T('Para estarem com ele e para enviá-los a pregar'), T('Para formarem um exército'), T('Para ficarem ricos e famosos')];
          erros += await Painel.escolha(el, { arte: D.ceu('day') + D.morros(120, '#9fcf7a', '#7cb85f') + D.chao(160, '#8fc46a') + D.J(160, 150, { a: 'abertos', s: .7 }) + DOZE(),
            sub: T('No monte'), pergunta: T('Para que Jesus escolheu os doze?'), opcoes: nv === 0 ? ops.slice(0, 2) : ops, certa: 0, ref: 'Marcos 3:14',
            explica: T('Primeiro eles aprenderam andando com Jesus. Depois foram enviados para contar a boa notícia, curar os doentes e cuidar das pessoas.') });
          if (!c.vivo()) return;
        }
      }
      const opsM = [T('Matias'), T('Paulo'), T('Barnabé')];
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.casa(40, 160, 240, 90, '#e7d2a0') + DOZE(),
        sub: T('Depois que Jesus subiu ao céu'), pergunta: T('Os discípulos oraram e tiraram a sorte para escolher quem ficaria no lugar de Judas. Quem foi escolhido?'),
        opcoes: nv === 0 ? opsM.slice(0, 2) : opsM, certa: 0, ref: 'Atos 1:23-26', explica: T('Matias tinha acompanhado Jesus desde o batismo no rio Jordão até a ressurreição. Assim os apóstolos voltaram a ser doze.') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('doze'); Progresso.lugar('Mar da Galileia'); }
      c.final({ estrelas: erros <= 2 ? 3 : erros <= 6 ? 2 : 1, arte: D.ceu('sunset') + D.morros(130, '#c9b98a', '#a9c27c') + D.chao(160, '#d9c08a') + D.J(160, 160, { a: 'abertos', s: .75 }) + DOZE(),
        titulo: T('Pescadores de gente'), texto: T('Os doze eram pessoas comuns: pescadores, um cobrador de impostos, gente simples. Jesus os chamou, ensinou e enviou. Hoje ele também chama você para segui-lo.'),
        verso: T('Vão e façam discípulos de todas as nações. E eu estarei com vocês todos os dias.'), ref: 'Mateus 28:19-20', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { atual = null; } };
})());
