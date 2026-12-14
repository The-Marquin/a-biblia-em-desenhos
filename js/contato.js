/* Compartilhar no WhatsApp e caixa de sugestões, melhorias e denúncias (em todas as páginas).
   A caixa não guarda nada: ela abre a página "novo aviso" do projeto no GitHub já preenchida. */
(function () {
  var T = window.I18N ? I18N.t : function (s) { return s; };
  var SITE = 'https://abibliaemdesenhos.com.br';
  var REPO = 'https://github.com/The-Marquin/a-biblia-em-desenhos';
  /* serviço que recebe a caixa de sugestões (ferramentas/caixa-sugestoes). Vazio: abre o GitHub preenchido. */
  var API = 'https://caixa-sugestoes-biblia.m-v-c-a.workers.dev/aviso';
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ICO_WHATS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a9.4 9.4 0 0 0-8.1 14.2L2.6 21.5l4.9-1.3A9.4 9.4 0 1 0 12 2.5z" fill="#25d366" stroke="#22303c" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.6 7.6c.3-.6.6-.6.9-.6h.6c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .6.5.9 1.2 1.7 2.1 2.3.4.3.8.5 1.1.6.2.1.4.1.5-.1l.7-.9c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.2.4.4 0 .5-.1 1.1-.5 1.5-.5.5-1.4.9-2.3.8-1.3-.2-2.9-.9-4.3-2.2-1.5-1.4-2.5-3-2.7-4.2-.1-.7.1-1.3.3-1.5z" fill="#fff"/></svg>';
  var ICO_CARTA = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="3" fill="#fff3a0" stroke="#22303c" stroke-width="2"/><path d="M3.5 7l8.5 6 8.5-6" fill="none" stroke="#22303c" stroke-width="2" stroke-linejoin="round"/></svg>';

  /* ---------- WhatsApp ---------- */
  function whats(texto) {
    var t = texto || T('Conheça A Bíblia em Desenhos: a Bíblia inteira contada em desenhos, com jogos para as crianças e louvores. É de graça!') + ' ' + SITE;
    window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank', 'noopener');
  }

  /* ---------- caixa de sugestões ---------- */
  var ASSUNTOS = ['Sugestão', 'Melhoria', 'Denúncia de conteúdo', 'Algo não funciona', 'Outro assunto'];
  var AREAS = ['O site em geral', 'Crianças', 'Louvores', 'Atividades e jogos', 'Ler a Bíblia', 'Devocional', 'Filmes e séries', 'Professores'];
  var caixa = null, aberto = 0;
  function montar() {
    caixa = document.createElement('dialog');
    caixa.className = 'contato';
    caixa.setAttribute('aria-labelledby', 'ct-titulo');
    caixa.innerHTML =
      '<form method="dialog" class="ct-form">' +
      '<div class="ct-topo"><h2 id="ct-titulo">' + esc(T('Sugestões, melhorias e denúncias')) + '</h2>' +
      '<button class="ct-x" type="button" data-ct-fechar aria-label="' + esc(T('Fechar')) + '">✕</button></div>' +
      '<p class="pequeno">' + esc(T('Conte o que podemos melhorar, sugira algo novo ou avise sobre um conteúdo que não deveria estar aqui.')) + '</p>' +
      '<label>' + esc(T('Como posso te chamar')) + '<input name="nome" autocomplete="nickname" maxlength="60" required></label>' +
      '<label>' + esc(T('Seu melhor e-mail')) + ' <small>(' + esc(T('opcional')) + ')</small><input name="email" type="email" autocomplete="email" maxlength="120"></label>' +
      '<div class="ct-duas"><label>' + esc(T('O assunto')) + '<select name="assunto">' + ASSUNTOS.map(function (a) { return '<option value="' + esc(a) + '">' + esc(T(a)) + '</option>'; }).join('') + '</select></label>' +
      '<label>' + esc(T('Sobre qual parte')) + '<select name="area">' + AREAS.map(function (a) { return '<option value="' + esc(a) + '">' + esc(T(a)) + '</option>'; }).join('') + '</select></label></div>' +
      '<label>' + esc(T('Sua mensagem')) + '<textarea name="msg" rows="5" maxlength="3000" required></textarea></label>' +
      '<label class="ct-mel" aria-hidden="true">Site<input name="site" tabindex="-1" autocomplete="off"></label>' +
      '<p class="ct-aviso">' + esc(API ? T('Sua mensagem vai direto para quem cuida do site. O e-mail é opcional, não aparece para ninguém e só serve para podermos responder você.') : T('Ao enviar, abrimos a página de avisos do projeto no GitHub já preenchida. Lá é só tocar em "Create" (é preciso ter uma conta grátis no GitHub). Os avisos são públicos: se colocar o e-mail, ele ficará visível para todos.')) + '</p>' +
      '<div class="btns"><button class="btn ct-enviar" type="submit">' + ICO_CARTA + '<span>' + esc(API ? T('Enviar') : T('Enviar pelo GitHub')) + '</span></button><button class="btn clara" type="button" data-ct-fechar>' + esc(T('Cancelar')) + '</button></div>' +
      '<p class="ct-ok" role="status" hidden></p>' +
      '</form>';
    document.body.appendChild(caixa);
    caixa.addEventListener('click', function (e) {
      if (e.target === caixa || (e.target.closest && e.target.closest('[data-ct-fechar]'))) caixa.close();
    });
    caixa.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target, v = function (n) { return f.elements[n].value.trim(); };
      var ok = f.querySelector('.ct-ok'), bt = f.querySelector('.ct-enviar');
      var linkGitHub = function () {
      var corpo = '**Nome:** ' + v('nome') + '\n' + (v('email') && !API ? '**E-mail:** ' + v('email') + '\n' : '') +
        '**Assunto:** ' + v('assunto') + '\n**Parte do site:** ' + v('area') + '\n**Página:** ' + location.href.split('#')[0] + '\n\n' + v('msg');
      var titulo = v('assunto') + ' (' + v('area') + '): ' + v('msg').replace(/\s+/g, ' ').slice(0, 60);
      var rot = { 'Sugestão': 'sugestao', 'Melhoria': 'melhoria', 'Denúncia de conteúdo': 'denuncia', 'Algo não funciona': 'problema' }[v('assunto')] || 'contato';
        return REPO + '/issues/new?labels=' + rot + '&title=' + encodeURIComponent(titulo) + '&body=' + encodeURIComponent(corpo);
      };
      if (!API) {
        window.open(linkGitHub(), '_blank', 'noopener');
        ok.textContent = T('Pronto! Confira o aviso na outra aba e toque em "Create". Obrigado por ajudar!'); ok.hidden = false;
        return;
      }
      bt.disabled = true; bt.querySelector('span').textContent = T('Enviando...');
      ok.className = 'ct-ok'; ok.hidden = true;
      fetch(API, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome: v('nome'), email: v('email'), assunto: v('assunto'), area: v('area'), msg: v('msg'), site: v('site'),
          pagina: location.href.split('#')[0], lingua: window.I18N ? I18N.lingua() : 'pt', tempo: Date.now() - aberto })
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.ok) throw j.erro || r.status; }); })
        .then(function () {
          ok.textContent = T('Recebemos sua mensagem. Obrigado por ajudar!'); ok.hidden = false;
          f.elements.msg.value = '';
        })
        .catch(function (erro) {
          ok.className = 'ct-ok erro';
          ok.innerHTML = esc(T(erro === 'muitos' ? 'Muitas mensagens em pouco tempo. Espere um minuto e tente de novo.' : 'Não foi possível enviar agora. Tente de novo daqui a pouco ou envie pelo GitHub:')) +
            (erro === 'muitos' ? '' : ' <a href="' + esc(linkGitHub()) + '" target="_blank" rel="noopener">' + esc(T('Enviar pelo GitHub')) + '</a>');
          ok.hidden = false;
        })
        .then(function () { bt.disabled = false; bt.querySelector('span').textContent = T('Enviar'); });
    });
  }
  function abrir(area) {
    if (!caixa) montar();
    caixa.querySelector('.ct-ok').hidden = true;
    aberto = Date.now();
    if (area && AREAS.indexOf(area) >= 0) caixa.querySelector('[name="area"]').value = area;
    caixa.showModal();
    caixa.querySelector('[name="nome"]').focus();
  }

  document.addEventListener('click', function (e) {
    var w = e.target.closest && e.target.closest('[data-whats]');
    if (w) { e.preventDefault(); whats(w.dataset.whats); return; }
    var c = e.target.closest && e.target.closest('[data-contato]');
    if (c) { e.preventDefault(); abrir(c.dataset.contato); }
  });

  /* botões no rodapé de todas as páginas */
  var rod = document.querySelector('.rodape .in');
  if (rod) {
    var d = document.createElement('div');
    d.className = 'rodape-acoes';
    d.innerHTML = '<button class="btn whats mini" type="button" data-whats="">' + ICO_WHATS + esc(T('Compartilhar no WhatsApp')) + '</button>' +
      '<button class="btn sol mini" type="button" data-contato="">' + ICO_CARTA + esc(T('Sugestões, melhorias e denúncias')) + '</button>';
    rod.appendChild(d);
  }
  document.querySelectorAll('button.whats[data-whats]').forEach(function (b) { if (!b.querySelector('svg')) b.insertAdjacentHTML('afterbegin', ICO_WHATS); });
  window.BD_CONTATO = { abrir: abrir, whats: whats, ICO_WHATS: ICO_WHATS };
})();
