/* Baixar o site para usar sem internet: em Meu progresso e na página dos professores.
   Baixar.ligar(botao, aviso): ao tocar, guarda no aparelho, uma vez só, tudo o que falta.
   A lista vem das próprias páginas (os js e css de cada uma) e do CATALOGO (os arquivos de cada jogo), mais a Bíblia e os
   textos da língua escolhida: arquivo novo não precisa ser escrito aqui. Fora: vídeos do YouTube, que só tocam com internet.
   Guarda direto no mesmo cache do sw.js ('bd-' + versão), para valer mesmo na primeira visita. */
var Baixar = (function () {
  var T = window.I18N ? I18N.t : function (s, v) { return v ? s.replace(/\{(\w+)\}/g, function (m, n) { return v[n]; }) : s; };
  var V = window.I18N ? I18N.versao : '';
  var PAGINAS = ['./', 'atividades', 'professores', 'creditos'];
  var NUCLEO = ['capas', 'conquistas', 'explorador', 'mapa', 'meu-progresso', 'baixar', 'progresso', 'jogos', 'painel'].map(function (x) { return 'js/nucleo/' + x + '.js'; });

  function script(src) {
    return new Promise(function (ok, falha) {
      if (document.querySelector('script[src^="' + src + '"]')) return ok();
      var s = document.createElement('script'); s.src = src + '?v=' + V; s.onload = function () { ok(); }; s.onerror = function () { s.remove(); falha(new Error(src)); };
      document.body.appendChild(s);
    });
  }
  /* a lista dos jogos já existe na página Atividades; na dos professores, chega agora */
  function catalogo() { return window.CATALOGO ? Promise.resolve() : script('js/nucleo/base.js').then(function () { return script('js/nucleo/catalogo.js'); }); }

  function lista(paginas) {
    var a = {}, por = function (f) { a[new URL(f, document.baseURI).href] = 1; }, l = window.I18N ? I18N.lingua() : 'pt';
    paginas.forEach(function (h) { var re = /<(?:script|link)[^>]+(?:src|href)="((?:js|css|favicon)\/[^"]+|manifest\.webmanifest)"/g, m; while ((m = re.exec(h))) por(m[1]); });
    var comV = NUCLEO.slice();
    CATALOGO.forEach(function (j) { comV = comV.concat(j.carregar); });
    if (l !== 'pt') comV = comV.concat(['', '-biblia', '-historia', '-jogos', '-atividades'].map(function (x) { return 'js/i18n/' + l + x + '.js'; }));
    comV.forEach(function (f) { por(f + '?v=' + V); });
    por(window.I18N ? I18N.biblia() : 'js/biblia.js?v=21');
    return Object.keys(a);
  }

  /* andou(feitos, total): chamado a cada arquivo. Resolve com o número de arquivos que não deu para guardar. */
  function tudo(andou) {
    if (!window.caches) return Promise.reject(new Error('sem cache'));
    var c;
    return caches.open('bd-' + V).then(function (x) { c = x; return catalogo(); }).then(function () {
      return Promise.all(PAGINAS.map(function (p) {
        return fetch(p, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(p); var copia = r.clone(); return c.put(new URL(p, document.baseURI).href, copia).then(function () { return r.text(); }); });
      }));
    }).then(function (paginas) {
      var fila = lista(paginas), total = fila.length, feitos = 0;
      /* quatro de cada vez, para não travar aparelho simples; o que falhar é tentado mais duas vezes (internet fraca) */
      function rodada(itens, tentativas) {
        var falhou = [];
        function proximo() {
          var u = itens.shift(); if (!u) return Promise.resolve();
          return c.match(u).then(function (x) { return x || c.add(u); }).then(function () { feitos++; andou(feitos, total); }, function () { falhou.push(u); }).then(proximo);
        }
        return Promise.all([1, 2, 3, 4].map(proximo)).then(function () {
          if (!falhou.length || !tentativas) return falhou.length;
          return new Promise(function (ok) { setTimeout(ok, 800); }).then(function () { return rodada(falhou, tentativas - 1); });
        });
      }
      /* confere no fim se cada arquivo ficou mesmo guardado; o que faltar é baixado de novo antes de dizer "Pronto" */
      function faltando(l) { return Promise.all(l.map(function (u) { return c.match(u).then(function (x) { return x ? null : u; }); })).then(function (r) { return r.filter(Boolean); }); }
      var todos = fila.slice();
      return rodada(fila, 2).then(function (falhas) {
        return falhas ? falhas : faltando(todos).then(function (f) { if (!f.length) return 0; feitos -= f.length; return rodada(f, 1); });
      });
    });
  }

  var PRONTO = function () { return '✅ ' + T('Pronto! Todas as atividades funcionam sem internet neste aparelho.'); };
  /* cada versão nova do site troca os arquivos guardados: quem baixou a anterior fica sabendo aqui */
  function ligar(botao, aviso) {
    var antes = ''; try { antes = localStorage.getItem('bd-baixou') || ''; } catch (e) { }
    if (antes) aviso.textContent = antes === V ? PRONTO() : T('O site ganhou uma versão nova. Toque no botão para guardar de novo.');
    botao.addEventListener('click', function () {
      if (botao.disabled) return;
      botao.disabled = true; aviso.textContent = T('Baixando...');
      tudo(function (n, t) { aviso.textContent = T('Baixando: {n} de {t}', { n: n, t: t }); }).then(function (falhas) {
        aviso.textContent = falhas ? T('Não deu para baixar tudo. Confira a internet e tente de novo.') : PRONTO();
        if (!falhas) try { localStorage.setItem('bd-baixou', V); } catch (e) { }
      }, function (e) {
        aviso.textContent = e && e.message === 'sem cache' ? T('Este navegador não deixa guardar as atividades. Tente fora da aba anônima.') : T('Não deu para baixar tudo. Confira a internet e tente de novo.');
      }).then(function () { botao.disabled = false; });
    });
  }
  /* página dos professores: o botão já está no HTML */
  var prof = document.getElementById('prof-baixar');
  if (prof) ligar(prof, document.getElementById('prof-baixar-msg'));
  return { tudo: tudo, ligar: ligar };
})();
