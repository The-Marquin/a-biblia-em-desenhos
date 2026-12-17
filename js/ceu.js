/* Céu animado (versículo do dia e Devocional de hoje): muda com a hora (amanhecer, dia, tarde, noite) e,
   se a pessoa pedir, com o tempo da cidade (limpo, nuvens, nublado, neblina, chuva, tempestade, neve).
   CEU.montar(el, periodo, tempo, largura, altura, { cortar }) desenha no elemento, do tamanho que ele tiver.
   CEU.periodo() diz o período pela hora do aparelho; CEU.escuro(periodo, tempo) diz se o texto por cima
   fica melhor num quadro escuro. */
var CEU = (function () {
  var CSS = '.ceu-caixa{position:absolute;inset:0;overflow:hidden;pointer-events:none}' +
    '.ceu-grad{position:absolute;inset:0;transition:background 1s}' +
    '.ceu-dia .ceu-grad{background:linear-gradient(#2f9be0,#8fd3f3 70%,#ffe3a6)}' +
    '.ceu-tarde .ceu-grad{background:linear-gradient(#5a6fc8,#f6a26a 70%,#ffd38a)}' +
    '.ceu-noite .ceu-grad{background:linear-gradient(#0f1a3c,#2b3a78 70%,#4a4f96)}' +
    '.ceu-amanhecer .ceu-grad{background:linear-gradient(#4b5fa8,#e98fa0 62%,#ffd59a)}' +
    '.ceu-t-nublado .ceu-grad,.ceu-t-neblina .ceu-grad,.ceu-t-chuva .ceu-grad,.ceu-t-neve .ceu-grad{filter:saturate(.35) brightness(.88)}' +
    '.ceu-t-tempestade .ceu-grad{filter:saturate(.3) brightness(.6)}' +
    '.ceu-t-nublado .ceu-morro,.ceu-t-chuva .ceu-morro,.ceu-t-neblina .ceu-morro{filter:saturate(.6) brightness(.9)}' +
    '.ceu-t-tempestade .ceu-morro{filter:saturate(.5) brightness(.7)}' +
    '.ceu-svg{position:absolute;inset:0;width:100%;height:100%}' +
    '.ceu-astro{animation:ceu-brilha 4s ease-in-out infinite;transform-origin:center;transform-box:fill-box}' +
    '.ceu-raios{animation:ceu-gira 40s linear infinite;transform-origin:center;transform-box:fill-box}' +
    '.ceu-nuvem{animation:ceu-passa linear infinite}' +
    '.ceu-estrela{animation:ceu-pisca 3s ease-in-out infinite}' +
    '.ceu-pomba{animation:ceu-voa 14s linear infinite}' +
    '.ceu-asa{animation:ceu-bate .5s ease-in-out infinite alternate;transform-origin:0 0;transform-box:fill-box}' +
    '.ceu-chuva path{animation:ceu-cai .8s linear infinite}' +
    '.ceu-neve circle{animation:ceu-neva 6s linear infinite}' +
    '.ceu-nevoa{animation:ceu-nevoa 30s ease-in-out infinite alternate}' +
    '.ceu-clarao{opacity:0;animation:ceu-clarao 7s infinite}' +
    '@keyframes ceu-brilha{50%{transform:scale(1.08)}}@keyframes ceu-gira{to{transform:rotate(360deg)}}' +
    '@keyframes ceu-passa{from{transform:translateX(-30%)}to{transform:translateX(130vw)}}@keyframes ceu-pisca{50%{opacity:.2}}' +
    '@keyframes ceu-voa{from{transform:translate(-80px,20px)}50%{transform:translate(50vw,-10px)}to{transform:translate(110vw,10px)}}' +
    '@keyframes ceu-bate{to{transform:scaleY(-.4)}}@keyframes ceu-cai{to{transform:translate(-14px,80px)}}' +
    '@keyframes ceu-neva{to{transform:translate(20px,120px)}}@keyframes ceu-nevoa{to{transform:translateX(-200px)}}' +
    '@keyframes ceu-clarao{0%,90%,93%,100%{opacity:0}91%,94%{opacity:.5}}' +
    '@media (prefers-reduced-motion:reduce){.ceu-caixa *{animation:none!important}}';
  function estilo() {
    if (document.getElementById('ceu-css')) return;
    var s = document.createElement('style'); s.id = 'ceu-css'; s.textContent = CSS; document.head.appendChild(s);
  }
  function periodo(h) {
    if (h == null) h = new Date().getHours();
    return h >= 5 && h < 7 ? 'amanhecer' : h >= 7 && h < 16 ? 'dia' : h >= 16 && h < 19 ? 'tarde' : 'noite';
  }
  var fechadoRe = /nublado|neblina|chuva|tempestade|neve/;
  function escuro(p, t) { return p === 'noite' || t === 'tempestade'; }
  /* número "aleatório" fixo, para as estrelas não pularem a cada desenho */
  var acaso = function (i, n) { var x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };

  function svg(p, t, W, H) {
    var noite = p === 'noite', fechado = fechadoRe.test(t || ''), s = '', i;
    var area = W * H, k = Math.max(.7, Math.min(1.4, W / 800));
    var nuvem = function (x, y, e, dur, atraso, cor) {
      return '<g class="ceu-nuvem" style="animation-duration:' + dur + 's;animation-delay:-' + atraso + 's"><g transform="translate(' + x + ' ' + y.toFixed(0) + ') scale(' + e.toFixed(2) + ')" fill="' + (cor || '#fff') + '" opacity="' + (noite ? .25 : fechado ? .95 : .9) + '"><ellipse cx="0" cy="0" rx="34" ry="16"/><ellipse cx="-22" cy="6" rx="22" ry="12"/><ellipse cx="24" cy="6" rx="24" ry="12"/><ellipse cx="4" cy="-10" rx="20" ry="14"/></g></g>';
    };
    if (noite) {
      if (!fechado) { var ne = Math.max(40, Math.min(170, Math.round(area / 6000))); for (i = 0; i < ne; i++) s += '<circle class="ceu-estrela" style="animation-delay:-' + (i * .37 % 3).toFixed(2) + 's" cx="' + (acaso(i, 1) * W).toFixed(0) + '" cy="' + (acaso(i, 2) * (H - 90)).toFixed(0) + '" r="' + (1 + i % 3 * .6) + '" fill="#fff"/>'; }
      var lx = W * .85, ly = 70;
      s += '<g class="ceu-astro"' + (fechado ? ' opacity=".35"' : '') + '><circle cx="' + lx + '" cy="' + ly + '" r="30" fill="#fff4c2"/><circle cx="' + (lx + 14) + '" cy="' + (ly - 8) + '" r="26" fill="#2b3a78"/></g>';
    } else {
      var sx = p === 'tarde' ? W * .8 : p === 'amanhecer' ? W * .375 : W * .825, sy = p === 'dia' ? 70 : p === 'amanhecer' ? H - 95 : H - 150;
      var raio = Math.max(W, H);
      if (!fechado) { s += '<g class="ceu-raios" opacity=".25">'; for (i = 0; i < 12; i++) { var a = i * Math.PI / 6; s += '<path d="M' + sx + ' ' + sy + ' L' + (sx + Math.cos(a) * raio) + ' ' + (sy + Math.sin(a) * raio) + ' L' + (sx + Math.cos(a + .18) * raio) + ' ' + (sy + Math.sin(a + .18) * raio) + 'Z" fill="#fff"/>'; } s += '</g>'; }
      s += '<g class="ceu-astro"' + (fechado ? ' opacity=".3"' : '') + '><circle cx="' + sx + '" cy="' + sy + '" r="46" fill="#fff3b0" opacity=".45"/><circle cx="' + sx + '" cy="' + sy + '" r="30" fill="#ffd54a" stroke="#22303c" stroke-width="3"/></g>';
    }
    var cinza = noite ? '#8a93a8' : '#c9d0da', escura = noite ? '#59617a' : '#8d97a6', faixa = Math.min(H * .55, 260);
    if (!t || t === 'limpo') s += nuvem(0, 50, 1, 60, 10) + nuvem(0, 30, .55, 95, 20) + (H > 400 ? nuvem(0, faixa, .8, 75, 40) : '');
    else if (t === 'nuvens') { var nn = H > 400 ? 8 : 5; for (i = 0; i < nn; i++) s += nuvem(0, 30 + acaso(i, 3) * faixa, .55 + acaso(i, 4) * .5, 55 + i * 9, i * 11); }
    else {
      var cor = t === 'tempestade' ? escura : t === 'neve' || t === 'neblina' ? '#e9edf2' : cinza, nf = Math.max(9, Math.round(W / 90));
      for (i = 0; i < nf; i++) s += nuvem(0, 20 + (i * 37) % Math.max(120, faixa * .6), .8 + (i % 3) * .35, 50 + i * 9, i * 13, cor);
    }
    if (t === 'chuva' || t === 'tempestade') {
      var nc = Math.max(70, Math.min(400, Math.round(area / 3400)));
      s += '<g class="ceu-chuva" stroke="#dbe9f7" stroke-width="2" stroke-linecap="round" opacity=".7">';
      for (i = 0; i < nc; i++) s += '<path style="animation-delay:-' + (i * .13 % 1).toFixed(2) + 's" d="M' + (acaso(i, 5) * (W + 20)).toFixed(0) + ' ' + (acaso(i, 6) * H - 40).toFixed(0) + ' l-6 16"/>';
      s += '</g>';
    }
    if (t === 'tempestade') s += '<rect class="ceu-clarao" width="' + W + '" height="' + H + '" fill="#fff"/><path class="ceu-clarao" d="M' + (W * .65) + ' 40 l-24 70 h20 l-30 80" fill="none" stroke="#ffe46b" stroke-width="6" stroke-linejoin="round"/>';
    if (t === 'neve') { var nv = Math.max(50, Math.min(260, Math.round(area / 4800))); s += '<g class="ceu-neve" fill="#fff">'; for (i = 0; i < nv; i++) s += '<circle style="animation-delay:-' + (i * .29 % 6).toFixed(2) + 's" cx="' + (acaso(i, 7) * W).toFixed(0) + '" cy="' + (acaso(i, 8) * H - 30).toFixed(0) + '" r="' + (2 + i % 3) + '"/>'; s += '</g>'; }
    if (t === 'neblina') s += '<g class="ceu-nevoa" fill="#fff" opacity=".35"><rect y="' + (H - 150) + '" width="' + (W * 2) + '" height="26" rx="13"/><rect x="-300" y="' + (H - 104) + '" width="' + (W * 2) + '" height="22" rx="11"/><rect x="-120" y="' + (H - 64) + '" width="' + (W * 2) + '" height="30" rx="15"/></g>';
    if (!noite && !/chuva|tempestade|neve/.test(t || '')) s += '<g class="ceu-pomba"><g transform="translate(0 90)"><path d="M0 0 C10 -8 24 -6 30 0 L40 -4 L36 4 C26 10 8 8 0 0Z" fill="#fff" stroke="#22303c" stroke-width="2"/><path class="ceu-asa" d="M12 -2 L20 -18 L26 -2Z" fill="#fff" stroke="#22303c" stroke-width="2"/></g></g>';
    var m1 = noite ? '#24305e' : '#b7dfa0', m2 = noite ? '#1a2448' : '#7cc36b';
    s += '<g transform="translate(0 ' + (H - 300 * k).toFixed(1) + ') scale(' + (W / 800).toFixed(4) + ' ' + k.toFixed(3) + ')"><path class="ceu-morro" d="M0 260 C140 220 260 230 380 248 S640 214 800 246 V300 H0Z" fill="' + m1 + '"/><path class="ceu-morro" d="M0 284 C160 260 300 266 420 276 S680 256 800 274 V300 H0Z" fill="' + m2 + '"/></g>';
    return s;
  }
  function montar(el, p, t, W, H, op) {
    estilo();
    W = Math.max(1, Math.round(W)); H = Math.max(1, Math.round(H));
    el.className = el.className.replace(/\bceu-[\w-]+/g, '').trim() + ' ceu-caixa ceu-' + p + (t ? ' ceu-t-' + t : '');
    el.innerHTML = '<div class="ceu-grad"></div><svg class="ceu-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="' + (op && op.cortar ? 'xMidYMax slice' : 'none') + '" aria-hidden="true">' + svg(p, t, W, H) + '</svg>';
  }
  /* criança sentada numa cadeira lendo a Bíblia: balança as pernas, pisca, mexe a cabeça e vira a página.
     De noite, de pijama, com uma lamparina acesa; de dia, com uma borboleta passando. */
  var CSS_CRIANCA = '.cr svg{width:100%;height:auto;overflow:visible}' +
    '.cr-cabeca{animation:cr-le 5s ease-in-out infinite alternate;transform-origin:120px 104px}' +
    '.cr-olhos{animation:cr-pisca 4.5s infinite;transform-origin:120px 84px}' +
    '.cr-perna{animation:cr-balanca 1.6s ease-in-out infinite alternate}' +
    '.cr-perna.e{transform-origin:108px 158px}.cr-perna.d{transform-origin:132px 158px;animation-delay:-.8s}' +
    '.cr-pagina{animation:cr-vira 7s ease-in-out infinite;transform-origin:120px 0}' +
    '.cr-brilho{animation:cr-sobe 3.6s ease-out infinite;opacity:0}' +
    '.cr-chama{animation:cr-chama .5s ease-in-out infinite alternate;transform-origin:205px 166px}' +
    '.cr-luz{animation:cr-luz 2.6s ease-in-out infinite alternate}' +
    '.cr-vagalume{animation:cr-vaga 6s ease-in-out infinite alternate}' +
    '.cr-borboleta{animation:cr-voo 12s ease-in-out infinite}' +
    '.cr-asa{animation:cr-bate .25s ease-in-out infinite alternate;transform-origin:0 0;transform-box:fill-box}' +
    '@keyframes cr-le{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}' +
    '@keyframes cr-pisca{0%,93%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}' +
    '@keyframes cr-balanca{from{transform:rotate(-12deg)}to{transform:rotate(12deg)}}' +
    '@keyframes cr-vira{0%,62%{transform:scaleX(1);opacity:1}80%{transform:scaleX(0);opacity:1}96%{transform:scaleX(-1);opacity:1}100%{transform:scaleX(-1);opacity:0}}' +
    '@keyframes cr-sobe{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(-40px);opacity:0}}' +
    '@keyframes cr-chama{to{transform:scale(1.15,.88)}}@keyframes cr-luz{from{opacity:.35}to{opacity:.6}}' +
    '@keyframes cr-vaga{0%{transform:translate(0,0);opacity:.2}50%{opacity:1}100%{transform:translate(-26px,-30px);opacity:.3}}' +
    '@keyframes cr-voo{0%{transform:translate(250px,40px)}25%{transform:translate(170px,10px)}50%{transform:translate(60px,50px)}75%{transform:translate(10px,20px)}100%{transform:translate(250px,40px)}}' +
    '@keyframes cr-bate{to{transform:scaleY(.25)}}' +
    '@media (prefers-reduced-motion:reduce){.cr *{animation:none!important}.cr-pagina{display:none}}';
  function crianca(p) {
    var noite = p === 'noite', L = '#22303c';
    var roupa = noite ? '#7d8de0' : '#e8503a', calca = noite ? '#7d8de0' : '#3b5ba5', chao = noite ? '#1a2448' : '#7cc36b';
    var s = '<svg viewBox="0 0 240 236" aria-hidden="true">';
    if (noite) s += '<defs><radialGradient id="cr-g"><stop offset="0" stop-color="#ffd970" stop-opacity=".9"/><stop offset="1" stop-color="#ffd970" stop-opacity="0"/></radialGradient></defs><circle class="cr-luz" cx="196" cy="160" r="86" fill="url(#cr-g)"/>';
    s += '<ellipse cx="120" cy="222" rx="116" ry="14" fill="' + chao + '"/>';
    /* cadeira de madeira */
    s += '<rect x="80" y="62" width="80" height="92" rx="10" fill="#b9783f" stroke="' + L + '" stroke-width="3"/><path d="M92 76h56M92 92h56" stroke="#8d5529" stroke-width="3"/>' +
      '<rect x="80" y="166" width="9" height="52" rx="3" fill="#a8692f" stroke="' + L + '" stroke-width="3"/><rect x="151" y="166" width="9" height="52" rx="3" fill="#a8692f" stroke="' + L + '" stroke-width="3"/>' +
      '<rect x="72" y="150" width="96" height="18" rx="6" fill="#c98a4b" stroke="' + L + '" stroke-width="3"/>';
    /* pernas balançando (presas no joelho) */
    [['e', 102], ['d', 126]].forEach(function (pe) {
      s += '<g class="cr-perna ' + pe[0] + '"><rect x="' + pe[1] + '" y="152" width="12" height="44" rx="6" fill="' + calca + '" stroke="' + L + '" stroke-width="3"/><path d="M' + (pe[1] - 3) + ' 200 q0 -8 9 -8 q10 0 10 8 z" fill="' + (noite ? '#f3ead8' : '#f4c66a') + '" stroke="' + L + '" stroke-width="3" stroke-linejoin="round"/></g>';
    });
    s += '<rect x="98" y="140" width="44" height="18" rx="8" fill="' + calca + '" stroke="' + L + '" stroke-width="3"/>';
    /* corpo */
    s += '<path d="M98 150 V116 q0 -16 22 -16 q22 0 22 16 V150 z" fill="' + roupa + '" stroke="' + L + '" stroke-width="3"/>';
    if (noite) s += '<g fill="#fff" opacity=".7"><circle cx="108" cy="118" r="2"/><circle cx="130" cy="112" r="2"/><circle cx="118" cy="132" r="2"/><circle cx="134" cy="140" r="2"/></g>';
    /* cabeça (lendo, com a cabeça um pouco baixa) */
    s += '<g class="cr-cabeca"><circle cx="120" cy="80" r="25" fill="#d9a066" stroke="' + L + '" stroke-width="3"/>' +
      '<path d="M95 80 q-2 -30 25 -30 q28 0 25 30 q-6 -14 -18 -16 q-6 8 -20 6 q-8 2 -12 10z" fill="#3a2418" stroke="' + L + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<g class="cr-olhos" fill="' + L + '"><path d="M107 86 q4 3 8 0 M125 86 q4 3 8 0" fill="none" stroke="' + L + '" stroke-width="2.6" stroke-linecap="round"/></g>' +
      '<circle cx="104" cy="93" r="4" fill="#ef8f7e" opacity=".6"/><circle cx="136" cy="93" r="4" fill="#ef8f7e" opacity=".6"/>' +
      '<path d="M114 96 q6 5 12 0" fill="none" stroke="' + L + '" stroke-width="2.5" stroke-linecap="round"/></g>';
    /* Bíblia aberta no colo */
    s += '<path d="M94 118 L120 126 L146 118 L146 146 L120 152 L94 146 Z" fill="#8b2f2f" stroke="' + L + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M97 120 L120 127 V148 L97 142 Z" fill="#fffaf0" stroke="' + L + '" stroke-width="2"/><path d="M143 120 L120 127 V148 L143 142 Z" fill="#fffaf0" stroke="' + L + '" stroke-width="2"/>' +
      '<path d="M101 127 l14 4 M101 133 l14 4 M101 139 l10 3 M139 127 l-14 4 M139 133 l-14 4" stroke="#b4c0ca" stroke-width="1.5"/>' +
      '<path class="cr-pagina" d="M143 120 L120 127 V148 L143 142 Z" fill="#fff" stroke="' + L + '" stroke-width="2"/>';
    /* mãos segurando a Bíblia */
    s += '<path d="M100 108 q-12 14 -6 30" fill="none" stroke="' + roupa + '" stroke-width="11" stroke-linecap="round"/><path d="M140 108 q12 14 6 30" fill="none" stroke="' + roupa + '" stroke-width="11" stroke-linecap="round"/>' +
      '<circle cx="95" cy="138" r="6" fill="#d9a066" stroke="' + L + '" stroke-width="2.5"/><circle cx="145" cy="138" r="6" fill="#d9a066" stroke="' + L + '" stroke-width="2.5"/>';
    /* brilhinhos subindo da Palavra */
    [[90, 0], [150, 1.2], [84, 2.4]].forEach(function (b) { s += '<circle class="cr-brilho" style="animation-delay:' + b[1] + 's" cx="' + b[0] + '" cy="114" r="3" fill="#ffd54a"/>'; });
    if (noite) {
      s += '<rect x="184" y="178" width="34" height="8" rx="3" fill="#a8692f" stroke="' + L + '" stroke-width="3"/><path d="M190 186 v32 M212 186 v32" stroke="' + L + '" stroke-width="4"/>' +
        '<path d="M186 172 q4 -10 18 -10 q14 0 18 6 l8 -2 q-4 8 -12 10 q-14 4 -32 -4z" fill="#c98a4b" stroke="' + L + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path class="cr-chama" d="M205 166 q-7 -8 0 -20 q7 12 0 20z" fill="#ffb02e" stroke="#e8503a" stroke-width="2"/>';
      [[30, 120, 0], [52, 70, 2], [210, 90, 4]].forEach(function (v) { s += '<circle class="cr-vagalume" style="animation-delay:-' + v[2] + 's" cx="' + v[0] + '" cy="' + v[1] + '" r="3" fill="#fff59a"/>'; });
    } else {
      s += '<g class="cr-borboleta"><g transform="scale(.9)"><path class="cr-asa" d="M0 0 q-14 -16 -18 -2 q2 8 18 2z" fill="#ffc83a" stroke="' + L + '" stroke-width="2"/><path class="cr-asa" d="M0 0 q14 -16 18 -2 q-2 8 -18 2z" fill="#ffc83a" stroke="' + L + '" stroke-width="2"/><path d="M0 -4 v8" stroke="' + L + '" stroke-width="3" stroke-linecap="round"/></g></g>';
    }
    return s + '</svg>';
  }

  /* a parte inteira do Devocional de hoje com o céu de agora (e o tempo da cidade, se a pessoa ligou no versículo) */
  function secao(sec) {
    estilo();
    if (!document.getElementById('cr-css')) { var st = document.createElement('style'); st.id = 'cr-css'; st.textContent = CSS_CRIANCA; document.head.appendChild(st); }
    var fundo = sec.querySelector('.dev-ceu'), cr = sec.querySelector('.dev-crianca'), ifr = sec.querySelector('.dia-widget iframe');
    var p = new URLSearchParams(location.search).get('fundo') || periodo(), t = '', ultimo = '';
    function tempoSalvo() {
      try { if (!localStorage.getItem('bd-tempo-pos')) return ''; var d = JSON.parse(localStorage.getItem('bd-tempo')); return d && d.t || ''; } catch (e) { return ''; }
    }
    function desenhar(forca) {
      var W = sec.clientWidth, H = sec.clientHeight, chave = p + t + W + 'x' + Math.round(H / 80);
      if (!forca && chave === ultimo) return;
      ultimo = chave;
      montar(fundo, p, t, W, H);
      sec.classList.toggle('escuro', escuro(p, t));
      sec.classList.toggle('claro', !escuro(p, t));
    }
    t = tempoSalvo();
    if (cr) cr.innerHTML = crianca(p);
    desenhar(true);
    var r; var redesenhar = function () { clearTimeout(r); r = setTimeout(function () { desenhar(); }, 250); };
    window.addEventListener('resize', redesenhar);
    if (window.ResizeObserver) new ResizeObserver(redesenhar).observe(sec);
    /* o versículo (no quadro) guarda o tempo neste aparelho: a página acompanha */
    window.addEventListener('storage', function (e) { if (e.key === 'bd-tempo' || e.key === 'bd-tempo-pos') { t = tempoSalvo(); desenhar(true); } });
    window.addEventListener('message', function (e) {
      if (e.origin !== location.origin || !ifr || e.source !== ifr.contentWindow || !e.data || e.data.bd !== 'altura-versiculo') return;
      ifr.style.height = Math.max(200, Math.min(900, +e.data.h || 0)) + 'px';
    });
    /* muda de período sozinho se a página ficar aberta (ex.: anoitece) */
    setInterval(function () { var n = new URLSearchParams(location.search).get('fundo') || periodo(); if (n !== p) { p = n; if (cr) cr.innerHTML = crianca(p); desenhar(true); } }, 60000);
  }
  return { montar: montar, periodo: periodo, escuro: escuro, crianca: crianca, secao: secao };
})();
if (document.getElementById('devocional')) CEU.secao(document.getElementById('devocional'));
