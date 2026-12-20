/* Quiz em equipes (I02): as perguntas do Quiz, uma equipe de cada vez, com placar. Se a equipe errar,
   a pergunta passa para a próxima. Bom para a tela grande da sala (modo apresentação).
   Usa o motor js/nucleo/sorteio.js e o banco do Quiz (js/atividades-dados.js). */
(function () {
  Jogos.registrar('quiz-equipes', {
    iniciar: function (el, c) {
      var T = c.T, esc = c.esc;
      function comecar() {
        Sorteio.zerar();
        Sorteio.preparar(el, {
          chave: 'quiz-equipes', titulo: T('Quiz em equipes'), arte: '<div class="st-icones">❓ 🏆</div>',
          texto: T('Cada equipe responde uma pergunta na sua vez e ganha 2 pontos se acertar. Se errar, a próxima equipe pode responder e ganhar os pontos.'),
          opcoes: [
            { id: 'tema', t: T('Tema'), v: [['tudo', T('Toda a Bíblia')], ['at', T('Antigo Testamento')], ['nt', T('Jesus e a igreja')], ['biblia', T('Conhecendo a Bíblia')]], p: 'tudo' },
            { id: 'voltas', t: T('Perguntas para cada equipe'), v: [[3, '3'], [5, '5'], [8, '8']], p: 5 },
            { id: 'tempo', t: T('Relógio'), v: [[0, T('Sem relógio')], [20, '20 s'], [40, '40 s']], p: 0 }
          ]
        }).then(function (r) { if (c.vivo()) jogar(r.equipes, r.op); });
      }
      function jogar(eq, op) {
        var total = op.voltas * eq.length, feitas = 0;
        function vez() {
          if (!c.vivo()) return;
          if (feitas >= total) { Sorteio.podio(el, eq, { id: 'quiz-equipes', deNovo: comecar }); return; }
          var i = feitas % eq.length;
          var topo = Sorteio.placar(eq, i) + '<p class="st-rodada">' + esc(T('Pergunta {a} de {b}', { a: feitas + 1, b: total })) + '</p>';
          Sorteio.prova(el, 'pergunta', { equipe: eq[i], repasse: eq.length > 1 ? eq[(i + 1) % eq.length] : null, tema: op.tema, tempo: +op.tempo || 0, topo: topo }).then(function (r) {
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
