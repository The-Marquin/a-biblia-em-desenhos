/* As viagens de Paulo (Atos 9–28). Grande aventura em etapas:
   1. A luz no caminho de Damasco (9:3-5). 2. Ananias, as escamas e a pregação (9:17-20). 3. A fuga pela muralha num cesto (9:23-25).
   4. A visão do homem da Macedônia, em Trôade (16:9). 5. Navegação (motor mundo) pelo mar Egeu na segunda viagem: Filipos (Lídia e a
   prisão, 16:13-34), Tessalônica (17:1-4), Atenas (o altar "Ao Deus desconhecido", 17:22-24) e Corinto (Áquila e Priscila, 18:1-4).
   6. O mensageiro: levar cada carta à igreja certa. 7. A viagem a Roma: a tempestade (27:14-25), o naufrágio com as 276 pessoas salvas
   (27:37-44), os gravetos e a víbora em Malta (motor busca, 28:2-5) e Paulo em Roma, numa casa alugada (28:30-31).
   Navio mercante com vela quadrada; Damasco com muralha de pedra; Roma com colunas e arcos. */
Jogos.registrar('paulo', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const k1 = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round"';
  const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const PAULO = (s, a, f) => D.P(0, 0, { c: '#5e7a6a', b: '#c9a46a', k: 1, h: 0, d: true, a: a || 'baixo', s: s || .6, f });
  const SILAS = (s, a, f) => D.P(0, 0, { c: '#6c8fb3', b: '#8a5a32', k: 2, h: 1, d: true, a: a || 'baixo', s: s || .6, f });
  const GENTE = (i, s, a, f) => D.P(0, 0, { c: ['#a0702c', '#7a2f2a', '#6b8a5a', '#c9a46a', '#7f6bb0', '#4f7a9a'][i % 6], b: ['#efe3c8', '#5e3b1d'][i % 2], k: i % 4, h: i % 3, m: i % 3 === 1, v: i % 3 === 1 ? ['#d9c9a8', '#c94f4f'][i % 2] : undefined, d: i % 3 === 0, a: a || 'baixo', s: s || .5, f });
  /* soldado romano: túnica vermelha, capacete de metal com penacho e lança */
  const SOLDADO = (s, f) => D.P(0, 0, { c: '#b5352a', b: '#8a6a42', k: 0, a: 'segura', s, f }) + '<g transform="scale(' + (f ? -s : s) + ' ' + s + ')"><path d="M14 -24 V-78" stroke="#7a4a24" stroke-width="3"/><path d="M14 -86 l-3 8 h6Z" fill="#c7ced6" ' + k1 + '/>' +
    '<path d="M-10.5 -48 Q-11 -61 0 -61 Q11 -61 10.5 -48 L7 -50 Q0 -54 -7 -50Z" fill="#c7ced6" ' + k1 + '/><path d="M-4 -61 Q0 -71 4 -61" fill="#d23f2f" ' + k1 + '/></g>';
  /* navio mercante: casco curvo, vela quadrada, remo de leme */
  const NAVIO = (x, y, s, inclina, rasgada) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') rotate(' + (inclina || 0) + ')">' +
    '<path d="M0 -104 V-14" stroke="#6b4423" stroke-width="4"/><path d="M-34 -96 H34" stroke="#6b4423" stroke-width="3"/>' +
    (rasgada ? '<path d="M-32 -94 Q-10 -88 4 -92 L-6 -60 L-28 -48Z" fill="#efe3c8" ' + K + '/>' : '<path d="M-32 -94 Q0 -86 32 -94 L30 -40 Q0 -34 -30 -40Z" fill="#efe3c8" ' + K + '/><path d="M-31 -78 Q0 -71 31 -78 M-30 -60 Q0 -53 30 -60" stroke="#c9a46a" stroke-width="3" fill="none"/>') +
    '<path d="M-74 -26 Q-60 4 0 6 Q60 4 72 -26 L80 -40 Q74 -28 60 -26 H-62 Q-76 -28 -84 -42Z" fill="#8a5a32" ' + K + '/>' +
    '<path d="M-70 -18 Q0 -8 68 -18 M-62 -8 Q0 0 60 -8" stroke="#5e3b1d" stroke-width="1.8" fill="none"/>' +
    '<path d="M62 -26 L76 14" stroke="#6b4423" stroke-width="3.5" stroke-linecap="round"/><path d="M72 4 l8 12 -6 2Z" fill="#8a5a32" stroke="#22303c" stroke-width="1.4"/></g>';
  const CHUVA = (seed, q) => { const r = rnd(seed); let s = '<g class="jg-chuva" stroke="#cfe4f5" stroke-width="1.4" stroke-linecap="round" opacity=".6">'; for (let i = 0; i < (q || 50); i++) s += '<path d="M' + (r() * 340 - 10).toFixed(0) + ' ' + (r() * 220 - 20).toFixed(0) + ' l-4 12"/>'; return s + '</g>'; };
  const ONDAS = (y, cor) => '<g class="jg-onda">' + [0, 1, 2].map((i) => '<path d="M-20 ' + (y + i * 18) + ' q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="' + cor + '" stroke-width="2.5" opacity=".6"/>').join('') + '</g>';
  /* rolo de carta com lacre */
  const CARTA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-40 -28 H40 V24 H-40Z" fill="#f6ead0" ' + K + '/>' +
    [-16, -6, 4].map((yy) => '<path d="M-30 ' + yy + ' H30" stroke="#8a7a5a" stroke-width="2" stroke-dasharray="7 3"/>').join('') +
    '<rect x="-46" y="-32" width="10" height="60" rx="5" fill="#a66a3a" ' + K + '/><rect x="36" y="-32" width="10" height="60" rx="5" fill="#a66a3a" ' + K + '/><circle cx="20" cy="16" r="7" fill="#b5352a" ' + k1 + '/></g>';
  /* gravetos e algas (as algas só parecem gravetos de longe) */
  const GRAVETO = (x, y, a) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')"><path d="M-12 0 H12 M3 0 l6 -6 M-5 0 l-5 5" stroke="#22303c" stroke-width="5.5" stroke-linecap="round" fill="none"/><path d="M-12 0 H12 M3 0 l6 -6 M-5 0 l-5 5" stroke="#9a6a3a" stroke-width="3" stroke-linecap="round" fill="none"/></g>';
  const ALGA = (x, y, a) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')"><path d="M-12 0 q6 -4 12 0 t12 0 M2 0 q3 -5 7 -6" stroke="#22303c" stroke-width="5.5" stroke-linecap="round" fill="none"/><path d="M-12 0 q6 -4 12 0 t12 0 M2 0 q3 -5 7 -6" stroke="#5e6a2e" stroke-width="3" stroke-linecap="round" fill="none"/></g>';
  const VIBORA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-14 6 Q-6 -6 2 4 Q10 14 16 0" stroke="#22303c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-14 6 Q-6 -6 2 4 Q10 14 16 0" stroke="#7a6a3a" stroke-width="4.5" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="18" cy="-2" rx="5" ry="3.5" fill="#7a6a3a" ' + k1 + '/><circle cx="19" cy="-3" r=".9" fill="#22303c"/></g>';
  const TX = (x, y, t, tam) => '<text x="' + x + '" y="' + y + '" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="' + (tam || 13) + '" fill="#22303c" stroke="#fffaf0" stroke-width="3.5" paint-order="stroke" text-anchor="middle">' + t + '</text>';
  let atual = null, mapa = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      /* 1. o caminho de Damasco */
      const CAMINHO = D.ceu('day') + D.raios(170, 10, '#fff8d0', .5) + '<circle cx="170" cy="10" r="46" fill="#fff8d0" opacity=".85"/>' + D.morros(140, '#d9c48a', '#c4ad72') +
        '<path d="M0 200 Q140 160 320 150 V160 Q150 172 60 200Z" fill="#e8d3a0"/>' + D.palmeira(290, 158, .7) +
        '<g transform="translate(160 186)">' + PAULO(.95, 'cima') + '</g>' + [0, 3].map((g, i) => '<g transform="translate(' + (70 + i * 34) + ' ' + (192 - i * 4) + ')">' + GENTE(g, .7) + '</g>').join('');
      await Painel.conversa(el, { arte: CAMINHO, titulo: T('As viagens de Paulo'), sub: T('Saulo perseguia os cristãos e ia a Damasco para prendê-los. Perto da cidade, uma luz do céu brilhou ao redor dele.'),
        quem: T('Jesus'), fala: T('Saulo, Saulo, por que você me persegue? Eu sou Jesus, a quem você persegue.'), ref: 'Atos 9:3-5', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* 2. Ananias */
      const CASA = '<rect width="320" height="200" fill="#e9d6a8"/><rect x="0" y="150" width="320" height="50" fill="#c9a66a"/><rect x="220" y="40" width="60" height="50" fill="#9fd0f0" ' + K + '/><path d="M250 40 V90 M220 65 H280" stroke="#8a5a32" stroke-width="4"/>' +
        '<path d="M30 150 V60 H70 V150" fill="#b08a52" ' + K + '/><g transform="translate(170 186)">' + PAULO(.9, 'ora') + '</g><g transform="translate(118 186)">' + D.P(0, 0, { c: '#8a6a4a', b: '#efe3c8', k: 1, h: 3, d: true, a: 'abertos', s: .9 }) + '</g>';
      const ops1 = [T('Foi batizado e começou a anunciar que Jesus é o Filho de Deus.'), T('Voltou a perseguir os cristãos.'), T('Foi morar sozinho no deserto.')];
      erros += await Painel.escolha(el, { arte: CASA, sub: T('Saulo ficou cego por três dias. Deus mandou Ananias orar por ele.'), pergunta: T('O que Saulo fez depois de encontrar Jesus?'),
        opcoes: nv === 0 ? ops1.slice(0, 2) : ops1, certa: 0, ref: 'Atos 9:17-20',
        explica: T('Caiu dos olhos de Saulo algo como escamas, e ele voltou a ver. Foi batizado e logo pregava nas sinagogas.') });
      if (!c.vivo()) return;
      /* 3. o cesto pela muralha */
      let pedras = '';
      for (let y = 52; y < 200; y += 16) for (let x = (y / 16) % 2 ? 0 : 14; x < 230; x += 28) pedras += '<rect x="' + x + '" y="' + y + '" width="26" height="14" rx="3" fill="#b9a37a" stroke="#8a7656" stroke-width="1.2"/>';
      const MURALHA = D.ceu('night') + D.estrelas(26, 5, 120) + D.lua(280, 40) + '<path d="M0 44 H230 V200 H0Z" fill="#a89270" ' + K + '/>' + pedras +
        [0, 1, 2, 3, 4, 5, 6].map((i) => '<rect x="' + (i * 34) + '" y="30" width="20" height="16" fill="#a89270" ' + k1 + '/>').join('') +
        '<rect x="130" y="62" width="30" height="34" rx="12" fill="#3b3150" ' + K + '/>' + '<path d="M0 194 H320 V200 H0Z" fill="#6e5e48"/>' +
        '<g transform="translate(146 100)">' + GENTE(3, .5, 'segura') + '</g><path d="M141 90 V146 M151 90 V146" stroke="#c9a46a" stroke-width="2"/>' +
        '<g transform="translate(146 160)">' + PAULO(.55, 'segura') + '<path d="M-20 -14 Q-22 8 0 10 Q22 8 20 -14Z" fill="#b08a4a" ' + K + '/><path d="M-18 -6 Q0 0 18 -6 M-16 2 Q0 7 16 2" stroke="#7d5a2a" stroke-width="1.4" fill="none"/><path d="M-20 -14 Q0 -20 20 -14" fill="none" stroke="#5e3b1d" stroke-width="3"/></g>';
      await Painel.conversa(el, { arte: MURALHA, titulo: T('Fuga pela muralha'), fala: T('Alguns queriam matar Saulo. De noite, os discípulos o desceram pela muralha de Damasco, dentro de um cesto.'), ref: 'Atos 9:23-25', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* 4. a visão do homem da Macedônia */
      const TROADE = D.ceu('night') + D.estrelas(30, 9, 90) + D.mar(130, '#2c5f8f') + '<path d="M0 150 H120 Q140 170 130 200 H0Z" fill="#c9b27a" ' + K + '/>' + D.casa(10, 156, 40, 30, '#d9c08a') +
        '<g transform="translate(86 190)">' + PAULO(.8, 'ora') + '</g>' + '<ellipse cx="220" cy="64" rx="70" ry="46" fill="#fff8d0" opacity=".9" ' + K + '/><circle cx="150" cy="128" r="6" fill="#fff8d0" opacity=".9"/><circle cx="132" cy="146" r="4" fill="#fff8d0" opacity=".9"/>' +
        '<g transform="translate(220 102)">' + D.P(0, 0, { c: '#3a6fb0', b: '#e3b23c', k: 3, h: 2, a: 'abertos', s: .72 }) + '</g>' + NAVIO(250, 168, .35);
      await Painel.conversa(el, { arte: TROADE, sub: T('Na segunda viagem, Paulo e Silas chegaram a Trôade, junto ao mar. De noite, Paulo teve uma visão.'),
        quem: T('Um homem da Macedônia'), fala: T('Passe à Macedônia e ajude-nos!'), ref: 'Atos 16:9-10', botao: T('Navegar para a Macedônia') });
      if (!c.vivo()) return;
      await navegar();
      if (!c.vivo()) return;
      /* 6. as cartas */
      const SALA = '<rect width="320" height="200" fill="#e2cfa2"/><rect x="0" y="150" width="320" height="50" fill="#b89462"/>' + '<rect x="40" y="40" width="50" height="44" fill="#3b3150" ' + K + '/><circle cx="74" cy="56" r="6" fill="#fff4c2"/><circle cx="52" cy="70" r="1.4" fill="#fff"/><circle cx="62" cy="50" r="1.2" fill="#fff"/>' +
        '<path d="M120 150 V128 H250 V150 M130 128 V150 M240 128 V150" fill="none" stroke="#6b4423" stroke-width="5"/><rect x="116" y="122" width="138" height="8" fill="#8a5a32" ' + k1 + '/>' + D.rolo(180, 114, .7) +
        '<g transform="translate(222 122)"><circle cx="18" cy="-12" r="12" fill="#ffe9a0" opacity=".45"/><path d="M-11 0 Q-13 -7 0 -8 Q10 -8 14 -5 L19 -7 L17 0Z" fill="#c9774a" ' + k1 + '/><path d="M18 -8 q-4 -5 0 -11 q4 6 0 11Z" fill="#ffb23a" stroke="#c9561a" stroke-width=".8"/></g>' +
        '<g transform="translate(104 192)">' + PAULO(.85, 'segura') + '</g><g transform="translate(286 192)">' + GENTE(0, .8, 'segura', true) + '</g>';
      await Painel.conversa(el, { arte: SALA, titulo: T('As cartas de Paulo'), fala: T('Paulo escrevia cartas às igrejas, para animar e ensinar os irmãos. Mensageiros levavam as cartas pelas estradas e pelo mar.'), ref: 'Colossenses 4:16', botao: T('Levar as cartas') });
      if (!c.vivo()) return;
      await cartas();
      if (!c.vivo()) return;
      /* 7. a viagem a Roma */
      const PRESO = D.ceu('day') + D.mar(120, '#2f86c6') + '<path d="M0 130 H180 V200 H0Z" fill="#d9c08a"/><path d="M180 130 h14 v70 h-14Z" fill="#a39885" ' + K + '/>' + NAVIO(250, 150, .6) +
        '<g transform="translate(86 192)">' + PAULO(.8, 'segura') + '</g><g transform="translate(122 192)">' + SOLDADO(.8, true) + '</g><g transform="translate(40 192)">' + SOLDADO(.78) + '</g>' +
        '<path d="M83 160 q10 6 22 0" stroke="#8a8f96" stroke-width="2.4" fill="none" stroke-dasharray="3 2"/>';
      await Painel.conversa(el, { arte: PRESO, titulo: T('A caminho de Roma'), fala: T('Anos depois, Paulo foi preso em Jerusalém. Ele apelou para César e foi levado de navio para Roma, com outros presos e soldados.'), ref: 'Atos 27:1', botao: T('Embarcar') });
      if (!c.vivo()) return;
      const TEMPORAL = D.ceu('storm') + CHUVA(7, 60) + D.mar(118, '#2c5f8f') + ONDAS(128, '#9cc3e0') + '<g class="jg-boia">' + NAVIO(160, 160, .85, -7) + '</g>' + '<g transform="translate(150 132)">' + PAULO(.42, 'abertos') + '</g>' +
        '<path d="M60 20 l-10 22 h10 l-8 18" stroke="#ffd54a" stroke-width="3" fill="none"/>';
      const ops2 = [T('Tenham coragem! Ninguém vai perder a vida; só o navio vai se perder.'), T('Vamos todos morrer nesta tempestade.'), T('Joguem-me ao mar, e ele se acalmará.')];
      erros += await Painel.escolha(el, { arte: TEMPORAL, sub: T('Um vento muito forte, o Euroaquilão, levou o navio por muitos dias, sem sol e sem estrelas.'), pergunta: T('O que Paulo disse a todos no meio da tempestade?'),
        opcoes: nv === 0 ? ops2.slice(0, 2) : ops2, certa: 0, ref: 'Atos 27:22-25',
        explica: T('Um anjo de Deus disse a Paulo que todos seriam salvos. Paulo confiou em Deus e animou a todos a comer.') });
      if (!c.vivo()) return;
      const NAUFRAGIO = D.ceu('dawn') + D.mar(90, '#2f6fae') + ONDAS(100, '#bfe0f5') + '<path d="M0 150 Q160 130 320 146 V200 H0Z" fill="#e2c98c" ' + K + '/>' + D.pedra(40, 152, 16, '#8a8478') + D.pedra(290, 148, 12, '#8a8478') +
        '<g transform="translate(230 116) rotate(18)">' + NAVIO(0, 0, .5, 0, true) + '</g>' + [[80, 124, -10, 0], [130, 112, 6, 3], [180, 122, -4, 5]].map(([x, y, a, g]) => '<g transform="translate(' + x + ' ' + (y + 10) + ')">' + GENTE(g, .34, 'abertos') + '</g><g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')"><rect x="-16" y="-3" width="32" height="7" fill="#8a5a32" ' + k1 + '/></g>' +
          '<path d="M' + (x - 20) + ' ' + (y + 6) + ' q10 -5 20 0 t20 0" stroke="#bfe0f5" stroke-width="2" fill="none"/>').join('') +
        [0, 1, 2, 3].map((i) => '<g transform="translate(' + (60 + i * 50) + ' ' + (184 - (i % 2) * 6) + ')">' + (i === 1 ? PAULO(.6, 'cima') : GENTE([2, 0, 3, 5][i], .58, i === 2 ? 'cima' : 'baixo')) + '</g>').join('');
      await Painel.conversa(el, { arte: NAUFRAGIO, titulo: T('O naufrágio'), fala: T('O navio encalhou e se partiu com a força das ondas. Uns nadando, outros em tábuas, as 276 pessoas chegaram salvas à ilha de Malta.'), ref: 'Atos 27:37-44', botao: T('Juntar gravetos') });
      if (!c.vivo()) return;
      await malta();
      if (!c.vivo()) return;
      const FOGUEIRA = D.ceu('storm') + CHUVA(11, 30) + '<path d="M0 120 H320 V200 H0Z" fill="#cdb27a"/>' + [0, 1, 2, 3, 4, 5].map((i) => D.pedra(136 + i * 10, 184 - (i % 2) * 2, 6, '#8a8478')).join('') + D.fogo(160, 180, 1.1) +
        '<g transform="translate(212 192)">' + PAULO(.85, 'abertos', true) + '</g>' + VIBORA(182, 162, .9) + [0, 1].map((i) => '<g transform="translate(' + (60 + i * 40) + ' ' + (192 - i * 4) + ')">' + GENTE(i + 3, .75, i ? 'aponta' : 'baixo') + '</g>').join('');
      await Painel.conversa(el, { arte: FOGUEIRA, titulo: T('A víbora em Malta'), fala: T('Uma víbora saiu do calor e se prendeu na mão de Paulo. Ele sacudiu a cobra no fogo e não sofreu mal nenhum.'), ref: 'Atos 28:3-5', botao: T('Seguir para Roma') });
      if (!c.vivo()) return;
      const ROMA = D.ceu('day') + D.sol(280, 34, 14) + '<path d="M0 120 H320 V200 H0Z" fill="#d9c9a8"/>' +
        '<path d="M10 120 V60 H130 V120" fill="#efe3c8" ' + K + '/>' + [24, 50, 76, 102].map((x) => '<path d="M' + x + ' 120 V84 Q' + (x + 9) + ' 70 ' + (x + 18) + ' 84 V120" fill="#a89270" ' + k1 + '/>').join('') + '<rect x="6" y="52" width="128" height="10" fill="#d9c9a8" ' + K + '/>' +
        D.templo(232, 120, .8) + '<path d="M140 120 H320" stroke="#22303c" stroke-width="2"/>' +
        '<g transform="translate(150 190)">' + PAULO(.85, 'abertos') + '</g><g transform="translate(110 190)">' + SOLDADO(.8) + '</g>' + [0, 1, 2].map((i) => '<g transform="translate(' + (200 + i * 36) + ' ' + (192 - (i % 2) * 4) + ')">' + GENTE(i, .72, 'baixo', true) + '</g>').join('');
      await Painel.conversa(el, { arte: ROMA, titulo: T('Paulo em Roma'), fala: T('Em Roma, Paulo morou dois anos numa casa alugada, vigiado por um soldado. Recebia todos os que o visitavam e anunciava Jesus com toda a coragem.'), ref: 'Atos 28:30-31', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('paulo'); Progresso.lugar('Roma'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: D.ceu('day') + D.mar(120, '#2f86c6') + ONDAS(130, '#bfe0f5') + NAVIO(230, 150, .7) + '<path d="M0 150 Q100 140 150 150 V200 H0Z" fill="#d9c08a" ' + K + '/>' + '<g transform="translate(80 194)">' + PAULO(.95, 'cima') + '</g>' + CARTA(270, 60, .5),
        titulo: T('O evangelho chegou a Roma!'), texto: T('Paulo viajou por terra e por mar, passou por prisões e por um naufrágio, e nunca deixou de anunciar Jesus. Deus estava com ele em cada viagem.'),
        verso: T('Combati o bom combate, terminei a corrida, guardei a fé.'), ref: '2 Timóteo 4:7', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- navegação pelo mar Egeu ---------- */
    function navegar() {
      return new Promise((pronto) => {
        /* # terra, . mar. Células de 40: Macedônia em cima, Ásia à direita, Acaia à esquerda. Caminho conferido. */
        const M = [
          '########################',
          '#####.##################',
          '####...####.....########',
          '###....#.#..........####',
          '###......#......#...####',
          '###..................###',
          '####.##..............###',
          '###..###...........#.###',
          '###...##....#......##.##',
          '######.............#.###',
          '#####.....#......#...###',
          '##..#.........#.....####',
          '##...........#......####',
          '##..#....#..............',
          '##......................'];
        const C = 40, W = M[0].length * C, H = M.length * C;
        const terra = (cx, cy) => cy < 0 || cx < 0 || cx >= M[0].length || (M[cy] && M[cy][cx]) === '#';
        const centro = (cx, cy) => ({ x: cx * C + C / 2, y: cy * C + C / 2 });
        const r = rnd(29);
        let base = '', praia = '', topo = '', relevo = '', ondas = '';
        M.forEach((linha, cy) => [...linha].forEach((ch, cx) => {
          const x = cx * C, y = cy * C;
          if (ch === '#') {
            base += '<rect x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (C + 12) + '" height="' + (C + 12) + '" rx="10" fill="#22303c"/>';
            praia += '<rect x="' + (x - 4) + '" y="' + (y - 4) + '" width="' + (C + 8) + '" height="' + (C + 8) + '" rx="9" fill="#f1e2b8"/>';
            topo += '<rect x="' + (x - 2) + '" y="' + (y - 2) + '" width="' + (C + 4) + '" height="' + (C + 4) + '" rx="6" fill="#b9c784"/>';
            const t = r();
            if (t < .22) relevo += '<path d="M' + (x + 8) + ' ' + (y + 30) + ' l10 -14 l6 6 l8 -10 l10 18" fill="#9aa86a" stroke="#6e7a48" stroke-width="1.4"/>';
            else if (t < .4) relevo += '<circle cx="' + (x + 12 + r() * 16).toFixed(0) + '" cy="' + (y + 16 + r() * 10).toFixed(0) + '" r="5" fill="#7d9a52" stroke="#55703a" stroke-width="1.2"/><circle cx="' + (x + 24 + r() * 8).toFixed(0) + '" cy="' + (y + 24 + r() * 8).toFixed(0) + '" r="4" fill="#7d9a52" stroke="#55703a" stroke-width="1.2"/>';
          } else if (r() < .3) ondas += '<path d="M' + (x + 6 + r() * 10).toFixed(0) + ' ' + (y + 14 + r() * 16).toFixed(0) + ' q6 -4 12 0 t12 0" stroke="#9fd0f0" stroke-width="2" fill="none" stroke-linecap="round"/>';
        }));
        const cidade = (cx, cy) => { const p = centro(cx, cy); return '<g transform="translate(' + (p.x - 18) + ' ' + (p.y + 12) + ') scale(.55)">' + D.casa(0, 0, 26, 24, '#efe3c8') + D.casa(24, 0, 22, 32, '#e2cfa2') + D.casa(44, 0, 20, 20, '#efe3c8') + '</g>'; };
        const PORTOS = [
          { id: 'filipos', ...centro(12, 2), cid: [12, 1], nome: T('Filipos'), falas: [
            [T('Em Filipos, junto ao rio, uma mulher chamada Lídia, vendedora de púrpura, ouviu Paulo. O Senhor abriu o coração dela, e ela foi batizada com a sua casa.'), 'Atos 16:13-15'],
            [T('Depois, Paulo e Silas foram presos. À meia-noite, eles oravam e cantavam hinos a Deus. Houve um terremoto, as portas se abriram, e o carcereiro creu em Jesus com toda a família.'), 'Atos 16:25-34']] },
          { id: 'tessalonica', ...centro(5, 2), cid: [6, 1], nome: T('Tessalônica'), falas: [[T('Em Tessalônica, Paulo falou na sinagoga por três sábados, mostrando nas Escrituras que Jesus é o Cristo. Alguns judeus e muitos gregos creram.'), 'Atos 17:1-4']] },
          { id: 'atenas', ...centro(5, 10), cid: [4, 9], nome: T('Atenas'), falas: [[T('Atenas estava cheia de ídolos. No Areópago, Paulo falou do altar "Ao Deus desconhecido" e anunciou o Deus que fez o mundo e tudo o que nele há.'), 'Atos 17:22-24']] },
          { id: 'corinto', ...centro(2, 11), cid: [1, 11], nome: T('Corinto'), falas: [[T('Em Corinto, Paulo morou com Áquila e Priscila. Eles faziam tendas, e Paulo trabalhava com eles. Todo sábado, ele ensinava na sinagoga.'), 'Atos 18:1-4']] }
        ];
        const rota = nv === 0 ? PORTOS.filter((p) => p.id !== 'tessalonica') : PORTOS;
        const nomes = PORTOS.map((p) => cidade(p.cid[0], p.cid[1]) + TX(centro(p.cid[0], p.cid[1]).x, centro(p.cid[0], p.cid[1]).y - 4, c.esc(p.nome))).join('') +
          cidade(21, 5) + TX(centro(21, 5).x, centro(21, 5).y - 4, c.esc(T('Trôade'))) +
          '<g opacity=".7">' + TX(560, 26, c.esc(T('Macedônia')), 16) + TX(900, 300, c.esc(T('Ásia')), 16) + TX(50, 300, c.esc(T('Acaia')), 16) + TX(470, 420, c.esc(T('Mar Egeu')), 18) + '</g>' + TX(centro(16, 4).x, centro(16, 4).y + 34, c.esc(T('Samotrácia')), 11);
        const fundo = '<rect width="' + W + '" height="' + H + '" fill="#4f9bd0"/>' + ondas + base + praia + topo + relevo + nomes;
        let etapa = 0, fim = false;
        const hud = document.createElement('div'); hud.className = 'contador mu-hud';
        const atualizar = () => { hud.innerHTML = '<span>⛵ ' + c.esc(T('Cidades')) + ' <b>' + etapa + '/' + rota.length + '</b></span>'; };
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Navegue com Paulo e Silas pelo mar Egeu e leve o evangelho às cidades da Macedônia e da Acaia!')) + ' ' + c.biblia('Atos 16:11') + '</p>';
        el.appendChild(hud); atualizar();
        const caixa = document.createElement('div'); el.appendChild(caixa);
        const marca = (p) => ({ id: 'marca', x: p.x, y: p.y, raio: -1, svg: '<g class="an-pulsa"><circle r="17" fill="#ffc83a" opacity=".35"/><circle r="17" fill="none" stroke="#ffc83a" stroke-width="3" stroke-dasharray="6 4"/></g>' });
        const porto = (p) => ({ id: p.id, x: p.x, y: p.y, raio: 30, svg: '' });
        const bloq = (x, y) => terra(Math.floor((x - 9) / C), Math.floor(y / C)) || terra(Math.floor((x + 9) / C), Math.floor(y / C)) || terra(Math.floor(x / C), Math.floor((y - 7) / C)) || terra(Math.floor(x / C), Math.floor((y + 6) / C));
        const ini = centro(20, 5);
        mapa = atual = Mundo.criar(caixa, {
          largura: W, altura: H, fundo, rotulo: T('O mar Egeu, na segunda viagem de Paulo'),
          jogador: { x: ini.x - 8, y: ini.y, svg: NAVIO(0, 8, .28) },
          objetos: [marca(rota[0]), porto(rota[0])],
          bloqueado: bloq,
          alvo: () => fim ? null : rota[etapa],
          perto: (ob) => {
            if (fim || ob.id !== rota[etapa].id) return;
            const p = rota[etapa];
            etapa++; atualizar(); c.som('acerto');
            atual.tirar(p.id); atual.tirar('marca');
            if (p.id === 'atenas' && window.Progresso) Progresso.lugar('Atenas');
            if (etapa < rota.length) { atual.por(marca(rota[etapa])); atual.por(porto(rota[etapa])); }
            else fim = true;
            atual.painel(async (cx) => { for (const [fala, ref] of p.falas) await Painel.conversa(cx, { titulo: p.nome, fala, ref, botao: T('Continuar') }); }).then(() => { if (fim) { atual.parar(); pronto(); } });
          }
        });
      });
    }

    /* ---------- o mensageiro: cada carta para a sua igreja ---------- */
    async function cartas() {
      const CID = [T('Filipos'), T('Tessalônica'), T('Corinto'), T('Roma'), T('Atenas')];
      const LISTA = [
        { p: T('A carta aos Filipenses vai para qual cidade?'), certa: 0, v: T('Alegrem-se sempre no Senhor. Novamente direi: alegrem-se!'), ref: 'Filipenses 4:4' },
        { p: T('A carta aos Coríntios vai para qual cidade?'), certa: 2, v: T('O amor é paciente, o amor é bondoso.'), ref: '1 Coríntios 13:4' },
        { p: T('A carta aos Tessalonicenses vai para qual cidade?'), certa: 1, v: T('Orem sem cessar. Deem graças em todas as circunstâncias.'), ref: '1 Tessalonicenses 5:17-18' },
        { p: T('A carta aos Romanos vai para qual cidade?'), certa: 3, v: T('Não me envergonho do evangelho, porque é o poder de Deus para a salvação de todo aquele que crê.'), ref: 'Romanos 1:16' }
      ];
      const quantas = [2, 3, 4][nv], nOps = [2, 3, 4][nv];
      const ARTE = D.ceu('day') + D.mar(130, '#2f86c6') + NAVIO(250, 160, .45) + '<path d="M0 150 Q100 140 160 150 V200 H0Z" fill="#d9c08a" ' + K + '/>' + '<g transform="translate(70 192)">' + GENTE(0, .75, 'segura') + '</g>' + CARTA(150, 80, .9);
      for (let i = 0; i < quantas; i++) {
        const q = LISTA[i];
        /* a certa e mais algumas, sem repetir */
        const outras = [0, 1, 2, 3, 4].filter((k) => k !== q.certa).slice(0, nOps - 1);
        const idx = [q.certa].concat(outras);
        erros += await Painel.escolha(el, { arte: ARTE, sub: T('Carta {n} de {t}', { n: i + 1, t: quantas }), pergunta: q.p,
          opcoes: idx.map((k) => CID[k]), certa: 0, ref: q.ref, explica: '“' + q.v + '”' });
        if (!c.vivo()) return;
      }
    }

    /* ---------- Malta: juntar gravetos para a fogueira ---------- */
    function malta() {
      return new Promise((pronto) => {
        const POS = [[30, 150, -10], [78, 182, 20], [118, 146, -30], [168, 188, 8], [222, 158, 35], [266, 182, -15], [300, 140, 10], [52, 128, 40], [252, 132, -25]];
        const qtd = [5, 7, 9][nv];
        const ALGAS = nv === 0 ? [] : [[96, 162, 12], [196, 176, -20], [284, 160, 30], [140, 128, -8], [20, 186, 18], [236, 192, 4]].slice(0, nv === 1 ? 4 : 6);
        const cena = D.ceu('storm') + D.mar(70, '#2c5f8f') + ONDAS(78, '#9cc3e0') + '<g transform="translate(270 92) rotate(16)">' + NAVIO(0, 0, .3, 0, true) + '</g>' +
          '<path d="M0 112 Q160 100 320 110 V200 H0Z" fill="#d6bd84" ' + K + '/>' + D.pedra(300, 112, 12, '#8a8478') +
          [0, 1, 2, 3, 4].map((i) => D.pedra(166 + i * 8, 124 - (i % 2) * 2, 5, '#8a8478')).join('') + D.fogo(182, 122, .5) +
          '<g transform="translate(150 128)">' + GENTE(3, .48) + '</g><g transform="translate(212 126)">' + GENTE(4, .48, 'baixo', true) + '</g>' +
          ALGAS.map(([x, y, a]) => ALGA(x, y, a)).join('') + CHUVA(13, 26);
        const frente = D.arbusto(38, 162, .8, '#5a8a4b') + D.pedra(270, 190, 12, '#9a9286') + D.arbusto(126, 154, .6, '#5a8a4b') + D.pedra(178, 198, 10, '#9a9286') + D.arbusto(306, 150, .6, '#5a8a4b');
        const alvos = POS.slice(0, qtd).map(([x, y, a]) => ({ x, y, r: 13, svg: GRAVETO(x, y, a), nome: T('Graveto') }));
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Estava chovendo e fazia frio. Os moradores da ilha acenderam uma fogueira para todos.')) + ' ' + c.biblia('Atos 28:2-3') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Busca.criar(caixa, { cena, alvos, frente, lista: false, titulo: T('A praia de Malta'), ajuda: 15,
          dica: nv === 0 ? T('Toque nos gravetos espalhados pela praia.') : T('Toque nos gravetos espalhados pela praia. Cuidado: as algas do mar não servem para o fogo!'),
          aoFim: (e) => { erros += Math.min(3, Math.floor(e.erros / 2) + e.ajudas); pronto(); } });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); if (mapa && mapa !== atual) mapa.parar(); } };
})());
