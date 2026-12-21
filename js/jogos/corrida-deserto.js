/* Corrida pelo deserto (B04): o povo de Israel segue a coluna de nuvem depois do mar Vermelho (Êxodo 13:21-22).
   Três trechos no motor arcade, com o cenário passando: até Elim (Êxodo 15:22-27), o deserto de Sim, com o maná
   e as codornizes (Êxodo 16), e Refidim, com a água da rocha (Êxodo 17:1-7). Quem corre sobe e desce na trilha,
   recolhe o que Deus deu e desvia das serpentes, dos escorpiões e das pedras ("o grande e terrível deserto,
   com serpentes venenosas e escorpiões", Deuteronômio 8:15). Nível 0: dois trechos, sem vidas. */
Jogos.registrar('corrida-deserto', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  /* quem corre: um menino israelita com bolsa de viagem e cajado */
  const VIAJANTE = (s, a, f) => D.P(0, 0, { c: '#c98a4a', b: '#7a4a24', k: 1, h: 1, u: '#efe3c8', g: '#8a5a33', a: a || 'cajado', s: s || .5, f });
  const POVO = (i, s, a) => D.P(0, 0, { c: ['#8a6a4a', '#6c6a8a', '#a0703f', '#5a7a4a', '#b55a4a'][i % 5], m: i % 2, v: i % 2 ? '#e9d8b4' : undefined, k: (i + 1) % 4, h: i % 4, u: i % 2 ? undefined : '#efe3c8', d: i % 3 === 0, a: a || 'baixo', s: s || .5 });
  const COLUNA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="an-flutua">' +
    '<path d="M-18 70 C-26 40 -14 20 -20 -6 C-26 -30 -6 -50 0 -64 C8 -48 24 -30 18 -6 C14 18 26 42 18 70Z" fill="#f4f6fa" ' + K + '/>' +
    '<path d="M-8 40 q8 -8 16 0 M-10 4 q10 -8 20 0 M-6 -30 q6 -6 12 0" fill="none" stroke="#c9d3df" stroke-width="3"/></g></g>';
  const MANA = '<g><circle cx="-4" cy="1" r="4.4" fill="#fbf7ea" ' + K + ' stroke-width="1.4"/><circle cx="4" cy="-1" r="4.8" fill="#fffdf4" ' + K + ' stroke-width="1.4"/><circle cx="0" cy="-6" r="4" fill="#f5efdc" ' + K + ' stroke-width="1.4"/><circle cx="2.6" cy="-2.4" r="1.1" fill="#fff"/></g>';
  const CODORNIZ = '<g><ellipse cx="0" cy="0" rx="11" ry="7.5" fill="#a77b52" ' + K + '/><circle cx="9" cy="-6" r="4.6" fill="#a77b52" ' + K + '/><path d="M13 -6 l4 1 l-4 1" fill="#e8a64a" ' + K + ' stroke-width="1.2"/><circle cx="10" cy="-7" r="1" fill="#22303c"/>' +
    '<path d="M-6 -2 q4 4 10 0 M-4 2 q4 3 8 0" fill="none" stroke="#6b4a2e" stroke-width="1.4"/><path d="M-11 -1 l-5 -2 l2 4Z" fill="#8a6440" ' + K + ' stroke-width="1.2"/></g>';
  const AGUA = '<g><path d="M-8 -12 h16 l-2 4 q8 6 6 14 q-2 8 -12 8 q-10 0 -12 -8 q-2 -8 6 -14Z" fill="#c9774a" ' + K + '/><ellipse cx="0" cy="-12" rx="8" ry="2.6" fill="#7cc6f2" ' + K + ' stroke-width="1.4"/>' +
    '<path d="M-4 0 q4 3 8 0" fill="none" stroke="#a05a32" stroke-width="1.6"/><path d="M3 -18 q-2 -4 0 -7 q2 3 0 7Z" fill="#7cc6f2" ' + K + ' stroke-width="1.2"/></g>';
  const ESCORPIAO = '<g><ellipse cx="0" cy="2" rx="9" ry="5" fill="#b8862e" ' + K + '/><path d="M-8 2 Q-18 0 -18 -10 Q-18 -18 -10 -16" fill="none" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M-8 2 Q-18 0 -18 -10 Q-18 -18 -10 -16" fill="none" stroke="#b8862e" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M-10 -16 l3 4" stroke="#22303c" stroke-width="2"/><path d="M8 0 l7 -5 l3 2 M8 4 l7 4 l3 -2" fill="none" stroke="#22303c" stroke-width="2.2"/><path d="M-4 6 l-3 5 M0 7 v5 M4 6 l3 5" stroke="#22303c" stroke-width="1.6"/></g>';
  const PEDRA = '<g><path d="M-14 8 Q-16 -4 -6 -10 Q6 -14 12 -4 Q16 6 10 8Z" fill="#a39885" ' + K + '/><path d="M-6 -4 q4 -3 8 -1" fill="none" stroke="#c9bfae" stroke-width="2"/></g>';
  const SERPENTE = '<g transform="translate(0 6) scale(.5)">' + D.serpente(0, 0, 1, '#c9a24a') + '</g>';
  /* o deserto que passa: duas faixas de dunas e pedrinhas repetidas, que andam para a esquerda */
  const FAIXA = (y, cor, alt, n) => '<path d="M0 ' + y + [...Array(n * 2)].map((_, i) => ' Q' + (i * 320 / n + 160 / n) + ' ' + (y - alt * (i % 3 === 1 ? 1.4 : 1)) + ' ' + ((i + 1) * 320 / n) + ' ' + y).join('') + ' V200 H0Z" fill="' + cor + '"/>';
  const DUAS = (s) => s + '<g transform="translate(320 0)">' + s + '</g>';
  const FUNDO = (ceu) => D.ceu(ceu) + D.sol(268, 34, 14) +
    '<g class="cd-rola lento">' + DUAS(FAIXA(92, '#e9c48a', 16, 3)) + '</g>' +
    '<g class="cd-rola">' + DUAS(FAIXA(108, '#f2d49a', 10, 4)) + '</g>' +
    '<rect y="110" width="320" height="90" fill="#e7bd72"/>' +
    '<g class="cd-rola rapido">' + DUAS([...Array(14)].map((_, i) => '<circle cx="' + ((i * 37) % 320) + '" cy="' + (122 + (i * 23) % 72) + '" r="' + (1.4 + (i % 3)) + '" fill="#c9a060"/>').join('') +
    [...Array(4)].map((_, i) => '<path d="M' + (i * 80 + 20) + ' ' + (132 + (i % 3) * 22) + ' q6 -8 12 0" fill="none" stroke="#c9a060" stroke-width="2"/>').join('')) + '</g>';
  /* trechos: [lugar, céu, o que aparece de bom, texto ao chegar, referência] */
  const TRECHOS = [
    ['Rumo a Elim', 'day', [[AGUA, 2, 'água']], 'O povo chegou a Mara, mas a água era amarga. Moisés clamou ao Senhor, e Deus mostrou um pedaço de madeira: Moisés o jogou na água, e ela ficou doce. Depois chegaram a Elim, onde havia doze fontes e setenta palmeiras.', 'Êxodo 15:23-27'],
    ['No deserto de Sim', 'sunset', [[MANA, 1, 'maná'], [CODORNIZ, 2, 'codorniz']], 'No deserto de Sim, o povo reclamou de fome. À tarde vieram codornizes e cobriram o acampamento; de manhã, o chão amanheceu coberto de maná. Moisés disse: é o pão que o Senhor deu a vocês para comer.', 'Êxodo 16:13-15'],
    ['Até Refidim', 'dawn', [[AGUA, 2, 'água'], [MANA, 1, 'maná']], 'Em Refidim não havia água. Deus mandou Moisés bater na rocha do monte Horebe com a vara, e saiu água para o povo beber.', 'Êxodo 17:5-6']
  ];
  let atual = null, olho = 0;
  const pararTudo = () => { if (atual) atual.parar(); atual = null; clearInterval(olho); };

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    const usar = TRECHOS.slice(0, nv === 0 ? 2 : 3);
    let erros = 0, pontos = 0;
    const ACAMPA = (ceu) => D.ceu(ceu) + D.deserto(130) + COLUNA(250, 74, .7) + D.tenda(60, 160, .7, '#8a6a4a') + D.tenda(110, 152, .55, '#efe3c8');
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.deserto(128) + COLUNA(240, 72, .8) + [0, 1, 2, 3].map((i) => '<g transform="translate(' + (60 + i * 30) + ' ' + (186 - (i % 2) * 6) + ')">' + POVO(i, .55) + '</g>').join('') + '<g transform="translate(184 190)">' + VIAJANTE(.6, 'aponta') + '</g>',
        titulo: T('Corrida pelo deserto'), fala: T('Depois de atravessar o mar Vermelho, o povo de Israel seguiu pelo deserto. De dia, o Senhor ia na frente numa coluna de nuvem; de noite, numa coluna de fogo. Siga a nuvem, recolha o que Deus deu e desvie das serpentes, dos escorpiões e das pedras!'), ref: 'Êxodo 13:21-22', botao: T('Começar a caminhada') });
      for (let i = 0; i < usar.length; i++) {
        if (!c.vivo()) return;
        erros += await trecho(i, usar[i]);
        if (!c.vivo()) return;
        const t = usar[i];
        await Painel.conversa(el, { arte: ACAMPA(t[1]) + (i === 0 ? [0, 1, 2].map((k) => D.palmeira(170 + k * 40, 166 - k * 4, .7)) .join('') + '<ellipse cx="210" cy="178" rx="44" ry="8" fill="#7cc6f2" ' + K + '/>' : '') +
            (i === 1 ? [0, 1, 2, 3, 4, 5].map((k) => '<g transform="translate(' + (150 + k * 24) + ' ' + (176 + (k % 2) * 8) + ')">' + MANA + '</g>').join('') + '<g transform="translate(200 120)">' + CODORNIZ + '</g>' : '') +
            (i === 2 ? D.pedra(220, 170, 34, '#a39885') + '<path d="M214 150 q-6 16 4 30 q10 -10 6 -30Z" fill="#7cc6f2" ' + K + '/>' : '') + '<g transform="translate(140 192)">' + VIAJANTE(.6, 'cima') + '</g>',
          titulo: T(t[0]), fala: T(t[3]), ref: t[4], botao: i < usar.length - 1 ? T('Seguir a nuvem') : T('Continuar') });
      }
      if (!c.vivo()) return;
      if (nv > 0) {
        erros += await Painel.escolha(el, { arte: D.ceu('dawn') + D.deserto(130) + [0, 1, 2, 3, 4, 5, 6, 7].map((k) => '<g transform="translate(' + (40 + k * 34) + ' ' + (170 + (k % 3) * 8) + ')">' + MANA + '</g>').join(''),
          sub: T('O maná'), pergunta: T('Por quanto tempo o povo de Israel comeu o maná no deserto?'), opcoes: [T('Quarenta anos'), T('Sete dias'), T('Um ano')], certa: 0,
          explica: T('Durante quarenta anos, até chegar à terra de Canaã, Deus deu o maná todos os dias.'), ref: 'Êxodo 16:35' });
      }
      if (!c.vivo()) return;
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, pontos,
        arte: ACAMPA('sunset') + '<g transform="translate(150 192)">' + VIAJANTE(.65, 'cima') + '</g><g transform="translate(184 190)">' + POVO(1, .6, 'cima') + '</g>',
        titulo: T('Nada faltou'), texto: T('Você seguiu a nuvem por {n} trechos do deserto e recolheu {p} pontos do que Deus deu ao povo.', { n: usar.length, p: pontos }),
        verso: T('Nestes quarenta anos o Senhor, o seu Deus, esteve com vocês, e nada lhes faltou.'), ref: 'Deuteronômio 2:7', deNovo: () => iniciar(el, c) });
    })();

    function trecho(i, t) {
      return new Promise((pronto) => {
        const tempo = nv === 0 ? 22 : 28;
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Trecho {a} de {b}: {lugar}', { a: i + 1, b: usar.length, lugar: T(t[0]) })) + ' ' + c.biblia('Deuteronômio 8:15-16') + '</p>';
        const caixa = document.createElement('div'); caixa.className = 'cd'; el.appendChild(caixa);
        const bons = t[2], ruins = [[SERPENTE, T('Cuidado! Uma serpente.')], [ESCORPIAO, T('Ai! Um escorpião.')], [PEDRA, T('Tropeçou numa pedra!')]];
        atual = Arcade.criar(caixa, {
          rotulo: T(t[0]),
          fundo: FUNDO(t[1]) + '<g class="cd-nuvem">' + COLUNA(0, 62, .4) + '</g>',
          jogador: { svg: '<g transform="translate(160 176)">' + VIAJANTE(.5) + '</g>', y: 160, larg: 22, alt: 30, cima: 112, baixo: 182 },
          tempo, vidas: nv === 0 ? 0 : 3,
          dica: T('Suba e desça (setas, W e S, toque ou botões) para recolher o que Deus deu e desviar do perigo.'),
          intervalo: (s) => Math.max(.42, .85 - s / 60 - nv * .08),
          nasce: (s) => {
            const y = 120 + Math.random() * 66, vx = -(95 + s * 2 + nv * 18);
            if (Math.random() < .3 + nv * .06) { const r = ruins[Math.floor(Math.random() * ruins.length)]; return { svg: r[0], x: 340, y, vx, r: 11, bom: false, aviso: r[1] }; }
            const b = bons[Math.floor(Math.random() * bons.length)];
            return { svg: b[0], x: 340, y, vx, r: 11, pontos: b[1], onda: b[0] === CODORNIZ ? 30 : 0 };
          },
          aoFim: (e) => { clearInterval(olho); pontos += e.pontos; setTimeout(() => pronto(Math.min(3, e.errados)), 300); }
        });
        /* a nuvem anda no céu conforme o tempo passa, e o cenário para quando o jogo está em pausa */
        const nuvem = caixa.querySelector('.cd-nuvem'), ar = caixa.querySelector('.ar');
        olho = setInterval(() => {
          if (!atual) return;
          const e = atual.estado;
          ar.classList.toggle('parado', !!(e.pausa || e.acabou));
          const f = Math.min(1, 1 - (e.restante || 0) / tempo);
          if (nuvem) nuvem.setAttribute('transform', 'translate(' + (30 + f * 200).toFixed(1) + ' 0)');
        }, 200);
      });
    }
  }
  return { iniciar, parar: pararTudo };
})());
