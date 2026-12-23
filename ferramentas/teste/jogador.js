/* Robô que joga uma aventura feita com o Painel até o fim, acertando tudo (só para o servidor local; o site não carrega).
   Em cada tela procura quebras, texto cortado, falta de tradução e pouco contraste (com o revisao.js).
   Uso no console de http://localhost:8765/atividades, com o jogo já aberto (#babel):
     await BD.script('ferramentas/teste/revisao.js'); await BD.script('ferramentas/teste/jogador.js'); await Jogador.jogar('babel') */
var Jogador = (function () {
  const dorme = (ms) => new Promise((r) => setTimeout(r, ms));
  const vis = (s) => [...document.querySelectorAll(s)].filter((e) => e.offsetParent || e.getClientRects().length);
  async function jogar(id) {
    const achados = [], lingua = window.I18N ? I18N.lingua() : 'pt';
    let certa = 0, telas = 0;
    const original = Painel.escolha;
    Painel.escolha = function (el, o) { certa = o.certa; return original(el, o); };
    vis('[data-de-novo]').forEach((b) => b.click());
    /* recomeça, para a troca acima valer desde a primeira tela */
    location.hash = ''; await dorme(400); location.hash = id; await dorme(900);
    const olha = (nome) => { telas++; Revisao.olhar(document.body, innerWidth, lingua, achados, id, nome); };
    let ultima = '';
    for (let i = 0; i < 160; i++) {
      const p = vis('.painel-jogo')[0];
      if (!p) { await dorme(150); continue; }
      if (p.classList.contains('jg-final')) { olha('final'); break; }
      const t = (p.querySelector('h3') || {}).textContent + p.className;
      if (t !== ultima) { ultima = t; olha(telas); }
      const alvo = p.querySelector('.pt-alvo'), seguir = p.querySelector('[data-seguir]'), ok = p.querySelector('[data-ok]');
      if (seguir) seguir.click(); else if (ok) { olha('fim ' + telas); ok.click(); }
      else if (alvo) alvo.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      else if (p.classList.contains('jg-escolha')) { const b = p.querySelector('[data-i="' + certa + '"]'); b.click(); await dorme(60); olha('explica ' + telas); }
      else if (p.classList.contains('jg-montar')) { const b = [...p.querySelectorAll('.jg-peca')].sort((a, c) => a.dataset.i - c.dataset.i)[0]; if (b) b.click(); }
      else if (p.classList.contains('jg-ligar')) { const e = p.querySelector('[data-e]:not(:disabled)'); if (e) { e.click(); p.querySelector('[data-d="' + e.dataset.e + '"]').click(); } }
      await dorme(p.classList.contains('jg-montar') ? 220 : 60);
    }
    Painel.escolha = original;
    const fim = vis('.jg-final')[0];
    return { id, lingua, largura: innerWidth, telas, terminou: !!fim, estrelas: fim ? fim.querySelectorAll('.estrelas .on').length : 0, historia: fim ? (fim.querySelector('a[href*="#cena-"]') || {}).textContent : '', sobra: document.documentElement.scrollWidth - innerWidth, achados: achados.slice(0, 12) };
  }
  return { jogar };
})();
