/* Cinco pães e dois peixes (João 6:1-14): o menino entrega o lanche, Jesus agradece e reparte.
   Pegue com o cesto os pães e os peixes que Jesus multiplicou (e fuja das pedras). Motor arcade.
   Como era: pães de cevada redondos e achatados, peixinhos (provavelmente secos ou salgados) do mar da Galileia,
   cestos trançados de vime e o povo sentado em grupos na grama verde (Marcos 6:39-40). */
Jogos.registrar('paes-peixes', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2" stroke-linejoin="round"';
  const PAO = '<ellipse rx="12.5" ry="9.5" fill="#c98f4e" ' + K + '/><ellipse cx="-1" cy="-1.2" rx="9" ry="6.5" fill="#dfae6a"/>' +
    '<path d="M-6 -2 q3 -3 6 0 M1 2 q3 -2 5 0" stroke="#a8743c" stroke-width="1.2" fill="none"/><circle cx="-4" cy="3" r="1.1" fill="#8a5a2c"/><circle cx="5" cy="-3" r="1" fill="#8a5a2c"/><circle cx="2" cy="-5" r=".8" fill="#8a5a2c"/>';
  const PEIXE = '<path d="M-13 0 C-7 -6 7 -7 12 -1 C7 5 -7 5 -13 0Z" fill="#a9b6bf" ' + K + '/><path d="M-12 -1 C-6 -5 6 -6 11 -2" fill="none" stroke="#6f7f8a" stroke-width="2.4"/>' +
    '<path d="M-13 0 L-19 -5 L-18 0 L-19 5Z" fill="#8f9ea8" ' + K + ' stroke-width="1.5"/><path d="M-4 -2 l2 3 M0 -2 l2 3 M4 -2 l2 3" stroke="#6f7f8a" stroke-width=".9"/><circle cx="8" cy="-1" r="1.3" fill="#22303c"/>';
  const PEDRA = '<path d="M-11 6 Q-14 -4 -4 -9 Q8 -12 12 -2 Q14 8 2 9 Z" fill="#9a9590" ' + K + '/><path d="M-6 -5 Q0 -8 6 -5" stroke="#c7c2bb" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-8 5 Q2 8 10 3" stroke="#6f6a65" stroke-width="2" fill="none" opacity=".6"/>';
  /* cesto trançado de vime (desenhado em volta de 0, 0 = meio da base) */
  const cesto = (x, y, s, cheio) => {
    let s2 = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
    if (cheio) s2 += '<g transform="translate(-8 -21) scale(.7)">' + PAO + '</g><g transform="translate(9 -22) scale(.7)">' + PAO + '</g><g transform="translate(1 -26) scale(.6) rotate(-15)">' + PEIXE + '</g>';
    s2 += '<path d="M-26 -20 L-20 0 H20 L26 -20Z" fill="#c9a064" ' + K + '/>';
    for (let i = -2; i <= 2; i++) s2 += '<path d="M' + (i * 9 - 1) + ' -20 L' + (i * 7) + ' 0" stroke="#8b6a3a" stroke-width="1.6"/>';
    for (let j = 0; j < 4; j++) { const y2 = -16 + j * 4.5; s2 += '<path d="M' + (-24.5 + j * 1.3) + ' ' + y2 + ' Q0 ' + (y2 + 2.5) + ' ' + (24.5 - j * 1.3) + ' ' + y2 + '" fill="none" stroke="#a37f48" stroke-width="1.6"/>'; }
    return s2 + '<rect x="-28" y="-23" width="56" height="5" rx="2.5" fill="#b08550" ' + K + '/><path d="M-26 -20.5 H26" stroke="#e0c08c" stroke-width="1" opacity=".7"/></g>';
  };
  const MONTE = D.ceu('day') + D.morros(96, '#b8d6a0', '#9cc283') + '<path d="M0 104 Q80 96 160 102 T320 100 V120 H0Z" fill="#3f8fc9"/><path d="M30 108 q8 -3 16 0 M200 110 q8 -3 16 0" stroke="#d8eefa" stroke-width="1.5" fill="none"/>' +
    '<path d="M0 116 Q160 106 320 118 V200 H0Z" fill="#8cc56b"/>' +
    [...Array(26)].map((_, i) => { const x = (i * 53) % 320, y = 130 + (i * 29) % 66; return '<path d="M' + x + ' ' + y + ' l-2 -5 M' + x + ' ' + y + ' l1 -6 M' + x + ' ' + y + ' l3 -4" stroke="#6faa52" stroke-width="1.2" stroke-linecap="round"/>'; }).join('');
  /* o povo sentado em grupos, ao fundo */
  const POVO = (y, n, seed) => {
    const cores = ['#8b5aa8', '#e8503a', '#3aa6dd', '#7cc36b', '#d9a441', '#c57b8f', '#6c8fb3'];
    let s = '';
    for (let i = 0; i < n; i++) { const x = 14 + i * (292 / (n - 1)), c = cores[(i + seed) % cores.length]; s += '<g transform="translate(' + x.toFixed(0) + ' ' + (y + (i % 2) * 5) + ')">' + D.P(0, 0, { c, s: .42, k: (i + seed) % 4, v: (i + seed) % 3 === 0 ? '#efe3c8' : undefined }) + '</g>'; }
    return s;
  };
  let jogo = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel(), META = [20, 30, 40][nv];
    (async () => {
      await Painel.conversa(el, { arte: MONTE + POVO(132, 12, 0) + '<g transform="translate(110 190)">' + D.P(0, 0, { c: '#d9a441', k: 1, s: .6 }) + '</g>' + cesto(132, 190, .45, true) +
          '<g transform="translate(200 192)">' + D.P(0, 0, { c: '#6c8fb3', b: '#5a3a1a', s: .9 }) + '</g><g transform="translate(250 192)">' + D.J(0, 0, {}) + '</g>',
        titulo: T('Cinco pães e dois peixes'), quem: T('André'), fala: T('Aqui está um menino com cinco pães e dois peixes. Mas o que é isso para tanta gente?'), ref: 'João 6:9', botao: T('Ver o que Jesus fez') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: MONTE + POVO(132, 12, 2) + POVO(158, 9, 4) + '<g transform="translate(160 194)">' + D.J(0, 0, { a: 'cima' }) + '</g>' + cesto(196, 192, .5, true),
        titulo: T('Jesus agradeceu'), fala: T('Jesus pegou os pães, deu graças a Deus e mandou repartir. Ajude a juntar a comida para o povo!'), ref: 'João 6:11', botao: T('Começar') });
      if (!c.vivo()) return;
      jogo = Arcade.criar(el, {
        rotulo: T('O monte perto do mar da Galileia'),
        fundo: MONTE + POVO(126, 14, 1),
        jogador: { svg: cesto(160, 186, .95, false), y: 172, larg: 50, alt: 26, cima: 118, baixo: 178 },
        tempo: nv === 0 ? 0 : 45, vidas: nv === 0 ? 0 : 3,
        acabou: nv === 0 ? (e) => e.pontos >= META : null,
        dica: T('Arraste, toque ou use as setas para levar o cesto para cima, para baixo e para os lados. Fuja das pedras!'),
        intervalo: (t) => Math.max(.35, .85 - t / 70),
        nasce: () => {
          const x = 20 + Math.random() * 280, vy = (45 + Math.random() * 35) * [.8, 1, 1.2][nv], gira = (Math.random() < .5 ? -1 : 1) * (60 + Math.random() * 120);
          if (nv > 0 && Math.random() < .2) return { svg: PEDRA, x, y: -14, vy, r: 11, bom: false, gira: gira / 2, aviso: T('Pedra não! Jesus dá pão a quem pede.') };
          const peixe = Math.random() < .35;
          return { svg: peixe ? PEIXE : PAO, x, y: -14, vy, vx: (Math.random() - .5) * 14, r: 12, pontos: 1, gira };
        },
        aoPegar: (it, e) => { if (e.pontos === META) jogo.mostrar(T('O povo todo comeu e ficou satisfeito!')); },
        aoFim: (e) => {
          if (!c.vivo()) return;
          if (window.Progresso) Progresso.personagem('menino');
          const cestos = [...Array(12)].map((_, i) => cesto(36 + (i % 6) * 50, 156 + Math.floor(i / 6) * 36, .62, true)).join('');
          c.final({ estrelas: nv === 0 ? 3 : e.pontos >= META && e.errados === 0 ? 3 : e.pontos >= META * .7 ? 2 : 1, pontos: e.pontos,
            arte: D.ceu('day') + '<path d="M0 100 Q160 90 320 104 V200 H0Z" fill="#8cc56b"/>' + POVO(108, 12, 3) + cestos,
            texto: T('Cerca de cinco mil homens comeram, e ainda sobraram doze cestos cheios! Nas mãos de Jesus, o pouco se torna muito.'),
            verso: T('Eu sou o pão da vida; quem vem a mim nunca terá fome.'), ref: 'João 6:35', deNovo: () => iniciar(el, c) });
        }
      });
    })();
  }
  return { iniciar, parar() { if (jogo) jogo.parar(); } };
})());
