/* Gincana bíblica (I07): o professor escolhe as provas e o número de rodadas. Em cada rodada todas as
   equipes fazem a mesma prova. No placar, + e − dão ou tiram pontos à mão (para provas fora da tela).
   Usa o motor js/nucleo/sorteio.js. */
(function () {
  var PROVAS = ['pergunta', 'vf', 'quem', 'versiculo', 'mimica', 'desenho', 'desafio'];

  Jogos.registrar('gincana', {
    iniciar: function (el, c) {
      var T = c.T, esc = c.esc, TP = Sorteio.TIPOS;
      function comecar() {
        Sorteio.zerar();
        Sorteio.preparar(el, {
          chave: 'gincana', titulo: T('Gincana bíblica'), arte: '<div class="st-icones">🏁 🏅 🏆</div>',
          texto: T('Escolha as provas e quantas rodadas a gincana vai ter. Em cada rodada, todas as equipes fazem a mesma prova.'),
          opcoes: [
            { id: 'provas', t: T('Provas (toque para ligar ou desligar)'), multi: true, v: PROVAS.map(function (p) { return [p, TP[p].ic + ' ' + T(TP[p].t)]; }), p: ['pergunta', 'vf', 'quem', 'mimica', 'desafio'] },
            { id: 'rodadas', t: T('Rodadas'), v: [[3, '3'], [5, '5'], [7, '7']], p: 5 },
            { id: 'nivel', t: T('Cartas de mímica e desenho'), v: [[0, T('Fáceis')], [1, T('Médias')], [2, T('Todas')]], p: c.nivel() }
          ]
        }).then(function (r) { if (c.vivo()) jogar(r.equipes, r.op); });
      }
      function jogar(eq, op) {
        /* a ordem das provas é sorteada, sem repetir até usar todas */
        var fila = [];
        for (var k = 0; fila.length < op.rodadas; k++) fila = fila.concat(c.embaralhar(op.provas));
        fila = fila.slice(0, op.rodadas);
        var rodada = 0;
        function abertura() {
          if (!c.vivo()) return;
          if (rodada >= fila.length) { Sorteio.podio(el, eq, { id: 'gincana', deNovo: comecar }); return; }
          var tp = TP[fila[rodada]];
          Sorteio.subir(el);
          el.innerHTML = '<div class="painel-jogo st-prova"><div class="corpo st-centro-col">' +
            '<p class="st-rodada">' + esc(T('Rodada {a} de {b}', { a: rodada + 1, b: fila.length })) + '</p>' +
            '<div class="st-abre"><span aria-hidden="true">' + tp.ic + '</span><h3>' + esc(T(tp.t)) + '</h3><p>' + esc(T(tp.p === 1 ? 'vale 1 ponto' : 'vale {n} pontos', { n: tp.p })) + '</p></div>' +
            '<p class="st-nota">' + esc(T('Use + e − no placar para dar ou tirar pontos à mão.')) + '</p>' + '<div class="st-placar-caixa">' + Sorteio.placar(eq, -1, true) + '</div>' +
            '<div class="btns st-centro"><button class="btn sol grande" type="button" data-ir>▶ ' + esc(T('Começar a rodada')) + '</button>' +
            (rodada > 0 ? '<button class="btn clara" type="button" data-fim>🏁 ' + esc(T('Terminar a gincana agora')) + '</button>' : '') + '</div></div></div>';
          Sorteio.ajustes(el.querySelector('.st-placar-caixa'), eq);
          var ir = el.querySelector('[data-ir]');
          ir.focus({ preventScroll: true });
          ir.onclick = function () { equipe(0); };
          var f = el.querySelector('[data-fim]');
          if (f) f.onclick = function () { rodada = fila.length; abertura(); };
        }
        function equipe(i) {
          if (!c.vivo()) return;
          if (i >= eq.length) { rodada++; abertura(); return; }
          var topo = Sorteio.placar(eq, i) + '<p class="st-rodada">' + esc(T('Rodada {a} de {b}', { a: rodada + 1, b: fila.length })) + '</p>';
          Sorteio.prova(el, fila[rodada], { equipe: eq[i], nivel: op.nivel, tempo: 60, topo: topo }).then(function (r) {
            if (r.equipe) r.equipe.p += r.pontos;
            equipe(i + 1);
          });
        }
        abertura();
      }
      comecar();
    },
    parar: function () { Sorteio.parar(); }
  });
})();
