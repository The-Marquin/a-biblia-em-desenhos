/* Ferramentas do professor (página Professores, Fase 4): gerador de atividades e provas com gabarito,
   plano de aula, certificados e desafio da semana em família. Tudo é montado no aparelho e impresso
   pelo navegador. Os nomes digitados nos certificados servem só para imprimir: não são guardados nem enviados.
   Os bancos de perguntas (js/atividades-dados.js) e as histórias curtas são carregados só quando uma
   ferramenta é aberta. */
(function () {
  var T = window.I18N ? I18N.t : function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (m, n) { return v[n]; }) : s; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ref = function (r) { return window.I18N && I18N.ref ? I18N.ref(r) : r; };
  var raiz = document.getElementById('ferramentas');
  if (!raiz || !window.PARTES) return;
  var lang = window.I18N ? I18N.html() : 'pt-BR';
  var V = ((document.currentScript && document.currentScript.src.match(/[?&]v=(\w+)/)) || [])[1] || '';

  /* ---------- ajudantes ---------- */
  var aspas = function (v) { return String(v || '').replace(/^[“"«]+|[”"»]+$/g, '').trim(); };
  var rand = function (n) { return Math.floor(Math.random() * n); };
  function embaralhar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rand(i + 1), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  var sortear = function (a, n) { return embaralhar(a).slice(0, n); };
  var mod = function (a, n) { return ((a % n) + n) % n; };
  function carregar(src) {
    return new Promise(function (ok, falha) {
      if (document.querySelector('script[src^="' + src + '"]')) return ok();
      var s = document.createElement('script');
      s.src = src + (V ? '?v=' + V : '');
      s.onload = function () { ok(); }; s.onerror = falha;
      document.body.appendChild(s);
    });
  }
  var pronto = null;
  function dados() {
    if (pronto) return pronto;
    var l = window.I18N ? I18N.lingua() : 'pt';
    var fila = ['js/atividades-dados.js', 'js/historia-criancas.js'].concat(l !== 'pt' ? ['js/i18n/' + l + '-atividades.js'] : []);
    pronto = fila.reduce(function (p, f) { return p.then(function () { return carregar(f); }); }, Promise.resolve())
      .then(function () { if (window.I18N) I18N.dados(); }, function (e) { pronto = null; throw e; });
    return pronto;
  }
  function chips(id, lista, atual, multi) {
    return '<div class="pf-chips" data-g="' + id + '"' + (multi ? ' data-multi' : '') + '>' + lista.map(function (z) {
      var on = multi ? atual.indexOf(z[0]) >= 0 : atual === z[0];
      return '<button class="chip" type="button" data-v="' + esc(z[0]) + '" aria-pressed="' + on + '">' + esc(z[1]) + '</button>';
    }).join('') + '</div>';
  }
  /* liga os grupos de chips de uma ferramenta a um objeto de opções */
  function ligarChips(el, op, depois) {
    el.addEventListener('click', function (e) {
      var b = e.target.closest('.pf-chips [data-v]'); if (!b) return;
      var g = b.parentNode, id = g.dataset.g, v = b.dataset.v;
      if (typeof op[id] === 'number' || (Array.isArray(op[id]) && typeof op[id][0] === 'number')) v = +v;
      if (g.hasAttribute('data-multi')) {
        var a = op[id], k = a.indexOf(v);
        if (k >= 0) { if (a.length > 1) a.splice(k, 1); } else a.push(v);
        g.querySelectorAll('[data-v]').forEach(function (c) { c.setAttribute('aria-pressed', a.indexOf(typeof v === 'number' ? +c.dataset.v : c.dataset.v) >= 0); });
      } else {
        op[id] = v;
        g.querySelectorAll('[data-v]').forEach(function (c) { c.setAttribute('aria-pressed', c === b); });
      }
      depois(id);
    });
  }
  var grupo = function (rotulo, html) { return '<div class="pf-grupo"><p class="pf-leg">' + esc(rotulo) + '</p>' + html + '</div>'; };
  var RODAPE = '<footer class="pf-rod">' + esc(T('A Bíblia em Desenhos')) + ' · abibliaemdesenhos.com.br · ' + esc(T('livre e gratuito')) + '</footer>';

  /* imprime só o conteúdo dado (as outras partes da página ficam escondidas na impressão) */
  function imprimir(html, deitado) {
    var box = document.getElementById('pf-impressao');
    if (!box) { box = document.createElement('div'); box.id = 'pf-impressao'; document.body.appendChild(box); }
    box.innerHTML = html;
    var st = document.getElementById('pf-pagina');
    if (!st) { st = document.createElement('style'); st.id = 'pf-pagina'; document.head.appendChild(st); }
    st.textContent = '@page{size:A4 ' + (deitado ? 'landscape' : 'portrait') + ';margin:' + (deitado ? '8mm' : '12mm') + '}';
    document.documentElement.classList.add('pf-imprimindo');
    var fim = function () { document.documentElement.classList.remove('pf-imprimindo'); st.textContent = ''; window.removeEventListener('afterprint', fim); };
    window.addEventListener('afterprint', fim);
    setTimeout(function () { window.print(); }, 60);
  }
  /* a impressão das aulas de domingo (js/professores.js) não pode levar o que ficou desta ferramenta */
  document.addEventListener('click', function (e) { if (e.target.closest('[data-imprimir]')) document.documentElement.classList.remove('pf-imprimindo'); }, true);

  /* ---------- histórias (as mesmas cenas das aulas de domingo) ---------- */
  var CENAS = [];
  PARTES.forEach(function (p, k) { p.cenas.forEach(function (c) { CENAS.push({ c: c, p: p, k: k }); }); });
  var cenaDoDomingo = (function () {
    var INICIO = Date.UTC(2026, 0, 4), hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    var dom = new Date(hoje); dom.setDate(hoje.getDate() + (7 - hoje.getDay()) % 7);
    return CENA_DA_SEMANA(Math.round((Date.UTC(dom.getFullYear(), dom.getMonth(), dom.getDate()) - INICIO) / 6048e5));
  })();
  function seletorHistoria(atual) {
    return '<label class="pf-sel"><span class="sr">' + esc(T('História')) + '</span><select data-historia>' + PARTES.map(function (p) {
      return '<optgroup label="' + esc(T(p.n)) + '">' + CENAS.map(function (x, i) { return x.p === p ? '<option value="' + i + '"' + (i === atual ? ' selected' : '') + '>' + esc(x.c.t) + (i === cenaDoDomingo ? ' · ' + esc(T('Aula deste domingo')) : '') + '</option>' : ''; }).join('') + '</optgroup>';
    }).join('') + '</select></label>';
  }
  var aulaDa = function (x) { return (window.AULAS || []).filter(function (a) { return a[0] === x.k; })[0] || [x.k, '', '', [], '', '']; };

  /* =====================================================================
     1. Gerador de atividades e provas, com gabarito
     ===================================================================== */
  var PARTES_PROVA = [
    ['me', 'Múltipla escolha'], ['vf', 'Verdadeiro ou falso'], ['versiculo', 'Complete o versículo'],
    ['pares', 'Ligue os pares'], ['quem', 'Quem sou eu?'], ['caca', 'Caça-palavras']
  ];
  var opProva = { tipo: 'atividade', tema: 'tudo', partes: ['me', 'vf', 'versiculo', 'pares'], qtd: 5, gab: 'sim' };
  var folhaAtual = null;
  var LETRAS = 'abcdefgh';
  function semAcento(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase(); }

  function cacaPalavras(n) {
    var N = 12, g = [], usadas = [], marcas = {};
    for (var i = 0; i < N; i++) { g.push([]); for (var j = 0; j < N; j++) g[i].push(''); }
    var lista = embaralhar((window.PARES || []).map(function (p) { return semAcento(p[0]); }).filter(function (w) { return /^[A-Z]{3,10}$/.test(w); }));
    var dirs = [[1, 0], [0, 1], [1, 1]];
    lista.forEach(function (w) {
      if (usadas.length >= n) return;
      for (var t = 0; t < 300; t++) {
        var d = dirs[rand(3)], x = rand(N - d[0] * (w.length - 1)), y = rand(N - d[1] * (w.length - 1)), ok = true;
        for (var k = 0; k < w.length && ok; k++) { var c = g[y + d[1] * k][x + d[0] * k]; if (c && c !== w[k]) ok = false; }
        if (!ok) continue;
        for (k = 0; k < w.length; k++) { g[y + d[1] * k][x + d[0] * k] = w[k]; marcas[(x + d[0] * k) + ',' + (y + d[1] * k)] = 1; }
        usadas.push(w);
        break;
      }
    });
    var AZ = 'ABCDEFGHIJLMNOPRSTUVZ';
    for (i = 0; i < N; i++) for (j = 0; j < N; j++) if (!g[i][j]) g[i][j] = AZ[rand(AZ.length)];
    return { g: g, usadas: usadas.sort(), marcas: marcas };
  }

  function gerarFolha() {
    var q = opProva.qtd, f = { partes: [] };
    var tema = opProva.tema, quiz = (window.QUIZ || []).filter(function (x) { return tema === 'tudo' || x[6] === tema; });
    PARTES_PROVA.forEach(function (pp) {
      if (opProva.partes.indexOf(pp[0]) < 0) return;
      var id = pp[0];
      if (id === 'me') f.partes.push({ id: id, itens: sortear(quiz, q).map(function (x) { var ops = embaralhar(x[1].map(function (t, i) { return { t: t, c: i === x[2] }; })); return { p: x[0], ops: ops, r: x[4] }; }) });
      if (id === 'vf') f.partes.push({ id: id, itens: sortear(window.VF || [], q).map(function (x) { return { p: x[0], v: x[1], r: x[3] }; }) });
      if (id === 'versiculo') {
        var vs = sortear(window.VERSICULOS || [], q).map(function (v) {
          var txt = String(v[1]), k = txt.toLowerCase().indexOf(String(v[2]).toLowerCase());
          return { t: k >= 0 ? txt.slice(0, k) + '<span class="pf-lacuna"></span>' + txt.slice(k + v[2].length) : txt, txt: txt, w: v[2], r: v[0] };
        });
        f.partes.push({ id: id, itens: vs, banco: embaralhar(vs.map(function (v) { return v.w; })) });
      }
      if (id === 'pares') {
        var ps = sortear(window.PARES || [], Math.min(q, 8));
        f.partes.push({ id: id, itens: ps, direita: embaralhar(ps.map(function (p, i) { return { t: p[1], n: i + 1 }; })) });
      }
      if (id === 'quem') f.partes.push({ id: id, itens: sortear(window.QUEM_SOU || [], Math.min(q, 6)) });
      if (id === 'caca') f.partes.push({ id: id, c: cacaPalavras(Math.min(q + 3, 10)) });
    });
    folhaAtual = f;
  }

  var INSTR = {
    me: 'Marque a resposta certa.', vf: 'Escreva V para verdadeiro ou F para falso.',
    versiculo: 'Complete os versículos com as palavras do quadro.', pares: 'Escreva o número do personagem ao lado da história dele.',
    quem: 'Leia as dicas e escreva quem é o personagem.', caca: 'Encontre as palavras escondidas na horizontal, na vertical e na diagonal.'
  };
  function nomeParte(id) { return T(PARTES_PROVA.filter(function (p) { return p[0] === id; })[0][1]); }
  function tituloProva() { var i = raiz.querySelector('[data-titulo]'); return (i && i.value.trim()) || T(opProva.tipo === 'prova' ? 'Prova bíblica' : 'Atividade bíblica'); }

  function htmlFolha() {
    var f = folhaAtual, n = 0;
    var cab = '<header class="pf-cab"><h1 data-sem-traducao>' + esc(tituloProva()) + '</h1><div class="pf-campos"><span>' + esc(T('Nome')) + ': <i></i></span><span>' + esc(T('Turma')) + ': <i></i></span><span>' + esc(T('Data')) + ': <i></i></span>' +
      (opProva.tipo === 'prova' ? '<span>' + esc(T('Nota')) + ': <i></i></span>' : '') + '</div></header>';
    var corpo = f.partes.map(function (p, k) {
      var h = '<section class="pf-parte"><h2>' + (k + 1) + '. ' + esc(nomeParte(p.id)) + '</h2><p class="pf-instr">' + esc(T(INSTR[p.id])) + '</p>';
      if (p.id === 'me') h += '<ol class="pf-q">' + p.itens.map(function (x) { return '<li><p>' + esc(x.p) + '</p><ul class="pf-ops">' + x.ops.map(function (o, i) { return '<li>( ) ' + LETRAS[i] + ') ' + esc(o.t) + '</li>'; }).join('') + '</ul></li>'; }).join('') + '</ol>';
      if (p.id === 'vf') h += '<ol class="pf-q pf-vf">' + p.itens.map(function (x) { return '<li><span class="pf-caixa"></span> ' + esc(x.p) + '</li>'; }).join('') + '</ol>';
      if (p.id === 'versiculo') h += '<p class="pf-banco">' + p.banco.map(esc).join(' · ') + '</p><ol class="pf-q">' + p.itens.map(function (x) { return '<li>“' + x.t.split('<span class="pf-lacuna"></span>').map(esc).join('<span class="pf-lacuna"></span>') + '” <small>' + esc(ref(x.r)) + '</small></li>'; }).join('') + '</ol>';
      if (p.id === 'pares') h += '<div class="pf-pares"><ol>' + p.itens.map(function (x) { return '<li>' + esc(x[0]) + '</li>'; }).join('') + '</ol><ul>' + p.direita.map(function (d) { return '<li>( &nbsp; ) ' + esc(d.t) + '</li>'; }).join('') + '</ul></div>';
      if (p.id === 'quem') h += '<ol class="pf-q">' + p.itens.map(function (x) { return '<li><ul class="pf-dicas">' + x[1].slice(0, 3).map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul><p>' + esc(T('Quem sou eu?')) + ' <span class="pf-linha"></span></p></li>'; }).join('') + '</ol>';
      if (p.id === 'caca') h += gradeCaca(p.c, false) + '<p class="pf-banco">' + p.c.usadas.join(' · ') + '</p>';
      n++;
      return h + '</section>';
    }).join('');
    return '<div class="pf-folha">' + cab + corpo + RODAPE + '</div>';
  }
  function gradeCaca(c, gab) {
    return '<table class="pf-caca"><tbody>' + c.g.map(function (l, y) { return '<tr>' + l.map(function (ch, x) { return '<td' + (gab && c.marcas[x + ',' + y] ? ' class="on"' : '') + '>' + ch + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
  }
  function htmlGabarito() {
    var f = folhaAtual;
    return '<div class="pf-folha pf-gab"><header class="pf-cab"><h1 data-sem-traducao>' + esc(T('Gabarito')) + ': ' + esc(tituloProva()) + '</h1></header>' + f.partes.map(function (p, k) {
      var h = '<section class="pf-parte"><h2>' + (k + 1) + '. ' + esc(nomeParte(p.id)) + '</h2>';
      if (p.id === 'me') h += '<ol class="pf-q">' + p.itens.map(function (x) { var i = x.ops.findIndex(function (o) { return o.c; }); return '<li>' + LETRAS[i] + ') ' + esc(x.ops[i].t) + ' <small>' + esc(ref(x.r)) + '</small></li>'; }).join('') + '</ol>';
      if (p.id === 'vf') h += '<ol class="pf-q">' + p.itens.map(function (x) { return '<li><b>' + esc(T(x.v ? 'V' : 'F')) + '</b> <small>' + esc(ref(x.r)) + '</small></li>'; }).join('') + '</ol>';
      if (p.id === 'versiculo') h += '<ol class="pf-q">' + p.itens.map(function (x) { return '<li><b>' + esc(x.w) + '</b> <small>' + esc(ref(x.r)) + '</small></li>'; }).join('') + '</ol>';
      if (p.id === 'pares') h += '<ul class="pf-q">' + p.direita.map(function (d) { return '<li>(' + d.n + ') ' + esc(d.t) + '</li>'; }).join('') + '</ul>';
      if (p.id === 'quem') h += '<ol class="pf-q">' + p.itens.map(function (x) { return '<li><b>' + esc(x[0]) + '</b> <small>' + esc(ref(x[2])) + '</small></li>'; }).join('') + '</ol>';
      if (p.id === 'caca') h += gradeCaca(p.c, true);
      return h + '</section>';
    }).join('') + RODAPE + '</div>';
  }
  function telaProva(el) {
    el.innerHTML = '<p>' + esc(T('Monte uma folha de atividades ou uma prova com as perguntas do site. Cada vez que gerar, as questões mudam. O gabarito sai numa folha separada.')) + '</p>' +
      grupo(T('O que vai imprimir?'), chips('tipo', [['atividade', T('Folha de atividades')], ['prova', T('Prova')]], opProva.tipo)) +
      '<div class="pf-grupo"><label class="pf-leg" for="pf-titulo">' + esc(T('Título da folha')) + '</label><input class="pf-input" id="pf-titulo" data-titulo maxlength="80" placeholder="' + esc(T(opProva.tipo === 'prova' ? 'Prova bíblica' : 'Atividade bíblica')) + '"></div>' +
      grupo(T('Partes (toque para ligar ou desligar)'), chips('partes', PARTES_PROVA.map(function (p) { return [p[0], T(p[1])]; }), opProva.partes, true)) +
      grupo(T('Tema das perguntas de múltipla escolha'), chips('tema', [['tudo', T('Toda a Bíblia')], ['at', T('Antigo Testamento')], ['nt', T('Jesus e a igreja')], ['biblia', T('Conhecendo a Bíblia')]], opProva.tema)) +
      grupo(T('Questões em cada parte'), chips('qtd', [[3, '3'], [5, '5'], [8, '8']], opProva.qtd)) +
      grupo(T('Gabarito'), chips('gab', [['sim', T('Com gabarito')], ['nao', T('Sem gabarito')]], opProva.gab)) +
      '<div class="btns pf-acoes"><button class="btn clara" type="button" data-gerar>🔄 ' + esc(T('Sortear outras questões')) + '</button><button class="btn sol" type="button" data-imp>🖨️ ' + esc(T('Imprimir')) + '</button></div>' +
      '<p class="pf-leg">' + esc(T('Como vai ficar')) + '</p><div class="pf-previa" aria-live="polite"></div>';
    var previa = el.querySelector('.pf-previa');
    function mostrar() { previa.innerHTML = htmlFolha() + (opProva.gab === 'sim' ? htmlGabarito() : ''); }
    gerarFolha(); mostrar();
    ligarChips(el, opProva, function (id) {
      if (id === 'tipo') el.querySelector('[data-titulo]').placeholder = T(opProva.tipo === 'prova' ? 'Prova bíblica' : 'Atividade bíblica');
      if (id === 'tipo' || id === 'gab') mostrar(); else { gerarFolha(); mostrar(); }
    });
    el.querySelector('[data-titulo]').addEventListener('input', mostrar);
    el.querySelector('[data-gerar]').onclick = function () { gerarFolha(); mostrar(); };
    el.querySelector('[data-imp]').onclick = function () { imprimir(htmlFolha() + (opProva.gab === 'sim' ? htmlGabarito() : '')); };
  }

  /* =====================================================================
     2. Plano de aula
     ===================================================================== */
  var opPlano = { cena: cenaDoDomingo, idade: 'c', min: 60 };
  var JOGOS_IDADE = {
    p: [['colorir', 'Colorir'], ['memoria', 'Memória'], ['mimica', 'Mímica e desenho bíblico']],
    c: [['quiz-equipes', 'Quiz em equipes'], ['roleta', 'Roleta bíblica'], ['ordem', 'Ordem da história']],
    t: [['quiz-equipes', 'Quiz em equipes'], ['gincana', 'Gincana bíblica'], ['detetive', 'Detetive bíblico']]
  };
  var DICA_IDADE = {
    p: 'Use frases curtas, mostre os desenhos e deixe as crianças imitarem os personagens.',
    c: 'Peça para as crianças acharem o texto na Bíblia e lerem em voz alta, cada uma um pedaço.',
    t: 'Abra espaço para perguntas e peça exemplos de como a história se aplica ao dia a dia.'
  };
  var IDADES = [['p', '3 a 6 anos'], ['c', '7 a 11 anos'], ['t', '12 anos ou mais']];
  function htmlPlano() {
    var x = CENAS[opPlano.cena], c = x.c, a = aulaDa(x), D_ = opPlano.min, id = opPlano.idade;
    var hist = id === 'p' && window.HISTORIA_PEQUENOS && HISTORIA_PEQUENOS[c.t] ? HISTORIA_PEQUENOS[c.t] : c.x;
    /* primeiro o jogo da própria história, depois os que servem para a turma toda */
    var dela = JOGO_DA_HISTORIA.jogo(c), jogos = (dela ? [[dela.id, dela.nome]] : []).concat(JOGOS_IDADE[id].filter(function (j) { return !dela || j[0] !== dela.id; }));
    var passos = [
      ['Acolhida e louvor', .12, esc(T('Receba a turma com alegria e cante um louvor.')) + ' <a href="./#criancas">' + esc(T('Músicas para as crianças')) + '</a>'],
      ['Oração', .05, esc(T('Ore com a turma, agradecendo a Deus pela aula.'))],
      ['História', .25, esc(hist) + ' <a href="./#' + x.p.id + '">' + esc(T('Abrir os desenhos')) + '</a>'],
      ['Conversa', .15, '<ul>' + ['O que aconteceu nesta história?', 'Quem aparece nesta história e o que cada um fez?', 'O que ela nos ensina sobre Deus?', 'Como você pode viver isso nesta semana?'].slice(0, id === 'p' ? 2 : 4).map(function (q) { return '<li>' + esc(T(q)) + '</li>'; }).join('') + '</ul>'],
      ['Atividade', .23, esc(a[4] ? T(a[4]) : T('Peça para cada criança desenhar a parte da história de que mais gostou.'))],
      [id === 'p' ? 'Brincadeira' : 'Jogo e revisão', .15, jogos.map(function (j) { return '<a href="atividades#' + j[0] + '">' + esc(T(j[1])) + '</a>'; }).join(' · ')],
      ['Encerramento', .05, esc(T('Repitam juntos o versículo, orem e entreguem o desafio da semana em família.'))]
    ];
    var mins = passos.map(function (p) { return Math.max(2, Math.round(D_ * p[1])); }), soma = mins.reduce(function (s, m) { return s + m; }, 0);
    mins[2] += D_ - soma;
    var idade = IDADES.filter(function (i) { return i[0] === id; })[0][1];
    return '<div class="pf-folha pf-plano"><header class="pf-cab"><p class="pf-sobre">' + esc(T('Plano de aula')) + ' · ' + esc(T(idade)) + ' · ' + esc(T('{n} minutos', { n: D_ })) + '</p><h1>' + esc(c.t) + '</h1></header>' +
      '<div class="pf-plano-arte">' + D.cena(c.s, c.t) + '</div>' +
      '<dl class="pf-dl"><dt>' + esc(T('Texto bíblico')) + '</dt><dd>' + esc(c.r) + ' · ' + esc(T(x.p.n)) + '</dd>' +
      '<dt>' + esc(T('Versículo para decorar')) + '</dt><dd>“' + esc(aspas(c.v)) + '” ' + esc(c.vr) + '</dd>' +
      (a[1] ? '<dt>' + esc(T('Objetivo')) + '</dt><dd>' + esc(T(a[1])) + '</dd>' : '') +
      '<dt>' + esc(T('Materiais')) + '</dt><dd>' + esc(T('Bíblia; os desenhos da história no projetor, na TV ou impressos; papel, lápis de cor e o material da atividade; uma folha do desafio em família para cada criança.')) + '</dd>' +
      '<dt>' + esc(T('Dica para esta idade')) + '</dt><dd>' + esc(T(DICA_IDADE[id])) + '</dd></dl>' +
      '<h2>' + esc(T('Roteiro')) + '</h2><ol class="pf-roteiro">' + passos.map(function (p, i) { return '<li><b>' + esc(T(p[0])) + '</b> <span class="pf-min">' + esc(T('{n} min', { n: mins[i] })) + '</span><div>' + p[2] + '</div></li>'; }).join('') + '</ol>' +
      (a[5] ? '<p><b>' + esc(T('Para levar para casa')) + ':</b> ' + esc(T(a[5])) + '</p>' : '') +
      '<p class="pf-anot"><b>' + esc(T('Anotações')) + ':</b></p><div class="pf-linhas-anot"><i></i><i></i><i></i></div>' + RODAPE + '</div>';
  }
  function telaPlano(el) {
    el.innerHTML = '<p>' + esc(T('Escolha a história, a idade da turma e o tempo da aula. O plano já vem com o roteiro, as perguntas, a atividade e o jogo.')) + '</p>' +
      grupo(T('História'), seletorHistoria(opPlano.cena)) +
      grupo(T('Idade da turma'), chips('idade', IDADES.map(function (i) { return [i[0], T(i[1])]; }), opPlano.idade)) +
      grupo(T('Tempo da aula'), chips('min', [[30, '30 min'], [45, '45 min'], [60, '60 min'], [90, '90 min']], opPlano.min)) +
      '<div class="btns pf-acoes"><button class="btn sol" type="button" data-imp>🖨️ ' + esc(T('Imprimir o plano')) + '</button></div>' +
      '<p class="pf-leg">' + esc(T('Como vai ficar')) + '</p><div class="pf-previa"></div>';
    var previa = el.querySelector('.pf-previa');
    function mostrar() { previa.innerHTML = htmlPlano(); }
    mostrar();
    ligarChips(el, opPlano, mostrar);
    el.querySelector('[data-historia]').onchange = function () { opPlano.cena = +this.value; opDesafio.cena = opPlano.cena; mostrar(); };
    el.querySelector('[data-imp]').onclick = function () { imprimir(htmlPlano()); };
  }

  /* =====================================================================
     3. Certificados (os nomes não são guardados)
     ===================================================================== */
  var MOTIVOS = [
    ['participou', 'Participação', 'participou com alegria das aulas da Escola Bíblica.'],
    ['trimestre', 'Fim do trimestre', 'concluiu com dedicação as aulas deste trimestre.'],
    ['leitura', 'Leitura da Bíblia', 'leu a Bíblia com fidelidade e alegria.'],
    ['versiculos', 'Versículos decorados', 'guardou no coração versículos da Palavra de Deus.'],
    ['gincana', 'Gincana', 'fez parte da equipe campeã da gincana bíblica.'],
    ['outro', 'Outro motivo', '']
  ];
  var VERSOS_CERT = ['Salmos 119:105', 'Josué 1:9', 'Filipenses 4:13', 'Provérbios 3:5', 'Salmos 23:1', 'Mateus 19:14'];
  var opCert = { motivo: 'participou', verso: 'Salmos 119:105' };
  function campo(el, sel) { var i = el.querySelector(sel); return i ? i.value.trim() : ''; }
  function htmlCert(nome, el) {
    var m = MOTIVOS.filter(function (x) { return x[0] === opCert.motivo; })[0];
    var motivo = m[0] === 'outro' ? campo(el, '[data-c-motivo]') : T(m[2]);
    var v = (window.VERSICULOS || []).filter(function (x) { return x[0] === ref(opCert.verso) || x[0] === opCert.verso; })[0];
    var data = campo(el, '[data-c-data]'), dia = '';
    if (data) { var p = data.split('-'); dia = new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' }); }
    var igreja = campo(el, '[data-c-igreja]'), prof = campo(el, '[data-c-prof]');
    var orn = '<svg class="pf-cert-orn" viewBox="0 0 160 70" aria-hidden="true"><path d="M20 22 Q50 12 80 22 Q110 12 140 22 V60 Q110 50 80 60 Q50 50 20 60Z" fill="#fff8e4" stroke="#8a6a1c" stroke-width="3" stroke-linejoin="round"/><path d="M80 22 V60" stroke="#8a6a1c" stroke-width="3"/><path d="M36 30 H68 M36 38 H66 M36 46 H64 M92 30 H124 M94 38 H124 M96 46 H124" stroke="#d8c08a" stroke-width="2.5" stroke-linecap="round"/>' +
      D.estrela(10, 14, 7, '#ffc83a') + D.estrela(150, 14, 7, '#ffc83a') + '</svg>';
    return '<div class="pf-cert"><div class="pf-cert-in">' + orn + (igreja ? '<p class="pf-cert-igreja" data-sem-traducao>' + esc(igreja) + '</p>' : '') +
      '<h1>' + esc(T('Certificado')) + '</h1><p>' + esc(T('Certificamos que')) + '</p><p class="pf-cert-nome" data-sem-traducao>' + esc(nome || '________________________') + '</p>' +
      '<p class="pf-cert-motivo" data-sem-traducao>' + esc(motivo) + '</p>' +
      (v ? '<blockquote>“' + esc(v[1]) + '” <cite>' + esc(v[0]) + '</cite></blockquote>' : '') +
      '<div class="pf-cert-ass"><span>' + esc(dia) + '</span><span class="pf-ass" data-sem-traducao><i></i>' + esc(prof || T('Professor ou professora')) + '</span></div></div></div>';
  }
  function telaCert(el) {
    var hoje = new Date(), iso = hoje.getFullYear() + '-' + ('0' + (hoje.getMonth() + 1)).slice(-2) + '-' + ('0' + hoje.getDate()).slice(-2);
    var versos = VERSOS_CERT.filter(function (r) { return (window.VERSICULOS || []).some(function (x) { return x[0] === ref(r) || x[0] === r; }); });
    el.innerHTML = '<p>' + esc(T('Escreva um nome por linha: sai um certificado por página, deitado. Os nomes servem só para imprimir: não ficam guardados no aparelho e não são enviados para lugar nenhum.')) + '</p>' +
      '<div class="pf-grupo"><label class="pf-leg" for="pf-nomes">' + esc(T('Nomes (um por linha, até 60)')) + '</label><textarea class="pf-input" id="pf-nomes" data-c-nomes rows="4" autocomplete="off" spellcheck="false"></textarea></div>' +
      grupo(T('Motivo'), chips('motivo', MOTIVOS.map(function (m) { return [m[0], T(m[1])]; }), opCert.motivo)) +
      '<div class="pf-grupo" data-outro hidden><label class="pf-leg" for="pf-motivo">' + esc(T('Escreva o motivo')) + '</label><input class="pf-input" id="pf-motivo" data-c-motivo maxlength="120" placeholder="' + esc(T('por exemplo: ajudou a turma com alegria.')) + '"></div>' +
      grupo(T('Versículo'), chips('verso', versos.map(function (r) { return [r, ref(r)]; }), opCert.verso)) +
      '<div class="pf-duas"><div class="pf-grupo"><label class="pf-leg" for="pf-igreja">' + esc(T('Igreja ou turma (opcional)')) + '</label><input class="pf-input" id="pf-igreja" data-c-igreja maxlength="80"></div>' +
      '<div class="pf-grupo"><label class="pf-leg" for="pf-prof">' + esc(T('Quem assina (opcional)')) + '</label><input class="pf-input" id="pf-prof" data-c-prof maxlength="60"></div>' +
      '<div class="pf-grupo"><label class="pf-leg" for="pf-data">' + esc(T('Data')) + '</label><input class="pf-input" type="date" id="pf-data" data-c-data value="' + iso + '"></div></div>' +
      '<div class="btns pf-acoes"><button class="btn sol" type="button" data-imp>🖨️ ' + esc(T('Imprimir os certificados')) + '</button><span class="pf-conta" aria-live="polite"></span></div>' +
      '<p class="pf-leg">' + esc(T('Como vai ficar')) + '</p><div class="pf-previa pf-previa-cert"></div>';
    var previa = el.querySelector('.pf-previa');
    var nomes = function () { return el.querySelector('[data-c-nomes]').value.split('\n').map(function (s) { return s.trim().slice(0, 60); }).filter(Boolean).slice(0, 60); };
    function mostrar() {
      el.querySelector('[data-outro]').hidden = opCert.motivo !== 'outro';
      var ns = nomes();
      previa.innerHTML = htmlCert(ns[0] || '', el);
      el.querySelector('.pf-conta').textContent = ns.length ? T(ns.length === 1 ? '1 certificado' : '{n} certificados', { n: ns.length }) : '';
    }
    mostrar();
    ligarChips(el, opCert, mostrar);
    el.addEventListener('input', mostrar);
    el.querySelector('[data-imp]').onclick = function () {
      var ns = nomes();
      if (!ns.length) { el.querySelector('[data-c-nomes]').focus(); el.querySelector('.pf-conta').textContent = T('Escreva pelo menos um nome.'); return; }
      imprimir(ns.map(function (n) { return htmlCert(n, el); }).join(''), true);
    };
  }

  /* =====================================================================
     4. Desafio da semana em família
     ===================================================================== */
  var opDesafio = { cena: cenaDoDomingo };
  function diasDaSemana() { var r = []; for (var i = 0; i < 7; i++) r.push(new Date(2026, 0, 4 + i).toLocaleDateString(lang, { weekday: 'long' })); return r.map(function (d) { return d.charAt(0).toUpperCase() + d.slice(1); }); }
  function tarefas() {
    var x = CENAS[opDesafio.cena], c = x.c, a = aulaDa(x);
    return [
      T('Conte em casa a história que você ouviu na escola bíblica: {t}.', { t: c.t }),
      T('Leiam juntos {r} na Bíblia.', { r: c.r }),
      T('Falem o versículo da semana três vezes, sem olhar.'),
      T('Conversem: o que esta história nos ensina sobre Deus?'),
      a[5] ? T(a[5]) : T('Façam juntos uma gentileza para alguém da família ou para um vizinho.'),
      T('Façam juntos uma gentileza para alguém da família ou para um vizinho.'),
      T('Orem juntos agradecendo a Deus pela semana e cantem um louvor.')
    ];
  }
  function htmlDesafio() {
    var x = CENAS[opDesafio.cena], c = x.c, dias = diasDaSemana(), tf = tarefas();
    if (tf[4] === tf[5]) tf[5] = T('Desenhem juntos a parte da história de que mais gostaram.');
    return '<div class="pf-folha pf-desafio"><header class="pf-cab"><p class="pf-sobre">' + esc(T('Desafio da semana em família')) + '</p><h1>' + esc(c.t) + '</h1></header>' +
      '<div class="pf-plano-arte">' + D.cena(c.s, c.t) + '</div>' +
      '<p class="pf-verso">' + esc(T('Versículo da semana')) + ': “' + esc(aspas(c.v)) + '” <b>' + esc(c.vr) + '</b></p>' +
      '<ol class="pf-dias">' + dias.map(function (d, i) { return '<li><span class="pf-caixa"></span><b>' + esc(d) + '</b><span>' + esc(tf[i]) + '</span></li>'; }).join('') + '</ol>' +
      '<p class="pf-ass-fam">' + esc(T('Assinatura de um responsável')) + ': <i></i></p><p class="pf-traga">' + esc(T('Traga esta folha no próximo domingo!')) + '</p>' + RODAPE + '</div>';
  }
  function textoWhats() {
    var x = CENAS[opDesafio.cena], c = x.c, dias = diasDaSemana(), tf = tarefas();
    if (tf[4] === tf[5]) tf[5] = T('Desenhem juntos a parte da história de que mais gostaram.');
    return T('Desafio da semana em família') + ': ' + c.t + '\n' + T('Versículo da semana') + ': "' + aspas(c.v) + '" ' + c.vr + '\n\n' +
      dias.map(function (d, i) { return '☐ ' + d + ': ' + tf[i]; }).join('\n') + '\n\nhttps://abibliaemdesenhos.com.br';
  }
  function telaDesafio(el) {
    el.innerHTML = '<p>' + esc(T('Uma folha para a família fazer durante a semana, com uma tarefa por dia sobre a história da aula. Imprima uma para cada criança ou mande pelo WhatsApp para os pais.')) + '</p>' +
      grupo(T('História'), seletorHistoria(opDesafio.cena)) +
      '<div class="btns pf-acoes"><button class="btn sol" type="button" data-imp>🖨️ ' + esc(T('Imprimir a folha')) + '</button><button class="btn whats" type="button" data-whats="">' + esc(T('Mandar no WhatsApp')) + '</button></div>' +
      '<p class="pf-leg">' + esc(T('Como vai ficar')) + '</p><div class="pf-previa"></div>';
    var previa = el.querySelector('.pf-previa'), w = el.querySelector('[data-whats]');
    function mostrar() { previa.innerHTML = htmlDesafio(); w.dataset.whats = textoWhats(); }
    mostrar();
    el.querySelector('[data-historia]').onchange = function () { opDesafio.cena = +this.value; opPlano.cena = opDesafio.cena; mostrar(); };
    el.querySelector('[data-imp]').onclick = function () { imprimir(htmlDesafio()); };
  }

  /* ---------- abas ---------- */
  var ABAS = [
    ['provas', '📝', 'Atividades e provas', telaProva],
    ['plano', '📋', 'Plano de aula', telaPlano],
    ['certificados', '🏅', 'Certificados', telaCert],
    ['familia', '🏠', 'Desafio em família', telaDesafio]
  ];
  raiz.innerHTML = '<h2>' + esc(T('Ferramentas para o professor')) + '</h2><p>' + esc(T('Monte folhas de atividades e provas com gabarito, planos de aula, certificados e o desafio da semana para as famílias. Tudo pronto para imprimir.')) + '</p>' +
    '<div class="pf-abas" role="tablist">' + ABAS.map(function (a, i) {
      return '<button class="chip" type="button" role="tab" id="pf-aba-' + a[0] + '" aria-controls="pf-painel" aria-selected="false" data-aba="' + i + '">' + a[1] + ' ' + esc(T(a[2])) + '</button>';
    }).join('') + '</div><div class="cartao pf-painel" id="pf-painel" role="tabpanel" hidden></div>';
  var painel = raiz.querySelector('#pf-painel');
  function abrir(i) {
    raiz.querySelectorAll('[data-aba]').forEach(function (b) { var on = +b.dataset.aba === i; b.setAttribute('aria-selected', on); b.setAttribute('aria-pressed', on); });
    painel.hidden = false;
    painel.setAttribute('aria-labelledby', 'pf-aba-' + ABAS[i][0]);
    var nova = painel.cloneNode(false); painel.parentNode.replaceChild(nova, painel); painel = nova;
    painel.innerHTML = '<p role="status">' + esc(T('Carregando...')) + '</p>';
    dados().then(function () { ABAS[i][3](painel); }, function () {
      painel.innerHTML = '<p>' + esc(T('Não deu para abrir esta atividade. Confira a internet e tente de novo.')) + '</p>';
    });
  }
  raiz.addEventListener('click', function (e) { var b = e.target.closest('[data-aba]'); if (b) abrir(+b.dataset.aba); });
  /* professores#ferramenta-plano (etc.) abre direto a ferramenta */
  var alvo = location.hash.match(/^#ferramenta-(\w+)/);
  if (alvo) ABAS.forEach(function (a, i) { if (a[0] === alvo[1]) { abrir(i); setTimeout(function () { raiz.scrollIntoView(); }, 150); } });
})();
