/* Usado pelo popup e pelo fundo: monta os endereços do site na língua do navegador. */
var SITE = 'https://abibliaemdesenhos.com.br/';

function lingua() {
  var l = (chrome.i18n.getUILanguage() || 'pt').slice(0, 2).toLowerCase();
  return ['pt', 'en', 'es', 'fr'].indexOf(l) >= 0 ? l : 'pt';
}

/* caminho: '', 'atividades', 'professores'...; extra: { busca: '...' }; ancora: 'louvores'... */
function endereco(caminho, extra, ancora) {
  var u = new URL(caminho || '', SITE);
  u.searchParams.set('lang', lingua());
  Object.keys(extra || {}).forEach(function (k) { u.searchParams.set(k, extra[k]); });
  if (ancora) u.hash = ancora;
  return u.href;
}

function abrir(url) {
  chrome.tabs.create({ url: url });
}
