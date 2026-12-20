/* Mímica bíblica (I05) e Desenhe e adivinhe (I06): uma pessoa da equipe vê a carta escondida dos outros
   e faz a mímica ou o desenho; a equipe tenta adivinhar antes de o tempo acabar.
   Usa o motor js/nucleo/sorteio.js. */
(function () {
  Jogos.registrar('mimica', {
    iniciar: function (el, c) {
      var T = c.T, esc = c.esc;
      function comecar() {
        Sorteio.zerar();
        Sorteio.preparar(el, {
          chave: 'mimica', titulo: T('Mímica e desenho bíblico'),
          arte: '<div class="st-icones">🎭 ✏️</div>',
          texto: T('Na vez da equipe, uma pessoa olha a carta sem os outros verem e faz a mímica ou o desenho. Se a equipe adivinhar antes de o tempo acabar, ganha 3 pontos.'),
          opcoes: [
            { id: 'modo', t: T('Como jogar?'), v: [['mimica', '🎭 ' + T('Mímica')], ['desenho', '✏️ ' + T('Desenhe e adivinhe')], ['os-dois', '🔀 ' + T('Um de cada vez')]], p: 'mimica' },
            { id: 'voltas', t: T('Quantas vezes cada equipe joga?'), v: [[2, '2'], [3, '3'], [5, '5']], p: 3 },
            { id: 'nivel', t: T('Cartas'), v: [[0, T('Fáceis')], [1, T('Médias')], [2, T('Todas')]], p: c.nivel() },
            { id: 'tempo', t: T('Tempo'), v: [[45, '45 s'], [60, '60 s'], [90, '90 s']], p: 60 }
          ]
        }).then(function (r) { if (c.vivo()) jogar(r.equipes, r.op); });
      }
      function jogar(eq, op) {
        var total = op.voltas * eq.length, feitas = 0;
        function vez() {
          if (!c.vivo()) return;
          if (feitas >= total) { Sorteio.podio(el, eq, { id: 'mimica', deNovo: comecar }); return; }
          var i = feitas % eq.length, rodada = Math.floor(feitas / eq.length);
          var tipo = op.modo === 'os-dois' ? (rodada % 2 ? 'desenho' : 'mimica') : op.modo;
          var topo = Sorteio.placar(eq, i) + '<p class="st-rodada">' + esc(T('Rodada {a} de {b}', { a: rodada + 1, b: op.voltas })) + '</p>';
          Sorteio.prova(el, tipo, { equipe: eq[i], nivel: op.nivel, tempo: op.tempo, topo: topo }).then(function (r) {
            if (r.equipe) r.equipe.p += r.pontos;
            feitas++;
            vez();
          });
        }
        vez();
      }
      comecar();
    },
    parar: function () { Sorteio.parar(); }
  });
})();
