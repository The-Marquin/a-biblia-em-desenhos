/* Toque nos desenhos, sons suaves e narração com voz de mulher ou de homem.
   Usado por todas as páginas. Não precisa de arquivos de áudio: tudo é gerado pelo navegador. */
var Interacao = (function () {
  var guardar = function (k, v) { try { localStorage.setItem('bd-' + k, JSON.stringify(v)); } catch (e) { } };
  var ler = function (k, p) { try { var v = localStorage.getItem('bd-' + k); return v === null ? p : JSON.parse(v); } catch (e) { return p; } };
  var NS = 'http://www.w3.org/2000/svg';
  /* menos movimento: pelo aparelho (prefers-reduced-motion) ou pelo ajuste "Reduzir animações" do site */
  var calmo = !!(ler('calmo', false) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches));
  if (calmo) document.documentElement.classList.add('calmo');

  /* ---------- sons ---------- */
  var sonsLigados = ler('sons', true), ctx = null;
  function tom(freqs, dur, tipo, vol) {
    if (!sonsLigados) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      var t = ctx.currentTime;
      freqs.forEach(function (f, i) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = tipo || 'sine';
        o.frequency.setValueAtTime(f, t + i * dur * .6);
        g.gain.setValueAtTime(0.0001, t + i * dur * .6);
        g.gain.exponentialRampToValueAtTime(vol || .12, t + i * dur * .6 + .02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * dur * .6 + dur);
        o.connect(g); g.connect(ctx.destination);
        o.start(t + i * dur * .6); o.stop(t + i * dur * .6 + dur + .05);
      });
    } catch (e) { }
  }
  /* sininho: cada nota tem o som principal e um harmônico de sino, que somem rápido.
     notas = [[frequência, início em segundos, duração], ...] */
  function sino(notas, vol) {
    if (!sonsLigados) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      var t = ctx.currentTime + .01;
      notas.forEach(function (n) {
        [[1, 1], [2.76, .28], [5.4, .08]].forEach(function (h) {
          var o = ctx.createOscillator(), g = ctx.createGain(), ini = t + n[1];
          o.type = 'sine';
          o.frequency.setValueAtTime(n[0] * h[0], ini);
          g.gain.setValueAtTime(0.0001, ini);
          g.gain.exponentialRampToValueAtTime((vol || .1) * h[1], ini + .008);
          g.gain.exponentialRampToValueAtTime(0.0001, ini + n[2] / (h[0] > 1 ? 2.2 : 1));
          o.connect(g); g.connect(ctx.destination);
          o.start(ini); o.stop(ini + n[2] + .05);
        });
      });
    } catch (e) { }
  }
  /* toquinho de madeira: a nota cai rápido de altura */
  function madeira(de, ate, dur, vol) {
    if (!sonsLigados) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      var t = ctx.currentTime + .01, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(de, t);
      o.frequency.exponentialRampToValueAtTime(ate, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + .006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + dur + .05);
    } catch (e) { }
  }
  var SOM = {
    pessoa: function () { tom([523, 659, 784], .14, 'triangle'); },
    ovelha: function () { tom([392, 370, 392, 370], .09, 'sawtooth', .05); },
    leao: function () { tom([110, 98], .3, 'sawtooth', .07); },
    peixe: function () { tom([880, 1175], .08, 'sine'); },
    pomba: function () { tom([1047, 1319, 1568], .08, 'sine', .08); },
    fogo: function () { tom([180, 240, 160], .08, 'square', .03); },
    brilho: function () { tom([1047, 1319, 1568, 2093], .12, 'sine', .07); },
    nuvem: function () { tom([300, 260], .2, 'sine', .08); },
    arvore: function () { tom([660, 587], .12, 'triangle', .07); },
    barco: function () { tom([220, 262, 220], .18, 'sine', .1); },
    acerto: function () { sino([[698, 0, .5], [1047, .09, .7]], .11); },
    erro: function () { madeira(330, 180, .22, .14); setTimeout(function () { madeira(260, 140, .26, .12); }, 140); },
    vitoria: function () { sino([[587, 0, .45], [880, .13, .45], [784, .26, .4], [1175, .42, .6], [1397, .6, 1.1]], .1); },
    toque: function () { madeira(880, 520, .07, .09); },
    /* trombeta de chifre de carneiro (shofar): duas notas graves e um toque longo */
    trombeta: function () { tom([233, 233, 349], .24, 'sawtooth', .045); }
  };

  /* ---------- reações ao toque ---------- */
  var FALAS = {
    pessoa: ['Aleluia!', 'Amém!', 'Glória a Deus!', 'Deus é bom!', 'Uau!', 'Shalom!', 'Deus é fiel!', 'Que lindo!'],
    ovelha: ['Béééé!', 'Méééé!'], leao: ['Grrr…', 'Rrroar!'], peixe: ['Blub!', 'Glub glub!'], pomba: ['Pruu!', 'Ruu ruu!'],
    fogo: ['Fsshh!', 'Crec crec!'], brilho: ['Brilha!', '✦'], nuvem: ['Puf!', 'Fuuu!'], arvore: ['Shhh…', 'Fruu!'], barco: ['Splash!', 'Tchibum!']
  };
  function tipoDe(el) {
    var c = el.getAttribute('class') || '';
    if (/an-(resp|louva)/.test(c)) return el.querySelector('circle[r="9.5"]') ? 'pessoa' : (el.querySelector('circle[r="15"]') ? 'leao' : 'pessoa');
    if (/an-pula/.test(c)) return 'ovelha';
    if (/an-nada/.test(c)) return 'peixe';
    if (/an-voa/.test(c)) return 'pomba';
    if (/an-chama|an-fogoceu/.test(c)) return 'fogo';
    if (/an-pulsa|an-pisca|an-gira/.test(c)) return 'brilho';
    if (/an-nuvem/.test(c)) return 'nuvem';
    if (/an-vento/.test(c)) return 'arvore';
    if (/an-balanca|an-onda/.test(c)) return 'barco';
    if (/an-flutua|an-sobe|an-desce/.test(c)) return 'pessoa';
    return null;
  }
  function ponto(svg, e) {
    var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    var m = svg.getScreenCTM();
    return m ? p.matrixTransform(m.inverse()) : { x: 160, y: 100 };
  }
  function elemento(tag, at, pai) {
    var el = document.createElementNS(NS, tag);
    for (var k in at) el.setAttribute(k, at[k]);
    if (pai) pai.appendChild(el);
    return el;
  }
  function faiscas(svg, x, y, cor) {
    var g = elemento('g', { 'class': 'faiscas', 'pointer-events': 'none' }, svg);
    var cores = cor ? [cor] : ['#ffd54a', '#e8503a', '#3aa6dd', '#7cc36b', '#fff'];
    for (var i = 0; i < 10; i++) {
      var a = i / 10 * Math.PI * 2, r = 22 + (i % 3) * 8;
      var s = elemento('path', {
        d: 'M0 -5 L1.5 -1.5 L5 0 L1.5 1.5 L0 5 L-1.5 1.5 L-5 0 L-1.5 -1.5Z', fill: cores[i % cores.length], stroke: '#22303c', 'stroke-width': '.8',
        style: '--dx:' + Math.round(Math.cos(a) * r) + 'px;--dy:' + Math.round(Math.sin(a) * r) + 'px;transform:translate(' + x + 'px,' + y + 'px)'
      }, g);
      s.setAttribute('class', 'faisca');
    }
    setTimeout(function () { g.remove(); }, 900);
  }
  function balao(svg, x, y, texto) {
    var vb = svg.viewBox.baseVal, w = Math.max(44, texto.length * 7.4 + 18);
    var bx = Math.min(Math.max(x - w / 2, 4), vb.width - w - 4), by = Math.max(y - 46, 4);
    var g = elemento('g', { 'class': 'balao', 'pointer-events': 'none', style: 'transform-origin:' + (bx + w / 2) + 'px ' + (by + 30) + 'px' }, svg);
    elemento('path', { d: 'M' + (bx + 8) + ' ' + by + ' h' + (w - 16) + ' a8 8 0 0 1 8 8 v12 a8 8 0 0 1 -8 8 h' + -(w / 2 - 14) + ' l-6 8 l-2 -8 h' + -(w / 2 - 16) + ' a8 8 0 0 1 -8 -8 v-12 a8 8 0 0 1 8 -8Z', fill: '#fff', stroke: '#22303c', 'stroke-width': '2' }, g);
    var t = elemento('text', { x: bx + w / 2, y: by + 19, 'text-anchor': 'middle', 'font-family': 'Baloo 2, Nunito, sans-serif', 'font-weight': '800', 'font-size': '13', fill: '#22303c' }, g);
    t.textContent = texto;
    setTimeout(function () { g.remove(); }, 1500);
  }
  function envolver(el) {
    var pai = el.parentNode;
    if (pai && pai.getAttribute && pai.getAttribute('data-toque') === '1') return pai;
    var w = document.createElementNS(NS, 'g');
    w.setAttribute('data-toque', '1');
    pai.insertBefore(w, el); w.appendChild(el);
    return w;
  }
  function tocar(e) {
    var svg = e.target.closest && e.target.closest('svg.cena');
    if (!svg) return;
    /* peças de jogo que se tocam (role=button) não ganham balão: ele ficaria debaixo do dedo e roubaria o clique */
    if (e.target.closest('[role="button"]')) return;
    var p = ponto(svg, e);
    var alvo = e.target.closest('[class^="an-"]');
    while (alvo && alvo.parentNode && alvo.parentNode.closest && alvo.parentNode.closest('[class^="an-"]') && tipoDe(alvo) === null) alvo = alvo.parentNode.closest('[class^="an-"]');
    var tipo = alvo ? tipoDe(alvo) : null;
    svg.classList.add('ativa');
    if (!document.documentElement.classList.contains('ja-tocou')) { document.documentElement.classList.add('ja-tocou'); guardar('tocou', true); }
    if (tipo) {
      var w = envolver(alvo);
      w.removeAttribute('class'); void w.getBBox();
      if (!calmo) w.setAttribute('class', 'toque-' + tipo);
      setTimeout(function () { w.removeAttribute('class'); }, 900);
      var f = FALAS[tipo];
      if (f) balao(svg, p.x, p.y, f[Math.floor(Math.random() * f.length)]);
      (SOM[tipo] || SOM.toque)();
      faiscas(svg, p.x, p.y, tipo === 'fogo' ? '#ffb43a' : null);
    } else {
      SOM.toque();
      faiscas(svg, p.x, p.y);
    }
  }
  if (ler('tocou', false)) document.documentElement.classList.add('ja-tocou');
  document.addEventListener('pointerdown', function (e) { if (e.button === 0 || e.pointerType !== 'mouse') tocar(e); });

  /* ---------- narração ---------- */
  var voz = ler('voz', 'mulher'), velocidade = ler('velocidade', 1);
  var fala = window.speechSynthesis, vozes = [];
  var RE_M = /zira|aria|jenny|samantha|karen|helena|laura|sabina|paulina|dalia|elvira|hortense|julie|denise|amelie|francisca|maria|luciana|vit[oó]ria|camila|thalita|helo[ií]sa|fernanda|raquel|joana|let[ií]cia|female|feminin|brenda|giovanna|leila|yara|manuela|elza|google portugu/i;
  var RE_H = /david|mark|guy|ryan|alex|pablo|raul|jorge|alvaro|paul|henri|claude|remy|ant[oô]nio|daniel|felipe|ricardo|donato|f[aá]bio|julio|humberto|nicolau|valerio|male|masculin|macerio|cristiano/i;
  var LV = window.I18N ? I18N.voz() : 'pt';
  function carregarVozes() { if (fala) vozes = fala.getVoices().filter(function (v) { return new RegExp('^' + LV, 'i').test(v.lang); }); }
  if (fala) { carregarVozes(); fala.onvoiceschanged = carregarVozes; }
  function escolher() {
    var preferido = { pt: /pt[-_]BR/i, en: /en[-_]US/i, es: /es[-_](MX|US|419)/i, fr: /fr[-_]FR/i }[LV] || /./;
    var br = vozes.filter(function (v) { return preferido.test(v.lang); });
    var lista = br.length ? br : vozes;
    var natural = function (v) { return /natural|online|neural/i.test(v.name) ? 0 : 1; };
    var porGenero = lista.filter(function (v) { return voz === 'homem' ? RE_H.test(v.name) && !RE_M.test(v.name) : RE_M.test(v.name); })
      .sort(function (a, b) { return natural(a) - natural(b); });
    if (porGenero.length) return { v: porGenero[0], tom: 1 };
    return { v: lista[0] || null, tom: voz === 'homem' ? .7 : 1.25 };
  }
  var fila = [], aoTerminar = null, aoFrase = null, ativo = false, gen = 0;
  function frases(t) { return String(t).replace(/\s+/g, ' ').match(/[^.!?…]+[.!?…]*["”']?\s*/g) || [t]; }
  function proxima(g) {
    if (g !== gen) return;
    if (!fila.length) { ativo = false; var f = aoTerminar; aoTerminar = null; if (f) f(); return; }
    var item = fila.shift();
    var u = new SpeechSynthesisUtterance(item.t);
    var e = escolher();
    if (e.v) u.voice = e.v;
    u.lang = e.v ? e.v.lang : (window.I18N ? I18N.html() : 'pt-BR');
    u.pitch = e.tom; u.rate = velocidade;
    u.onstart = function () { if (aoFrase) aoFrase(item.i, item.k); };
    u.onend = function () { proxima(g); };
    u.onerror = function () { proxima(g); };
    fala.speak(u);
  }
  function narrar(textos, opc) {
    parar();
    if (!fala) return false;
    opc = opc || {};
    var i = 0;
    fila = [];
    textos.forEach(function (t, k) { frases(t).forEach(function (f) { if (f.trim()) fila.push({ t: f.trim(), i: i++, k: k }); }); });
    aoTerminar = opc.fim || null; aoFrase = opc.frase || null;
    ativo = true;
    proxima(gen);
    return true;
  }
  function parar() {
    gen++;
    fila = []; aoTerminar = null; aoFrase = null; ativo = false;
    if (fala) fala.cancel();
  }
  function definirVoz(v) { voz = v; guardar('voz', v); }
  function definirVelocidade(v) { velocidade = v; guardar('velocidade', v); }

  /* ---------- confete de comemoração ---------- */
  function confete(qtd) {
    if (calmo) return;
    var cores = ['#e8503a', '#ffc83a', '#3aa6dd', '#7cc36b', '#8b5aa8', '#ffffff'];
    var box = document.createElement('div');
    box.className = 'confete';
    box.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < (qtd || 60); i++) {
      var c = document.createElement('i');
      c.style.left = (Math.random() * 100) + '%';
      c.style.background = cores[i % cores.length];
      c.style.animationDelay = (Math.random() * .5) + 's';
      c.style.animationDuration = (1.6 + Math.random() * 1.4) + 's';
      c.style.setProperty('--gira', (Math.random() * 720 - 360) + 'deg');
      c.style.setProperty('--lado', (Math.random() * 160 - 80) + 'px');
      if (i % 3 === 0) c.style.borderRadius = '50%';
      box.appendChild(c);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 3400);
  }

  /* ---------- idade escolhida: 'pequenos' (3 a 6), 'criancas' (7 a 11) ou 'todos' (12 anos ou mais) ---------- */
  var IDADES = [['pequenos', 'Pequenos', '3 a 6 anos'], ['criancas', 'Crianças', '7 a 11 anos'], ['todos', 'Jovens e adultos', '12 anos ou mais']];
  function idade() { return ler('idade', ''); }
  function definirIdade(v) { guardar('idade', v); try { window.dispatchEvent(new CustomEvent('idade', { detail: v })); } catch (e) { } }
  /* botões de escolha da idade, para colocar em qualquer página */
  function chipsIdade() {
    var a = idade();
    return IDADES.map(function (x) { return '<button class="chip idade-chip" type="button" data-idade="' + x[0] + '" aria-pressed="' + (x[0] === a) + '"><b>' + x[1] + '</b><small>' + x[2] + '</small></button>'; }).join('');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-idade]');
    if (!b) return;
    definirIdade(b.dataset.idade);
    document.querySelectorAll('[data-idade]').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.idade === b.dataset.idade); });
  });

  return {
    idade: idade, definirIdade: definirIdade, chipsIdade: chipsIdade, IDADES: IDADES,
    confete: confete,
    som: SOM, faiscas: faiscas,
    narrar: narrar, parar: parar, frases: frases,
    falando: function () { return ativo; },
    temVoz: function () { return !!fala; },
    voz: function () { return voz; }, definirVoz: definirVoz,
    velocidade: function () { return velocidade; }, definirVelocidade: definirVelocidade,
    calmo: function () { return calmo; }, definirCalmo: function (v) { guardar('calmo', !!v); calmo = !!v || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); document.documentElement.classList.toggle('calmo', calmo); },
    sons: function () { return sonsLigados; }, definirSons: function (v) { sonsLigados = v; guardar('sons', v); }
  };
})();
