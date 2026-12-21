/* Encontre no Éden (Gênesis 2–3). Duas cenas do jardim no motor cena-busca (js/nucleo/cena-busca.js).
   1. Deus planta o jardim (Gn 2:8-9).
   2. Os animais que Deus trouxe a Adão para receberem nome (Gn 2:19-20).
   3. O rio que regava o jardim, o ouro e a pedra de ônix da terra de Havilá (Gn 2:10-12).
      Nos níveis maiores a serpente está escondida na árvore (Gn 3:1), e vem a pergunta sobre o que Deus tinha dito (Gn 2:16-17).
   4. Mesmo depois do pecado, Deus cuidou de Adão e Eva e prometeu a vitória sobre a serpente (Gn 3:15, 21). */
Jogos.registrar('eden', (() => {
  const D = window.D;
  let atual = null;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';

  /* o rio do jardim, que depois se divide em quatro (Gn 2:10) */
  const RIO = '<path d="M150 118 C170 132 140 150 170 162 C200 174 190 190 214 200 L250 200 C222 186 236 170 204 158 C176 148 200 132 174 118Z" fill="#4aa3d8" ' + K + '/>' +
    '<path d="M162 140 q8 4 16 0 M192 170 q8 4 16 0 M214 190 q6 3 12 0" stroke="#bfe6fa" stroke-width="2" fill="none" stroke-linecap="round"/>';
  const FLORES = (lista) => lista.map(([x, y, c]) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 0 V-8" stroke="#3f7a3a" stroke-width="1.6"/>' +
    [0, 72, 144, 216, 288].map((a) => '<circle cx="' + (Math.cos(a * Math.PI / 180) * 3).toFixed(1) + '" cy="' + (-10 + Math.sin(a * Math.PI / 180) * 3).toFixed(1) + '" r="2.4" fill="' + c + '"/>').join('') +
    '<circle cx="0" cy="-10" r="1.6" fill="#ffd54a"/></g>').join('');
  const FUNDO = () => D.ceu('day') + D.sol(272, 34, 14) + D.nuvem(80, 34, .8) + D.morros(104, '#a9d692', '#86bb6c') + D.chao(126, '#8cc56b');
  const OURO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-10 0 L-12 -7 L-5 -12 L4 -11 L11 -5 L9 0Z" fill="#ffc83a" stroke="#22303c" stroke-width="2"/>' +
    '<path d="M-5 -9 L2 -8 L6 -4" stroke="#fff3b0" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M12 -14 l2 -4 l2 4 l4 2 l-4 2 l-2 4 l-2 -4 l-4 -2Z" fill="#fff3b0"/></g>';
  const ONIX = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="0" cy="-6" rx="11" ry="7" fill="#2f2b33" stroke="#22303c" stroke-width="2"/>' +
    '<path d="M-9 -9 Q0 -4 9 -9 M-10 -5 Q0 0 10 -5" stroke="#e8e2d6" stroke-width="1.8" fill="none"/></g>';

  /* cena 1: os animais. [nome, desenho, x, y, raio] — o x, y é o centro do bicho, para tocar */
  const ANIMAIS = [
    ['O leão', () => D.leao(60, 176, .62), 64, 160, 16],
    ['A ovelha', () => D.ovelha(250, 186, .85, true), 248, 174, 14],
    ['A pomba', () => D.pomba(196, 60, .5), 196, 60, 12],
    ['A girafa', () => D.girafa(122, 150, .78), 125, 124, 16],
    ['O elefante', () => D.elefante(290, 168, .7), 292, 154, 15],
    ['O camelo', () => D.camelo(28, 136, .55, true), 24, 122, 13],
    ['O peixe do rio', () => D.peixe(206, 178, .55, '#f08a3a'), 206, 178, 11]
  ];
  /* cena 2: as coisas do rio e das árvores */
  const COISAS = [
    ['O ouro de Havilá', () => OURO(270, 190, 1), 270, 183, 12],
    ['A pedra de ônix', () => ONIX(108, 190, 1), 108, 184, 12],
    ['Uma árvore cheia de frutos', () => '', 52, 104, 26],
    ['O rio que regava o jardim', () => '', 196, 168, 16],
    ['A serpente', () => D.serpente(258, 118, .5, '#6f8f3a'), 258, 114, 12]
  ];

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0, ajudas = 0;
    const cena1 = () => FUNDO() + RIO + D.arvore(150, 116, 1.15, '#e8503a') + D.palmeira(250, 128, .8) +
      FLORES([[20, 196, '#f4a3c4'], [100, 190, '#fff'], [176, 196, '#c9a6f0'], [300, 196, '#f4a3c4']]);
    const frente1 = () => D.arbusto(44, 182, 1) + D.arbusto(86, 186, .7) + D.arbusto(270, 190, .85) + D.arbusto(306, 176, .7) + D.arbusto(138, 156, .6) + D.arbusto(14, 140, .7);
    const cena2 = () => FUNDO() + RIO + D.arvore(52, 150, 1.25, '#e8503a') + D.arvore(254, 140, 1.15) + D.palmeira(114, 136, .85) + D.palmeira(300, 150, .6) +
      FLORES([[30, 194, '#fff'], [150, 196, '#f4a3c4'], [232, 196, '#c9a6f0']]);
    const frente2 = () => D.arbusto(290, 196, .8) + D.arbusto(122, 196, .75) + D.pedra(84, 194, 9, '#b8ab96');

    function busca(titulo, dica, cena, alvos, frente, arteFim, falaFim) {
      return new Promise((ok) => {
        el.innerHTML = '';
        el.insertAdjacentHTML('beforeend', '<p class="jg-sub">' + c.esc(titulo) + '</p>');
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Busca.criar(caixa, { titulo, cena, alvos, frente, dica, ajuda: nv === 0 ? 10 : 20,
          aoAchar: (a) => { if (a.som) c.som(a.som); },
          aoFim: async (e) => {
            erros += e.erros; ajudas += e.ajudas;
            if (!c.vivo()) return;
            await Painel.conversa(el, { arte: arteFim, titulo: T('Muito bem!'), fala: falaFim, botao: T('Continuar') });
            ok();
          } });
      });
    }
    const alvo = (a) => ({ nome: T(a[0]), svg: a[1](), x: a[2], y: a[3], r: a[4] });

    (async () => {
      await Painel.conversa(el, { arte: cena1() + frente1(),
        titulo: T('O jardim do Éden'), fala: T('O SENHOR Deus plantou um jardim no Éden. Fez brotar da terra árvores bonitas de ver e boas para comer, e no meio do jardim estavam a árvore da vida e a árvore do conhecimento do bem e do mal.'),
        ref: 'Gênesis 2:8-9', botao: T('Explorar o jardim') });
      if (!c.vivo()) return;
      const bichos = c.sortear(ANIMAIS.slice(0, 4), 4).concat(nv === 0 ? [] : ANIMAIS.slice(4, nv === 1 ? 6 : 7)).map(alvo);
      await busca(T('Os animais do jardim'), T('Deus trouxe os animais a Adão para ver que nome ele daria a cada um. Ache os animais escondidos.'),
        cena1(), bichos, frente1(), cena1() + ANIMAIS.map((a) => a[1]()).join(''),
        T('Adão deu nome a todos os animais do campo e às aves do céu. Deus confiou a ele o cuidado da criação.'));
      if (!c.vivo()) return;
      const ops = [T('Adão'), T('Noé'), T('Moisés')];
      erros += await Painel.escolha(el, { arte: cena1() + ANIMAIS.map((a) => a[1]()).join(''), sub: T('O jardim do Éden'),
        pergunta: T('Quem deu nome aos animais?'), opcoes: nv === 0 ? ops.slice(0, 2) : ops, certa: 0, ref: 'Gênesis 2:19-20',
        explica: T('O nome que Adão deu a cada ser vivo ficou sendo o nome dele. Mas entre os animais não havia ninguém parecido com Adão, e Deus fez Eva.') });
      if (!c.vivo()) return;
      const coisas = COISAS.slice(0, nv === 0 ? 3 : nv === 1 ? 4 : 5).map(alvo);
      await busca(T('O rio e as árvores'), T('Um rio saía do Éden para regar o jardim. Ache as coisas da lista.'),
        cena2(), coisas, frente2(), cena2() + COISAS.map((a) => a[1]()).join(''),
        T('O rio se dividia em quatro: Pisom, Giom, Tigre e Eufrates. Na terra de Havilá havia ouro bom e pedra de ônix.'));
      if (!c.vivo()) return;
      if (nv > 0) {
        const opsA = [T('Que não comessem do fruto dela'), T('Que cuidassem dela todos os dias'), T('Que plantassem outra igual')];
        erros += await Painel.escolha(el, { arte: cena2() + D.serpente(258, 118, .5, '#6f8f3a'), sub: T('A serpente na árvore'),
          pergunta: T('O que Deus tinha dito sobre a árvore do conhecimento do bem e do mal?'), opcoes: opsA, certa: 0, ref: 'Gênesis 2:16-17',
          explica: T('Deus deu todas as outras árvores para comer. A serpente enganou Eva, e Adão e Eva desobedeceram. Foi assim que o pecado entrou no mundo.') });
        if (!c.vivo()) return;
      }
      await Painel.conversa(el, { arte: D.ceu('sunset') + D.morros(120, '#c9b98a', '#a9c27c') + D.chao(150, '#9fcf7a') + D.arvore(70, 160, 1) +
          D.P(160, 180, { c: '#a0784a', k: 1, h: 1, d: true, a: 'ora', s: .9 }) + D.P(196, 182, { c: '#c98a52', k: 1, h: 2, m: true, a: 'ora', s: .85, f: true }),
        titulo: T('Deus continuou cuidando'), fala: T('Mesmo depois da desobediência, Deus fez roupas de pele para Adão e Eva e prometeu que um descendente da mulher venceria a serpente. Essa promessa se cumpriu em Jesus.'),
        ref: 'Gênesis 3:15', botao: T('Continuar') });
      if (!c.vivo()) return;
      const falhas = erros + ajudas * 2;
      c.final({ estrelas: falhas <= 3 ? 3 : falhas <= 8 ? 2 : 1, arte: cena1() + ANIMAIS.map((a) => a[1]()).join(''),
        titulo: T('Explorador do Éden'), texto: T('Deus fez um mundo cheio de vida e confiou às pessoas o cuidado da criação. Cada animal, cada árvore e cada rio mostram o quanto ele é sábio e bom.'),
        verso: T('Deus viu tudo o que havia feito, e era muito bom.'), ref: 'Gênesis 1:31', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { if (atual) atual.parar(); atual = null; } };
})());
