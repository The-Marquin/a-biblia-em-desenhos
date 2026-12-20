/* Bingo bíblico (I04): cartelas numeradas para imprimir, com nomes de personagens da Bíblia, e o sorteio na
   tela. A tela mostra uma dica ("A arca e os animais"); quem tiver o nome na cartela (Noé) marca.
   Cada número de cartela gera sempre as mesmas casas, então dá para conferir quem gritou "Bingo!".
   Os nomes e as dicas vêm de PARES (js/atividades-dados.js), já traduzidos. */
(function () {
  var CASAS = 16;
  /* números pseudoaleatórios a partir de uma semente (a mesma cartela sai sempre igual) */
  function rng(s) {
    return function () {
      s = s + 0x6D2B79F5 | 0;
      var t = Math.imul(s ^ s >>> 15, 1 | s);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function cartela(n, total) {
    var r = rng(n * 7919 + 101), a = [];
    for (var i = 0; i < total; i++) a.push(i);
    for (i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; }
    return a.slice(0, CASAS);
  }
  /* linhas, colunas e diagonais completas; e se a cartela está cheia */
  function conferir(casas, saiu) {
    var m = casas.map(function (i) { return saiu.indexOf(i) >= 0; }), linhas = 0;
    for (var k = 0; k < 4; k++) {
      if (m[k * 4] && m[k * 4 + 1] && m[k * 4 + 2] && m[k * 4 + 3]) linhas++;
      if (m[k] && m[k + 4] && m[k + 8] && m[k + 12]) linhas++;
    }
    if (m[0] && m[5] && m[10] && m[15]) linhas++;
    if (m[3] && m[6] && m[9] && m[12]) linhas++;
    var marcadas = m.filter(Boolean).length;
    return { m: m, linhas: linhas, cheia: marcadas === CASAS, faltam: CASAS - marcadas };
  }

  Jogos.registrar('bingo', {
    iniciar: function (el, c) {
      var T = c.T, esc = c.esc, P = window.PARES || [];
      var st = c.guarda.ler('bingo', null);
      if (!st || !Array.isArray(st.o) || st.o.length !== P.length) st = novo();
      function novo() { return { o: c.embaralhar(P.map(function (x, i) { return i; })), k: 0, ver: false, qtd: 8 }; }
      function guardar() { c.guarda.por('bingo', st); }
      var saiu = function () { return st.o.slice(0, st.k); };

      function desenhar() {
        var atual = st.k ? P[st.o[st.k - 1]] : null, fim = st.k >= P.length;
        el.innerHTML = '<div class="bg">' +
          '<div class="painel-jogo bg-sorteio"><div class="corpo st-centro-col">' +
          '<p class="st-rodada">' + esc(T('Sorteados: {a} de {b}', { a: st.k, b: P.length })) + '</p>' +
          (atual ? '<p class="st-instr">' + esc(T('Leia a dica em voz alta. Quem tiver o nome na cartela, marca!')) + '</p>' +
            '<div class="st-carta bg-dica"><small>' + esc(T('Dica')) + '</small><b>' + esc(atual[1]) + '</b>' +
            (st.ver ? '<small class="bg-nome">' + esc(atual[0]) + '</small>' : '') + '</div>' +
            '<div class="btns st-centro">' + (st.ver ? c.biblia(atual[2]) : '<button class="btn clara" type="button" data-ver>👀 ' + esc(T('Mostrar o nome')) + '</button>') + '</div>'
            : '<p class="st-instr">' + esc(T('Imprima as cartelas, entregue uma para cada pessoa ou equipe e toque em Sortear.')) + '</p>') +
          '<div class="btns st-centro">' + (fim ? '<p class="st-nota">' + esc(T('Todos os nomes já saíram.')) + '</p>' :
            '<button class="btn sol grande" type="button" data-sortear>🎲 ' + esc(T(st.k ? 'Sortear o próximo' : 'Sortear')) + '</button>') + '</div>' +
          (st.k ? '<div class="bg-saiu"><p class="st-leg">' + esc(T('Já saíram')) + '</p><ul>' + saiu().slice().reverse().map(function (i) { return '<li>' + esc(P[i][0]) + '</li>'; }).join('') + '</ul></div>' : '') +
          '</div></div>' +
          '<div class="bg-lado">' +
          '<div class="painel-jogo"><div class="corpo"><h3>✔ ' + esc(T('Conferir cartela')) + '</h3><p class="st-nota">' + esc(T('Alguém gritou “Bingo!”? Digite o número da cartela.')) + '</p>' +
          '<form class="bg-conf" data-conf><label><span class="sr">' + esc(T('Número da cartela')) + '</span><input type="number" min="1" max="999" inputmode="numeric" placeholder="' + esc(T('Nº')) + '" required></label><button class="btn sol" type="submit">' + esc(T('Conferir')) + '</button></form><div class="bg-res" aria-live="polite"></div></div></div>' +
          '<div class="painel-jogo"><div class="corpo"><h3>🖨️ ' + esc(T('Cartelas para imprimir')) + '</h3><p class="st-nota">' + esc(T('Cada folha tem 4 cartelas diferentes, numeradas.')) + '</p>' +
          '<div class="st-chips" data-qtd>' + [4, 8, 12, 20, 32, 40].map(function (n) { return '<button class="chip" type="button" data-v="' + n + '" aria-pressed="' + (st.qtd === n) + '">' + n + '</button>'; }).join('') + '</div>' +
          '<div class="btns"><button class="btn sol" type="button" data-imprimir>🖨️ ' + esc(T('Imprimir {n} cartelas', { n: st.qtd })) + '</button></div></div></div>' +
          '<div class="btns st-centro"><button class="btn clara" type="button" data-zerar>🔄 ' + esc(T('Começar um bingo novo')) + '</button></div>' +
          '</div></div>';
      }

      function grade(n, marcas) {
        var casas = cartela(n, P.length);
        return '<table class="bg-cartela"><caption>' + esc(T('Cartela nº {n}', { n: n })) + '</caption><tbody>' + [0, 1, 2, 3].map(function (l) {
          return '<tr>' + [0, 1, 2, 3].map(function (k) { var x = l * 4 + k, on = marcas && marcas[x]; return '<td' + (on ? ' class="on"' : '') + '>' + (on ? '<i aria-hidden="true">✔</i>' : '') + esc(P[casas[x]][0]) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table>';
      }

      function imprimir() {
        var w = window.open('', '_blank');
        if (!w) { alert(T('O navegador bloqueou a janela de impressão. Permita janelas deste site e tente de novo.')); return; }
        var cs = [];
        for (var n = 1; n <= st.qtd; n++) {
          var casas = cartela(n, P.length);
          cs.push('<div class="c"><h1>✝ ' + esc(T('Bingo bíblico')) + '</h1><p class="n">' + esc(T('Cartela nº {n}', { n: n })) + '</p><div class="g">' + casas.map(function (i) { return '<div>' + esc(P[i][0]) + '</div>'; }).join('') + '</div><p class="r">' + esc(T('Marque o nome quando ouvir a dica. Quatro em linha, coluna ou diagonal: Bingo!')) + '</p><p class="s">' + esc(T('A Bíblia em Desenhos')) + ' · abibliaemdesenhos.com.br</p></div>');
        }
        var folhas = [];
        for (var i = 0; i < cs.length; i += 4) folhas.push('<section>' + cs.slice(i, i + 4).join('') + '</section>');
        w.document.write('<!DOCTYPE html><html lang="' + esc(document.documentElement.lang || 'pt-BR') + '"><head><meta charset="utf-8"><title>' + esc(T('Bingo bíblico')) + '</title><style>' +
          '@page{size:A4 portrait;margin:8mm}*{box-sizing:border-box}body{margin:0;font-family:Nunito,Arial,sans-serif;color:#22303c}' +
          'section{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:6mm;height:277mm;page-break-after:always;break-after:page}section:last-child{page-break-after:auto;break-after:auto}' +
          '.c{border:2.5px solid #22303c;border-radius:5mm;padding:4mm;display:flex;flex-direction:column}' +
          'h1{font-size:17pt;margin:0;text-align:center}.n{margin:0 0 2mm;text-align:center;font-weight:700;font-size:11pt}' +
          '.g{flex:1;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);border:1.5px solid #22303c}.g div{border:1.5px solid #22303c;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:700;font-size:10.5pt;padding:1mm;line-height:1.15;hyphens:auto;overflow-wrap:normal}' +
          '.r{font-size:8pt;margin:2mm 0 0;text-align:center}.s{font-size:7pt;margin:1mm 0 0;text-align:center;color:#666}' +
          '</style></head><body>' + folhas.join('') + '<script>onload=function(){setTimeout(function(){print()},300)}<\/script></body></html>');
        w.document.close();
        if (window.Progresso) Progresso.concluir('bingo', { estrelas: 3 });
      }

      el.onclick = function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.hasAttribute('data-sortear')) {
          if (st.k < P.length) { st.k++; st.ver = false; guardar(); c.som('brilho'); desenhar(); var s = el.querySelector('[data-sortear]') || el.querySelector('[data-ver]'); if (s) s.focus({ preventScroll: true }); }
        } else if (b.hasAttribute('data-ver')) { st.ver = true; guardar(); c.som('toque'); desenhar(); var p = el.querySelector('[data-sortear]'); if (p) p.focus({ preventScroll: true }); }
        else if (b.dataset.v && b.parentNode.hasAttribute('data-qtd')) { st.qtd = +b.dataset.v; guardar(); desenhar(); }
        else if (b.hasAttribute('data-imprimir')) imprimir();
        else if (b.hasAttribute('data-zerar')) {
          if (st.k && !confirm(T('Começar um bingo novo? Os nomes que já saíram vão ser apagados.'))) return;
          var q = st.qtd; st = novo(); st.qtd = q; guardar(); desenhar();
        }
      };
      el.onsubmit = function (e) {
        if (!e.target.hasAttribute('data-conf')) return;
        e.preventDefault();
        var n = Math.floor(+e.target.querySelector('input').value), caixa = el.querySelector('.bg-res');
        if (!(n >= 1 && n <= 999)) return;
        var r = conferir(cartela(n, P.length), saiu());
        var msg = r.cheia ? T('Cartela cheia! Bingo completo!') : r.linhas ? T('Bingo! Uma linha completa.') : T('Ainda não é bingo. Faltam {n} nomes para a cartela cheia.', { n: r.faltam });
        caixa.innerHTML = '<p class="bg-msg ' + (r.linhas || r.cheia ? 'sim' : 'nao') + '">' + esc(msg) + '</p>' + grade(n, r.m);
        if (r.linhas || r.cheia) {
          if (window.Progresso) Progresso.concluir('bingo', { estrelas: 3 });
          c.som('vitoria');
          if (c.voz && c.voz.confete) c.voz.confete(80);
        } else c.som('erro');
      };
      desenhar();
    },
    parar: function () { }
  });
})();
