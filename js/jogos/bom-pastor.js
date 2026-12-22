/* O bom pastor (B07): conduzir o rebanho, num campo da Judeia que cabe na tela.
   As ovelhas conhecem a voz do pastor e andam atrás dele (João 10:3-4); longe dele, pastam e se espalham.
   1. De manhã, o pastor leva as ovelhas do aprisco de pedra para os pastos verdes e as águas tranquilas (Salmos 23:2).
   2. Nível 1 e 2: vem o lobo; o bom pastor não foge, fica entre o lobo e as ovelhas (João 10:11-12).
      Se o lobo chega, as ovelhas se assustam e correm (ninguém se machuca), e é preciso juntá-las de novo.
   3. À tarde, o rebanho volta ao aprisco e as ovelhas são contadas uma a uma ao entrar (Jeremias 33:13).
   O aprisco: um cercado redondo de pedras com uma única entrada; à noite o pastor dormia ali, como a porta (João 10:7). */
Jogos.registrar('bom-pastor', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  const PASTOR = (a) => D.P(0, 0, { c: '#8a6a4a', b: '#c9a46a', k: 1, h: 3, d: true, u: '#efe3c8', g: '#6b4426', a: a || 'cajado', s: .5 });
  const LOBO = '<g><path d="M-16 -4 Q-24 -12 -22 -20" fill="none" stroke="#22303c" stroke-width="4" stroke-linecap="round"/><path d="M-16 -4 Q-24 -12 -22 -20" fill="none" stroke="#7d7f86" stroke-width="2"/>' +
    '<path d="M-12 0 V-6 M-6 0 V-6 M6 0 V-6 M11 0 V-6" stroke="#22303c" stroke-width="3"/><path d="M-17 -6 Q-17 -16 -6 -16 H8 Q14 -16 14 -8 V-6 H-17Z" fill="#8f9198" ' + K + '/>' +
    '<path d="M10 -14 L14 -24 L18 -16 L22 -24 L24 -13 L30 -10 Q30 -6 24 -6 L14 -6Z" fill="#8f9198" ' + K + '/><circle cx="20" cy="-12" r="1.3" fill="#22303c"/><circle cx="30" cy="-9" r="1.4" fill="#22303c"/></g>';
  const AP = { x: 58, y: 116, r: 36 };          // aprisco
  const PASTO = { x: 236, y: 122, r: 58 };      // pastos verdes
  const CHAO = 74;                               // onde começa o chão
  const NOME = ['Branquinha', 'Lã', 'Pintada', 'Mansinha', 'Saltadora', 'Neve', 'Algodão', 'Orelhuda', 'Pequena', 'Dorminhoca'];
  function muro(pedras) {
    let s = '<ellipse cx="' + AP.x + '" cy="' + (AP.y + 4) + '" rx="' + AP.r + '" ry="' + (AP.r * .72) + '" fill="#b9cf8a"/>';
    for (let a = 0; a < 360; a += 15) {
      if (a < 34 || a > 326) continue;            // a entrada, virada para a direita
      const r = a * Math.PI / 180, x = AP.x + Math.cos(r) * AP.r, y = AP.y + 4 + Math.sin(r) * AP.r * .72;
      if ((pedras === 'atras') !== (Math.sin(r) < 0)) continue;
      s += '<ellipse cx="' + x.toFixed(1) + '" cy="' + (y - 3).toFixed(1) + '" rx="7.5" ry="5" fill="' + ['#cfc5b3', '#bfb4a1', '#d9d0c0'][a / 15 % 3] + '" stroke="#6b6258" stroke-width="1.3"/>' +
        '<ellipse cx="' + (x + 1.5).toFixed(1) + '" cy="' + (y - 8.5).toFixed(1) + '" rx="6" ry="4" fill="' + ['#d9d0c0', '#cfc5b3', '#bfb4a1'][a / 15 % 3] + '" stroke="#6b6258" stroke-width="1.2"/>';
    }
    return s;
  }
  const CENA = (ceu, noite) => D.ceu(ceu) + (noite ? '' : D.nuvem(120, 34, .8)) + D.morros(CHAO + 4, noite ? '#6f7f6a' : '#b9cf8a', noite ? '#5f7a52' : '#9cc47a') +
    '<rect y="' + CHAO + '" width="320" height="' + (200 - CHAO) + '" fill="' + (noite ? '#7fa35e' : '#a9cf7f') + '"/>' +
    '<ellipse cx="' + PASTO.x + '" cy="' + PASTO.y + '" rx="' + (PASTO.r + 8) + '" ry="' + (PASTO.r * .62) + '" fill="' + (noite ? '#5f9a4a' : '#7cc05a') + '"/>' +
    [...Array(18)].map((_, i) => { const a = i * 2.4, r = 10 + (i * 13) % 46; return '<path d="M' + (PASTO.x + Math.cos(a) * r).toFixed(0) + ' ' + (PASTO.y + Math.sin(a) * r * .6).toFixed(0) + ' l-2 -6 M' + (PASTO.x + Math.cos(a) * r + 3).toFixed(0) + ' ' + (PASTO.y + Math.sin(a) * r * .6).toFixed(0) + ' l1 -7" stroke="#4f9a3a" stroke-width="2"/>'; }).join('') +
    '<path d="M320 150 Q290 160 268 168 Q250 176 262 186 Q282 192 320 184Z" fill="#7cc6f2" ' + K + '/><path d="M284 176 q8 -3 16 0 M300 168 q6 -2 12 0" stroke="#d6eefb" stroke-width="2" fill="none"/>' +
    D.arvore(300, 112, .55) + D.arbusto(150, 186, .6) + D.pedra(166, 98, 10) + muro('atras');
  let raf = 0, vivoJ = false, limpar = [];

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    const n = [5, 7, 8][nv];
    let erros = 0;
    vivoJ = true;
    (async () => {
      await Painel.conversa(el, { arte: CENA('dawn') + muro('frente') + [0, 1, 2].map((i) => D.ovelha(44 + i * 14, 120 + (i % 2) * 8, .5, true)).join('') + '<g transform="translate(110 132)">' + PASTOR('aponta') + '</g>',
        titulo: T('O bom pastor'), fala: T('O pastor chama as suas ovelhas pelo nome e as leva para fora. Ele vai na frente, e elas o seguem, porque conhecem a sua voz. Leve o rebanho até os pastos verdes, perto das águas tranquilas.'), ref: 'João 10:3-4', botao: T('Abrir o aprisco') });
      if (!c.vivo()) return;
      erros += await campo('pasto');
      if (!c.vivo()) return;
      if (nv > 0) {
        await Painel.conversa(el, { arte: CENA('day') + D.ovelha(220, 120, .55) + D.ovelha(250, 130, .55, true) + D.ovelha(236, 104, .5) + '<g transform="translate(196 132)">' + PASTOR('cajado') + '</g><g transform="translate(40 150) scale(-1.2 1.2)">' + LOBO + '</g>',
          titulo: T('Vem o lobo!'), fala: T('Quem é só empregado vê o lobo chegando, abandona as ovelhas e foge. O bom pastor não foge: ele protege as ovelhas. Fique entre o lobo e o rebanho e espante o lobo com o cajado!'), ref: 'João 10:11-13', botao: T('Proteger as ovelhas') });
        if (!c.vivo()) return;
        erros += await campo('lobo');
        if (!c.vivo()) return;
      }
      await Painel.conversa(el, { arte: CENA('sunset') + D.ovelha(226, 124, .55) + D.ovelha(250, 132, .55, true) + '<g transform="translate(200 134)">' + PASTOR('cajado') + '</g>',
        titulo: T('A tarde chegou'), fala: T('É hora de voltar. As ovelhas passam uma a uma pela entrada do aprisco, e o pastor conta todas, para nenhuma ficar para trás.'), ref: 'Jeremias 33:13', botao: T('Voltar ao aprisco') });
      if (!c.vivo()) return;
      erros += await campo('volta');
      if (!c.vivo()) return;
      if (nv > 0) {
        erros += await Painel.montar(el, { arte: CENA('day') + D.ovelha(220, 120, .55) + D.ovelha(250, 132, .55, true) + '<g transform="translate(200 134)">' + PASTOR('cajado') + '</g>',
          sub: T('O salmo do pastor'), titulo: T('Monte o começo do Salmo 23'), texto: T('Toque nas partes na ordem certa.'),
          partes: [T('O Senhor é o meu pastor;'), T('nada me faltará.'), T('Ele me faz deitar em pastos verdes'), T('e me leva a águas tranquilas.')] });
        if (!c.vivo()) return;
      }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 3 ? 2 : 1, arte: CENA('dusk', true) + muro('frente') + '<g transform="translate(' + (AP.x + AP.r + 6) + ' ' + (AP.y + 10) + ')">' + PASTOR('ora') + '</g>' + [0, 1, 2].map((i) => D.ovelha(40 + i * 16, 112 + (i % 2) * 8, .45)).join(''),
        titulo: T('Nenhuma ficou para trás'), texto: T('Você levou as {n} ovelhas ao pasto e de volta ao aprisco. Jesus é o bom pastor: ele conhece cada um de nós pelo nome.', { n }),
        verso: T('Eu sou o bom pastor. O bom pastor dá a vida pelas ovelhas.'), ref: 'João 10:11', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- o campo: fase 'pasto', 'lobo' ou 'volta' ---------- */
    function campo(fase) {
      return new Promise((pronto) => {
        const ceu = fase === 'volta' ? 'sunset' : fase === 'lobo' ? 'day' : 'dawn';
        const tit = { pasto: T('Leve as ovelhas aos pastos verdes.'), lobo: T('Espante o lobo antes que ele chegue às ovelhas.'), volta: T('Leve as ovelhas de volta para dentro do aprisco.') }[fase];
        el.innerHTML = '<p class="jg-sub">' + esc(tit) + ' ' + c.biblia(fase === 'lobo' ? 'João 10:11-12' : fase === 'pasto' ? 'Salmos 23:2' : 'Jeremias 33:13') + '</p>' +
          '<div class="contador bp-hud"></div><div class="bp-palco"><svg class="bp-svg" viewBox="0 0 320 200" role="img" aria-label="' + esc(tit) + '">' + CENA(ceu) +
          '<g class="bp-alvo"></g><g class="bp-coisas"></g>' + muro('frente') + '<g class="bp-fx"></g></svg><div class="bp-aviso" hidden></div></div>' +
          '<div class="dpad" role="group" aria-label="' + esc(T('Andar')) + '">' + [['c', '▲', 'Para cima'], ['e', '◀', 'Para a esquerda'], ['d', '▶', 'Para a direita'], ['b', '▼', 'Para baixo']].map((b) => '<button class="btn clara dpad-' + b[0] + '" type="button" data-k="' + b[0] + '" aria-label="' + esc(T(b[2])) + '">' + b[1] + '</button>').join('') + '</div>' +
          '<p class="mu-dica">' + esc(T('Toque e segure no campo para o pastor andar (no computador, setas ou W A S D). As ovelhas perto dele vão atrás.')) + '</p>';
        const svg = el.querySelector('.bp-svg'), gC = el.querySelector('.bp-coisas'), gFx = el.querySelector('.bp-fx'), hud = el.querySelector('.bp-hud'), aviso = el.querySelector('.bp-aviso');
        const NS = 'http://www.w3.org/2000/svg';
        const novo = (svgTxt) => { const g = document.createElementNS(NS, 'g'); g.innerHTML = '<g>' + svgTxt + '</g>'; gC.appendChild(g); return g; };
        /* onde cada um começa */
        const pastor = { x: fase === 'pasto' ? AP.x + AP.r + 14 : PASTO.x - 30, y: fase === 'pasto' ? AP.y + 8 : PASTO.y + 6, dir: 1, g: null };
        pastor.g = novo(PASTOR()); pastor.g.classList.add('bp-pastor');
        const ovelhas = [...Array(n)].map((_, i) => {
          const a = i * 2.39, r = Math.sqrt((i + .5) / n);
          const o = fase === 'pasto'
            ? { x: AP.x + Math.cos(a) * r * (AP.r - 12), y: AP.y + 6 + Math.sin(a) * r * (AP.r - 14) * .7 }
            : { x: PASTO.x + Math.cos(a) * r * 40, y: PASTO.y + 4 + Math.sin(a) * r * 26 };
          return Object.assign(o, { vx: 0, vy: 0, dir: Math.cos(a) > 0 ? 1 : -1, susto: 0, passeio: Math.random() * 3, dentro: false, contada: false, nome: T(NOME[i % NOME.length]), g: novo(D.ovelha(0, 0, .48)) });
        });
        ovelhas.forEach((o) => { o.g.querySelector('g').setAttribute('transform', 'scale(' + o.dir + ' 1)'); });
        let lobo = null, lobos = 0, espantados = 0, contadas = 0, sustos = 0, juntas = 0, firmes = 0, fim = false;
        const LOBOS = nv === 2 ? 3 : 2;
        const hudTxt = () => {
          if (fase === 'pasto') hud.innerHTML = '<span>🐑 ' + esc(T('No pasto')) + ' <b>' + juntas + '/' + n + '</b></span>';
          else if (fase === 'lobo') hud.innerHTML = '<span>🐺 ' + esc(T('Lobos espantados')) + ' <b>' + espantados + '/' + LOBOS + '</b></span><span>🐑 ' + esc(T('No pasto')) + ' <b>' + juntas + '/' + n + '</b></span>';
          else hud.innerHTML = '<span>🐑 ' + esc(T('Contadas')) + ' <b>' + contadas + '/' + n + '</b></span>';
        };
        hudTxt();
        const mostrar = (m) => { aviso.textContent = m; aviso.hidden = false; clearTimeout(mostrar.t); mostrar.t = setTimeout(() => { aviso.hidden = true; }, 1600); };
        const texto = (x, y, s, cor) => { const t = document.createElementNS(NS, 'text'); t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('text-anchor', 'middle'); t.setAttribute('class', 'ar-voa'); t.setAttribute('fill', cor); t.textContent = s; gFx.appendChild(t); setTimeout(() => t.remove(), 900); };
        /* o objetivo, marcado no chão */
        el.querySelector('.bp-alvo').innerHTML = fase === 'volta' ? '<path d="M' + (AP.x + AP.r + 2) + ' ' + (AP.y - 8) + ' l10 10 l-10 10" fill="none" stroke="#ffc83a" stroke-width="3" class="an-pulsa"/>'
          : '<ellipse cx="' + PASTO.x + '" cy="' + PASTO.y + '" rx="' + PASTO.r + '" ry="' + (PASTO.r * .56) + '" fill="none" stroke="#ffc83a" stroke-width="2.5" stroke-dasharray="6 6" opacity="' + (fase === 'pasto' ? 1 : .5) + '"/>';
        /* controles */
        let alvo = null, segura = false; const tecla = {};
        const ponto = (e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const m = svg.getScreenCTM(); if (!m) return null; const q = p.matrixTransform(m.inverse()); return { x: q.x, y: q.y }; };
        svg.addEventListener('pointerdown', (e) => { segura = true; alvo = ponto(e); try { svg.setPointerCapture(e.pointerId); } catch (er) { } e.preventDefault(); });
        svg.addEventListener('pointermove', (e) => { if (segura) alvo = ponto(e); });
        svg.addEventListener('pointerup', () => { segura = false; }); svg.addEventListener('pointercancel', () => { segura = false; });
        el.querySelectorAll('.dpad button').forEach((b) => {
          b.addEventListener('pointerdown', (e) => { tecla[b.dataset.k] = 1; alvo = null; e.preventDefault(); });
          ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => b.addEventListener(ev, () => { tecla[b.dataset.k] = 0; }));
        });
        const MAPA = { ArrowLeft: 'e', ArrowRight: 'd', ArrowUp: 'c', ArrowDown: 'b', a: 'e', d: 'd', w: 'c', s: 'b', A: 'e', D: 'd', W: 'c', S: 'b' };
        const baixa = (e) => { const k = MAPA[e.key]; if (!k || !el.isConnected) return; tecla[k] = 1; alvo = null; e.preventDefault(); };
        const sobe = (e) => { const k = MAPA[e.key]; if (k) tecla[k] = 0; };
        addEventListener('keydown', baixa); addEventListener('keyup', sobe);
        limpar.push(() => { removeEventListener('keydown', baixa); removeEventListener('keyup', sobe); });
        /* o muro do aprisco: só se entra pela abertura do lado direito */
        const naParede = (x, y) => {
          const dx = (x - AP.x) / AP.r, dy = (y - AP.y - 4) / (AP.r * .72), d = Math.hypot(dx, dy);
          if (d < .8 || d > 1.2) return false;
          const a = Math.atan2(dy, dx) * 180 / Math.PI; return Math.abs(a) > 30;
        };
        const dentroAp = (x, y) => Math.hypot((x - AP.x) / AP.r, (y - AP.y - 4) / (AP.r * .72)) < .8;
        const noPasto = (o) => Math.hypot((o.x - PASTO.x) / PASTO.r, (o.y - PASTO.y) / (PASTO.r * .56)) < 1;
        const mover = (o, nx, ny) => {
          nx = Math.max(8, Math.min(312, nx)); ny = Math.max(CHAO + 10, Math.min(194, ny));
          if (!naParede(nx, ny)) { o.x = nx; o.y = ny; } else if (!naParede(nx, o.y)) o.x = nx; else if (!naParede(o.x, ny)) o.y = ny;
        };
        let ultimo = 0, t = 0, ordem = 0, proximoLobo = 2.5;
        function passo(agora) {
          if (!vivoJ || !el.isConnected) return;
          const dt = Math.min(.05, (agora - (ultimo || agora)) / 1000); ultimo = agora; t += dt;
          if (!fim) {
            /* pastor */
            let vx = (tecla.d || 0) - (tecla.e || 0), vy = (tecla.b || 0) - (tecla.c || 0);
            if (alvo) { const dx = alvo.x - pastor.x, dy = alvo.y - pastor.y, d = Math.hypot(dx, dy); if (d > 3) { vx = dx / d; vy = dy / d; } else if (!segura) alvo = null; }
            const m = Math.hypot(vx, vy);
            if (m) { mover(pastor, pastor.x + vx / m * 78 * dt, pastor.y + vy / m * 78 * dt); if (Math.abs(vx) > .2) pastor.dir = vx > 0 ? 1 : -1; }
            pastor.g.classList.toggle('anda', !!m);
            /* lobo */
            if (fase === 'lobo') {
              if (!lobo && lobos < LOBOS && t > proximoLobo) {
                const esq = lobos % 2 === 1;
                lobo = { x: esq ? -20 : 340, y: 100 + Math.random() * 80, foge: 0, dir: esq ? 1 : -1, g: novo(LOBO) }; lobos++;
                mostrar(T('O lobo está vindo!'));
              }
              if (lobo) {
                if (lobo.foge > 0) {
                  lobo.foge += dt; lobo.x += lobo.dir * -140 * dt;
                  if (lobo.x < -40 || lobo.x > 360) { lobo.g.remove(); lobo = null; proximoLobo = t + 3; if (lobos >= LOBOS) mostrar(T('Agora junte o rebanho no pasto de novo.')); }
                } else {
                  const alvoL = ovelhas.reduce((a, b) => Math.hypot(a.x - lobo.x, a.y - lobo.y) < Math.hypot(b.x - lobo.x, b.y - lobo.y) ? a : b);
                  const dx = alvoL.x - lobo.x, dy = alvoL.y - lobo.y, d = Math.hypot(dx, dy) || 1;
                  const vl = 34 + nv * 8 + lobos * 4;
                  lobo.x += dx / d * vl * dt; lobo.y += dy / d * vl * dt; lobo.dir = dx > 0 ? 1 : -1;
                  if (Math.hypot(pastor.x - lobo.x, pastor.y - lobo.y) < 26) {
                    lobo.foge = .01; lobo.dir = pastor.x < lobo.x ? -1 : 1; espantados++; c.som('acerto'); texto(lobo.x, lobo.y - 20, T('Fora, lobo!'), '#fff'); hudTxt();
                  } else if (d < 14) {
                    /* o lobo chegou: as ovelhas se assustam e correm para longe */
                    sustos++; c.som('erro'); mostrar(T('As ovelhas se assustaram e correram! Junte o rebanho de novo.'));
                    ovelhas.forEach((o) => { const ex = o.x - lobo.x, ey = o.y - lobo.y, e = Math.hypot(ex, ey) || 1; if (e < 90) { o.susto = 1.3; o.vx = ex / e * 120; o.vy = ey / e * 90; } });
                    lobo.foge = .01; lobo.dir = lobo.x > 160 ? -1 : 1; hudTxt();
                  }
                }
                if (lobo) { lobo.g.setAttribute('transform', 'translate(' + lobo.x.toFixed(1) + ' ' + lobo.y.toFixed(1) + ')'); lobo.g.firstChild.setAttribute('transform', 'scale(' + (lobo.foge ? -lobo.dir : lobo.dir) + ' 1)'); }
              }
            }
            /* ovelhas */
            ovelhas.forEach((o, i) => {
              if (o.dentro) return;
              let ax = 0, ay = 0;
              const dp = Math.hypot(pastor.x - o.x, pastor.y - o.y);
              if (o.susto > 0) { o.susto -= dt; }
              else if (dp < 80) {
                /* segue o pastor, sem encostar nele */
                const quer = dp > 20 ? Math.min(68, (dp - 20) * 2.4) : -20;
                ax = (pastor.x - o.x) / dp * quer; ay = (pastor.y - o.y) / dp * quer;
                o.vx += (ax - o.vx) * Math.min(1, dt * 4); o.vy += (ay - o.vy) * Math.min(1, dt * 4);
              } else {
                /* pasta e anda devagar */
                o.passeio -= dt;
                if (o.passeio <= 0) { o.passeio = 1.5 + Math.random() * 3; const a = Math.random() * 6.28; o.wx = Math.cos(a) * 7; o.wy = Math.sin(a) * 5; if (Math.random() < .5) o.wx = o.wy = 0; }
                o.vx += ((o.wx || 0) - o.vx) * Math.min(1, dt * 2); o.vy += ((o.wy || 0) - o.vy) * Math.min(1, dt * 2);
              }
              /* não encostar nas outras */
              let sx = 0, sy = 0;
              ovelhas.forEach((p, j) => { if (j === i || p.dentro) return; const ex = o.x - p.x, ey = o.y - p.y, e = Math.hypot(ex, ey); if (e < 13 && e > 0) { sx += ex / e * (13 - e) * .5; sy += ey / e * (13 - e) * .5; } });
              mover(o, o.x + o.vx * dt + sx, o.y + o.vy * dt + sy);
              if (Math.abs(o.vx) > 3) { const d = o.vx > 0 ? 1 : -1; if (d !== o.dir) { o.dir = d; o.g.firstChild.setAttribute('transform', 'scale(' + d + ' 1)'); } }
              /* na volta: entrou no aprisco, é contada e fica lá dentro */
              if (fase === 'volta' && !o.contada && dentroAp(o.x, o.y)) {
                o.contada = true; contadas++; hudTxt(); c.som('pessoa'); texto(AP.x + AP.r, AP.y - 26, contadas + ' · ' + o.nome, '#fff');
                o.dentro = true; o.vx = o.vy = 0;
                const a = contadas * 2.39, r = Math.sqrt(contadas / n) * (AP.r - 14); o.x = AP.x - 4 + Math.cos(a) * r; o.y = AP.y + 6 + Math.sin(a) * r * .6;
                if (contadas >= n) acabar();
              }
              o.g.setAttribute('transform', 'translate(' + o.x.toFixed(1) + ' ' + o.y.toFixed(1) + ')');
            });
            pastor.g.setAttribute('transform', 'translate(' + pastor.x.toFixed(1) + ' ' + pastor.y.toFixed(1) + ')');
            pastor.g.firstChild.setAttribute('transform', 'scale(' + pastor.dir + ' 1)');
            /* quantas estão no pasto (é preciso ficar um instante com todas lá) */
            if (fase !== 'volta') {
              juntas = ovelhas.filter(noPasto).length; hudTxt();
              const liberado = fase === 'pasto' || (lobos >= LOBOS && !lobo);
              if (liberado) { firmes = juntas === n ? firmes + dt : 0; if (firmes > .8) acabar(); }
            }
            /* quem está mais embaixo fica na frente */
            if (++ordem % 12 === 0) [pastor, ...ovelhas, ...(lobo ? [lobo] : [])].sort((a, b) => a.y - b.y).forEach((x) => gC.appendChild(x.g));
          }
          raf = requestAnimationFrame(passo);
        }
        function acabar() {
          if (fim) return; fim = true;
          c.som('vitoria');
          mostrar(fase === 'pasto' ? T('Todas no pasto, perto das águas tranquilas!') : fase === 'lobo' ? T('O rebanho está seguro!') : T('Todas as ovelhas estão no aprisco!'));
          setTimeout(() => { cancelAnimationFrame(raf); limpar.forEach((f) => f()); limpar = []; if (vivoJ && c.vivo()) pronto(Math.min(3, sustos)); }, 1300);
        }
        raf = requestAnimationFrame(passo);
      });
    }
  }
  return { iniciar, parar() { vivoJ = false; cancelAnimationFrame(raf); limpar.forEach((f) => f()); limpar = []; } };
})());
