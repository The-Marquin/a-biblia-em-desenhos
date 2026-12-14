/* Menu do botão direito: "Procurar na Bíblia em Desenhos" para o texto selecionado. */
importScripts('comum.js');

chrome.runtime.onInstalled.addListener(function () {
  chrome.contextMenus.create({
    id: 'procurar',
    title: chrome.i18n.getMessage('menuProcurar'),
    contexts: ['selection']
  });
});

chrome.contextMenus.onClicked.addListener(function (info) {
  if (info.menuItemId !== 'procurar' || !info.selectionText) return;
  abrir(endereco('', { busca: info.selectionText.trim().slice(0, 120) }, 'ler-a-biblia'));
});
