/* textos na língua do navegador */
var m = chrome.i18n.getMessage;
document.documentElement.lang = m('@@ui_locale').replace('_', '-');
document.querySelectorAll('[data-msg]').forEach(function (el) { el.textContent = m(el.dataset.msg); });
document.querySelectorAll('[data-msg-placeholder]').forEach(function (el) { el.placeholder = m(el.dataset.msgPlaceholder); });
document.querySelectorAll('[data-msg-aria-label]').forEach(function (el) { el.setAttribute('aria-label', m(el.dataset.msgAriaLabel)); });
document.querySelectorAll('[data-msg-title]').forEach(function (el) { el.title = m(el.dataset.msgTitle); });

/* o versículo do dia é o widget do próprio site */
document.getElementById('versiculo').src = endereco('widget', { mini: '1', raio: '14' });

document.getElementById('busca').addEventListener('submit', function (e) {
  e.preventDefault();
  var t = document.getElementById('texto').value.trim();
  abrir(t ? endereco('', { busca: t }, 'ler-a-biblia') : endereco('', null, 'ler-a-biblia'));
  window.close();
});

document.querySelector('nav').addEventListener('click', function (e) {
  var b = e.target.closest('button');
  if (!b) return;
  abrir(b.dataset.pagina ? endereco(b.dataset.pagina) : endereco('', null, b.dataset.ir));
  window.close();
});
