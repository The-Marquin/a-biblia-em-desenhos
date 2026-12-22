/* Núcleo: progresso de todos os jogos, num só lugar (bd-progresso, só neste aparelho).
   XP, níveis, estrelas, conquistas, passaporte, álbum, favoritos e histórico; exportar, importar e apagar.
   Nada sai do aparelho e nada é comprado. */
var Progresso = (function () {
  var g = BD.guarda, T = BD.T, VERSAO = 1;
  var vazio = function () { return { versao: VERSAO, xp: 0, jogos: {}, conquistas: [], lugares: [], album: [], favoritos: [], historico: [], marcas: [] }; };
  var p = g.ler('progresso', null);
  if (!p || typeof p !== 'object') p = migrar(vazio());
  if (p.versao !== VERSAO) p = Object.assign(vazio(), p, { versao: VERSAO });
  var atual = null, ultimaConclusao = 0;

  /* da versão antiga, em que cada jogo guardava só o próprio recorde */
  function migrar(n) {
    var REC = { 'quem-rec': 'quem', 'vers-rec': 'versiculo', 'pares-rec': 'pares', 'vf-rec': 'vf', 'montar-rec': 'montar', 'relampago-rec': 'relampago', 'bal-rec': 'baloes' };
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i).replace(/^bd-/, ''), id = REC[k] || (/^livros-rec/.test(k) && 'livros') || (/^quiz-recorde/.test(k) && 'quiz') || (/^mem-rec/.test(k) && 'memoria');
        if (id && !n.jogos[id]) n.jogos[id] = { vezes: 1, estrelas: 0, ultima: 0 };
      }
    } catch (e) { }
    var av = g.ler('aventura', null), FIM = { manjedoura: ['Belém'], templo: ['Nazaré', 'jose'], pomba: ['Rio Jordão', 'joao-batista'], tempestade: ['Mar da Galileia', 'pedro'], samaritano: ['O monte', 'menino'], tumulo: ['Jerusalém', 'maria-madalena'] };
    if (av && av.feitas) av.feitas.forEach(function (f) { var x = FIM[f]; if (!x) return; n.lugares.push(x[0]); if (x[1]) n.album.push(x[1]); if (f === 'tumulo') { n.album.push('jesus'); n.jogos.aventura = { vezes: 1, estrelas: 3, ultima: 0 }; } });
    return n;
  }

  function salvar() { g.por('progresso', p); try { window.dispatchEvent(new CustomEvent('progresso')); } catch (e) { } }
  var jogo = function (id) { return p.jogos[id] || (p.jogos[id] = { vezes: 0, estrelas: 0, ultima: 0 }); };

  /* consultas usadas pelas regras das conquistas */
  var consulta = {
    feitos: function () { return Object.keys(p.jogos).filter(function (k) { return p.jogos[k].vezes > 0; }).length; },
    fez: function (id) { return !!(p.jogos[id] && p.jogos[id].vezes > 0); },
    estrelas: function (id) { return (p.jogos[id] && p.jogos[id].estrelas) || 0; },
    lugares: function () { return p.lugares.length; },
    temPersonagem: function (id) { return p.album.indexOf(id) >= 0; },
    marcou: function (m) { return (p.marcas || []).indexOf(m) >= 0; },
    marcas: function (pre) { return (p.marcas || []).filter(function (m) { return m.indexOf(pre) === 0; }).length; }
  };
  function conferirConquistas() {
    if (!window.CONQUISTAS) { BD.script('js/nucleo/conquistas.js').then(function () { if (window.CONQUISTAS) { conferirConquistas(); salvar(); } }, function () { }); return; }
    var novas = [];
    (window.CONQUISTAS || []).forEach(function (c) {
      if (c[4] && p.conquistas.indexOf(c[0]) < 0 && c[4](consulta)) { p.conquistas.push(c[0]); p.xp += 50; novas.push(c); }
    });
    novas.forEach(function (c) { aviso(c[3] + ' ' + T('Conquista: {c}', { c: T(c[1]) })); });
  }

  /* aviso pequeno no canto, que some sozinho */
  var fila = [], mostrando = false;
  function aviso(txt) { fila.push(txt); if (!mostrando) proximoAviso(); }
  function proximoAviso() {
    var txt = fila.shift(); if (txt == null) { mostrando = false; return; }
    mostrando = true;
    var a = document.createElement('div');
    a.className = 'bd-aviso'; a.setAttribute('role', 'status'); a.textContent = txt;
    document.body.appendChild(a);
    setTimeout(function () { a.classList.add('sai'); setTimeout(function () { a.remove(); proximoAviso(); }, 400); }, 2400);
  }

  function nivel() {
    var n = 0; while (n < NIVEIS.length - 1 && p.xp >= 30 * (n + 1) * (n + 2)) n++;
    var de = 30 * n * (n + 1), ate = n < NIVEIS.length - 1 ? 30 * (n + 1) * (n + 2) : de;
    return { n: n + 1, nome: NIVEIS[n], xp: p.xp, de: de, ate: ate };
  }

  return {
    get atual() { return atual; },
    abriu: function (id) { atual = id; if (!id) return; jogo(id).ultima = Date.now(); salvar(); },
    /* fim de uma atividade: grava estrelas e XP, confere conquistas */
    concluir: function (id, o) {
      id = id || atual; if (!id) return;
      o = o || {};
      var j = jogo(id), est = o.estrelas == null ? 3 : Math.max(0, Math.min(3, o.estrelas));
      p.xp += (j.vezes ? 10 : 30) + 5 * est;
      j.vezes++; j.estrelas = Math.max(j.estrelas, est); j.ultima = Date.now();
      p.historico.unshift([id, Date.now(), est]); p.historico = p.historico.slice(0, 30);
      ultimaConclusao = Date.now();
      conferirConquistas(); salvar();
    },
    /* jogos antigos tocam o som de vitória ao terminar: conta como conclusão se o jogo não avisou antes */
    vitoria: function () { if (Date.now() - ultimaConclusao > 3000) this.concluir(null, {}); },
    /* feitos dentro de um jogo que valem conquista (ex.: 'arca-construida') */
    marcar: function (m) { p.marcas = p.marcas || []; if (p.marcas.indexOf(m) < 0) { p.marcas.push(m); conferirConquistas(); salvar(); } },
    lugar: function (nome) { if (p.lugares.indexOf(nome) < 0) { p.lugares.push(nome); aviso('🛂 ' + T('Carimbo no passaporte: {l}', { l: T(nome) })); conferirConquistas(); salvar(); } },
    personagem: function (id) { if (p.album.indexOf(id) < 0) { p.album.push(id); var c = (window.ALBUM || []).find(function (x) { return x.id === id; }); if (c) aviso('📗 ' + T('Novo no álbum: {n}', { n: T(c.nome) })); conferirConquistas(); salvar(); } },
    favorito: function (id) { var i = p.favoritos.indexOf(id); if (i < 0) p.favoritos.push(id); else p.favoritos.splice(i, 1); salvar(); return i < 0; },
    eFavorito: function (id) { return p.favoritos.indexOf(id) >= 0; },
    jogo: function (id) { return p.jogos[id] || null; },
    recentes: function (n) { return Object.keys(p.jogos).filter(function (k) { return p.jogos[k].ultima; }).sort(function (a, b) { return p.jogos[b].ultima - p.jogos[a].ultima; }).slice(0, n || 6); },
    dados: function () { return p; },
    nivel: nivel,
    totalEstrelas: function () { return Object.keys(p.jogos).reduce(function (s, k) { return s + (p.jogos[k].estrelas || 0); }, 0); },
    aviso: aviso,
    funciona: g.funciona,
    /* cópia de segurança: o progresso e o que cada jogo guardou (sem idioma nem preferências; o diário de oração fica de fora) */
    exportar: function () {
      var dados = {};
      try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/^bd-/.test(k) && k !== 'bd-diario') dados[k] = localStorage.getItem(k); } } catch (e) { }
      return JSON.stringify({ app: 'a-biblia-em-desenhos', versao: VERSAO, data: new Date().toISOString(), dados: dados });
    },
    importar: function (texto) {
      var o; try { o = JSON.parse(texto); } catch (e) { return false; }
      if (!o || o.app !== 'a-biblia-em-desenhos' || !o.dados || typeof o.dados !== 'object') return false;
      var ks = Object.keys(o.dados).filter(function (k) { return /^bd-[\w-]{1,60}$/.test(k) && typeof o.dados[k] === 'string' && o.dados[k].length < 200000; });
      if (!ks.length) return false;
      try { var pr = JSON.parse(o.dados['bd-progresso'] || '{}'); if (typeof pr !== 'object') return false; } catch (e) { return false; }
      ks.forEach(function (k) { try { localStorage.setItem(k, o.dados[k]); } catch (e) { } });
      return true;
    },
    /* apaga só o progresso e o que os jogos guardaram (idioma, leitor da Bíblia, voz e sons ficam) */
    apagar: function () {
      var JOGO = /^bd-(progresso|aventura|bal-|cc-|col-|cz-|lab-|livros-|mem-|plano-|quebra-|quiz-|relampago-|testamento|quem-|vers-|pares-|vf-|montar-)/;
      try { Object.keys(localStorage).forEach(function (k) { if (JOGO.test(k)) localStorage.removeItem(k); }); } catch (e) { }
      p = vazio(); salvar();
    }
  };
})();
