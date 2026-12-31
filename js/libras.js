/* Libras no site: botão que abre o VLibras, do governo federal (vlibras.gov.br).
   O programa só é baixado quando a pessoa escolhe, e só existe em português, que é o idioma que ele traduz. */
(function () {
  'use strict';
  var PT = !window.I18N || document.documentElement.lang.slice(0, 2) === 'pt';
  if (!PT) return;
  var T = window.I18N ? I18N.t : function (x) { return x; };
  var ENDERECO = 'https://vlibras.gov.br/app';
  var ler = function (g, k) { try { return g.getItem(k); } catch (e) { return null; } };
  var por = function (g, k, v) { try { g.setItem(k, v); } catch (e) { /* sem memória no navegador */ } };
  var L = window.localStorage, S = window.sessionStorage, carregando = null, vigia = 0;

  var bt = document.createElement('button');
  bt.type = 'button'; bt.className = 'libras-bt'; bt.id = 'libras-abrir';
  bt.setAttribute('aria-label', T('Abrir a tradução em Libras'));
  bt.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="#fff" stroke="#22303c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">' +
    '<path d="M27 17l1-11.500a2.300 2.300 0 0 1 4.600.3L32.500 16l3-9.500a2.300 2.300 0 0 1 4.400 1.300L37.500 18l3.400-5.500a2.200 2.200 0 0 1 3.800 2.200L39 27c-2 4-5.500 6-9.500 5.500-4-.5-6.500-3.500-7-7.500l-2-6.500a2.300 2.300 0 0 1 4.300-1.600z"/>' +
    '<path d="M21 31l-1 11.500a2.300 2.300 0 0 1-4.600-.3L15.500 32l-3 9.500a2.300 2.300 0 0 1-4.400-1.300L10.500 30l-3.400 5.500a2.200 2.200 0 0 1-3.800-2.200L9 21c2-4 5.500-6 9.500-5.500 4 .5 6.500 3.500 7 7.500l2 6.500a2.300 2.300 0 0 1-4.300 1.600z"/></g></svg><span>Libras</span>';
  document.body.appendChild(bt);

  function avisar(tx) {
    var a = document.createElement('div'); a.className = 'bd-aviso'; a.setAttribute('role', 'status'); a.textContent = tx;
    document.body.appendChild(a); setTimeout(function () { a.remove(); }, 6000);
  }
  function script(src) {
    return new Promise(function (ok, erro) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); erro(new Error('sem rede')); }; document.body.appendChild(s); });
  }
  function espera(f, ms) {
    return new Promise(function (ok, erro) { var t0 = Date.now(); (function v() { var x = f(); if (x) ok(x); else if (Date.now() - t0 > ms) erro(new Error('demorou')); else setTimeout(v, 120); })(); });
  }
  /* o VLibras guarda no navegador se a janela dele está aberta; é o único aviso de que a pessoa fechou */
  function aberto() { return !!document.getElementById('vlibras-app-root') && /"isOpen":true/.test(ler(L, '@vlibras-widget') || ''); }
  function estado(sim) {
    document.documentElement.classList.toggle('com-libras', sim); por(S, 'bd_libras', sim ? '1' : '');
    clearInterval(vigia); if (sim) vigia = setInterval(function () { if (!aberto()) { estado(false); } }, 700);
  }
  function abrir() {
    if (carregando) return carregando;
    bt.disabled = true; bt.setAttribute('aria-busy', 'true');
    carregando = (window.VLibras ? Promise.resolve() : script(ENDERECO + '/vlibras-plugin.js').then(function () { new window.VLibras.Widget({ rootPath: ENDERECO, position: 'r' }); }))
      .then(function () { return espera(function () { return window.VLibrasWidget && VLibrasWidget.open; }, 8000); })
      .then(function () { VLibrasWidget.open(); return espera(aberto, 20000); })
      .then(function () { estado(true); })
      .catch(function () { estado(false); avisar(T('Não deu para abrir o VLibras agora. Ele precisa de internet. Tente de novo.')); })
      .then(function () { carregando = null; bt.disabled = false; bt.removeAttribute('aria-busy'); });
    return carregando;
  }
  function explicar() {
    var d = document.getElementById('libras-dlg');
    if (!d) {
      d = document.createElement('dialog'); d.id = 'libras-dlg'; d.className = 'libras-dlg'; d.setAttribute('aria-labelledby', 'libras-tit');
      d.innerHTML = '<h3 id="libras-tit">' + T('Tradução em Libras') + '</h3><p>' + T('Um personagem traduz para Libras os textos que você tocar. É o VLibras, um programa gratuito do governo federal.') + '</p><ul><li>' +
        T('A tradução é automática e pode ter erros, principalmente nos versículos.') + '</li><li>' + T('Os textos que você tocar são enviados ao VLibras para serem traduzidos.') + '</li><li>' + T('Com ele aberto, para usar um link ou botão, toque nele e depois em Acessar ou Interagir.') + '</li><li>' + T('Precisa de internet.') + '</li></ul>' +
        '<div class="libras-acoes"><button type="button" class="btn" data-sim>' + T('Abrir o VLibras') + '</button><button type="button" class="chip" data-nao>' + T('Agora não') + '</button></div>';
      document.body.appendChild(d);
      d.addEventListener('click', function (e) {
        if (e.target === d || e.target.closest('[data-nao]')) d.close();
        else if (e.target.closest('[data-sim]')) { por(L, 'bd_libras_ok', '1'); d.close(); abrir(); }
      });
    }
    d.showModal();
  }
  function tocou() { if (aberto()) return; if (ler(L, 'bd_libras_ok') === '1') abrir(); else explicar(); }
  bt.addEventListener('click', tocou);
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-libras]')) tocou(); });
  /* com um jogo aberto, a aba do lado some para não cobrir cartas e respostas: o botão fica na barra do jogo (js/nucleo/vitrine.js) */
  function noJogo() { document.documentElement.classList.toggle('libras-no-jogo', [].some.call(document.querySelectorAll('[data-libras]'), function (x) { return x.offsetWidth > 0; })); }
  if (window.MutationObserver && /atividades/.test(location.pathname)) { var ob = 0; new MutationObserver(function () { clearTimeout(ob); ob = setTimeout(noJogo, 120); }).observe(document.querySelector('main'), { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'class'] }); }
  /* quem deixou o VLibras aberto continua com ele ao mudar de página */
  if (ler(S, 'bd_libras') === '1' && ler(L, 'bd_libras_ok') === '1' && navigator.onLine !== false) abrir();
})();
