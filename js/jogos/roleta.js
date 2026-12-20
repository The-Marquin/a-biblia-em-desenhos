/* Roleta bíblica (I03): as equipes giram a roleta, uma de cada vez, e fazem a prova em que ela parar:
   pergunta, verdadeiro ou falso, quem sou eu, versículo, mímica, desenho, desafio ou bônus.
   Usa o motor js/nucleo/sorteio.js. */
(function () {
  var FATIAS = ['pergunta', 'mimica', 'vf', 'desafio', 'quem', 'desenho', 'versiculo', 'bonus'];

  Jogos.registrar('roleta', {
    iniciar: function (el, c) {
      var T = c.T, esc = c.esc;
      function comecar() {
        Sorteio.zerar();
        Sorteio.preparar(el, {
          chave: 'roleta', titulo: T('Roleta bíblica'), arte: Sorteio.roleta(FATIAS.map(function (f) { return Sorteio.TIPOS[f]; })),
          texto: T('Cada equipe gira a roleta na sua vez e faz a prova em que ela parar. Quem fizer mais pontos vence!'),
          opcoes: [
            { id: 'voltas', t: T('Quantas vezes cada equipe gira?'), v: [[3, '3'], [5, '5'], [8, '8']], p: 3 },
            { id: 'nivel', t: T('Cartas de mímica e desenho'), v: [[0, T('Fáceis')], [1, T('Médias')], [2, T('Todas')]], p: c.nivel() },
            { id: 'tempo', t: T('Tempo da mímica e do desenho'), v: [[45, '45 s'], [60, '60 s'], [90, '90 s']], p: 60 }
          ]
        }).then(function (r) { if (c.vivo()) jogar(r.equipes, r.op); });
      }
      function jogar(eq, op) {
        var total = op.voltas * eq.length, feitas = 0;
        function vez() {
          if (!c.vivo()) return;
          if (feitas >= total) { Sorteio.podio(el, eq, { id: 'roleta', deNovo: comecar }); return; }
          var i = feitas % eq.length, x = eq[i];
          Sorteio.subir(el);
          el.innerHTML = '<div class="painel-jogo st-prova" style="--c:' + x.cor + '"><div class="corpo st-centro-col">' + Sorteio.placar(eq, i) +
            '<p class="st-rodada">' + esc(T('Rodada {a} de {b}', { a: Math.floor(feitas / eq.length) + 1, b: op.voltas })) + '</p>' +
            '<p class="st-vez" style="--c:' + x.cor + '"><i aria-hidden="true"></i> ' + esc(T('Vez de: {n}', { n: x.nome })) + '</p>' +
            Sorteio.roleta(FATIAS.map(function (f) { return Sorteio.TIPOS[f]; })) +
            '<p class="st-caiu" aria-live="polite"></p><div class="btns st-centro"><button class="btn sol grande" type="button" data-girar>🎡 ' + esc(T('Girar a roleta')) + '</button></div></div></div>';
          var bt = el.querySelector('[data-girar]');
          bt.focus({ preventScroll: true });
          bt.onclick = function () {
            bt.disabled = true;
            Sorteio.girar(el, FATIAS.length).then(function (k) {
              if (!c.vivo()) return;
              var tipo = FATIAS[k], tp = Sorteio.TIPOS[tipo];
              el.querySelector('.st-caiu').textContent = T('Caiu em: {t}!', { t: tp.ic + ' ' + T(tp.t) });
              c.som('brilho');
              setTimeout(function () {
                if (!c.vivo()) return;
                Sorteio.prova(el, tipo, { equipe: x, nivel: op.nivel, tempo: op.tempo, topo: Sorteio.placar(eq, i) }).then(function (r) {
                  if (r.equipe) r.equipe.p += r.pontos;
                  feitas++;
                  vez();
                });
              }, 1100);
            });
          };
        }
        vez();
      }
      comecar();
    },
    parar: function () { Sorteio.parar(); }
  });
})();
