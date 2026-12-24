/* Núcleo (motor "sorteio"): o que os jogos de turma e família têm em comum. Equipes e placar, roleta,
   relógio, cartas sorteadas sem repetir e as provas (pergunta, verdadeiro ou falso, quem sou eu, versículo,
   mímica, desenhe, desafio e bônus). Usado pela Roleta, Mímica, Bingo, Quiz em equipes e Gincana.
   Os nomes das equipes ficam só na tela: não são guardados no aparelho. Padrão em docs/GAME_ENGINE.md. */
var Sorteio = (function () {
  var T = BD.T, esc = BD.esc;
  var VOZ = window.Interacao;
  function som(n) { try { if (VOZ && VOZ.som[n]) VOZ.som[n](); } catch (e) { } }
  var ref = function (r) { return window.I18N && I18N.ref ? I18N.ref(r) : r; };
  var calmo = function () { return !!(VOZ && VOZ.calmo && VOZ.calmo()); };

  var CORES = [['Equipe Azul', '#3d7be0'], ['Equipe Vermelha', '#e0574d'], ['Equipe Verde', '#3aa457'], ['Equipe Amarela', '#f0b81c']];

  /* cartas de mímica e de desenho: [o que fazer, tipo, referência, nível 0 fácil · 1 médio · 2 difícil] */
  var MIMICA = [
    ['Noé construindo a arca', 'história', 'Gênesis 6:14', 0],
    ['Os animais entrando na arca', 'história', 'Gênesis 7:9', 0],
    ['A pomba com a folha no bico', 'história', 'Gênesis 8:11', 0],
    ['O arco-íris depois do dilúvio', 'coisa', 'Gênesis 9:13', 0],
    ['Moisés abrindo o mar com o cajado', 'história', 'Êxodo 14:21', 0],
    ['Davi derrubando Golias', 'história', '1 Samuel 17:49', 0],
    ['Jonas engolido pelo grande peixe', 'história', 'Jonas 1:17', 0],
    ['Daniel na cova dos leões', 'história', 'Daniel 6:16', 0],
    ['O bebê Jesus na manjedoura', 'história', 'Lucas 2:7', 0],
    ['Pedro lançando a rede', 'história', 'Lucas 5:6', 0],
    ['Zaqueu subindo na árvore', 'história', 'Lucas 19:4', 0],
    ['O bom pastor com a ovelha nos ombros', 'história', 'Lucas 15:5', 0],
    ['Cinco pães e dois peixes', 'coisa', 'João 6:9', 0],
    ['Jacó sonhando com a escada', 'história', 'Gênesis 28:12', 1],
    ['As muralhas de Jericó caindo', 'história', 'Josué 6:20', 1],
    ['Sansão empurrando as colunas', 'história', 'Juízes 16:29', 1],
    ['Rute colhendo espigas no campo', 'história', 'Rute 2:2', 1],
    ['Samuel ouvindo a voz de Deus à noite', 'história', '1 Samuel 3:10', 1],
    ['Elias e o fogo que caiu do céu', 'história', '1 Reis 18:38', 1],
    ['Ester diante do rei', 'história', 'Ester 5:2', 1],
    ['Os pastores ouvindo os anjos', 'história', 'Lucas 2:13', 1],
    ['Os magos seguindo a estrela', 'história', 'Mateus 2:9', 1],
    ['João batizando Jesus no rio Jordão', 'história', 'Mateus 3:16', 1],
    ['Jesus acalmando a tempestade', 'história', 'Marcos 4:39', 1],
    ['Jesus andando sobre as águas', 'história', 'Mateus 14:25', 1],
    ['Pedro afundando na água', 'história', 'Mateus 14:30', 1],
    ['O semeador espalhando as sementes', 'parábola', 'Mateus 13:3', 1],
    ['A casa construída sobre a rocha', 'parábola', 'Mateus 7:24', 1],
    ['O bom samaritano cuidando do ferido', 'parábola', 'Lucas 10:34', 1],
    ['O filho pródigo voltando para casa', 'parábola', 'Lucas 15:20', 1],
    ['Jesus lavando os pés dos discípulos', 'história', 'João 13:5', 1],
    ['Moisés diante da sarça que ardia', 'história', 'Êxodo 3:2', 2],
    ['José explicando os sonhos do faraó', 'história', 'Gênesis 41:25', 2],
    ['O povo recolhendo o maná', 'história', 'Êxodo 16:17', 2],
    ['Gideão e os 300 com tochas e trombetas', 'história', 'Juízes 7:20', 2],
    ['Naamã mergulhando sete vezes no rio Jordão', 'história', '2 Reis 5:14', 2],
    ['Neemias reconstruindo os muros', 'história', 'Neemias 2:17', 2],
    ['A mulher varrendo a casa para achar a moeda', 'parábola', 'Lucas 15:8', 2],
    ['A viúva dando duas moedinhas no templo', 'história', 'Marcos 12:42', 2],
    ['O leproso que voltou para agradecer', 'história', 'Lucas 17:15', 2],
    ['Bartimeu, o cego que voltou a ver', 'história', 'Marcos 10:52', 2],
    ['O túmulo vazio', 'história', 'Mateus 28:6', 2],
    ['Tomé tocando nas marcas de Jesus', 'história', 'João 20:27', 2],
    ['Paulo caindo no caminho de Damasco', 'história', 'Atos 9:4', 2],
    ['Paulo e Silas cantando na prisão', 'história', 'Atos 16:25', 2]
  ];
  var TIPO_CARTA = { 'história': 'Uma história', 'parábola': 'Uma parábola de Jesus', 'coisa': 'Uma coisa da Bíblia' };

  /* desafios para a equipe cumprir: [o desafio, resposta ou exemplo, referência] */
  var DESAFIOS = [
    ['Digam os nomes dos quatro evangelhos.', 'Mateus, Marcos, Lucas e João.', ''],
    ['Digam o primeiro e o último livro da Bíblia.', 'Gênesis e Apocalipse.', ''],
    ['Digam quantos livros tem a Bíblia.', '66 livros: 39 no Antigo Testamento e 27 no Novo Testamento.', ''],
    ['Digam 3 livros do Antigo Testamento.', 'Por exemplo: Gênesis, Êxodo, Salmos, Provérbios e Isaías.', ''],
    ['Digam 3 livros do Novo Testamento.', 'Por exemplo: Mateus, João, Atos, Romanos e Apocalipse.', ''],
    ['Digam o nome de 3 dos 12 apóstolos de Jesus.', 'Pedro, André, Tiago, João, Filipe, Bartolomeu, Tomé, Mateus, Tiago filho de Alfeu, Tadeu, Simão e Judas Iscariotes.', 'Mateus 10:2'],
    ['Digam 3 frutos do Espírito.', 'Amor, alegria, paz, paciência, amabilidade, bondade, fidelidade, mansidão e domínio próprio.', 'Gálatas 5:22'],
    ['Digam um dos Dez Mandamentos.', 'Por exemplo: honre seu pai e sua mãe.', 'Êxodo 20:12'],
    ['Digam o que Deus criou no primeiro dia.', 'A luz.', 'Gênesis 1:3'],
    ['Digam quantos dias e quantas noites choveu no dilúvio.', 'Quarenta dias e quarenta noites.', 'Gênesis 7:12'],
    ['Digam em que cidade Jesus nasceu.', 'Em Belém, na Judeia.', 'Mateus 2:1'],
    ['Digam o nome da mãe de Jesus e do marido dela.', 'Maria e José.', 'Mateus 1:16'],
    ['Digam 3 animais que aparecem na Bíblia.', 'Por exemplo: ovelha, leão, jumento, camelo, pomba e peixe.', ''],
    ['Achem o Salmo 23 numa Bíblia e leiam o primeiro versículo.', 'O SENHOR é meu pastor, nada me faltará.', 'Salmos 23:1'],
    ['Contem a história de Zaqueu em poucas palavras.', 'Zaqueu subiu numa árvore para ver Jesus. Jesus foi à casa dele, e Zaqueu mudou de vida.', 'Lucas 19:1'],
    ['Falem juntos um versículo que vocês sabem de cor.', '', ''],
    ['Cantem juntos um trecho de um louvor.', '', ''],
    ['Façam juntos uma oração curta de agradecimento.', '', '']
  ];

  /* tipos de prova: nome, ícone, pontos e o nome curto que vai na roleta */
  var TIPOS = {
    pergunta: { t: 'Pergunta', ic: '❓', p: 2, curto: 'Pergunta', cor: '#7fb6ff' },
    vf: { t: 'Verdadeiro ou falso', ic: '⚖️', p: 1, curto: 'V ou F', cor: '#ffd36b' },
    quem: { t: 'Quem sou eu?', ic: '🕵️', p: 3, curto: 'Quem sou eu?', cor: '#ff9f80' },
    versiculo: { t: 'Complete o versículo', ic: '📖', p: 2, curto: 'Versículo', cor: '#9be07f' },
    mimica: { t: 'Mímica', ic: '🎭', p: 3, curto: 'Mímica', cor: '#d6a6ff' },
    desenho: { t: 'Desenhe e adivinhe', ic: '✏️', p: 3, curto: 'Desenhe', cor: '#7fe0d6' },
    desafio: { t: 'Desafio', ic: '🏅', p: 2, curto: 'Desafio', cor: '#ffb3d1' },
    bonus: { t: 'Bônus', ic: '🎁', p: 1, curto: 'Bônus', cor: '#fff0a6' }
  };

  /* ---------- cartas sem repetir (até acabar a lista) ---------- */
  var usados = {};
  function pegar(nome, lista, filtro) {
    var ok = []; lista.forEach(function (x, i) { if (!filtro || filtro(x)) ok.push(i); });
    if (!ok.length) ok = lista.map(function (x, i) { return i; });
    var u = usados[nome] || (usados[nome] = []);
    var livres = ok.filter(function (i) { return u.indexOf(i) < 0; });
    if (!livres.length) { u.length = 0; livres = ok; }
    var i = livres[Math.floor(Math.random() * livres.length)];
    u.push(i);
    return lista[i];
  }

  /* ---------- relógios ativos (param todos quando a pessoa sai do jogo) ---------- */
  var relogios = [];
  function parar() { relogios.forEach(function (r) { r.parar(); }); relogios = []; }
  function zerar() { parar(); usados = {}; }

  /* relógio em contagem regressiva desenhado dentro de caixa; fim() quando acaba */
  function relogio(caixa, seg, fim) {
    var total = seg * 1000, t0 = Date.now(), ultimo = seg, id;
    caixa.innerHTML = '<div class="st-relogio" role="timer" aria-live="off"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" class="st-rel-f"/><circle cx="50" cy="50" r="44" class="st-rel-a" pathLength="100"/></svg><b>' + seg + '</b></div>';
    var b = caixa.querySelector('b'), arco = caixa.querySelector('.st-rel-a'), roda = caixa.firstChild;
    var r = {
      parar: function () { clearInterval(id); },
      resta: function () { return Math.max(0, total - (Date.now() - t0)); }
    };
    function passo() {
      var resta = r.resta(), s = Math.ceil(resta / 1000);
      arco.style.strokeDashoffset = String(100 - resta / total * 100);
      if (s !== ultimo) { ultimo = s; b.textContent = s; if (s <= 5 && s > 0) { roda.classList.add('pouco'); som('toque'); } }
      if (resta <= 0) { r.parar(); som('erro'); if (fim) fim(); }
    }
    id = setInterval(passo, 200);
    relogios.push(r);
    return r;
  }

  /* ---------- tela de preparação: equipes e opções ---------- */
  /* o: { chave, titulo, texto, equipes (true), opcoes: [{ id, t, v: [[valor, rótulo]], p, multi }], botao } */
  function preparar(el, o) {
    return new Promise(function (ok) {
      var pref = BD.guarda.ler(o.chave, {}) || {};
      var qtd = Math.min(4, Math.max(2, pref.qtd || 2));
      var op = {};
      (o.opcoes || []).forEach(function (x) {
        var v = pref[x.id];
        var valida = function (y) { return x.v.some(function (z) { return String(z[0]) === String(y); }); };
        if (x.multi) op[x.id] = Array.isArray(v) && v.filter(valida).length ? v.filter(valida) : x.p.slice();
        else op[x.id] = v !== undefined && valida(v) ? v : x.p;
      });
      var nomes = CORES.map(function (c) { return T(c[0]); });
      function chips(id, lista, atual, multi) {
        return '<div class="st-chips" data-g="' + id + '"' + (multi ? ' data-multi' : '') + '>' + lista.map(function (z) {
          var on = multi ? atual.map(String).indexOf(String(z[0])) >= 0 : String(atual) === String(z[0]);
          return '<button class="chip" type="button" data-v="' + esc(z[0]) + '" aria-pressed="' + on + '">' + esc(z[1]) + '</button>';
        }).join('') + '</div>';
      }
      function desenhar() {
        el.innerHTML = '<div class="painel-jogo st"><div class="corpo st-prep">' +
          (o.arte ? '<div class="st-prep-arte" aria-hidden="true">' + o.arte + '</div>' : '') +
          '<h3>' + esc(o.titulo) + '</h3>' + (o.texto ? '<p>' + esc(o.texto) + '</p>' : '') +
          (o.equipes === false ? '' :
            '<div class="st-grupo"><p class="st-leg">' + esc(T('Quantas equipes?')) + '</p>' + chips('qtd', [[2, '2'], [3, '3'], [4, '4']], qtd) +
            '<div class="st-nomes">' + nomes.slice(0, qtd).map(function (n, i) {
              return '<label class="st-nome" style="--c:' + CORES[i][1] + '"><i aria-hidden="true"></i><span class="sr">' + esc(T('Nome da equipe {n}', { n: i + 1 })) + '</span><input type="text" maxlength="20" data-nome="' + i + '" value="' + esc(n) + '" autocomplete="off"></label>';
            }).join('') + '</div><p class="st-nota">' + esc(T('Os nomes das equipes não ficam guardados no aparelho.')) + '</p></div>') +
          (o.opcoes || []).map(function (x) { return '<div class="st-grupo"><p class="st-leg">' + esc(x.t) + '</p>' + chips(x.id, x.v, op[x.id], x.multi) + '</div>'; }).join('') +
          '<div class="btns st-ir"><button class="btn sol" type="button" data-ir>▶ ' + esc(o.botao || T('Começar')) + '</button></div></div></div>';
      }
      desenhar();
      el.oninput = function (e) { var i = e.target.dataset && e.target.dataset.nome; if (i !== undefined) nomes[+i] = e.target.value; };
      el.onclick = function (e) {
        var b = e.target.closest('[data-v]');
        if (b) {
          var g = b.parentNode, id = g.dataset.g, v = b.dataset.v;
          if (id === 'qtd') { qtd = +v; desenhar(); return; }
          var x = (o.opcoes || []).filter(function (y) { return y.id === id; })[0];
          var orig = x.v.filter(function (z) { return String(z[0]) === v; })[0][0];
          if (g.hasAttribute('data-multi')) {
            var a = op[id], k = a.map(String).indexOf(v);
            if (k >= 0) { if (a.length > 1) a.splice(k, 1); } else a.push(orig);
            g.querySelectorAll('[data-v]').forEach(function (c) { c.setAttribute('aria-pressed', a.map(String).indexOf(c.dataset.v) >= 0); });
          } else {
            op[id] = orig;
            g.querySelectorAll('[data-v]').forEach(function (c) { c.setAttribute('aria-pressed', c === b); });
          }
          som('toque');
          return;
        }
        if (e.target.closest('[data-ir]')) {
          el.onclick = el.oninput = null;
          var salvar = Object.assign({ qtd: qtd }, op);
          BD.guarda.por(o.chave, salvar);
          var eq = o.equipes === false ? [] : nomes.slice(0, qtd).map(function (n, i) { return { nome: String(n).trim() || T(CORES[i][0]), cor: CORES[i][1], p: 0 }; });
          som('pessoa');
          ok({ equipes: eq, op: op });
        }
      };
      var f = el.querySelector('[data-ir]'); if (f) f.focus({ preventScroll: true });
    });
  }

  /* ---------- placar ---------- */
  function placar(eq, vez, ajustar) {
    return '<div class="st-placar" aria-label="' + esc(T('Placar')) + '">' + eq.map(function (x, i) {
      return '<span class="st-eq' + (i === vez ? ' vez' : '') + '" style="--c:' + x.cor + '"><i aria-hidden="true"></i><b data-sem-traducao>' + esc(x.nome) + '</b><em>' + x.p + '</em>' +
        (ajustar ? '<button class="st-aj" type="button" data-aj="' + i + ',-1" aria-label="' + esc(T('Tirar 1 ponto de {n}', { n: x.nome })) + '">−</button><button class="st-aj" type="button" data-aj="' + i + ',1" aria-label="' + esc(T('Dar 1 ponto para {n}', { n: x.nome })) + '">+</button>' : '') + '</span>';
    }).join('') + '</div>';
  }
  /* liga os botões + e − do placar (o placar é redesenhado por quem chamou) */
  function ajustes(el, eq, depois) {
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-aj]'); if (!b) return;
      var p = b.dataset.aj.split(','), x = eq[+p[0]];
      x.p = Math.max(0, x.p + +p[1]);
      som('toque');
      var s = b.parentNode.querySelector('em'); if (s) s.textContent = x.p;
      if (depois) depois();
    });
  }

  /* ---------- roleta ---------- */
  function ponto(r, g) { var a = g * Math.PI / 180; return (150 + r * Math.sin(a)).toFixed(1) + ' ' + (150 - r * Math.cos(a)).toFixed(1); }
  function roleta(fatias) {
    var n = fatias.length, a = 360 / n, R = 136;
    var g = fatias.map(function (f, i) {
      var c = i * a;
      return '<path d="M150 150 L' + ponto(R, c - a / 2) + ' A' + R + ' ' + R + ' 0 0 1 ' + ponto(R, c + a / 2) + 'Z" fill="' + f.cor + '" stroke="#22303c" stroke-width="3"/>' +
        '<g transform="rotate(' + c + ' 150 150)"><text x="150" y="69" transform="rotate(-90 150 69)" text-anchor="middle" dominant-baseline="central" class="st-roda-t">' + esc(f.ic + ' ' + T(f.curto)) + '</text></g>';
    }).join('');
    return '<div class="st-roda"><svg viewBox="0 0 300 300" role="img" aria-label="' + esc(T('Roleta')) + '">' +
      '<circle cx="150" cy="150" r="146" fill="#2a2350" stroke="#22303c" stroke-width="4"/>' +
      '<g class="st-giro">' + g + '</g>' +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(function (i) { var p = ponto(141, i * 22.5).split(' '); return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.6" fill="#ffc83a"/>'; }).join('') +
      '<circle cx="150" cy="150" r="24" fill="#ffc83a" stroke="#22303c" stroke-width="4"/><circle cx="150" cy="150" r="8" fill="#22303c"/>' +
      '<path d="M150 34 L136 4 H164Z" fill="#e0574d" stroke="#22303c" stroke-width="3.5" stroke-linejoin="round"/></svg></div>';
  }
  /* gira até uma fatia sorteada; resolve com o índice dela */
  function girar(caixa, n) {
    return new Promise(function (ok) {
      var g = caixa.querySelector('.st-giro'), a = 360 / n;
      var i = Math.floor(Math.random() * n);
      var atual = +(g.dataset.r || 0);
      var alvo = atual - (atual % 360) + 360 * (calmo() ? 1 : 5) + (360 - i * a) % 360 + (Math.random() - .5) * a * .6;
      var dur = calmo() ? .6 : 3.6;
      g.dataset.r = alvo;
      g.style.transition = 'transform ' + dur + 's cubic-bezier(.12,.8,.22,1)';
      g.style.transform = 'rotate(' + alvo.toFixed(1) + 'deg)';
      var t = 0, tic = setInterval(function () { t += 1; if (t < 14) som('toque'); else clearInterval(tic); }, calmo() ? 40 : 160 + 0);
      relogios.push({ parar: function () { clearInterval(tic); } });
      setTimeout(function () { clearInterval(tic); ok(i); }, dur * 1000 + 150);
    });
  }

  /* ---------- provas ---------- */
  function cabeca(o, tipo, pts) {
    var x = TIPOS[tipo];
    return (o.topo || '') + '<p class="st-vez" style="--c:' + (o.equipe ? o.equipe.cor : '#ffc83a') + '">' + (o.equipe ? '<i aria-hidden="true"></i> ' + esc(T('Vez de: {n}', { n: o.equipe.nome })) + ' · ' : '') +
      '<span>' + x.ic + ' ' + esc(T(x.t)) + '</span> · <span class="st-vale">' + esc(T(pts === 1 ? 'vale 1 ponto' : 'vale {n} pontos', { n: pts })) + '</span></p>';
  }
  /* se o começo do jogo ficou acima da tela, sobe até ele */
  function subir(el) { if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' }); }
  function quadro(el, o, tipo, pts, miolo) {
    subir(el);
    el.innerHTML = '<div class="painel-jogo st-prova" style="--c:' + (o.equipe ? o.equipe.cor : '#ffc83a') + '"><div class="corpo">' + cabeca(o, tipo, pts) + miolo + '<div class="st-resultado" aria-live="polite"></div></div></div>';
    return el.querySelector('.st-resultado');
  }
  /* caixa do resultado; resolve quando tocam em Continuar */
  function resultado(caixa, r, ok) {
    var quem = r.equipe;
    if (r.acertou) { som('acerto'); if (VOZ && VOZ.confete) VOZ.confete(30); } else som('erro');
    caixa.innerHTML = '<div class="explica st-res ' + (r.acertou ? 'sim' : 'nao') + '"><b>' + esc(r.acertou ? (quem ? T('+{p} para {n}!', { p: r.pontos, n: quem.nome }) : T('Acertou!')) : T('Não foi dessa vez.')) + '</b>' +
      (r.resposta ? '<p class="st-resposta">' + esc(r.resposta) + '</p>' : '') + (r.explica ? '<p>' + esc(r.explica) + '</p>' : '') +
      '<div class="btns">' + (r.ref ? Jogos.biblia(r.ref) : '') + '<button class="btn sol" type="button" data-seguir>' + esc(T('Continuar')) + ' →</button></div></div>';
    var s = caixa.querySelector('[data-seguir]');
    s.onclick = function () { if (VOZ) VOZ.parar(); ok({ acertou: !!r.acertou, pontos: r.acertou ? r.pontos : 0, equipe: r.acertou ? quem : null }); };
    s.focus({ preventScroll: true });
    caixa.scrollIntoView({ block: 'nearest', behavior: calmo() ? 'auto' : 'smooth' });
  }
  function juiz(sim, nao) {
    return '<div class="btns st-juiz"><button class="btn sol" type="button" data-sim>✔ ' + esc(sim || T('Acertaram!')) + '</button><button class="btn clara" type="button" data-nao>✘ ' + esc(nao || T('Não acertaram')) + '</button></div>';
  }

  /* pergunta com opções, uma tentativa só. o.repasse: equipe que tenta se a primeira errar. o.tempo: segundos */
  function pergunta(el, o, ok, q, tipo) {
    var pts = TIPOS[tipo].p;
    var ops = BD.embaralhar(q.ops.map(function (t, i) { return { t: t, i: i }; }));
    var res = quadro(el, o, tipo, pts, '<h3 class="st-pergunta">' + esc(q.pergunta) + '</h3>' + (q.citacao ? '<blockquote class="jg-citacao">“' + esc(q.citacao) + '”</blockquote>' : '') +
      '<div class="st-rel-caixa"></div><p class="st-aviso" aria-live="polite"></p>' +
      '<div class="jg-ops st-ops' + (ops.length === 2 ? ' dois' : '') + '">' + ops.map(function (p) { return '<button class="btn clara jg-op" type="button" data-i="' + p.i + '"><span>' + esc(p.t) + '</span></button>'; }).join('') + '</div>');
    var caixa = el.querySelector('.st-ops'), aviso = el.querySelector('.st-aviso'), rc = el.querySelector('.st-rel-caixa');
    var quem = o.equipe, segunda = false, rel = null;
    function acabou(acertou) {
      if (rel) rel.parar();
      caixa.querySelectorAll('button').forEach(function (x) { x.disabled = true; if (+x.dataset.i === q.certa) x.classList.add('certo'); });
      rc.innerHTML = '';
      resultado(res, { acertou: acertou, pontos: pts, equipe: quem, resposta: acertou ? '' : T('Resposta: {r}', { r: q.ops[q.certa] }), explica: q.explica, ref: q.ref }, ok);
    }
    function errou() {
      if (o.repasse && !segunda) {
        segunda = true; quem = o.repasse; som('erro');
        aviso.innerHTML = '<span class="st-repasse" style="--c:' + quem.cor + '">' + esc(T('Errou! A pergunta passa para {n}.', { n: quem.nome })) + '</span>';
        if (rel) { rel.parar(); rel = relogio(rc, o.tempo, errou); }
        return;
      }
      acabou(false);
    }
    if (o.tempo) rel = relogio(rc, o.tempo, errou);
    caixa.addEventListener('click', function (e) {
      var b = e.target.closest('[data-i]'); if (!b || b.disabled) return;
      if (+b.dataset.i === q.certa) acabou(true);
      else { b.disabled = true; b.classList.add('errado'); errou(); }
    });
  }

  var PROVAS = {
    pergunta: function (el, o, ok) {
      var q = pegar('quiz', window.QUIZ || [], o.tema && o.tema !== 'tudo' ? function (x) { return x[6] === o.tema; } : null);
      pergunta(el, o, ok, { pergunta: q[0], ops: q[1], certa: q[2], explica: q[3], ref: q[4] }, 'pergunta');
    },
    vf: function (el, o, ok) {
      var q = pegar('vf', window.VF || []);
      pergunta(el, o, ok, { pergunta: T('Verdadeiro ou falso?'), citacao: q[0], ops: [T('Verdadeiro'), T('Falso')], certa: q[1] ? 0 : 1, explica: q[2], ref: q[3] }, 'vf');
    },
    versiculo: function (el, o, ok) {
      var v = pegar('versiculo', window.VERSICULOS || []);
      var txt = String(v[1]), k = txt.toLowerCase().indexOf(String(v[2]).toLowerCase());
      var lacuna = k >= 0 ? txt.slice(0, k) + '_____' + txt.slice(k + v[2].length) : txt + ' (_____)';
      pergunta(el, o, ok, { pergunta: T('Qual palavra completa o versículo?'), citacao: lacuna, ops: [v[2]].concat(v[3]), certa: 0, explica: txt, ref: v[0] }, 'versiculo');
    },
    quem: function (el, o, ok) {
      var q = pegar('quem', window.QUEM_SOU || []), n = 1;
      var vale = function () { return Math.max(1, 4 - n); };
      var res = quadro(el, o, 'quem', 3, '<h3 class="st-pergunta">' + esc(T('Quem sou eu?')) + '</h3><p class="st-instr">' + esc(T('Leia as dicas em voz alta. Quanto menos dicas, mais pontos.')) + '</p>' +
        '<ol class="st-dicas"></ol><div class="btns st-quem-bt"><button class="btn clara" type="button" data-mais>➕ ' + esc(T('Mais uma dica')) + '</button><button class="btn sol" type="button" data-ver>👀 ' + esc(T('Ver a resposta')) + '</button></div><div class="st-quem-r"></div>');
      var ol = el.querySelector('.st-dicas'), vEl = el.querySelector('.st-vale');
      function dicas() {
        ol.innerHTML = q[1].slice(0, n).map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('');
        vEl.textContent = T(vale() === 1 ? 'vale 1 ponto' : 'vale {n} pontos', { n: vale() });
        var m = el.querySelector('[data-mais]'); if (m) m.disabled = n >= q[1].length;
      }
      dicas();
      el.querySelector('[data-mais]').onclick = function () { if (n < q[1].length) { n++; som('toque'); dicas(); } };
      el.querySelector('[data-ver]').onclick = function () {
        el.querySelector('.st-quem-bt').remove();
        var r = el.querySelector('.st-quem-r');
        r.innerHTML = '<p class="st-grande">' + esc(q[0]) + '</p>' + juiz();
        r.querySelector('[data-sim]').onclick = function () { r.querySelector('.st-juiz').remove(); resultado(res, { acertou: true, pontos: vale(), equipe: o.equipe, ref: q[2] }, ok); };
        r.querySelector('[data-nao]').onclick = function () { r.querySelector('.st-juiz').remove(); resultado(res, { acertou: false, ref: q[2] }, ok); };
        r.querySelector('[data-sim]').focus({ preventScroll: true });
      };
    },
    mimica: function (el, o, ok) { cartaSecreta(el, o, ok, 'mimica'); },
    desenho: function (el, o, ok) { cartaSecreta(el, o, ok, 'desenho'); },
    desafio: function (el, o, ok) {
      var d = pegar('desafio', DESAFIOS), pts = TIPOS.desafio.p;
      var res = quadro(el, o, 'desafio', pts, '<h3 class="st-pergunta">' + esc(T(d[0])) + '</h3><div class="st-rel-caixa"></div>' +
        '<div class="btns"><button class="btn clara" type="button" data-rel>⏱ ' + esc(T('Usar o relógio ({n} s)', { n: 60 })) + '</button></div>' + juiz(T('Cumpriram!'), T('Não cumpriram')));
      var rc = el.querySelector('.st-rel-caixa'), rel = null;
      el.querySelector('[data-rel]').onclick = function () { this.remove(); rel = relogio(rc, 60, function () { }); };
      function fim(acertou) {
        if (rel) rel.parar();
        var j = el.querySelector('.st-juiz'); if (j) j.remove();
        var bt = el.querySelector('[data-rel]'); if (bt) bt.remove();
        resultado(res, { acertou: acertou, pontos: pts, equipe: o.equipe, resposta: d[1] ? T(d[1]) : '', ref: d[2] }, ok);
      }
      el.querySelector('[data-sim]').onclick = function () { fim(true); };
      el.querySelector('[data-nao]').onclick = function () { fim(false); };
    },
    bonus: function (el, o, ok) {
      var v = pegar('versiculo', window.VERSICULOS || []);
      var res = quadro(el, o, 'bonus', 1, '<p class="st-grande">🎁 ' + esc(T('Bônus! A equipe ganha 1 ponto de presente.')) + '</p>' +
        '<blockquote class="jg-verso">“' + esc(v[1]) + '” <cite>' + esc(ref(v[0])) + '</cite></blockquote>');
      resultado(res, { acertou: true, pontos: 1, equipe: o.equipe, ref: v[0] }, ok);
      som('brilho');
    }
  };

  /* mímica e desenho: só quem vai fazer olha a carta; depois o relógio corre */
  function cartaSecreta(el, o, ok, tipo) {
    var nivel = o.nivel == null ? 2 : o.nivel, pts = TIPOS[tipo].p, tempo = o.tempo || 60;
    var filtro = function (x) { return x[3] <= nivel; };
    var carta = pegar('mimica', MIMICA, filtro), trocou = false;
    var regra = tipo === 'mimica' ? T('Faça a mímica sem falar nenhuma palavra e sem fazer sons.') : T('Desenhe no papel ou no quadro. Não vale escrever letras nem números.');
    var res = quadro(el, o, tipo, pts, '<div class="st-carta-area"></div>');
    var area = el.querySelector('.st-carta-area');
    function cartaHtml() { return '<div class="st-carta"><small>' + esc(T(TIPO_CARTA[carta[1]] || 'Uma história')) + '</small><b>' + esc(T(carta[0])) + '</b><small>' + esc(ref(carta[2])) + '</small></div>'; }
    function passo1() {
      area.innerHTML = '<p class="st-instr">' + esc(T(tipo === 'mimica' ? 'Quem vai fazer a mímica vem até a tela. Os outros não podem olhar!' : 'Quem vai desenhar vem até a tela. Os outros não podem olhar!')) + '</p>' +
        '<div class="btns st-centro"><button class="btn sol" type="button" data-ver>👀 ' + esc(T('Ver a carta')) + '</button></div>';
      area.querySelector('[data-ver]').onclick = passo2;
      area.querySelector('[data-ver]').focus({ preventScroll: true });
    }
    function passo2() {
      som('toque');
      area.innerHTML = cartaHtml() + '<p class="st-instr">' + esc(regra) + '</p><div class="btns st-centro">' +
        '<button class="btn sol" type="button" data-ir>▶ ' + esc(T('Esconder e começar ({n} s)', { n: tempo })) + '</button>' +
        (trocou ? '' : '<button class="btn clara" type="button" data-trocar>🔄 ' + esc(T('Trocar a carta')) + '</button>') + '</div>';
      area.querySelector('[data-ir]').onclick = passo3;
      var t = area.querySelector('[data-trocar]');
      if (t) t.onclick = function () { trocou = true; carta = pegar('mimica', MIMICA, filtro); passo2(); };
    }
    function passo3() {
      area.innerHTML = '<p class="st-instr">' + esc(T(tipo === 'mimica' ? 'Valendo! A equipe tenta adivinhar a mímica.' : 'Valendo! A equipe tenta adivinhar o desenho.')) + '</p><div class="st-rel-caixa grande"></div>' + juiz();
      var rel = relogio(area.querySelector('.st-rel-caixa'), tempo, function () { fim(false, true); });
      function fim(acertou, tempoAcabou) {
        rel.parar();
        area.innerHTML = cartaHtml();
        resultado(res, { acertou: acertou, pontos: pts, equipe: o.equipe, resposta: tempoAcabou ? T('O tempo acabou!') : '', ref: carta[2] }, ok);
      }
      area.querySelector('[data-sim]').onclick = function () { fim(true); };
      area.querySelector('[data-nao]').onclick = function () { fim(false); };
    }
    passo1();
  }

  /* roda uma prova; resolve com { acertou, pontos, equipe } (equipe que ganhou os pontos) */
  function prova(el, tipo, o) {
    return new Promise(function (ok) { (PROVAS[tipo] || PROVAS.pergunta)(el, o || {}, ok); });
  }

  /* ---------- tela final: classificação ---------- */
  function podio(el, eq, o) {
    var ord = eq.slice().sort(function (a, b) { return b.p - a.p; });
    var topo = ord[0] ? ord[0].p : 0, venc = ord.filter(function (x) { return x.p === topo; });
    var tit = venc.length === 1 ? T('{n} venceu!', { n: venc[0].nome }) : T('Deu empate no primeiro lugar!');
    el.innerHTML = '<div class="painel-jogo"><div class="corpo final st-fim"><div class="st-trofeu" aria-hidden="true">🏆</div>' +
      '<h3 class="grande">' + esc(tit) + '</h3><ol class="st-rank">' + ord.map(function (x) {
        return '<li style="--c:' + x.cor + '"' + (x.p === topo ? ' class="ganhou"' : '') + '><i aria-hidden="true"></i><b data-sem-traducao>' + esc(x.nome) + '</b><em>' + esc(T(x.p === 1 ? '1 ponto' : '{n} pontos', { n: x.p })) + '</em></li>';
      }).join('') + '</ol><p>' + esc(T('Parabéns a todos! O mais importante é aprender juntos a Palavra de Deus.')) + '</p>' +
      '<div class="btns" style="justify-content:center">' + Jogos.biblia('Salmos 133:1') + '<button class="btn sol" type="button" data-de-novo>' + esc(T('Jogar de novo')) + '</button>' +
      '<a class="btn clara" href="#">' + esc(T('Todas as atividades')) + '</a></div></div></div>';
    el.querySelector('[data-de-novo]').onclick = function () { if (o.deNovo) o.deNovo(); };
    if (window.Progresso && o.id) Progresso.concluir(o.id, { estrelas: 3 });
    som('vitoria');
    if (VOZ && VOZ.confete) VOZ.confete(120);
    el.querySelector('[data-de-novo]').focus({ preventScroll: true });
    el.scrollIntoView({ block: 'start', behavior: 'auto' });
  }

  return {
    CORES: CORES, MIMICA: MIMICA, DESAFIOS: DESAFIOS, TIPOS: TIPOS,
    preparar: preparar, placar: placar, ajustes: ajustes, roleta: roleta, girar: girar, relogio: relogio,
    prova: prova, podio: podio, subir: subir, pegar: pegar, parar: parar, zerar: zerar, juiz: juiz
  };
})();
