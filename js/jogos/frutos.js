/* Frutos do Espírito (Gálatas 5:22-23): pegue os nove frutos e fuja das obras da carne (Gálatas 5:19-21);
   depois, descubra qual fruto aparece em cada situação. Motor arcade + Painel.escolha. */
Jogos.registrar('frutos', (() => {
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const FRUTOS = [
    ['Amor', '#e8503a', 'Ajudar um colega que caiu, mesmo sem ninguém pedir.'],
    ['Alegria', '#ffc83a', 'Cantar e agradecer a Deus mesmo num dia difícil.'],
    ['Paz', '#7cc6f2', 'Fazer as pazes depois de uma briga.'],
    ['Paciência', '#9b7fd1', 'Esperar a sua vez na fila sem reclamar.'],
    ['Amabilidade', '#f08a3a', 'Falar com carinho, até com quem está chateado.'],
    ['Bondade', '#7cc36b', 'Dividir o lanche com quem não trouxe.'],
    ['Fidelidade', '#3aa6dd', 'Cumprir o que prometeu, mesmo quando ficou difícil.'],
    ['Mansidão', '#c94f7c', 'Responder com calma quando alguém fala alto com você.'],
    ['Domínio próprio', '#a66a3a', 'Parar de jogar na hora combinada, sem birra.']
  ];
  const RUINS = ['Inveja', 'Ira', 'Briga', 'Ciúme', 'Discórdia'];
  /* frutas da terra de Israel (Deuteronômio 8:8): uva, romã, figo, tâmara e azeitona */
  const FOLHA = (x, y, r) => '<path d="M' + x + ' ' + y + ' q6 -7 13 -3 q-5 7 -13 3Z" fill="#6aa84f" stroke="#22303c" stroke-width="1.3" transform="rotate(' + r + ' ' + x + ' ' + y + ')"/>';
  const FRUTAS = [
    () => FOLHA(1, -15, -20) + '<path d="M0 -15 V-10" stroke="#6b4a2a" stroke-width="2.2"/>' + [[-6, -8], [0, -8], [6, -8], [-3, -2], [3, -2], [9, -2], [-9, -2], [0, 4], [-6, 4], [6, 4], [-3, 10], [3, 10]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#6b3f8f" stroke="#22303c" stroke-width="1.3"/><circle cx="' + (x - 1.2) + '" cy="' + (y - 1.4) + '" r="1" fill="#fff" opacity=".45"/>').join(''),
    () => '<circle r="11.5" fill="#c0392b" ' + K + '/><path d="M-4 -11 L-3 -16 L-1 -12 L1 -16 L3 -12 L5 -16 L5 -10Z" fill="#a52a20" stroke="#22303c" stroke-width="1.4"/><path d="M-7 -4 q3 -4 7 -3" stroke="#fff" stroke-width="2" opacity=".4" fill="none" stroke-linecap="round"/>',
    () => '<path d="M0 -13 Q-2 -6 -9 2 Q-12 12 0 12 Q12 12 9 2 Q2 -6 0 -13Z" fill="#7b4b7a" ' + K + '/><path d="M0 -13 V-16" stroke="#5c7a2e" stroke-width="2.4"/><path d="M-4 4 q2 3 4 0" stroke="#c99ac4" stroke-width="1.4" fill="none"/><path d="M-5 -1 q1 -4 3 -6" stroke="#fff" stroke-width="1.6" opacity=".35" fill="none"/>',
    () => '<path d="M0 -15 V-8" stroke="#b07a2a" stroke-width="2"/>' + [[-5, -3, -15], [5, -3, 15], [0, 4, 0]].map(([x, y, r]) => '<ellipse cx="' + x + '" cy="' + y + '" rx="4.5" ry="7.5" fill="#9a5a24" stroke="#22303c" stroke-width="1.5" transform="rotate(' + r + ' ' + x + ' ' + y + ')"/>').join(''),
    () => '<path d="M-12 -6 Q0 -12 12 -8" stroke="#6b5a3a" stroke-width="1.8" fill="none"/>' + FOLHA(-10, -7, 200) + FOLHA(8, -9, -30) + [[-5, 0], [4, 2]].map(([x, y]) => '<ellipse cx="' + x + '" cy="' + y + '" rx="5" ry="6.5" fill="#6d7f2e" stroke="#22303c" stroke-width="1.5"/><circle cx="' + (x - 1.5) + '" cy="' + (y - 2) + '" r="1.2" fill="#fff" opacity=".4"/>').join('')
  ];
  const fruta = (i) => FRUTAS[i % FRUTAS.length]();
  /* espinheiro / abrolho (Mateus 7:16) para o que não é fruto do Espírito */
  const ESPINHO = '<path d="M-2 14 Q0 4 0 -2" stroke="#5c7a2e" stroke-width="2.4" fill="none"/><path d="M0 6 q-8 -1 -11 4 M0 9 q8 -2 10 3" stroke="#5c7a2e" stroke-width="2" fill="none"/>' +
    [...Array(12)].map((_, k) => { const a = k * Math.PI / 6; return '<path d="M' + (Math.cos(a) * 6).toFixed(1) + ' ' + (-6 + Math.sin(a) * 6).toFixed(1) + ' L' + (Math.cos(a) * 12).toFixed(1) + ' ' + (-6 + Math.sin(a) * 12).toFixed(1) + '" stroke="#4a3a2a" stroke-width="1.6" stroke-linecap="round"/>'; }).join('') +
    '<circle cy="-6" r="7" fill="#8a5aa6" ' + K + '/><path d="M-4 -9 l2 2 M2 -10 l1 3 M-1 -4 l2 2" stroke="#c6a3d9" stroke-width="1.2"/>';
  let jogo = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    /* um pomar da terra de Israel: videira na latada, figueira com frutos e romãs no chão */
    const VIDEIRA = '<path d="M10 190 V110 M90 190 V110 M4 112 H96" stroke="#7a5230" stroke-width="4" stroke-linecap="round"/><path d="M50 190 Q46 150 52 116 Q30 108 12 116 M52 116 Q72 106 92 116" stroke="#6b4a2a" stroke-width="3.5" fill="none"/>' +
      [[22, 118], [40, 114], [62, 114], [80, 118], [30, 108], [70, 108]].map(([x, y], i) => i < 4 ? '<g transform="translate(' + x + ' ' + (y + 12) + ') scale(.75)">' + fruta(0) + '</g>' : '<path d="M' + x + ' ' + y + ' q7 -8 14 -2 q-6 8 -14 2Z" fill="#6aa84f" stroke="#22303c" stroke-width="1.3"/>').join('');
    const FIGUEIRA = '<path d="M196 192 Q198 160 190 130 M197 160 Q214 140 226 128 M193 150 Q176 136 168 126" stroke="#6e5238" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M196 192 Q198 160 190 130" stroke="#22303c" stroke-width="1.5" fill="none" opacity=".4"/>' +
      [[160, 112, 24, '#5f9a45'], [200, 96, 30, '#6aa84f'], [240, 112, 24, '#5f9a45'], [182, 122, 20, '#79b85c'], [222, 124, 20, '#79b85c'], [204, 78, 18, '#79b85c']].map(([x, y, r, c]) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="#22303c" stroke-width="2"/>').join('') +
      [[172, 104, 20], [196, 90, -30], [226, 104, 60], [208, 116, 0], [184, 78, -60], [246, 120, 30]].map(([x, y, r]) => '<path d="M' + x + ' ' + y + ' q-4 -9 2 -14 q2 6 8 3 q0 7 -10 11Z" fill="#4f8a3a" opacity=".8" transform="rotate(' + r + ' ' + x + ' ' + y + ')"/>').join('') +
      [[166, 120], [190, 104], [214, 92], [234, 118], [204, 128], [182, 132]].map(([x, y]) => '<g transform="translate(' + x + ' ' + y + ') scale(.55)">' + fruta(2) + '</g>').join('');
    const ARVORE = D.ceu('day') + D.morros(130, '#b8d6a0', '#9cc283') + D.chao(150, '#9fcf7a') + VIDEIRA + FIGUEIRA +
      '<g transform="translate(286 184) scale(.8)">' + fruta(1) + '</g><g transform="translate(300 188) scale(.7)">' + fruta(1) + '</g>';
    (async () => {
      await Painel.conversa(el, { arte: ARVORE, titulo: T('Frutos do Espírito'), quem: T('Paulo'),
        fala: T('O fruto do Espírito é amor, alegria, paz, paciência, amabilidade, bondade, fidelidade, mansidão e domínio próprio.'), ref: 'Gálatas 5:22', botao: T('Colher os frutos') });
      if (!c.vivo()) return;
      const pegos = new Set();
      el.innerHTML = '<ul class="fr-cesta" aria-label="' + esc(T('Frutos colhidos')) + '">' + FRUTOS.map((f, i) => '<li data-f="' + i + '">' + esc(T(f[0])) + '</li>').join('') + '</ul><div class="fr-jogo"></div>';
      const area = el.querySelector('.fr-jogo');
      const e1 = await new Promise((ok) => {
        jogo = Arcade.criar(area, {
          rotulo: T('Árvore dos frutos do Espírito'),
          fundo: D.ceu('day') + D.morros(120, '#a9d692', '#86bb6c') + D.chao(160, '#9fcf7a'),
          jogador: { svg: D.cesto(160, 184, 1, false), y: 174, larg: 54, alt: 26, cima: 112, baixo: 178 },
          tempo: 0, vidas: 0,
          dica: nv === 0 ? T('Pegue os nove frutos com o cesto!') : T('Pegue os nove frutos e fuja do que não é fruto do Espírito!'),
          intervalo: () => [1.1, .9, .75][nv],
          acabou: () => pegos.size === FRUTOS.length,
          nasce: () => {
            const x = 22 + Math.random() * 276, vy = (34 + Math.random() * 26) * [.8, 1, 1.2][nv];
            if (nv > 0 && Math.random() < .3) { const r = RUINS[(Math.random() * RUINS.length) | 0]; return { svg: ESPINHO, x, y: -16, vy, r: 13, bom: false, rotulo: T(r), aviso: T('{p} não é fruto do Espírito!', { p: T(r) }) }; }
            const faltam = FRUTOS.map((f, i) => i).filter((i) => !pegos.has(i));
            const i = Math.random() < .7 && faltam.length ? faltam[(Math.random() * faltam.length) | 0] : (Math.random() * FRUTOS.length) | 0;
            return { svg: fruta(i), x, y: -16, vy, r: 13, rotulo: T(FRUTOS[i][0]), fruto: i, pontos: pegos.has(i) ? 1 : 3 };
          },
          aoPegar: (it) => { if (it.fruto != null && !pegos.has(it.fruto)) { pegos.add(it.fruto); const li = el.querySelector('[data-f="' + it.fruto + '"]'); if (li) li.classList.add('ok'); } },
          aoFim: (e) => ok(e.errados)
        });
      });
      if (!c.vivo()) return;
      let e2 = 0;
      for (const f of c.sortear(FRUTOS, nv === 0 ? 2 : 4)) {
        const outros = c.sortear(FRUTOS.filter((x) => x !== f), nv === 0 ? 2 : 3);
        e2 += await Painel.escolha(el, { arte: ARVORE, sub: T('Fruto do Espírito no dia a dia'), pergunta: T('Que fruto do Espírito aparece aqui?'), citacao: T(f[2]),
          opcoes: [f].concat(outros).map((x) => T(x[0])), certa: 0 });
        if (!c.vivo()) return;
      }
      const falhas = e1 + e2;
      c.final({ estrelas: falhas <= 1 ? 3 : falhas <= 4 ? 2 : 1, arte: ARVORE, titulo: T('Cesta cheia!'),
        texto: T('Esses frutos crescem na nossa vida quando andamos com Jesus e deixamos o Espírito Santo nos guiar.'),
        verso: T('Se vivemos pelo Espírito, andemos também pelo Espírito.'), ref: 'Gálatas 5:25', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { if (jogo) jogo.parar(); } };
})());
