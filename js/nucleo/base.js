/* Núcleo: ajudantes comuns a todos os jogos (antes repetidos em cada arquivo).
   Jogos novos usam BD.T, BD.esc, BD.$, BD.embaralhar, BD.guarda e BD.script. */
var BD = (function () {
  var T = window.I18N ? I18N.t : function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (m, n) { return v[n]; }) : s; };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(s, raiz) { return (raiz || document).querySelector(s); }
  function embaralhar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  /* guarda no aparelho com o prefixo bd- (se o navegador não deixar, segue sem guardar) */
  var guarda = {
    ler: function (k, p) { try { var v = localStorage.getItem('bd-' + k); return v === null ? p : JSON.parse(v); } catch (e) { return p; } },
    por: function (k, v) { try { localStorage.setItem('bd-' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    tirar: function (k) { try { localStorage.removeItem('bd-' + k); } catch (e) { } },
    funciona: (function () { try { localStorage.setItem('bd-teste', '1'); localStorage.removeItem('bd-teste'); return true; } catch (e) { return false; } })()
  };
  /* versão dos arquivos, lida do próprio endereço deste script (?v=N) */
  var V = (function () { var s = document.currentScript && document.currentScript.src.match(/[?&]v=(\w+)/); return s ? s[1] : ''; })();
  /* carrega um script (ou uma folha de estilo .css) uma vez só; devolve uma promessa */
  var carregados = {};
  function script(src) {
    if (carregados[src]) return carregados[src];
    var css = /\.css$/.test(src);
    if (document.querySelector(css ? 'link[href^="' + src + '"]' : 'script[src^="' + src + '"]')) return (carregados[src] = Promise.resolve());
    carregados[src] = new Promise(function (ok, falha) {
      var s = document.createElement(css ? 'link' : 'script');
      if (css) { s.rel = 'stylesheet'; s.href = src + (V ? '?v=' + V : ''); } else s.src = src + (V ? '?v=' + V : '');
      s.onload = function () { ok(); };
      s.onerror = function () { delete carregados[src]; s.remove(); falha(new Error(src)); };
      (css ? document.head : document.body).appendChild(s);
    });
    return carregados[src];
  }
  /* botão "ler na Bíblia" (data-biblia="livro,capítulo,versículo") abre o versículo na página principal */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-biblia]');
    if (!b) return;
    var p = b.dataset.biblia.split(',').map(Number);
    guarda.por('cap', { l: p[0], c: p[1] });
    guarda.por('alvo', p[2]);
    if (window.I18N) I18N.ir('./#ler-a-biblia'); else location.href = './#ler-a-biblia';
  });
  return { T: T, esc: esc, $: $, embaralhar: embaralhar, guarda: guarda, script: script, V: V };
})();
