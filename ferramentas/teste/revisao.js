/* Robô de revisão dos jogos (só para o servidor local; não é carregado pelo site).
   Abre cada jogo da vitrine, olha a primeira tela e mais dois passos, e procura:
   quebras (algo saindo da tela), texto cortado, texto sem tradução, botões sem nome,
   campos sem rótulo, alvos de toque pequenos, pouco contraste e coisas clicáveis fora do teclado.
   Uso no console de http://localhost:8765/atividades:
     await BD.script('ferramentas/teste/revisao.js'); const r = await Revisao.rodar(); r.resumo
   Opções: Revisao.rodar({ so: ['quiz', 'bingo'], passos: 2, tema: 'light' }) */
var Revisao = (function () {
  var dorme = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var visivel = function (e) { var r = e.getBoundingClientRect(); if (!r.width || !r.height) return false; var s = getComputedStyle(e); return s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity !== 0; };
  var nome = function (e) { return (e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '')); };
  var texto = function (e) { return (e.innerText || e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 50); };

  /* cor: [r, g, b, a] */
  function cor(s) {
    var k = s.match(/color\(srgb ([^)]+)\)/); /* color-mix() chega assim */
    if (k) { var q = k[1].split(/[ \/]+/).filter(Boolean).map(Number); return [q[0] * 255, q[1] * 255, q[2] * 255, q.length > 3 ? q[3] : 1]; }
    /* oklch() e parecidos: o canvas converte para rgb */
    if (/^okl|^lab|^lch/.test(s)) { var x = cor.tela || (cor.tela = document.createElement('canvas').getContext('2d', { willReadFrequently: true })); x.clearRect(0, 0, 1, 1); x.fillStyle = s; x.fillRect(0, 0, 1, 1); var d = x.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; }
    var m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; var p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; }
  function lum(c) { var f = function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); }
  function mistura(a, b) { var k = a[3]; return [a[0] * k + b[0] * (1 - k), a[1] * k + b[1] * (1 - k), a[2] * k + b[2] * (1 - k), 1]; }
  /* fundo efetivo; null se houver imagem ou degradê no caminho (não dá para medir) */
  function fundo(e) {
    var pilha = [];
    for (var x = e; x && x.nodeType === 1; x = x.parentElement) {
      var s = getComputedStyle(x);
      if (s.backgroundImage && s.backgroundImage !== 'none') return null;
      var c = cor(s.backgroundColor); if (c && c[3] > 0) { pilha.push(c); if (c[3] >= 1) break; }
    }
    var b = [255, 255, 255, 1];
    for (var i = pilha.length - 1; i >= 0; i--) b = mistura(pilha[i], b);
    return b;
  }
  function contraste(e) {
    var s = getComputedStyle(e), c = cor(s.color), b = fundo(e); if (!c || !b) return null;
    c = mistura(c, b);
    var l1 = lum(c), l2 = lum(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  /* clicáveis que já têm outro caminho pelo teclado: desenhos que só se mexem ao toque (svg.cena),
     palcos de arcade, mundo e rebanho (setas e botões na tela), folha de colorir (atividade de pintar) */
  var CONHECIDOS = 'svg.cena, .ar-svg, .mu-svg, .bp-svg, canvas#av-tela, .col-folha svg .p';
  /* marcas de português que não existem em inglês, espanhol ou francês */
  var PT = /ção|ções|ões(?!\p{L})|ão(?!\p{L})|[ãõ]|(?<!\p{L})(você|não|é|seu|sua|uma|pelo|das|nossa?)(?!\p{L})/iu;

  function olhar(raiz, W, lingua, achados, jogo, passo) {
    var add = function (tipo, e, extra) { achados.push({ tipo: tipo, jogo: jogo, passo: passo, onde: nome(e), txt: texto(e), extra: extra || '' }); };
    var tudo = raiz.querySelectorAll('*');
    for (var i = 0; i < tudo.length; i++) {
      var e = tudo[i];
      if (e.closest('svg') && e.tagName.toLowerCase() !== 'svg') continue;
      if (!visivel(e) || e.closest('.sr, .sr-only')) continue; /* .sr: só para o leitor de tela, cortado de propósito */
      var r = e.getBoundingClientRect(), s = getComputedStyle(e);
      /* sai da tela (fora de caixas que rolam de lado) */
      if (r.right > W + 1 || r.left < -1) {
        var rola = false;
        for (var p = e.parentElement; p && p !== document.body; p = p.parentElement) { var ps = getComputedStyle(p); if (/(auto|scroll|hidden|clip)/.test(ps.overflowX)) { rola = true; break; } }
        if (!rola && s.position !== 'fixed') add('sai da tela', e, Math.round(r.left) + '…' + Math.round(r.right));
      }
      /* texto cortado */
      if (e.children.length === 0 && e.textContent.trim() && /(hidden|clip)/.test(s.overflowX)) {
        var rg = document.createRange(); rg.selectNodeContents(e); var tr = rg.getBoundingClientRect();
        var dentro = r.width - parseFloat(s.borderLeftWidth) - parseFloat(s.borderRightWidth); /* o texto pode encostar no espaçamento; cortado é passar da borda */
        if (tr.width > dentro + 1) add('texto cortado', e, Math.round(tr.width) + ' > ' + Math.round(dentro));
      }
      if (s.textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth + 2) add('texto cortado', e, 'reticências');
      var tag = e.tagName.toLowerCase(), interativo = /^(button|a|input|select|textarea|summary)$/.test(tag) || e.getAttribute('role') === 'button' || e.hasAttribute('tabindex');
      if (interativo) {
        var nm = (e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || e.getAttribute('title') || '').trim() || e.textContent.trim() || (e.querySelector('img[alt],svg title') ? 'x' : '');
        if (/^(input|select|textarea)$/.test(tag) && e.type !== 'hidden') {
          var rot = (e.id && raiz.ownerDocument.querySelector('label[for="' + e.id + '"]')) || e.closest('label') || e.getAttribute('aria-label') || e.getAttribute('aria-labelledby');
          if (!rot) add('campo sem rótulo', e, e.placeholder ? 'só placeholder' : '');
        } else if (!nm) add('botão sem nome', e);
        /* alvo de toque: 24 px é o mínimo (WCAG 2.2); links dentro de um parágrafo não contam */
        var emTexto = tag === 'a' && e.closest('p,li') && getComputedStyle(e).display === 'inline';
        if (!emTexto && (r.width < 24 || r.height < 24) && e.type !== 'hidden') add('alvo pequeno', e, Math.round(r.width) + '×' + Math.round(r.height));
      } else if (s.cursor === 'pointer' && !e.closest('button,a,label,summary,[role=button],[tabindex]') && tag !== 'label' && !e.matches(CONHECIDOS)) {
        add('clicável fora do teclado', e);
      }
      /* contraste do texto que está direto neste elemento */
      var direto = [].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim().length > 1; });
      if (direto && tag !== 'svg' && !e.matches('.lacuna, .casa small')) { /* .lacuna: espaço em branco do versículo; .casa small: número sobre a casinha branca da cruzadinha */
        var k = contraste(e);
        if (k) {
          var px = parseFloat(s.fontSize), grande = px >= 24 || (px >= 18.6 && +s.fontWeight >= 700);
          if (k < (grande ? 3 : 4.5)) add('pouco contraste', e, k.toFixed(2) + ':1');
        }
        if (lingua !== 'pt') {
          [].forEach.call(e.childNodes, function (n) { if (n.nodeType === 3 && PT.test(n.textContent)) add('sem tradução?', e, n.textContent.trim().slice(0, 70)); });
        }
      }
    }
    /* svg com imagem para o leitor de tela e sem nome */
    [].forEach.call(raiz.querySelectorAll('svg[role=img]'), function (s) { if (!s.getAttribute('aria-label') && !s.querySelector('title')) add('desenho sem nome', s); });
  }

  /* um passo adiante: o botão de seguir ou o primeiro botão de começar do jogo */
  function avancar(sec) {
    var b = sec.querySelector('.jg-app [data-seguir]') || [].filter.call(sec.querySelectorAll('.jg-app button.btn, .in > div button.btn'), function (x) { return visivel(x) && !x.closest('.vt-barra-jogo') && !x.hasAttribute('data-biblia') && !x.hasAttribute('data-apresentar') && !/imprimir|baixar|salvar|print|download|save/i.test(x.textContent); })[0];
    if (!b) return false;
    b.click(); return true;
  }

  async function rodar(op) {
    op = op || {};
    if (op.tema && op.tema !== 'light' && op.tema !== 'dark') throw new Error('tema: use "light" ou "dark"');
    if (op.tema) document.documentElement.dataset.theme = op.tema; /* 'light' ou 'dark': força o tema durante a revisão */
    var W = document.documentElement.clientWidth, lingua = (window.I18N && I18N.lingua && I18N.lingua()) || document.documentElement.lang.slice(0, 2) || 'pt';
    var achados = [], erros = [], passos = op.passos == null ? 2 : op.passos;
    var ouvir = function (e) { erros.push((e.message || e.reason || '') + ' ' + String(e.filename || '').split('/').pop() + ' @' + location.hash); };
    window.addEventListener('error', ouvir); window.addEventListener('unhandledrejection', ouvir);
    window.confirm = function () { return true; }; window.prompt = function () { return null; };
    var lista = CATALOGO.filter(function (j) { return !op.so || op.so.indexOf(j.id) >= 0; });
    for (var n = 0; n < lista.length; n++) {
      var j = lista[n];
      location.hash = j.id;
      for (var t = 0; t < 60 && document.querySelector('#' + j.id + ' .vt-carregando'); t++) await dorme(150);
      await dorme(400);
      var sec = document.getElementById(j.id); if (!sec) { erros.push('sem seção ' + j.id); continue; }
      olhar(sec, W, lingua, achados, j.id, 0);
      for (var k = 1; k <= passos; k++) {
        if (location.hash.slice(1) !== j.id) break;
        if (!avancar(sec)) break;
        await dorme(500);
        if (location.hash.slice(1) !== j.id) break;
        olhar(sec, W, lingua, achados, j.id, k);
      }
    }
    location.hash = '';
    await dorme(500);
    olhar(document.getElementById('vitrine-sec'), W, lingua, achados, 'vitrine', 0);
    window.removeEventListener('error', ouvir); window.removeEventListener('unhandledrejection', ouvir);
    /* tira repetidos (mesmo tipo, mesmo lugar e texto, em qualquer jogo) e conta */
    var vistos = {}, unicos = [];
    achados.forEach(function (a) { var c = a.tipo + '|' + a.onde + '|' + a.txt + '|' + a.extra; if (vistos[c]) { vistos[c].vezes++; vistos[c].jogos[a.jogo] = 1; return; } a.vezes = 1; a.jogos = {}; a.jogos[a.jogo] = 1; vistos[c] = a; unicos.push(a); });
    unicos.forEach(function (a) { a.jogos = Object.keys(a.jogos).join(','); });
    var resumo = {}; unicos.forEach(function (a) { resumo[a.tipo] = (resumo[a.tipo] || 0) + 1; });
    return { largura: W, lingua: lingua, jogos: lista.length, resumo: resumo, erros: erros, achados: unicos };
  }
  return { rodar: rodar, olhar: olhar, contraste: contraste };
})();
