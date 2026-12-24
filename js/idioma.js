/* Idiomas do site: escolha ao entrar (idioma e país, com bandeira), tradução dos textos e botões do topo (buscar e idioma).
   O português é o texto original. Cada outro idioma tem um arquivo em js/i18n/ com:
   textos (frase em português → tradução), padroes (frases com números), e os dados traduzidos
   (histórias, livros, versículos). Este arquivo carrega antes de todos os outros. */
var I18N = (function () {
  var V = '116';
  /* endereço sem .html (o GitHub Pages serve /atividades como atividades.html) */
  if (/^https?:$/.test(location.protocol) && /\.html$/.test(location.pathname) && history.replaceState) {
    history.replaceState(null, '', location.pathname.replace(/index\.html$/, '').replace(/\.html$/, '') + location.search + location.hash);
  }
  /* idiomas já traduzidos (os outros aparecem só quando o arquivo de tradução estiver pronto) */
  var PRONTAS = ['pt', 'en', 'es', 'fr'];
  var LINGUAS = {
    pt: { nome: 'Português', html: 'pt-BR', voz: 'pt', paises: [['BR', 'Brasil'], ['PT', 'Portugal'], ['AO', 'Angola']] },
    en: { nome: 'English', html: 'en', voz: 'en', paises: [['US', 'United States'], ['GB', 'United Kingdom'], ['NG', 'Nigeria']] },
    es: { nome: 'Español', html: 'es', voz: 'es', paises: [['MX', 'México'], ['ES', 'España'], ['AR', 'Argentina'], ['CO', 'Colombia']] },
    fr: { nome: 'Français', html: 'fr', voz: 'fr', paises: [['FR', 'France'], ['CI', "Côte d'Ivoire"], ['HT', 'Haïti'], ['BE', 'Belgique']] }
  };
  /* bandeiras simples, desenhadas em SVG (os emojis de bandeira não aparecem no Windows) */
  var B = {
    BR: '<rect width="30" height="20" fill="#229e45"/><path d="M15 2.5 27 10 15 17.5 3 10z" fill="#f8d12e"/><circle cx="15" cy="10" r="4.6" fill="#2b49a3"/><path d="M10.6 9.2c3-.8 6.2-.4 8.8 1.2" stroke="#fff" stroke-width=".9" fill="none"/>',
    PT: '<rect width="30" height="20" fill="#e42518"/><rect width="12" height="20" fill="#046a38"/><circle cx="12" cy="10" r="3.6" fill="#f7d116"/><circle cx="12" cy="10" r="2.2" fill="#e42518"/>',
    AO: '<rect width="30" height="10" fill="#cc092f"/><rect y="10" width="30" height="10" fill="#111"/><path d="M12 13.5a4.5 4.5 0 1 1 6.2-4.2" stroke="#f9d616" stroke-width="1.4" fill="none"/><path d="M12.5 7.5l5 5" stroke="#f9d616" stroke-width="1.4"/>',
    US: '<rect width="30" height="20" fill="#fff"/><path d="M0 1.5h30M0 4.6h30M0 7.7h30M0 10.8h30M0 13.9h30M0 17h30" stroke="#b22234" stroke-width="1.55"/><rect width="13" height="10.8" fill="#3c3b6e"/><g fill="#fff"><circle cx="2.5" cy="2.2" r=".6"/><circle cx="6.5" cy="2.2" r=".6"/><circle cx="10.5" cy="2.2" r=".6"/><circle cx="4.5" cy="4.6" r=".6"/><circle cx="8.5" cy="4.6" r=".6"/><circle cx="2.5" cy="7" r=".6"/><circle cx="6.5" cy="7" r=".6"/><circle cx="10.5" cy="7" r=".6"/><circle cx="4.5" cy="9.2" r=".6"/><circle cx="8.5" cy="9.2" r=".6"/></g>',
    GB: '<rect width="30" height="20" fill="#012169"/><path d="M0 0 30 20M30 0 0 20" stroke="#fff" stroke-width="4"/><path d="M0 0 30 20M30 0 0 20" stroke="#c8102e" stroke-width="1.5"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/><path d="M15 0v20M0 10h30" stroke="#c8102e" stroke-width="3.4"/>',
    NG: '<rect width="30" height="20" fill="#fff"/><rect width="10" height="20" fill="#008751"/><rect x="20" width="10" height="20" fill="#008751"/>',
    MX: '<rect width="30" height="20" fill="#fff"/><rect width="10" height="20" fill="#006847"/><rect x="20" width="10" height="20" fill="#ce1126"/><circle cx="15" cy="10" r="2.6" fill="#8c5a2b"/><path d="M12.4 11.6c1.6 1.4 3.6 1.4 5.2 0" stroke="#006847" stroke-width=".8" fill="none"/>',
    ES: '<rect width="30" height="20" fill="#c60b1e"/><rect y="5" width="30" height="10" fill="#ffc400"/><rect x="7" y="7.5" width="3.6" height="5" rx=".8" fill="#c60b1e"/>',
    AR: '<rect width="30" height="20" fill="#74acdf"/><rect y="6.7" width="30" height="6.6" fill="#fff"/><circle cx="15" cy="10" r="2" fill="#f6b40e"/>',
    CO: '<rect width="30" height="20" fill="#ce1126"/><rect width="30" height="15" fill="#003893"/><rect width="30" height="10" fill="#fcd116"/>',
    FR: '<rect width="30" height="20" fill="#ef4135"/><rect width="20" height="20" fill="#fff"/><rect width="10" height="20" fill="#0055a4"/>',
    CI: '<rect width="30" height="20" fill="#009e60"/><rect width="20" height="20" fill="#fff"/><rect width="10" height="20" fill="#f77f00"/>',
    HT: '<rect width="30" height="10" fill="#00209f"/><rect y="10" width="30" height="10" fill="#d21034"/><rect x="11" y="7" width="8" height="6" fill="#fff"/><path d="M13 12h4M15 8.5v3.5" stroke="#016a16" stroke-width="1"/>',
    BE: '<rect width="30" height="20" fill="#ef3340"/><rect width="20" height="20" fill="#fdda24"/><rect width="10" height="20" fill="#111"/>'
  };
  function bandeira(p) { return '<svg class="bandeira" viewBox="0 0 30 20" aria-hidden="true">' + (B[p] || '') + '</svg>'; }

  var ler = function (k, p) { try { var v = localStorage.getItem('bd-' + k); return v === null ? p : JSON.parse(v); } catch (e) { return p; } };
  var por = function (k, v) { try { localStorage.setItem('bd-' + k, JSON.stringify(v)); } catch (e) { } };

  /* idioma: ?lang=en no endereço > escolha guardada > português */
  var q = (location.search.match(/[?&]lang=([a-z]{2})/) || [])[1];
  if (q && LINGUAS[q] && PRONTAS.indexOf(q) >= 0) { por('lingua', q); if (!ler('pais', '') || LINGUAS[q].paises.every(function (x) { return x[0] !== ler('pais', ''); })) por('pais', LINGUAS[q].paises[0][0]); }
  var lingua = LINGUAS[ler('lingua', 'pt')] && PRONTAS.indexOf(ler('lingua', 'pt')) >= 0 ? ler('lingua', 'pt') : 'pt';
  var pais = ler('pais', LINGUAS[lingua].paises[0][0]);
  var escolheu = !!ler('lingua', '') || !!q;
  document.documentElement.lang = LINGUAS[lingua].html;

  /* carrega a tradução antes dos outros scripts */
  window.TRAD = window.TRAD || {};
  if (lingua !== 'pt' && document.currentScript) {
    /* na página Atividades, as histórias e os textos dos jogos (-historia, -jogos, -atividades) chegam ao abrir um jogo: I18N.dosJogos() */
    ['', '-biblia'].concat(/atividades/.test(location.pathname) ? [] : ['-historia']).forEach(function (x) { document.write('<script src="js/i18n/' + lingua + x + '.js?v=' + V + '"><\/script>'); });
  }
  var D = function () { return (window.TRAD && TRAD[lingua]) || {}; };

  /* ---------- traduzir frases ---------- */
  var norm = function (t) { return String(t).replace(/\s+/g, ' ').trim(); };
  function t(pt, vars) {
    var s = pt;
    if (lingua !== 'pt') {
      var d = D(), k = norm(pt), ini = String(pt).match(/^\s*/)[0], fim = String(pt).match(/\s*$/)[0];
      if (d.textos && Object.prototype.hasOwnProperty.call(d.textos, k)) s = ini + d.textos[k] + fim;
      else if (d.padroes) for (var i = 0; i < d.padroes.length; i++) { var r = new RegExp('^' + d.padroes[i][0] + '$'); if (r.test(k)) { s = k.replace(r, d.padroes[i][1]); break; } }
    }
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, n) { return vars[n] !== undefined ? vars[n] : m; });
    return s;
  }
  var PULA = /^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|CODE|svg|SVG)$/;
  /* o que a pessoa escreveu (nome no certificado, equipe, oração) leva data-sem-traducao: "Ana" não pode virar "Hannah" */
  var SEM = '[data-sem-traducao], .versos, .texto-b, .busca-res-texto, .lista-louvores .t, .lista-louvores .a';
  var ATR = ['placeholder', 'aria-label', 'title', 'alt'];
  function traduzirNo(raiz) {
    if (lingua === 'pt' || !raiz) return;
    var d = D(); if (!d.textos) return;
    if (raiz.nodeType === 3) { traduzirTexto(raiz, d); return; }
    if (raiz.nodeType !== 1 || PULA.test(raiz.nodeName)) return;
    if (raiz.closest && raiz.closest(SEM)) return;
    /* parágrafos com negrito ou links dentro: traduz o HTML inteiro */
    if (d.html) {
      var blocos = raiz.matches && raiz.matches('p, li, h1, h2, h3, h4, small, label, blockquote, figcaption') ? [raiz] : [];
      blocos = blocos.concat([].slice.call(raiz.querySelectorAll('p, li, h1, h2, h3, h4, small, label, blockquote, figcaption')));
      blocos.forEach(function (el) {
        if (el.closest(SEM)) return;
        var k = norm(el.innerHTML);
        /* algumas frases com negrito ou link estão na lista dos textos */
        var h = d.html[k] || (k.indexOf('</') > 0 && d.textos[k]);
        if (h) el.innerHTML = h;
      });
    }
    ATR.forEach(function (a) {
      var els = [].slice.call(raiz.querySelectorAll('[' + a + ']'));
      if (raiz.hasAttribute && raiz.hasAttribute(a)) els.push(raiz);
      els.forEach(function (el) { var v = el.getAttribute(a), n = t(v); if (n !== v) el.setAttribute(a, n); });
    });
    var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || PULA.test(p.nodeName) || (p.closest && p.closest('svg, ' + SEM))) return NodeFilter.FILTER_REJECT;
        return /[A-Za-zÀ-ú]/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    var lista = []; while (w.nextNode()) lista.push(w.currentNode);
    lista.forEach(function (n) { traduzirTexto(n, d); });
  }
  function traduzirTexto(n, d) {
    var v = n.nodeValue, k = norm(v);
    if (!k) return;
    var novo = t(k);
    /* referências soltas no texto: "Mateus 2:1" → "Matthew 2:1" */
    if (novo === k && /\d+:\d+/.test(k)) novo = ref(k);
    if (novo !== k) n.nodeValue = v.replace(/^(\s*)[\s\S]*?(\s*)$/, function (m, a, b) { return a + novo + b; });
  }
  function traduzirPagina() {
    if (lingua === 'pt') return;
    var d = D();
    if (d.textos && d.textos[norm(document.title)]) document.title = d.textos[norm(document.title)];
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t(md.getAttribute('content')));
    traduzirNo(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { m.addedNodes.forEach(function (n) { traduzirNo(n); }); });
    }).observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- dados traduzidos: histórias, livros, versículos ---------- */
  var NOMES_PT = null;
  var NUMERACAO = { es: [['Jonas 1:17', 'Jonas 2:1'], ['Jonas 2:9', 'Jonas 2:10']], fr: [['Jonas 1:17', 'Jonas 2:1'], ['Jonas 2:9', 'Jonas 2:10'], ['Isaías 9:2', 'Isaías 9:1'], ['Isaías 9:6', 'Isaías 9:5']] };
  /* a mesma referência, com o nome em português e a numeração da Bíblia desta língua */
  function numero(r) {
    (NUMERACAO[lingua] || []).some(function (x) { var n = String(r).replace(new RegExp('(^|[^\\d])' + x[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?!\\d)', 'g'), '$1' + x[1]); var mudou = n !== r; r = n; return mudou; });
    return r;
  }
  function ref(r) {
    /* troca os nomes dos livros numa referência: "Gênesis 1:1" → "Genesis 1:1" */
    if (lingua === 'pt' || !NOMES_PT || !window.LIVROS) return r;
    /* versículos com outra numeração na Bíblia desta língua (conferido por ferramentas/teste/referencias.js) */
    r = numero(r);
    var ordem = NOMES_PT.map(function (n, i) { return [n, i]; }).sort(function (a, b) { return b[0].length - a[0].length; });
    return String(r).replace(new RegExp('(' + ordem.map(function (x) { return x[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')(?=\\s+\\d|\\s*(?:·|;|$))', 'g'), function (m) {
      return LIVROS[NOMES_PT.indexOf(m)][0];
    });
  }
  /* cada parte é traduzida uma vez, quando o arquivo dela já foi carregado (dados() pode ser chamado várias vezes) */
  var feito = {};
  var vez = function (k, existe) { if (feito[k] || !existe) return false; feito[k] = true; return true; };
  function dados() {
    if (lingua === 'pt') return;
    var d = D(), a = d.ativ || {};
    if (vez('livros', window.LIVROS)) {
      NOMES_PT = LIVROS.map(function (l) { return l[0]; });
      if (d.livros) LIVROS.forEach(function (l, i) {
        var x = d.livros[i]; if (!x) return;
        var pt = l[0];
        l.ptN = l[0]; l.ptA = l[1];
        l[0] = x[0]; l[1] = x[1]; l[4] = x[2];
        l[5] = (x[3] || '') + ' ' + l[5] + ' ' + pt.toLowerCase();
      });
      if (window.GRUPOS && d.grupos) Object.keys(d.grupos).forEach(function (g) { if (GRUPOS[g]) GRUPOS[g].n = d.grupos[g]; });
    }
    if (vez('partes', window.PARTES)) PARTES.forEach(function (p) {
      var dp = d.partes && d.partes[p.id];
      if (dp) { p.n = dp[0]; p.resumo = dp[1]; }
      var lv = t(p.livros); p.livros = lv !== p.livros ? lv : ref(p.livros);
      p.cenas.forEach(function (c) {
        var tt = d.historia && d.historia[c.t];
        var verso = d.versos && d.versos[c.vr];
        var curta = d.pequenos && d.pequenos[c.t];
        if (window.HISTORIA_PEQUENOS) { if (curta) HISTORIA_PEQUENOS[tt ? tt[0] : c.t] = curta; }
        c.tPt = c.t;
        if (tt) { c.t = tt[0]; c.x = tt[1]; }
        if (verso) c.v = verso;
        c.r = ref(c.r); c.vr = ref(c.vr);
      });
    });
    if (vez('pequenos', window.HISTORIA_PEQUENOS && d.pequenos) && window.PARTES) PARTES.forEach(function (p) {
      p.cenas.forEach(function (c) { if (d.pequenos[c.tPt || c.t]) HISTORIA_PEQUENOS[c.t] = d.pequenos[c.tPt || c.t]; });
    });
    if (vez('dia', window.VERSICULOS_DIA && d.versiculosDia)) VERSICULOS_DIA = d.versiculosDia;
    /* jogos e leituras: listas inteiras no idioma; as referências ficam com o nome do livro traduzido */
    var troca = function (nome, conv) {
      if (!a[nome] || !vez(nome, window[nome] !== undefined)) return;
      var lista = window[nome];
      lista.length = 0;
      a[nome].forEach(function (x) { lista.push(conv ? conv(x) : x); });
    };
    troca('QUIZ', function (q) { return [q[0], q[1], q[2], q[3], ref(q[4]), q[5], q[6]]; });
    troca('CRUZADINHAS', function (c) { return { id: c.id, n: c.n, palavras: c.palavras.map(function (p) { return [p[0], p[1], ref(p[2])]; }) }; });
    troca('QUEM_SOU', function (q) { return [q[0], q[1], ref(q[2]), q[3]]; });
    troca('VERSICULOS', function (v) { return [ref(v[0]), v[1], v[2], v[3]]; });
    troca('PARES', function (q) { return [q[0], q[1], ref(q[2])]; });
    troca('VF', function (q) { return [q[0], q[1], q[2], ref(q[3])]; });
    troca('REFLEXOES', function (r) { return { t: r.t, r: ref(r.r), p: r.p, q: r.q, o: r.o }; });
    if (a.PLANOS && vez('PLANOS', window.PLANOS)) PLANOS.forEach(function (p) { var x = a.PLANOS[p.id]; if (x) { p.t = x[0]; p.d = x[1]; } });
    if (vez('COLORIR', window.COLORIR)) COLORIR.forEach(function (c) { var tt = d.historia && d.historia[c.t]; if (tt) c.t = tt[0]; c.r = ref(c.r); });
  }

  /* ---------- escolha do idioma (ao entrar e pelo botão do topo) ---------- */
  function escolha(primeiraVez) {
    var dlg = document.getElementById('dlg-idioma');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'dlg-idioma'; dlg.className = 'dlg-idioma';
      dlg.setAttribute('data-sem-traducao', '');
      document.body.appendChild(dlg);
    }
    var sel = lingua + '-' + pais;
    dlg.innerHTML = '<form method="dialog" class="idioma-caixa">' +
      '<div class="idioma-ola" aria-hidden="true"><span>Olá!</span><span>Hello!</span><span>¡Hola!</span><span>Bonjour !</span></div>' +
      '<h2>Escolha seu idioma · Choose your language · Elige tu idioma · Choisissez votre langue</h2>' +
      '<div class="idioma-grade">' + Object.keys(LINGUAS).map(function (l) {
        var L = LINGUAS[l], pronta = PRONTAS.indexOf(l) >= 0;
        return '<fieldset' + (pronta ? '' : ' disabled class="em-breve"') + '><legend>' + L.nome + (pronta ? '' : ' <small>· em breve</small>') + '</legend>' + L.paises.map(function (p) {
          var id = l + '-' + p[0];
          return '<button type="button" class="idioma-op"' + (pronta ? '' : ' disabled') + ' data-lingua="' + l + '" data-pais="' + p[0] + '" lang="' + L.html + '" aria-pressed="' + (id === sel) + '">' + bandeira(p[0]) + '<span>' + p[1] + '</span></button>';
        }).join('') + '</fieldset>';
      }).join('') + '</div>' +
      (primeiraVez ? '' : '<button class="btn clara mini idioma-fechar" value="x">✕</button>') +
      '</form>';
    dlg.onclick = function (e) {
      var b = e.target.closest('[data-lingua]:not([disabled])');
      if (!b) { if (e.target === dlg && !primeiraVez) dlg.close(); return; }
      var nl = b.getAttribute('data-lingua'), np = b.getAttribute('data-pais');
      por('lingua', nl); por('pais', np);
      if (nl === lingua) { pais = np; dlg.close(); atualizarBotao(); return; }
      var u = location.href.replace(/([?&])lang=[a-z]{2}&?/, '$1').replace(/[?&]$/, '');
      location.replace(u);
    };
    dlg.oncancel = function (e) { if (primeiraVez) { e.preventDefault(); } };
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    var atual = dlg.querySelector('[aria-pressed="true"]') || dlg.querySelector('.idioma-op');
    if (atual) atual.focus();
  }
  function atualizarBotao() {
    var b = document.getElementById('bt-idioma');
    if (b) b.innerHTML = bandeira(pais) + '<span>' + lingua.toUpperCase() + '</span>';
  }

  /* ---------- busca no topo ---------- */
  function abrirBusca() {
    var dlg = document.getElementById('dlg-busca');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'dlg-busca'; dlg.className = 'dlg-busca';
      dlg.innerHTML = '<form class="busca-topo" role="search">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M15 15 L21 21" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>' +
        '<label class="sr" for="busca-topo-campo">' + t('Buscar na Bíblia') + '</label>' +
        '<input id="busca-topo-campo" type="search" autocomplete="off" enterkeyhint="search" placeholder="' + t('Versículo, livro ou palavra: João 3:16, Salmos 23, amor') + '">' +
        '<button class="btn mini" type="submit">' + t('Buscar') + '</button>' +
        '<button class="btn clara mini busca-fechar" type="button" aria-label="' + t('Fechar') + '">✕</button>' +
        '</form><div class="busca-dicas"></div>';
      document.body.appendChild(dlg);
      var exemplos = (D().exemplosBusca) || ['João 3:16', 'Salmos 23', 'Romanos 8:28', 'amor', 'esperança', 'perdão', 'não temas', 'Gênesis 1'];
      dlg.querySelector('.busca-dicas').innerHTML = '<span>' + t('Experimente:') + '</span>' + exemplos.map(function (x) { return '<button type="button" class="chip">' + x + '</button>'; }).join('');
      var campo = dlg.querySelector('input');
      var ir = function (txt) {
        txt = norm(txt); if (!txt) return;
        dlg.close();
        if (typeof window.buscarBiblia === 'function') window.buscarBiblia(txt);
        else irPara('./?busca=' + encodeURIComponent(txt) + '#ler-a-biblia');
      };
      dlg.querySelector('form').onsubmit = function (e) { e.preventDefault(); ir(campo.value); };
      dlg.querySelector('.busca-fechar').onclick = function () { dlg.close(); };
      dlg.querySelector('.busca-dicas').onclick = function (e) { var b = e.target.closest('.chip'); if (b) ir(b.textContent); };
      dlg.onclick = function (e) { if (e.target === dlg) dlg.close(); };
    }
    dlg.showModal();
    var c = dlg.querySelector('input'); c.select(); c.focus();
  }

  /* botões no topo de todas as páginas */
  function botoesTopo() {
    var topo = document.querySelector('.topo');
    if (!topo || document.getElementById('bt-busca')) return;
    var caixa = document.createElement('div');
    caixa.className = 'topo-acoes';
    caixa.innerHTML = '<button class="topo-bt" type="button" id="bt-busca" aria-label="' + t('Buscar na Bíblia') + '" title="' + t('Buscar na Bíblia') + ' (/)"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M15 15 L21 21" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg><span>' + t('Buscar') + '</span></button>' +
      ('<button class="topo-bt" type="button" id="bt-idioma" aria-label="' + t('Idioma') + ': ' + LINGUAS[lingua].nome + '" title="' + t('Idioma') + '"></button>');
    topo.appendChild(caixa);
    atualizarBotao();
    document.getElementById('bt-busca').onclick = abrirBusca;
    if (document.getElementById('bt-idioma')) document.getElementById('bt-idioma').onclick = function () { escolha(false); };
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.querySelector('dialog[open]')) { e.preventDefault(); abrirBusca(); }
    });
  }

  /* quando a página está aberta por cima da página inicial (com o louvor tocando), volta para ela sem recarregar */
  function irPara(url) {
    try { if (window.parent !== window && typeof window.parent.BD_IR === 'function') { window.parent.BD_IR(new URL(url, location.href).href); return; } } catch (e) { }
    location.href = url;
  }
  function iniciar() {
    botoesTopo();
    traduzirPagina();
    if (!escolheu && PRONTAS.length > 1 && document.querySelector('.topo')) escolha(true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();

  return {
    lingua: function () { return lingua; },
    pais: function () { return pais; },
    html: function () { return LINGUAS[lingua].html; },
    voz: function () { return LINGUAS[lingua].voz; },
    t: t, ref: ref, numero: numero, dados: dados, traduzir: traduzirNo, bandeira: bandeira,
    temBiblia: function () { return lingua === 'pt' || !!(D().biblia); },
    biblia: function () { return lingua === 'pt' || !D().biblia ? 'js/biblia.js?v=21' : 'js/biblia-' + lingua + '.js?v=' + V; },
    nomeBiblia: function () { return lingua === 'pt' || !D().biblia ? 'Bíblia Livre' : D().biblia; },
    ir: irPara,
    /* arquivos de idioma que os jogos precisam, para carregar antes deles */
    dosJogos: function () { return lingua === 'pt' ? [] : ['-jogos', '-historia', '-atividades'].map(function (x) { return 'js/i18n/' + lingua + x + '.js'; }); },
    versao: V,
    escolher: function () { escolha(false); }
  };
})();

/* uso sem internet: toda página liga o sw.js. Na primeira visita (e logo depois de uma versão nova) os arquivos
   chegam antes de ele começar a trabalhar; por isso, com tudo pronto, a página guarda o que já usou.
   Em localhost só liga com localStorage['bd-sw-teste'] = '1' (ver docs/TESTING.md). */
(function () {
  var teste = false; try { teste = localStorage.getItem('bd-sw-teste') === '1'; } catch (e) { }
  if (!('serviceWorker' in navigator) || (location.protocol !== 'https:' && !teste)) return;
  function guardar() {
    if (!window.caches || !window.performance || !performance.getEntriesByType) return;
    var nome = 'bd-' + I18N.versao, ja = {};
    var lista = performance.getEntriesByType('resource').map(function (r) { return r.name.split('#')[0]; }).filter(function (u) {
      if (ja[u] || u.indexOf(location.origin + '/') !== 0 || !/\.(js|css|svg|png|webp|jpe?g|woff2?)(\?|$)/.test(u) || /\/sw\.js/.test(u)) return false;
      return (ja[u] = true);
    });
    caches.open(nome).then(function (c) {
      return Promise.all(lista.map(function (u) { return c.match(u).then(function (x) { return x || c.add(u); }).catch(function () { }); }));
    }).catch(function () { });
  }
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').then(function () { return navigator.serviceWorker.ready; }).then(function (reg) {
      var w = reg.active;
      if (!w || w.state === 'activated') guardar(); else w.addEventListener('statechange', function () { if (w.state === 'activated') guardar(); });
      /* versão nova chegando com a página aberta: guarda de novo quando ela assumir */
      navigator.serviceWorker.addEventListener('controllerchange', function () { setTimeout(guardar, 500); });
    }).catch(function () { });
  });
})();
