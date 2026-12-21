/* Sete dias da criação (E08) com o Jardim da criação (G10): os sete dias de Gênesis 1. A cada dia a pessoa
   escolhe o que Deus criou, e o desenho vai se formando. No sétimo dia, Deus descansa. No fim, o "modo livre": montar o próprio
   jardim do Éden no "Monte seu cenário" (desafio 'eden'). */
Jogos.registrar('sete-dias', (() => {
  const K = 'stroke="#22303c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  const AGUA = '<path d="M0 150 Q40 144 80 150 T160 150 T240 150 T320 150 V200 H0Z" fill="#2f86c6"/><path d="M10 166 q10 -5 20 0 M120 176 q10 -5 20 0 M240 164 q10 -5 20 0" stroke="#bfe3f7" stroke-width="2" fill="none"/>';
  const ESCURO = '<rect width="320" height="200" fill="#0b1030"/><path d="M0 150 Q40 144 80 150 T160 150 T240 150 T320 150 V200 H0Z" fill="#14204a"/>';
  /* camadas: cada dia acrescenta a sua */
  const DIA = [
    /* 1: a luz, separada das trevas */
    () => '<rect width="320" height="200" fill="#0b1030"/><rect width="320" height="200" fill="url(#g-dawn)" opacity=".85"/>' + D.raios(160, 70, '#fff8d0', .45) + '<circle cx="160" cy="70" r="26" fill="#fff8d0" opacity=".8"/>' +
      '<path d="M0 150 Q40 144 80 150 T160 150 T240 150 T320 150 V200 H0Z" fill="#3a5f80"/>',
    /* 2: o céu e as águas */
    () => D.ceu('day') + D.nuvem(50, 36, .9) + D.nuvem(220, 50, .7) + AGUA,
    /* 3: a terra seca e as plantas */
    () => '<path d="M0 126 C40 108 100 110 150 128 Q186 142 206 178 L210 200 H0Z" fill="#a9d692" ' + K + '/><path d="M0 166 Q60 150 120 156 Q170 160 200 176 V200 H0Z" fill="#8cc56b" ' + K + '/>' +
      D.arvore(30, 166, .9, true) + D.arvore(96, 160, 1) + D.palmeira(178, 176, .75) + D.arbusto(60, 176, .8) + [[16, 188, '#e86a9a'], [40, 192, '#fff'], [124, 182, '#ffc83a'], [170, 190, '#e86a9a']].map((f) => '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="3.4" fill="' + f[2] + '" stroke="#22303c" stroke-width="1"/>').join(''),
    /* 4: o sol, a lua e as estrelas */
    () => '<path d="M0 0 H170 Q130 40 150 96 Q80 108 0 100Z" fill="#1b2a5a"/><path d="M170 0 Q130 40 150 96" fill="none" stroke="#fff3b0" stroke-width="2" opacity=".5"/>' + D.sol(250, 40, 16) + '<path d="M70 26 a14 14 0 1 0 14 18 a11 11 0 1 1 -14 -18Z" fill="#fff6c8" stroke="#c9b25a" stroke-width="1.6"/>' + [[30, 20], [116, 16], [124, 54], [140, 30], [26, 70], [96, 80], [50, 54], [104, 40]].map((p, i) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 3 ? 1.6 : 2.4) + '" fill="#fff3b0"/>').join(''),
    /* 5: os peixes e as aves */
    () => D.peixe(230, 176, .9, '#f08a3a') + D.peixe(276, 186, .8, '#ffd23a', true) + D.peixe(250, 172, .7, '#7cc6f2') + D.pomba(206, 100, .8) + D.pomba(282, 84, .6, true) +
      '<path d="M226 66 q5 -5 10 0 q5 -5 10 0" fill="none" stroke="#22303c" stroke-width="2"/>',
    /* 6: os animais, o homem e a mulher */
    () => D.leao(50, 184, .62) + D.ovelha(90, 188, .7) + D.elefante(18, 168, .42) +
      D.P(122, 190, { c: '#e9dcc0', h: 0, k: 2, a: 'abertos', s: .9, d: true }) + D.P(146, 190, { c: '#f4d0a0', m: true, h: 2, k: 2, a: 'abertos', s: .85 })
  ];
  const cena = (n) => { let s = n >= 1 ? '' : ESCURO; for (let i = 0; i < n; i++) s += DIA[i](); return s; };
  const Q = '<circle cx="160" cy="100" r="30" fill="#fffaf0" fill-opacity=".85" stroke="#22303c" stroke-width="3" stroke-dasharray="8 6"/><text x="160" y="113" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="38" fill="#22303c">?</text>';
  /* desenho de cada opção (em 320 × 200) */
  const OP = [
    () => '<rect width="320" height="200" fill="#0b1030"/><rect x="160" width="160" height="200" fill="#fff3c0"/>' + D.raios(160, 100, '#fff8d0', .6) + '<circle cx="160" cy="100" r="34" fill="#fffbe6" stroke="#e8c96a" stroke-width="3"/>',
    () => D.ceu('day') + D.nuvem(80, 50, 1.2) + D.nuvem(220, 70, 1) + AGUA,
    () => '<rect width="320" height="200" fill="#d4f0fb"/>' + D.morros(140, '#a9d692', '#86bb6c') + D.arvore(110, 176, 1.5, true) + D.arvore(210, 176, 1.3) + D.arbusto(160, 186, 1),
    () => '<rect width="320" height="200" fill="#1b2a5a"/>' + D.sol(220, 90, 34) + '<path d="M80 60 a30 30 0 1 0 30 38 a24 24 0 1 1 -30 -38Z" fill="#fff6c8" stroke="#c9b25a" stroke-width="2"/>' + [[40, 150], [140, 30], [150, 160], [290, 170], [30, 30]].map((p) => D.estrela(p[0], p[1], 7, '#fff3b0')).join(''),
    () => '<rect width="320" height="200" fill="#d4f0fb"/>' + AGUA + D.peixe(110, 176, 1.6, '#f08a3a') + D.peixe(230, 180, 1.3, '#7cc6f2', true) + D.pomba(120, 70, 1.4) + D.pomba(220, 60, 1.1, true),
    () => '<rect width="320" height="200" fill="#d4f0fb"/><rect y="160" width="320" height="40" fill="#8cc56b"/>' + D.leao(70, 186, 1.1) + D.ovelha(250, 188, 1.2) + D.P(140, 190, { c: '#e9dcc0', h: 0, k: 2, a: 'abertos', s: 1.3, d: true }) + D.P(186, 190, { c: '#f4d0a0', m: true, h: 2, k: 2, a: 'abertos', s: 1.25 })
  ];
  /* [o que Deus criou, explicação, referência] */
  const TXT = [
    ['A luz', 'Deus disse: "Haja luz", e houve luz. Deus separou a luz das trevas: chamou a luz de dia e as trevas de noite.', 'Gênesis 1:3-5'],
    ['O céu, separando as águas', 'Deus fez o céu e separou as águas de cima das águas de baixo.', 'Gênesis 1:6-8'],
    ['A terra seca e as plantas', 'Deus juntou as águas em mares e fez aparecer a terra seca. A terra produziu plantas, sementes e árvores com frutos.', 'Gênesis 1:9-13'],
    ['O sol, a lua e as estrelas', 'Deus fez o sol para governar o dia e a lua para governar a noite. Fez também as estrelas.', 'Gênesis 1:14-19'],
    ['Os peixes e as aves', 'Deus encheu as águas de peixes e de seres vivos, e fez as aves voarem pelo céu.', 'Gênesis 1:20-23'],
    ['Os animais, o homem e a mulher', 'Deus fez os animais da terra. Depois criou o homem e a mulher à sua imagem e os abençoou. E viu que tudo era muito bom.', 'Gênesis 1:24-31']
  ];

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    const nOps = [3, 4, 4][nv];
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: ESCURO + '<path d="M40 120 q60 -30 120 0 t120 0" fill="none" stroke="#bfe3f7" stroke-width="3" stroke-dasharray="3 9" opacity=".6"/>',
        titulo: T('Sete dias da criação'), fala: T('No princípio, Deus criou os céus e a terra. A terra estava vazia e escura, e o Espírito de Deus se movia sobre as águas. Vamos ver, dia por dia, o que Deus fez.'), ref: 'Gênesis 1:1-2', botao: T('Primeiro dia') });
      for (let d = 0; d < 6; d++) {
        if (!c.vivo()) return;
        const outras = c.sortear([0, 1, 2, 3, 4, 5].filter((x) => x !== d), nOps - 1);
        erros += await Painel.escolha(el, { topo: Painel.placar([[T('Dia'), (d + 1) + '/7'], [T('Erros'), erros]]), arte: cena(d) + Q,
          pergunta: T('O que Deus criou no dia {n}?', { n: d + 1 }), opcoes: [d].concat(outras).map((i) => ({ t: T(TXT[i][0]), svg: OP[i]() })), certa: 0,
          explica: T(TXT[d][1]), ref: TXT[d][2], seguir: d < 5 ? T('Dia {n}', { n: d + 2 }) : T('Continuar'),
          aoAcertar: () => { const a = el.querySelector('.jg-arte'); if (a) { a.innerHTML = D.cena(cena(d + 1), T(TXT[d][0])); a.classList.add('completa'); } } });
      }
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: cena(6) + D.raios(250, 40, '#fff8d0', .25), titulo: T('O sétimo dia'), fala: T('Deus terminou a sua obra e, no sétimo dia, descansou. Deus abençoou o sétimo dia e o separou como um dia especial.'), ref: 'Gênesis 2:2-3', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (nv > 0) {
        erros += await Painel.montar(el, { arte: cena(6), titulo: T('Os dias em ordem'), texto: T('Toque no que Deus criou, do primeiro ao sexto dia.'), partes: TXT.map((x) => T(x[0])) });
        if (!c.vivo()) return;
      }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 3 ? 2 : 1, arte: cena(6),
        titulo: T('Tudo era muito bom'), texto: T('Você passou pelos sete dias da criação, com {e} erros. Agora, se quiser, monte o seu próprio jardim do Éden.', { e: erros }),
        verso: T('Deus viu tudo o que havia feito, e tudo era muito bom.'), ref: 'Gênesis 1:31', deNovo: () => iniciar(el, c) });
      const btns = el.querySelector('.jg-final .btns');
      if (btns) {
        const a = document.createElement('a'); a.className = 'btn clara'; a.href = '#cenario'; a.textContent = T('Montar o meu jardim');
        a.onclick = () => { const e = c.guarda.ler('cenario', {}) || {}; e.d = 'eden'; c.guarda.por('cenario', e); };
        btns.insertBefore(a, btns.querySelector('[data-de-novo]').nextSibling);
      }
    })();
  }
  return { iniciar, parar() { } };
})());
