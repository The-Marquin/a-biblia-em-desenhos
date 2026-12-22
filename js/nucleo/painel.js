/* Núcleo: telas comuns dos jogos novos, para não repetir em cada jogo.
   Painel.escolha (pergunta com opções), Painel.montar (tocar as peças na ordem), Painel.conversa
   (alguém fala), Painel.final (estrelas, referência bíblica, jogar de novo). Cada uma desenha dentro
   de um elemento e devolve uma promessa, para o jogo seguir com await. */
var Painel = (function () {
  var T = BD.T, esc = BD.esc;
  var VOZ = window.Interacao;
  function som(n) { try { if (VOZ && VOZ.som[n]) VOZ.som[n](); } catch (e) { } }
  var ESTRELA = function (on) { return '<svg viewBox="0 0 40 40" class="' + (on ? 'on' : '') + '" aria-hidden="true"><path d="M20 3l5 11 12 1.4-9 8 2.6 12L20 29.5 9.4 35.4 12 23.4l-9-8L15 14z" fill="' + (on ? '#ffc83a' : '#d9d2c2') + '" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/></svg>'; };
  function estrelas(n) { return '<div class="estrelas" role="img" aria-label="' + esc(T('{n} de 3 estrelas', { n: n })) + '">' + [0, 1, 2].map(function (i) { return ESTRELA(i < n); }).join('') + '</div>'; }
  function arte(svg, rotulo) { return svg ? '<div class="jg-arte">' + (svg.indexOf('<svg') === 0 ? svg : D.cena(svg, esc(rotulo || ''))) + '</div>' : ''; }
  function sub(o) { return o.sub ? '<p class="jg-sub">' + esc(o.sub) + '</p>' : ''; }
  function foco(el) { var b = el.querySelector('button:not([disabled])'); if (b) b.focus({ preventScroll: true }); }
  /* tela nova: se o começo dela ficou acima da parte visível (no celular, depois de um "Continuar" lá embaixo),
     volta para o começo, logo abaixo do cabeçalho fixo */
  function subir(el) {
    var t = document.querySelector('.topo'), base = t ? Math.max(0, t.getBoundingClientRect().bottom) : 0, y = el.getBoundingClientRect().top;
    if (y < base) window.scrollBy({ top: y - base - 12, behavior: 'instant' });
  }
  function ouvir(el, textos) {
    var b = el.querySelector('.jg-ouvir');
    if (b && VOZ) b.onclick = function () { VOZ.narrar(textos); };
  }
  var BT_OUVIR = function () { return '<button class="btn clara mini jg-ouvir" type="button">🔊 ' + esc(T('Ouvir')) + '</button>'; };

  /* alguém fala; o jogo segue quando a pessoa toca em "Continuar" */
  function conversa(el, o) {
    return new Promise(function (ok) {
      el.innerHTML = '<div class="painel-jogo jg-conversa">' + arte(o.arte, o.quem) + '<div class="corpo">' + sub(o) +
        (o.titulo ? '<h3>' + esc(o.titulo) + '</h3>' : '') +
        '<p class="jg-fala">' + (o.quem ? '<b>' + esc(o.quem) + ':</b> ' : '') + esc(o.fala) + '</p>' +
        (o.ref ? '<p class="jg-ref">' + Jogos.biblia(o.ref) + '</p>' : '') +
        '<div class="btns"><button class="btn sol" type="button" data-ok>' + esc(o.botao || T('Continuar')) + '</button>' + BT_OUVIR() + '</div></div></div>';
      ouvir(el, [(o.quem ? o.quem + '. ' : '') + o.fala]);
      el.querySelector('[data-ok]').onclick = function () { if (VOZ) VOZ.parar(); ok(); };
      foco(el); subir(el); som('pessoa');
    });
  }

  /* pergunta com opções. o.opcoes: textos ou { t, svg }; o.certa: índice da certa.
     Resolve com o número de erros antes de acertar. */
  function escolha(el, o) {
    return new Promise(function (ok) {
      var ops = o.opcoes.map(function (x, i) { return { x: typeof x === 'string' ? { t: x } : x, i: i }; });
      if (o.embaralhar !== false) ops = BD.embaralhar(ops);
      var comArte = ops.some(function (p) { return p.x.svg; });
      var erros = 0;
      el.innerHTML = '<div class="painel-jogo jg-escolha">' + (o.topo || '') + arte(o.arte, o.pergunta) + '<div class="corpo">' + sub(o) +
        '<h3 class="jg-pergunta">' + esc(o.pergunta) + '</h3>' + (o.citacao ? '<blockquote class="jg-citacao">“' + esc(o.citacao) + '”</blockquote>' : '') + (o.texto ? '<p>' + esc(o.texto) + '</p>' : '') +
        '<div class="jg-ops' + (comArte ? ' com-arte' : '') + '">' + ops.map(function (p) {
          return '<button class="btn clara jg-op" type="button" data-i="' + p.i + '">' + (p.x.svg ? '<svg viewBox="0 0 320 200" aria-hidden="true">' + p.x.svg + '</svg>' : '') + '<span>' + esc(p.x.t) + '</span></button>';
        }).join('') + '</div><div class="jg-explica" aria-live="polite"></div>' +
        (o.ouvir !== false ? '<div class="btns jg-acoes">' + BT_OUVIR() + '</div>' : '') + '</div></div>';
      ouvir(el, [o.pergunta].concat(o.citacao ? [o.citacao] : [], ops.map(function (p) { return p.x.t; })));
      var caixa = el.querySelector('.jg-ops');
      caixa.addEventListener('click', function (e) {
        var b = e.target.closest('[data-i]'); if (!b || b.disabled) return;
        if (+b.dataset.i === o.certa) {
          som('acerto'); b.classList.add('certo');
          caixa.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
          var ex = el.querySelector('.jg-explica');
          ex.innerHTML = '<div class="explica"><b>' + esc(erros ? T('Isso mesmo!') : T('Acertou!')) + '</b>' + (o.explica ? '<p>' + esc(o.explica) + '</p>' : '') +
            '<div class="btns">' + (o.ref ? Jogos.biblia(o.ref) : '') + '<button class="btn sol" type="button" data-seguir>' + esc(o.seguir || T('Continuar')) + '</button></div></div>';
          var s = ex.querySelector('[data-seguir]');
          s.onclick = function () { if (VOZ) VOZ.parar(); ok(erros); };
          s.focus({ preventScroll: true });
          if (o.aoAcertar) o.aoAcertar(erros);
        } else {
          erros++; som('erro'); b.disabled = true; b.classList.add('errado');
          if (o.aoErrar) o.aoErrar(erros);
        }
      });
      foco(el); subir(el);
    });
  }

  /* tocar as peças na ordem. o.partes na ordem certa (texto ou { t, svg }). Resolve com os erros. */
  function montar(el, o) {
    return new Promise(function (ok) {
      var partes = o.partes.map(function (x) { return typeof x === 'string' ? { t: x } : x; });
      var pos = 0, erros = 0;
      el.innerHTML = '<div class="painel-jogo jg-montar">' + arte(o.arte, o.titulo) + '<div class="corpo">' + sub(o) + '<h3>' + esc(o.titulo) + '</h3>' +
        (o.texto ? '<p>' + esc(o.texto) + '</p>' : '') + '<ol class="jg-resp"></ol>' +
        '<div class="jg-pecas">' + BD.embaralhar(partes.map(function (p, i) { return [p, i]; })).map(function (a) {
          return '<button class="chip jg-peca" type="button" data-i="' + a[1] + '">' + (a[0].svg ? '<svg viewBox="0 0 320 200" aria-hidden="true">' + a[0].svg + '</svg>' : '') + '<span>' + esc(a[0].t) + '</span></button>';
        }).join('') + '</div></div></div>';
      var resp = el.querySelector('.jg-resp');
      function desenha() {
        resp.innerHTML = partes.slice(0, pos).map(function (p) { return '<li class="ok">' + esc(p.t) + '</li>'; }).join('') + (pos < partes.length ? '<li class="vaga">?</li>' : '');
      }
      desenha(); subir(el);
      el.querySelector('.jg-pecas').addEventListener('click', function (e) {
        var b = e.target.closest('[data-i]'); if (!b) return;
        var i = +b.dataset.i;
        if (i === pos || partes[i].t === partes[pos].t) {
          b.remove(); pos++; som('toque'); desenha();
          if (pos === partes.length) { som('acerto'); setTimeout(function () { ok(erros); }, 500); }
        } else { erros++; som('erro'); b.classList.add('errado'); setTimeout(function () { b.classList.remove('errado'); }, 500); }
      });
      foco(el);
    });
  }

  /* ligar os pares: toque num item da esquerda e depois no par dele à direita (ou o contrário).
     o.pares: [[esquerda, direita, explicação?, referência?, título da explicação? (sem ele, a esquerda)]]. Resolve com os erros quando a pessoa toca em Continuar. */
  var CORES_PAR = ['#bfe3f7', '#ffe1a8', '#cdeccd', '#f6cde0', '#ded4f5', '#ffd6c2'];
  function ligar(el, o) {
    return new Promise(function (ok) {
      var n = o.pares.length, erros = 0, feitos = 0, sel = null;
      var esq = BD.embaralhar(o.pares.map(function (p, i) { return i; })), dir = BD.embaralhar(esq.slice());
      var bt = function (lado, i) { return '<button type="button" class="par-bt' + (lado === 'd' ? ' dir' : '') + '" data-' + lado + '="' + i + '">' + esc(o.pares[i][lado === 'e' ? 0 : 1]) + '</button>'; };
      el.innerHTML = '<div class="painel-jogo jg-ligar">' + (o.topo || '') + arte(o.arte, o.titulo) + '<div class="corpo">' + sub(o) +
        (o.titulo ? '<h3>' + esc(o.titulo) + '</h3>' : '') + (o.texto ? '<p>' + esc(o.texto) + '</p>' : '') +
        '<div class="pares"><div class="pares-col">' + esq.map(function (i) { return bt('e', i); }).join('') + '</div>' +
        '<div class="pares-meio" aria-hidden="true">' + esq.map(function () { return '<span>→</span>'; }).join('') + '</div>' +
        '<div class="pares-col">' + dir.map(function (i) { return bt('d', i); }).join('') + '</div></div>' +
        '<div class="jg-explica" aria-live="polite"></div></div></div>';
      var caixa = el.querySelector('.pares'), ex = el.querySelector('.jg-explica');
      subir(el);
      caixa.addEventListener('click', function (e) {
        var b = e.target.closest('.par-bt'); if (!b || b.disabled) return;
        var lado = b.dataset.e !== undefined ? 'e' : 'd', i = +(b.dataset.e !== undefined ? b.dataset.e : b.dataset.d);
        if (!sel || sel.lado === lado) {
          caixa.querySelectorAll('.par-bt.sel').forEach(function (x) { x.classList.remove('sel'); });
          sel = { lado: lado, i: i, b: b }; b.classList.add('sel'); som('toque'); return;
        }
        if (sel.i === i) {
          var cor = CORES_PAR[feitos % CORES_PAR.length]; feitos++;
          [sel.b, b].forEach(function (x) { x.classList.remove('sel'); x.classList.add('feito'); x.disabled = true; x.style.setProperty('--cor', cor); });
          som('acerto'); sel = null;
          var p = o.pares[i];
          ex.innerHTML = '<div class="explica"><b>' + esc(p[4] || p[0]) + '</b>' + (p[2] ? '<p>' + esc(p[2]) + '</p>' : '') +
            '<div class="btns">' + (p[3] ? Jogos.biblia(p[3]) : '') + (feitos === n ? '<button class="btn sol" type="button" data-seguir>' + esc(o.seguir || T('Continuar')) + '</button>' : '') + '</div></div>';
          if (feitos === n) { var s = ex.querySelector('[data-seguir]'); s.onclick = function () { if (VOZ) VOZ.parar(); ok(erros); }; s.focus({ preventScroll: true }); ex.scrollIntoView({ block: 'nearest', behavior: document.documentElement.classList.contains('calmo') ? 'auto' : 'smooth' }); }
        } else {
          erros++; som('erro'); var a = sel.b; sel = null;
          [a, b].forEach(function (x) { x.classList.remove('sel'); x.classList.add('errado'); setTimeout(function () { x.classList.remove('errado'); }, 500); });
        }
      });
      foco(el);
    });
  }

  /* tela final padrão: estrelas, mensagem, referência bíblica, jogar de novo */
  function final(el, o) {
    var n = Math.max(0, Math.min(3, o.estrelas | 0));
    /* a cena da página inicial que conta esta história */
    var hist = window.JOGO_DA_HISTORIA && window.PARTES && o.id ? JOGO_DA_HISTORIA.cena(o.id) : null;
    el.innerHTML = '<div class="painel-jogo jg-final">' + arte(o.arte, o.titulo) + '<div class="corpo final">' + estrelas(n) +
      '<h3 class="grande">' + esc(o.titulo || T(n === 3 ? 'Incrível! Você foi muito bem!' : n === 2 ? 'Muito bem! Continue aprendendo.' : 'Bom começo! Tente de novo.')) + '</h3>' +
      (o.pontos != null ? '<p class="jg-pontos">' + esc(T('{n} pontos', { n: o.pontos })) + '</p>' : '') +
      (o.texto ? '<p>' + esc(o.texto) + '</p>' : '') +
      (o.verso ? '<blockquote class="jg-verso">“' + esc(o.verso) + '”' + (o.ref ? ' <cite>' + esc(window.I18N && I18N.ref ? I18N.ref(o.ref) : o.ref) + '</cite>' : '') + '</blockquote>' : '') +
      '<div class="btns" style="justify-content:center">' + (o.ref ? Jogos.biblia(o.ref) : '') +
      '<button class="btn sol" type="button" data-de-novo>' + esc(T('Jogar de novo')) + '</button>' +
      (hist ? '<a class="btn azul" href="./#cena-' + hist.n + '"><span aria-hidden="true">📖</span> ' + esc(T('Ler a história')) + '</a>' : '') +
      '<a class="btn clara" href="#">' + esc(T('Todas as atividades')) + '</a></div></div></div>';
    el.querySelector('[data-de-novo]').onclick = function () { if (o.deNovo) o.deNovo(); };
    subir(el);
    if (window.Progresso) Progresso.concluir(o.id || null, { estrelas: n });
    som('vitoria');
    if (n >= 2 && VOZ) VOZ.confete(90);
    foco(el);
  }

  /* placar simples no topo do jogo */
  function placar(itens) {
    return '<div class="contador jg-placar">' + itens.map(function (x) { return '<span>' + esc(x[0]) + ' <b' + (x[2] ? ' id="' + x[2] + '"' : '') + '>' + esc(x[1]) + '</b></span>'; }).join('') + '</div>';
  }

  /* tocar nas peças do desenho. o.total: toques que faltam; o.desenho(n, feitos): { fundo, frente, alvos },
     com cada alvo { i, nome, area: [x, y, largura, altura], svg }. o.fim: { titulo, texto }. Não conta erros. */
  function tocar(el, o) {
    return new Promise(function (ok) {
      var feitos = [];
      function pinta() {
        var n = feitos.length, fim = n >= o.total, d = o.desenho(n, feitos), f = fim && o.fim || {};
        el.innerHTML = '<div class="painel-jogo jg-tocar"><p class="jg-sub">' + esc(o.sub || '') + ' ' + (o.ref ? Jogos.biblia(o.ref) : '') + '</p><h3>' + esc(f.titulo || o.titulo) + '</h3>' +
          '<p class="jg-fala">' + esc(f.texto || o.texto) + '</p><div class="jg-arte"><svg class="cena pt-palco" viewBox="0 0 320 200" role="group" aria-label="' + esc(o.titulo) + '">' + d.fundo +
          (fim ? '' : d.alvos.map(function (a) {
            return '<g class="pt-alvo" data-i="' + a.i + '" tabindex="0" role="button" aria-label="' + esc(a.nome) + '"><rect x="' + a.area[0] + '" y="' + a.area[1] + '" width="' + a.area[2] + '" height="' + a.area[3] + '" rx="8" fill="transparent"/>' + a.svg + '</g>';
          }).join('')) + (d.frente ? '<g pointer-events="none">' + d.frente + '</g>' : '') + '</svg></div>' +
          (fim ? '<div class="btns"><button class="btn sol" type="button" data-ok>' + esc(T('Continuar')) + '</button></div>' : '<p class="pequeno" aria-live="polite">' + esc(T('{n} de {t}', { n: n, t: o.total })) + '</p>') + '</div>';
        el.querySelectorAll('.pt-alvo').forEach(function (g) {
          function ir() { feitos.push(+g.dataset.i); som(feitos.length >= o.total ? 'brilho' : 'toque'); pinta(); }
          g.addEventListener('click', ir);
          g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(); } });
        });
        if (n) { var b = el.querySelector('[data-ok], .pt-alvo'); if (b) b.focus({ preventScroll: true }); }
        if (fim) { el.querySelector('[data-ok]').onclick = function () { ok(0); }; subir(el); }
      }
      pinta(); subir(el);
    });
  }

  return { subir: subir, tocar: tocar, conversa: conversa, escolha: escolha, montar: montar, ligar: ligar, final: final, estrelas: estrelas, placar: placar, arte: arte };
})();
