/* As parábolas de Jesus. Uma coleção de histórias, cada uma com um jeito de jogar:
   O semeador (escolha com desenhos, Mateus 13:3-23), o grão de mostarda (13:31-32), a moeda perdida (motor busca, Lucas 15:8-10),
   o bom samaritano (motor mundo, na estrada de Jerusalém a Jericó, Lucas 10:25-37), a casa na rocha (motor construir, Mateus 7:24-27
   e Lucas 6:48), o tesouro e a pérola (Mateus 13:44-46), as dez virgens (25:1-13) e o filho que voltou (montar, Lucas 15:11-24).
   Os pequenos ouvem cinco parábolas; crianças e jovens, oito. Detalhes da época: lamparina de barro com azeite, vassoura de ramos,
   dracma de prata, casa de pedra com teto plano de vigas e barro e escada por fora, hospedaria de beira de estrada, jumento. */
Jogos.registrar('parabolas', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const k1 = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round"';
  const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const GENTE = (i, s, a, f) => D.P(0, 0, { c: ['#a0702c', '#7a2f2a', '#6b8a5a', '#c9a46a', '#7f6bb0', '#4f7a9a'][i % 6], b: ['#efe3c8', '#5e3b1d'][i % 2], k: i % 4, h: i % 3, m: i % 3 === 1, v: i % 3 === 1 ? ['#d9c9a8', '#c94f4f'][i % 2] : undefined, d: i % 3 === 0, a: a || 'baixo', s: s || .5, f });
  const AVE = (x, y, s, f) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')"><ellipse cx="0" cy="0" rx="8" ry="5" fill="#6e5a4a" ' + k1 + '/><circle cx="7" cy="-4" r="3.6" fill="#6e5a4a" ' + k1 + '/><path d="M10 -4 l4 1 -4 1Z" fill="#e3b23c"/><path d="M-4 -2 q4 -6 8 -1" stroke="#4a3a2e" stroke-width="1.4" fill="none"/></g>';
  const TRIGO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 V-40" stroke="#b08a3a" stroke-width="2"/><path d="M0 -40 q-5 -8 0 -18 q5 10 0 18Z" fill="#e3b552" ' + k1 + '/><path d="M0 -24 q-8 -2 -10 -10 M0 -14 q8 -2 10 -10" stroke="#8aa84f" stroke-width="2" fill="none"/></g>';
  const BROTO = (x, y, s, seco) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 V-12" stroke="' + (seco ? '#a08a52' : '#6aa84f') + '" stroke-width="2"/><path d="M0 -10 q-8 ' + (seco ? 6 : -4) + ' -10 ' + (seco ? 8 : -2) + ' M0 -12 q8 ' + (seco ? 6 : -4) + ' 10 ' + (seco ? 8 : -2) + '" stroke="' + (seco ? '#b89a5a' : '#7cc36b') + '" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>';
  const ESPINHO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-16 0 Q-10 -26 0 -34 Q10 -26 16 0 M-8 -14 l-8 -4 M8 -16 l8 -5 M-3 -26 l-6 -6 M4 -24 l6 -7" stroke="#5e4a2a" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>';
  /* lamparina de barro (de azeite) e as outras coisas da casa */
  const LAMPARINA = (x, y, s, acesa) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-11 0 Q-13 -7 0 -8 Q10 -8 14 -5 L19 -7 L17 0Z" fill="#c9774a" ' + k1 + '/><circle cx="-1" cy="-6" r="2.2" fill="#5e3b1d"/>' +
    (acesa ? '<circle cx="18" cy="-12" r="12" fill="#ffe9a0" opacity=".45"/><path d="M18 -8 q-4 -5 0 -11 q4 6 0 11Z" fill="#ffb23a" stroke="#c9561a" stroke-width=".8"/>' : '') + '</g>';
  const VASSOURA = (x, y, a) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')"><path d="M0 -40 V0" stroke="#7a4a24" stroke-width="3.5" stroke-linecap="round"/><path d="M-8 18 L-2 0 H2 L8 18 M-4 18 L-1 0 M4 18 L1 0" stroke="#b08a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-3 1 H3" stroke="#5e3b1d" stroke-width="3"/></g>';
  const MOEDA = (x, y, r) => '<g transform="translate(' + x + ' ' + y + ')"><circle r="' + r + '" fill="#d8dde3" ' + k1 + '/><circle r="' + (r * .55) + '" fill="none" stroke="#9aa3ad" stroke-width="1"/><path d="M-' + (r * .4) + ' -' + (r * .4) + ' q' + (r * .3) + ' -' + (r * .3) + ' ' + (r * .7) + ' 0" stroke="#fff" stroke-width="1.2" fill="none"/></g>';
  const PEDRINHA = (x, y, r) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + (r * .85) + '" fill="#c4c7cb" ' + k1 + '/>';
  const PORCO = (x, y, s, f) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')"><path d="M-12 0 V-8 M-4 0 V-8 M6 0 V-8 M12 0 V-8" stroke="#22303c" stroke-width="3"/><ellipse cx="0" cy="-14" rx="18" ry="11" fill="#e9a5a0" ' + K + '/>' +
    '<ellipse cx="19" cy="-14" rx="5" ry="4.5" fill="#f2b8b2" ' + k1 + '/><circle cx="18" cy="-15" r=".9" fill="#22303c"/><circle cx="20.5" cy="-13" r=".9" fill="#22303c"/><path d="M8 -24 l4 -6 2 7Z" fill="#e9a5a0" ' + k1 + '/><circle cx="12" cy="-19" r="1.2" fill="#22303c"/><path d="M-18 -16 q-6 -2 -4 -7" stroke="#22303c" stroke-width="1.6" fill="none"/></g>';
  const CHUVA = (seed, q) => { const r = rnd(seed); let s = '<g class="jg-chuva" stroke="#cfe4f5" stroke-width="1.4" stroke-linecap="round" opacity=".6">'; for (let i = 0; i < (q || 50); i++) s += '<path d="M' + (r() * 340 - 10).toFixed(0) + ' ' + (r() * 220 - 20).toFixed(0) + ' l-4 12"/>'; return s + '</g>'; };
  let atual = null, mapa = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    const CAMPO = (y) => '<path d="M0 ' + y + ' H320 V200 H0Z" fill="#a88a5a"/>' + [...Array(6)].map((_, i) => '<path d="M0 ' + (y + 10 + i * 14) + ' Q160 ' + (y + 4 + i * 14) + ' 320 ' + (y + 12 + i * 14) + '" stroke="#8a6a42" stroke-width="2" fill="none"/>').join('');
    (async () => {
      /* Jesus ensina do barco */
      const PRAIA = D.ceu('day') + D.sol(280, 30, 13) + D.morros(96, '#a9d692', '#86bb6c') + D.mar(110, '#2f86c6') + '<path d="M0 160 Q160 146 320 162 V200 H0Z" fill="#e2c98c" ' + K + '/>' + D.barco(220, 140, .9, false) +
        '<g transform="translate(220 128)">' + D.J(0, 0, { s: .55, a: 'abertos' }) + '</g>' + [0, 1, 2, 3, 4].map((i) => '<g transform="translate(' + (24 + i * 30) + ' ' + (194 - (i % 2) * 6) + ')">' + GENTE(i, .55, 'baixo', true) + '</g>').join('');
      await Painel.conversa(el, { arte: PRAIA, titulo: T('As parábolas de Jesus'), fala: T('Jesus sentou-se num barco, e a multidão ficou na praia. Ele ensinava muitas coisas por parábolas: histórias simples que mostram como é o Reino de Deus.'), ref: 'Mateus 13:1-3', botao: T('Ouvir a primeira parábola') });
      if (!c.vivo()) return;
      await semeador();
      if (!c.vivo()) return;
      if (nv > 0) {
        await mostarda();
        if (!c.vivo()) return;
      }
      await moeda();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.morros(120, '#d9c48a', '#c4ad72') + D.chao(150, '#e2c98c') + '<g transform="translate(110 192)">' + D.J(0, 0, { s: .85, a: 'abertos' }) + '</g><g transform="translate(200 192)">' + D.P(0, 0, { c: '#4f5a8a', b: '#c9a46a', k: 0, h: 1, d: true, a: 'aponta', s: .85, f: true }) + '</g>' + D.rolo(214, 172, .4),
        titulo: T('O bom samaritano'), sub: T('Um mestre da lei perguntou a Jesus: E quem é o meu próximo?'), quem: T('Jesus'), fala: T('Um homem descia de Jerusalém para Jericó e caiu nas mãos de assaltantes. Eles tiraram as roupas dele, bateram nele e o deixaram quase morto.'), ref: 'Lucas 10:29-30', botao: T('Descer a estrada') });
      if (!c.vivo()) return;
      await samaritano();
      if (!c.vivo()) return;
      const ops = [T('O que teve misericórdia dele'), T('O sacerdote'), T('O levita')];
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.morros(120, '#d9c48a', '#c4ad72') + D.chao(150, '#e2c98c') + '<g transform="translate(160 192)">' + D.J(0, 0, { s: .85, a: 'abertos' }) + '</g>', sub: T('Para pensar'),
        pergunta: T('Qual dos três foi o próximo do homem ferido?'), opcoes: nv === 0 ? ops.slice(0, 2) : ops, certa: 0, ref: 'Lucas 10:36-37',
        explica: T('Jesus disse: Vá e faça o mesmo. O próximo é quem precisa de ajuda, seja quem for.') });
      if (!c.vivo()) return;
      await casa();
      if (!c.vivo()) return;
      if (nv > 0) {
        await tesouro();
        if (!c.vivo()) return;
        await virgens();
        if (!c.vivo()) return;
      }
      await prodigo();
      if (!c.vivo()) return;
      if (window.Progresso) Progresso.lugar('Mar da Galileia');
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: PRAIA,
        titulo: T('Você conhece as parábolas!'), texto: T('Jesus contou histórias simples para ensinar grandes verdades: ouvir e praticar a palavra, amar o próximo e saber que Deus se alegra quando alguém volta para ele.'),
        verso: T('Quem tem ouvidos para ouvir, ouça.'), ref: 'Mateus 13:9', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- o semeador ---------- */
    async function semeador() {
      const SEMEANDO = D.ceu('day') + D.morros(110, '#b7dfa0', '#9cc97f') + CAMPO(130) + '<path d="M0 150 Q160 138 320 152 V162 Q160 150 0 162Z" fill="#d9c59a"/>' + D.pedra(260, 170, 10) + D.pedra(276, 176, 7) + ESPINHO(40, 186, .9) +
        '<g transform="translate(150 186)">' + D.P(0, 0, { c: '#a0702c', b: '#5e3b1d', k: 2, h: 0, d: true, a: 'aponta', s: .85 }) + '</g><path d="M136 160 q-12 6 -8 16 q8 4 14 -4Z" fill="#c9b07a" ' + k1 + '/>' +
        [...Array(9)].map((_, i) => '<circle cx="' + (176 + i * 9) + '" cy="' + (140 + (i % 3) * 7) + '" r="1.6" fill="#f2e2a6"/>').join('') + AVE(200, 152, .6) + AVE(222, 148, .55, true);
      const op = (t, svg) => ({ t, svg });
      const BOA = CAMPO(70) + '<rect width="320" height="70" fill="#bfe6ff"/>' + [...Array(10)].map((_, i) => TRIGO(18 + i * 32, 176 + (i % 2) * 14, 2.6)).join('');
      const CAM = '<rect width="320" height="200" fill="#bfe6ff"/><path d="M0 90 H320 V200 H0Z" fill="#d9c59a"/><path d="M0 120 H320 M0 160 H320" stroke="#c4ae80" stroke-width="3"/>' + [...Array(10)].map((_, i) => '<circle cx="' + (30 + i * 28) + '" cy="' + (130 + (i % 3) * 12) + '" r="3" fill="#f2e2a6"/>').join('') + AVE(80, 140, 2) + AVE(200, 150, 2, true);
      const PED = '<rect width="320" height="200" fill="#bfe6ff"/>' + D.sol(270, 40, 22) + '<path d="M0 110 H320 V200 H0Z" fill="#a88a5a"/>' + [40, 120, 200, 280].map((x, i) => D.pedra(x, 160 + (i % 2) * 12, 30, '#a39a8a')).join('') + [80, 160, 240].map((x) => BROTO(x, 132, 2.6, true)).join('');
      const ESP = '<rect width="320" height="200" fill="#bfe6ff"/><path d="M0 110 H320 V200 H0Z" fill="#a88a5a"/>' + [50, 150, 250].map((x) => ESPINHO(x, 190, 2.6)).join('') + [100, 200].map((x) => BROTO(x, 180, 2)).join('');
      const opcoes = [op(T('Na boa terra'), BOA), op(T('À beira do caminho'), CAM), op(T('No meio das pedras'), PED), op(T('No meio dos espinhos'), ESP)];
      erros += await Painel.escolha(el, { arte: SEMEANDO, sub: T('O semeador'), pergunta: T('Um semeador saiu a semear. Onde a semente deu muito fruto?'),
        opcoes: nv === 0 ? opcoes.slice(0, 2) : opcoes, certa: 0, ref: 'Mateus 13:23',
        explica: T('A semente é a palavra de Deus. A boa terra é quem ouve a palavra, entende e a pratica: dá fruto, cem, sessenta e trinta vezes mais.') });
    }

    /* ---------- o grão de mostarda ---------- */
    async function mostarda() {
      const r = rnd(17);
      const ARVORE = D.ceu('day') + D.morros(130, '#b7dfa0', '#9cc97f') + D.chao(160, '#a9c27c') + '<path d="M150 186 Q146 140 152 110 M152 140 Q130 120 110 116 M152 128 Q176 108 200 104" stroke="#7a5a32" stroke-width="7" fill="none" stroke-linecap="round"/>' +
        [...Array(14)].map(() => '<circle cx="' + (100 + r() * 120).toFixed(0) + '" cy="' + (60 + r() * 60).toFixed(0) + '" r="' + (14 + r() * 8).toFixed(0) + '" fill="' + ['#7cb85a', '#8cc56b', '#6aa84f'][Math.floor(r() * 3)] + '" ' + k1 + '/>').join('') +
        [...Array(10)].map(() => '<circle cx="' + (104 + r() * 112).toFixed(0) + '" cy="' + (64 + r() * 56).toFixed(0) + '" r="1.8" fill="#f2d24a"/>').join('') + AVE(130, 74, .6) + AVE(186, 66, .55, true) + AVE(170, 98, .5) +
        '<g transform="translate(250 192)">' + D.P(0, 0, { c: '#6b8a5a', b: '#efe3c8', k: 1, h: 0, a: 'segura', s: .8, f: true }) + '</g><circle cx="244" cy="172" r="1.6" fill="#5e3b1d"/>';
      const ops = [T('Uma planta tão grande que as aves fazem ninhos nos seus ramos'), T('Uma florzinha que logo murchou'), T('Nada, porque era pequena demais')];
      erros += await Painel.escolha(el, { arte: ARVORE, sub: T('O grão de mostarda'), pergunta: T('A semente de mostarda é uma das menores. O que ela se tornou?'), opcoes: ops, certa: 0, ref: 'Mateus 13:31-32',
        explica: T('Assim é o Reino de Deus: começa pequeno e cresce muito.') });
    }

    /* ---------- a moeda perdida ---------- */
    function moeda() {
      return new Promise((pronto) => {
        const cena = '<rect width="320" height="200" fill="#5e4a3a"/><rect y="132" width="320" height="68" fill="#7a6248"/>' +
          '<rect x="30" y="30" width="30" height="22" fill="#2a2030" ' + K + '/>' + '<path d="M0 132 H320" stroke="#3a2a20" stroke-width="2"/>' +
          '<rect x="210" y="60" width="44" height="30" rx="4" fill="#4a382c" ' + K + '/>' + /* nicho na parede */
          '<path d="M90 132 V100 H160 V132" fill="#8a6a42" ' + K + '/><rect x="86" y="96" width="78" height="7" fill="#a07a4a" ' + k1 + '/>' + /* banco */
          '<path d="M260 196 q-14 -4 -12 -26 q4 -18 22 -18 q18 0 22 18 q2 22 -12 26Z" fill="#b07a4a" ' + K + '/><path d="M262 152 h16 v-6 h-16Z" fill="#b07a4a" ' + k1 + '/>' + /* jarro */
          '<path d="M14 196 q-4 -16 10 -22 h22 q14 6 10 22Z" fill="#9a7a4a" ' + K + '/>' + /* cesto de lã */
          '<g transform="translate(180 190)">' + D.P(0, 0, { c: '#7f6bb0', b: '#efe3c8', k: 1, m: 1, v: '#c9b07a', a: 'segura', s: .78 }) + '</g>';
        const frente = '<path d="M86 132 H164 V138 H86Z" fill="#6a4e34"/>' + '<rect x="0" y="0" width="320" height="200" fill="#120c08" opacity=".18" pointer-events="none"/>';
        const falsas = nv === 0 ? '' : [[112, 178, 4.6], [146, 168, 4], [64, 186, 4.2], [228, 184, 4.4], [300, 176, 3.8]].slice(0, nv === 1 ? 3 : 5).map(([x, y, r]) => PEDRINHA(x, y, r)).join('');
        const mx = nv === 0 ? 124 : 274, my = nv === 0 ? 150 : 196;
        const alvos = [
          { x: 232, y: 84, r: 16, svg: LAMPARINA(228, 88, 1, false), nome: T('A lamparina') },
          { x: 70, y: 150, r: 18, svg: VASSOURA(70, 160, 18), nome: T('A vassoura') },
          { x: mx, y: my - 1, r: 9, svg: MOEDA(mx, my - 1, nv === 0 ? 6 : 4.4), nome: T('A moeda perdida') }
        ];
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Uma mulher tinha dez moedas de prata e perdeu uma. Ela acendeu a lamparina, varreu a casa e procurou com cuidado.')) + ' ' + c.biblia('Lucas 15:8') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Busca.criar(caixa, { cena: cena + falsas, alvos, frente, titulo: T('A casa da mulher'), ajuda: 15,
          dica: T('Encontre a lamparina, a vassoura e a moeda perdida.'),
          aoFim: (e) => {
            erros += Math.min(3, Math.floor(e.erros / 2) + e.ajudas);
            Painel.conversa(el, { arte: cena.replace('fill="#5e4a3a"', 'fill="#8a6e52"') + LAMPARINA(228, 88, 1, true) + MOEDA(196, 136, 6) + [1, 4].map((g, i) => '<g transform="translate(' + (60 + i * 40) + ' 190)">' + GENTE(g, .7, 'abertos') + '</g>').join(''),
              titulo: T('A moeda perdida'), sub: T('Jesus disse: assim há alegria diante dos anjos de Deus por um pecador que se arrepende.'),
              quem: T('A mulher'), fala: T('Alegrem-se comigo, pois achei a moeda que eu tinha perdido!'), ref: 'Lucas 15:9-10', botao: T('Próxima parábola') }).then(pronto);
          } });
      });
    }

    /* ---------- o bom samaritano: a estrada de Jerusalém a Jericó ---------- */
    function samaritano() {
      return new Promise((pronto) => {
        const W = 960, H = 600;
        const ESTRADA = [[110, 120], [240, 150], [330, 250], [300, 340], [420, 410], [560, 370], [680, 420], [760, 470], [860, 520]];
        const dist = (x, y) => {
          let m = 1e9;
          for (let i = 0; i < ESTRADA.length - 1; i++) {
            const [ax, ay] = ESTRADA[i], [bx, by] = ESTRADA[i + 1], dx = bx - ax, dy = by - ay;
            const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
            m = Math.min(m, Math.hypot(x - ax - t * dx, y - ay - t * dy));
          }
          return m;
        };
        const r = rnd(61);
        const caminho = 'M' + ESTRADA.map((p) => p.join(' ')).join(' L');
        let morros = '';
        for (let i = 0; i < 46; i++) {
          const x = r() * W, y = r() * H;
          if (dist(x, y) < 80) continue;
          const w = 40 + r() * 70;
          morros += '<path d="M' + (x - w).toFixed(0) + ' ' + y.toFixed(0) + ' Q' + x.toFixed(0) + ' ' + (y - w * .7).toFixed(0) + ' ' + (x + w).toFixed(0) + ' ' + y.toFixed(0) + 'Z" fill="' + ['#d9b77a', '#cfa96a', '#c9a066'][i % 3] + '" stroke="#a8844e" stroke-width="2"/>';
        }
        for (let i = 0; i < 30; i++) { const x = r() * W, y = r() * H; if (dist(x, y) > 50) morros += D.pedra(x, y, 4 + r() * 6, '#b5a58a'); }
        /* Jerusalém lá em cima e Jericó, a cidade das palmeiras, lá embaixo */
        const jerusalem = '<g transform="translate(20 104)">' + D.muralha(0, 0, 110, 50, '#d9c9a8') + '</g>' + '<g transform="translate(40 56) scale(.7)">' + D.casa(0, 0, 30, 30, '#efe3c8') + D.casa(36, 0, 36, 40, '#e2cfa2') + D.casa(78, 0, 30, 26, '#efe3c8') + '</g>';
        const jerico = [0, 1, 2, 3, 4].map((i) => D.palmeira(820 + i * 30, 560 + (i % 2) * 14, .6)).join('') + '<g transform="translate(880 540) scale(.8)">' + D.casa(0, 0, 30, 26, '#efe3c8') + D.casa(32, 0, 30, 34, '#e2cfa2') + '</g>';
        const HOSP = { x: 742, y: 486 };
        const hospedaria = '<g transform="translate(' + (HOSP.x - 10) + ' ' + (HOSP.y - 10) + ')"><path d="M-20 0 H80 V-50 H-20Z" fill="#e2cfa2" ' + K + '/><rect x="-24" y="-56" width="108" height="8" fill="#c9a66a" ' + K + '/><path d="M20 0 V-26 Q30 -36 40 -26 V0Z" fill="#6b4a2c" ' + K + '/>' +
          '<rect x="54" y="-40" width="14" height="12" fill="#4a3826" ' + k1 + '/><path d="M80 0 H124 V-24 H80" fill="none" stroke="#a89270" stroke-width="5"/></g>';
        const TX = (x, y, t) => '<text x="' + x + '" y="' + y + '" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="14" fill="#22303c" stroke="#fffaf0" stroke-width="3.5" paint-order="stroke" text-anchor="middle">' + t + '</text>';
        const fundo = '<rect width="' + W + '" height="' + H + '" fill="#e3c88e"/>' + morros +
          '<path d="' + caminho + '" stroke="#a8844e" stroke-width="64" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + caminho + '" stroke="#f1dfb0" stroke-width="58" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="' + caminho + '" stroke="#e2cc98" stroke-width="3" fill="none" stroke-dasharray="4 14"/>' + jerusalem + jerico + hospedaria +
          TX(52, 126, c.esc(T('Jerusalém'))) + TX(890, 476, c.esc(T('Jericó'))) + TX(HOSP.x + 34, HOSP.y - 76, c.esc(T('Hospedaria')));
        const FERIDO = { x: 432, y: 426 };
        const ferido = '<g transform="rotate(-84)">' + D.P(0, 0, { c: '#efe3c8', k: 1, h: 0, d: true, o: true, s: .45 }) + '</g>';
        const SACERDOTE = D.P(0, 0, { c: '#f4f1e6', b: '#3a6fb0', k: 0, v: '#efe8d8', d: true, h: 3, s: .5, f: true });
        const LEVITA = D.P(0, 0, { c: '#c9b48a', b: '#7a4a24', k: 1, v: '#d9c9a8', d: true, h: 1, s: .5, f: true });
        const JUM = (carga) => '<g transform="translate(-30 0)">' + D.jumento(0, 0, .6) + (carga ? '<g transform="translate(-2 -14) rotate(-80)">' + D.P(0, 0, { c: '#efe3c8', k: 1, h: 0, d: true, o: true, s: .36 }) + '</g>' : '<path d="M-8 -18 h14 v-4 h-14Z" fill="#b5352a" ' + k1 + '/>') + '</g>';
        const SAMAR = (carga) => JUM(carga) + D.P(0, 0, { c: '#3a8a8a', b: '#e3b23c', k: 2, h: 1, d: true, a: 'cajado', s: .55 });
        let etapa = 0, fim = false;
        const ALVOS = [{ id: 'ferido', ...FERIDO }, { id: 'hosp', x: HOSP.x + 20, y: HOSP.y + 10 }];
        const hud = document.createElement('div'); hud.className = 'contador mu-hud';
        const atualizar = () => { hud.innerHTML = '<span>❤️ ' + c.esc(etapa === 0 ? T('Ache o homem ferido') : etapa === 1 ? T('Leve-o à hospedaria') : T('Pronto!')) + '</span>'; };
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Um samaritano, viajando com o seu jumento, passou por ali. Desça a estrada e ajude o homem ferido!')) + ' ' + c.biblia('Lucas 10:33') + '</p>';
        el.appendChild(hud); atualizar();
        const caixa = document.createElement('div'); el.appendChild(caixa);
        const marca = (p) => ({ id: 'marca', x: p.x, y: p.y, raio: -1, svg: '<g class="an-pulsa"><circle r="20" fill="#ffc83a" opacity=".3"/></g>' });
        const passou = {};
        mapa = atual = Mundo.criar(caixa, {
          largura: W, altura: H, fundo, rotulo: T('A estrada de Jerusalém a Jericó'),
          jogador: { x: 140, y: 130, svg: SAMAR(false) },
          objetos: [marca(FERIDO), { id: 'ferido', ...FERIDO, raio: 36, svg: ferido },
            { id: 'sacerdote', x: 300, y: 232, raio: 44, svg: SACERDOTE }, { id: 'levita', x: 312, y: 330, raio: 44, svg: LEVITA }],
          bloqueado: (x, y) => dist(x, y) > 30,
          alvo: () => fim ? null : ALVOS[etapa],
          perto: (ob) => {
            if ((ob.id === 'sacerdote' || ob.id === 'levita') && !passou[ob.id]) {
              passou[ob.id] = 1;
              const t = ob.id === 'sacerdote' ? T('Um sacerdote descia pela mesma estrada. Quando viu o homem ferido, passou pelo outro lado.') : T('Um levita também chegou ao lugar, viu o homem e passou pelo outro lado.');
              atual.painel((cx) => Painel.conversa(cx, { fala: t, ref: ob.id === 'sacerdote' ? 'Lucas 10:31' : 'Lucas 10:32', botao: T('Continuar') }));
              return;
            }
            if (fim || ob.id !== ALVOS[etapa].id) return;
            c.som('acerto'); atual.tirar('marca');
            if (etapa === 0) {
              etapa = 1; atualizar(); atual.tirar('ferido');
              atual.vestir(SAMAR(true)); atual.por(marca(ALVOS[1])); atual.por({ id: 'hosp', x: ALVOS[1].x, y: ALVOS[1].y, raio: 34, svg: '' });
              atual.painel((cx) => Painel.conversa(cx, { fala: T('O samaritano teve compaixão. Pôs azeite e vinho nas feridas, enfaixou-as, colocou o homem no seu jumento e o levou dali.'), ref: 'Lucas 10:33-34', botao: T('Continuar') }));
            } else {
              etapa = 2; fim = true; atualizar(); atual.tirar('hosp');
              atual.painel((cx) => Painel.conversa(cx, { fala: T('Na hospedaria, ele cuidou do homem. No dia seguinte, deu duas moedas de prata ao dono e disse: Cuide dele; se gastar mais, eu pago quando voltar.'), ref: 'Lucas 10:34-35', botao: T('Continuar') }))
                .then(() => { atual.parar(); pronto(); });
            }
          }
        });
      });
    }

    /* ---------- a casa na rocha ---------- */
    function casa() {
      return new Promise((pronto) => {
        const ROCHA = '<path d="M30 200 L52 150 Q120 132 206 146 L228 200Z" fill="#9a9286" ' + K + '/><path d="M70 170 l14 -6 M150 176 l18 -4 M110 188 l10 -6" stroke="#6e685e" stroke-width="2"/>';
        const AREIA = '<path d="M228 200 Q240 168 320 166 V200Z" fill="#e2c98c" ' + K + ' stroke-width="1.5"/>';
        const cena = D.ceu('day') + D.morros(130, '#b7dfa0', '#9cc97f') + AREIA + ROCHA + '<path d="M260 190 q20 -6 40 0" stroke="#c9ad74" stroke-width="2" fill="none"/>';
        let pedras = '';
        for (let y = 92; y < 138; y += 12) for (let x = (y / 12) % 2 ? 84 : 92; x < 176; x += 18) pedras += '<rect x="' + x + '" y="' + y + '" width="16" height="10" rx="2" fill="#d6c9ae" stroke="#a8977a" stroke-width="1"/>';
        const PECAS = [
          { id: 'alicerce', nome: T('O alicerce na rocha'), x: 130, y: 144, r: 18, svg: '<rect x="76" y="138" width="108" height="12" fill="#8a8478" ' + K + '/>' + [80, 100, 120, 140, 160].map((x) => '<rect x="' + x + '" y="140" width="18" height="8" fill="#a8a294" stroke="#6e685e" stroke-width="1"/>').join(''), txt: T('Ele cavou fundo e pôs o alicerce sobre a rocha.') },
          { id: 'paredes', nome: T('As paredes de pedra'), x: 112, y: 112, r: 18, svg: '<rect x="82" y="88" width="96" height="50" fill="#e8dcc0" ' + K + '/>' + pedras, txt: T('As paredes eram de pedra, bem assentadas.') },
          { id: 'vigas', nome: T('As vigas de madeira'), x: 96, y: 84, r: 13, svg: '<rect x="76" y="80" width="108" height="8" fill="#8a5a32" ' + k1 + '/>' + [80, 100, 120, 140, 160, 178].map((x) => '<circle cx="' + x + '" cy="84" r="3" fill="#6b4423"/>').join(''), txt: T('As vigas de madeira seguravam o teto.') },
          { id: 'teto', nome: T('O teto de barro'), x: 162, y: 75, r: 13, svg: '<rect x="78" y="70" width="104" height="10" fill="#b58a5a" ' + K + '/><path d="M78 70 v-5 h104 v5" fill="none" stroke="#22303c" stroke-width="2"/>', txt: T('O teto era plano: ramos e barro sobre as vigas.') },
          { id: 'porta', nome: T('A porta'), x: 150, y: 124, r: 12, svg: '<path d="M140 138 V114 Q150 104 160 114 V138Z" fill="#6b4a2c" ' + K + '/>', txt: T('A porta de madeira.') },
          { id: 'escada', nome: T('A escada para o terraço'), x: 194, y: 114, r: 14, svg: '<path d="M178 138 H206 L178 72Z" fill="#d6c9ae" ' + K + '/>' + [0, 1, 2, 3, 4].map((i) => '<path d="M' + (178 + i * 0) + ' ' + (126 - i * 12) + ' H' + (201 - i * 5) + '" stroke="#a8977a" stroke-width="1.5"/>').join(''), txt: T('Pela escada de fora, subia-se ao terraço.') }
        ];
        const pecas = nv === 0 ? PECAS.filter((p) => p.id !== 'vigas' && p.id !== 'escada') : PECAS;
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Quem ouve as palavras de Jesus e as pratica é como um homem prudente que construiu a sua casa sobre a rocha. Construa a casa!')) + ' ' + c.biblia('Mateus 7:24') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Construir.criar(caixa, {
          titulo: T('A casa na rocha'), cena, pecas, emOrdem: true,
          pedido: (i) => T('Agora: {p}', { p: pecas[i].nome }),
          dica: T('Comece pelo alicerce e vá subindo até o teto.'),
          aoEncaixar: (p) => p.txt,
          aoFim: (e) => {
            erros += Math.min(3, e.erros);
            const casaPronta = pecas.map((p) => p.svg).join('');
            const caida = '<g transform="translate(250 196)"><path d="M-22 0 L-14 -20 L-2 -14 L6 -26 L20 -8 L26 0Z" fill="#e8dcc0" ' + K + '/><path d="M-26 -4 l20 -18 M4 -2 l18 -14" stroke="#8a5a32" stroke-width="4"/></g>';
            setTimeout(() => Painel.conversa(el, { arte: D.ceu('storm') + CHUVA(5, 60) + D.morros(130, '#8fb07a', '#7a9a66') + AREIA + ROCHA + casaPronta + caida + '<path d="M228 196 q30 -8 92 -4" stroke="#5b9fd0" stroke-width="6" fill="none"/>',
              titulo: T('A chuva caiu'), fala: T('Caiu a chuva, vieram as enchentes, sopraram os ventos e bateram contra aquela casa, e ela não caiu, porque tinha o alicerce na rocha. Mas a casa construída na areia caiu, e foi grande a sua queda.'), ref: 'Mateus 7:25-27', botao: T('Próxima parábola') }).then(pronto), 600);
          }
        });
      });
    }

    /* ---------- o tesouro e a pérola ---------- */
    async function tesouro() {
      const CAMPO2 = D.ceu('day') + D.morros(120, '#b7dfa0', '#9cc97f') + D.chao(150, '#b8a070') + '<path d="M150 170 q30 -14 60 0 q-4 18 -30 20 q-26 -2 -30 -20Z" fill="#7a5a3a" ' + k1 + '/>' +
        '<path d="M172 180 q-16 -4 -14 -20 q2 -10 12 -12 v-5 h20 v5 q10 2 12 12 q2 16 -14 20Z" fill="#b07a4a" ' + K + '/><path d="M162 164 q18 6 36 0" stroke="#8a5a32" stroke-width="2" fill="none"/>' + [[172, 141], [180, 138], [188, 141]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#ffc83a" ' + k1 + '/>').join('') +
        '<g transform="translate(110 192)">' + D.P(0, 0, { c: '#a0702c', b: '#efe3c8', k: 1, h: 0, d: true, a: 'cima', s: .85 }) + '</g><path d="M234 190 L262 150" stroke="#7a4a24" stroke-width="4"/><path d="M256 146 l10 -6 4 8Z" fill="#9aa3ad" ' + k1 + '/>';
      const ops = [T('Cheio de alegria, vendeu tudo o que tinha e comprou aquele campo'), T('Deixou o tesouro lá e foi embora'), T('Contou para todo mundo e esqueceu dele')];
      erros += await Painel.escolha(el, { arte: CAMPO2, sub: T('O tesouro escondido e a pérola'), pergunta: T('Um homem achou um tesouro escondido num campo. O que ele fez?'), opcoes: ops, certa: 0, ref: 'Mateus 13:44-46',
        explica: T('O Reino de Deus vale mais do que tudo. Um negociante que achou uma pérola de grande valor também vendeu tudo para comprá-la.') });
    }

    /* ---------- as dez virgens ---------- */
    async function virgens() {
      const moca = (i) => {
        const acesa = i < 5;
        return '<g transform="translate(' + (22 + i * 31) + ' ' + (190 - (i % 2) * 5) + ')">' + D.P(0, 0, { c: ['#f4f1e6', '#e8dcc0'][i % 2], b: ['#c94f4f', '#3a6fb0', '#e3b23c'][i % 3], k: i % 4, m: 1, v: ['#d9c9a8', '#efe3c8'][i % 2], a: 'segura', s: .58 }) +
          '<g transform="translate(5 -14)">' + LAMPARINA(0, 0, .55, acesa) + '</g></g>';
      };
      const NOITE = D.ceu('night') + D.estrelas(36, 4, 120) + D.lua(270, 34) + '<path d="M0 150 H320 V200 H0Z" fill="#4a4060"/>' + D.casa(250, 150, 60, 50, '#8a7a6a') + '<rect x="268" y="124" width="14" height="26" fill="#ffd56a" ' + k1 + '/>' + [...Array(10)].map((_, i) => moca(i)).join('');
      const ops = [T('Azeite de reserva, junto com as lâmpadas'), T('Só as lâmpadas, sem azeite a mais'), T('Comida para a festa')];
      erros += await Painel.escolha(el, { arte: NOITE, sub: T('As dez virgens'), pergunta: T('Dez moças esperavam o noivo com lâmpadas. O que as cinco prudentes levaram?'), opcoes: ops, certa: 0, ref: 'Mateus 25:4-13',
        explica: T('O noivo chegou à meia-noite. As prudentes estavam prontas e entraram na festa. Jesus disse: Vigiem, estejam preparados!') });
    }

    /* ---------- o filho que voltou ---------- */
    async function prodigo() {
      const FAZENDA = D.ceu('dusk') + D.morros(130, '#c9b07a', '#b09860') + D.chao(150, '#a88a5a') + '<path d="M180 196 V160 M250 196 V160 M180 166 H250 M180 182 H250" stroke="#6b4423" stroke-width="3"/>' +
        PORCO(200, 194, .7) + PORCO(238, 192, .6, true) + PORCO(282, 194, .65) + '<g transform="translate(110 192)">' + D.P(0, 0, { c: '#a89a7a', b: '#6b5a3a', k: 1, h: 0, a: 'ora', s: .85 }) + '</g>';
      await Painel.conversa(el, { arte: FAZENDA, titulo: T('O filho que voltou'), fala: T('O filho mais novo pediu a sua parte da herança, foi para uma terra distante e gastou tudo. Veio uma grande fome, e ele foi cuidar de porcos. Tinha vontade de comer a comida dos porcos.'), ref: 'Lucas 15:12-16', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: FAZENDA, sub: T('Então ele caiu em si e pensou: Vou voltar para o meu pai e dizer:'), titulo: T('Monte o que o filho disse'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Pai, pequei'), T('contra o céu'), T('e contra ti.')] : [T('Pai, pequei'), T('contra o céu'), T('e contra ti.'), T('Não sou mais digno'), T('de ser chamado teu filho.')] });
      if (!c.vivo()) return;
      const VOLTA = D.ceu('day') + D.sol(40, 34, 14) + D.morros(130, '#a9d692', '#86bb6c') + D.chao(150, '#c9b27a') + D.casa(240, 150, 64, 46, '#e2cfa2') + D.arvore(30, 160, .9) +
        '<g transform="translate(150 192)">' + D.P(0, 0, { c: '#7a2f2a', b: '#e3b23c', k: 1, h: 3, d: true, a: 'abertos', s: .9 }) + '</g><g transform="translate(176 192)">' + D.P(0, 0, { c: '#a89a7a', b: '#6b5a3a', k: 1, h: 0, a: 'abertos', s: .85, f: true }) + '</g>' +
        '<g transform="translate(268 194)">' + GENTE(4, .6, 'segura', true) + '</g><path d="M256 170 q8 -6 14 2" stroke="#c94f4f" stroke-width="5" fill="none"/>';
      await Painel.conversa(el, { arte: VOLTA, sub: T('O pai o viu de longe, teve compaixão, correu, o abraçou e o beijou. Deu a ele a melhor roupa, um anel e sandálias, e fez uma festa.'),
        quem: T('O pai'), fala: T('Este meu filho estava morto e voltou a viver; estava perdido e foi achado!'), ref: 'Lucas 15:20-24', botao: T('Continuar') });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); if (mapa && mapa !== atual) mapa.parar(); } };
})());
