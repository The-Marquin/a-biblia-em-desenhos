/* Jogos educativos (memória, caça-palavras, ordenar a história) e desenhos para colorir */
{
  if (window.I18N) I18N.dados();
  const T = window.I18N ? I18N.t : (s, v) => v ? s.replace(/\{(\w+)\}/g, (m, n) => v[n]) : s;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const guarda = {
    ler(k, p) { try { const v = localStorage.getItem('bd-' + k); return v === null ? p : JSON.parse(v); } catch (e) { return p; } },
    por(k, v) { try { localStorage.setItem('bd-' + k, JSON.stringify(v)); } catch (e) { } }
  };
  const VOZ = Interacao;
  const embaralhar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* todas as cenas da história, na ordem em que acontecem */
  const TODAS = [];
  PARTES.forEach((p) => p.cenas.forEach((c) => TODAS.push(c)));
  const cena = (t) => TODAS.find((c) => (c.tPt || c.t) === t);
  const miniatura = (c) => D.cena(c.s, c.t);

  /* ================= MEMÓRIA ================= */
  const CARTAS = ['A arca de Noé', 'José e a túnica colorida', 'O bebê no cesto', 'O mar se abre', 'Davi e Golias', 'Jonas e o grande peixe',
    'Daniel na cova dos leões', 'Nasce Jesus', 'Os magos e a estrela', 'Jesus acalma a tempestade', 'Pães e peixes para todos', 'Zaqueu na árvore',
    'O bom pastor', 'Ele ressuscitou!', 'Deus cria o mundo', 'A escada de Jacó'].filter(cena);
  const NIVEIS = [['facil', 'Fácil', 6], ['medio', 'Médio', 8], ['dificil', 'Difícil', 12], ['desafio', 'Desafio', 16]].filter((x) => x[2] <= CARTAS.length);
  const mem = $('#memoria-app');
  let nivel = guarda.ler('mem-nivel', 'facil'), virada = [], jogadas = 0, pares = 0, total = 0, travar = false, inicioMem = 0, relogio = null;
  const recMem = () => guarda.ler('mem-rec-' + nivel, 0);
  function memoria() {
    clearInterval(relogio);
    const n = (NIVEIS.find((x) => x[0] === nivel) || NIVEIS[0])[2];
    const escolhidas = embaralhar(CARTAS).slice(0, n);
    const baralho = embaralhar(escolhidas.concat(escolhidas));
    virada = []; jogadas = 0; pares = 0; total = n; travar = false; inicioMem = 0;
    mem.innerHTML = `<div class="jogo-topo">
        <div class="temas">${NIVEIS.map((x) => `<button class="chip" type="button" data-nivel="${x[0]}" aria-pressed="${x[0] === nivel}">${T(x[1])}</button>`).join('')}</div>
        <div class="contador"><span>Jogadas <b id="m-jog">0</b></span><span>Pares <b id="m-par">0/${n}</b></span><span>Tempo <b id="m-tempo">0:00</b></span></div>
      </div>
      <div class="cartas n${n}">${baralho.map((t, i) => `<button class="carta" type="button" data-carta="${esc(t)}" aria-label="${T('Carta {n}, virada para baixo', { n: i + 1 })}">
        <span class="frente">${miniatura(cena(t))}<small>${esc(t)}</small></span><span class="verso" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M4 12 Q14 8 24 13 Q34 8 44 12 V40 Q34 36 24 41 Q14 36 4 40Z" fill="#fff" stroke="#22303c" stroke-width="3" stroke-linejoin="round"/><path d="M24 13 V41" stroke="#22303c" stroke-width="3"/><path d="M14 18 v12 M9 23 h10" stroke="#e8503a" stroke-width="3" stroke-linecap="round"/></svg></span></button>`).join('')}</div>
      <p class="jogo-status" id="m-status" aria-live="polite">${recMem() ? T('Seu recorde neste nível: {n} jogadas.', { n: recMem() }) : 'Vire duas cartas e encontre os pares.'}</p>
      <div class="btns" style="justify-content:center"><button class="btn clara mini" type="button" id="m-novo">Embaralhar de novo</button></div>`;
  }
  const mmss = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  mem.addEventListener('click', (e) => {
    const nv = e.target.closest('[data-nivel]');
    if (nv) { nivel = nv.dataset.nivel; guarda.por('mem-nivel', nivel); memoria(); return; }
    if (e.target.closest('#m-novo')) { memoria(); return; }
    const c = e.target.closest('.carta');
    if (!c || travar || c.classList.contains('virada')) return;
    if (!inicioMem) { inicioMem = Date.now(); relogio = setInterval(() => { const t = $('#m-tempo'); if (t) t.textContent = mmss(Math.floor((Date.now() - inicioMem) / 1000)); }, 500); }
    c.classList.add('virada'); c.setAttribute('aria-label', T(c.dataset.carta));
    VOZ.som.toque();
    virada.push(c);
    if (virada.length < 2) return;
    jogadas++; $('#m-jog').textContent = jogadas;
    const [a, b] = virada; virada = [];
    if (a.dataset.carta === b.dataset.carta) {
      a.classList.add('par'); b.classList.add('par'); pares++;
      $('#m-par').textContent = pares + '/' + total;
      $('#m-status').innerHTML = `<b>${esc(a.dataset.carta)}</b> · ${esc(cena(a.dataset.carta).r)}`;
      VOZ.som.acerto();
      if (pares === total) {
        clearInterval(relogio);
        const novo = !recMem() || jogadas < recMem();
        if (novo) guarda.por('mem-rec-' + nivel, jogadas);
        $('#m-status').innerHTML = T('Parabéns! Você achou todos os pares em {n} jogadas e {t}.', { n: jogadas, t: $('#m-tempo').textContent }) + (novo ? ' <strong>' + T('Novo recorde!') + '</strong>' : '');
        VOZ.som.vitoria(); VOZ.confete(90);
      }
    } else {
      travar = true;
      setTimeout(() => { [a, b].forEach((x) => { x.classList.remove('virada'); x.setAttribute('aria-label', T('Carta virada para baixo')); }); travar = false; }, 950);
    }
  });

  /* ================= CAÇA-PALAVRAS ================= */
  const caca = $('#caca-app');
  let ccTema = guarda.ler('cc-tema', CRUZADINHAS[0].id), ccDif = guarda.ler('cc-dif', 'facil'), ccGrade = [], ccPal = [], ccIni = null, ccAchou = 0;
  const CORES = ['#ffd36e', '#9fd8f5', '#b6e3a0', '#f7b3c4', '#d2b8ee', '#ffc59a', '#a6e6da', '#f2e49a', '#c6d0f5', '#f5c2a4'];
  function gerarCaca(palavras, tam, dirs) {
    for (let tent = 0; tent < 60; tent++) {
      const g = Array.from({ length: tam }, () => Array(tam).fill(''));
      const pos = [];
      let ok = true;
      for (const w of palavras.slice().sort((a, b) => b.length - a.length)) {
        let posto = false;
        for (let k = 0; k < 300 && !posto; k++) {
          const [dx, dy] = dirs[Math.floor(Math.random() * dirs.length)];
          const x = Math.floor(Math.random() * tam), y = Math.floor(Math.random() * tam);
          const fx = x + dx * (w.length - 1), fy = y + dy * (w.length - 1);
          if (fx < 0 || fy < 0 || fx >= tam || fy >= tam) continue;
          let cabe = true;
          for (let i = 0; i < w.length; i++) { const c = g[y + dy * i][x + dx * i]; if (c && c !== w[i]) { cabe = false; break; } }
          if (!cabe) continue;
          for (let i = 0; i < w.length; i++) g[y + dy * i][x + dx * i] = w[i];
          pos.push({ w, x, y, dx, dy }); posto = true;
        }
        if (!posto) { ok = false; break; }
      }
      if (!ok) continue;
      const AB = 'ABCDEFGHIJLMNOPQRSTUVXZ';
      for (const l of g) for (let i = 0; i < tam; i++) if (!l[i]) l[i] = AB[Math.floor(Math.random() * AB.length)];
      return { g, pos };
    }
    return null;
  }
  function cacaPalavras() {
    const t = CRUZADINHAS.find((x) => x.id === ccTema) || CRUZADINHAS[0];
    const dificil = ccDif !== 'facil', desafio = ccDif === 'desafio';
    /* em tela estreita (celular) o desafio usa a grade de 12, para as letras não ficarem pequenas demais para o dedo */
    const tam = desafio && window.innerWidth >= 480 ? 14 : (dificil || desafio) ? 12 : 10;
    const palavras = embaralhar(t.palavras.filter((p) => p[0].length <= tam)).slice(0, tam === 14 ? 12 : tam === 12 ? 10 : 7);
    const dirs = desafio ? [[1, 0], [0, 1], [1, 1], [-1, 0], [0, -1], [1, -1], [-1, -1], [-1, 1]] : dificil ? [[1, 0], [0, 1], [1, 1], [-1, 0], [0, -1], [1, -1]] : [[1, 0], [0, 1]];
    const r = gerarCaca(palavras.map((p) => p[0]), tam, dirs);
    ccGrade = r.g; ccPal = r.pos.map((p) => Object.assign(p, { dica: palavras.find((x) => x[0] === p.w), achou: false })); ccIni = null; ccAchou = 0;
    caca.innerHTML = `<div class="jogo-topo">
        <div class="temas">${CRUZADINHAS.map((x) => `<button class="chip" type="button" data-cc-tema="${x.id}" aria-pressed="${x.id === t.id}">${esc(x.n)}</button>`).join('')}</div>
        <div class="temas">${[['facil', 'Fácil: deitadas e em pé'], ['dificil', 'Difícil: em todas as direções'], ['desafio', 'Desafio: grade grande e de trás para frente']].map((x) => `<button class="chip" type="button" data-cc-dif="${x[0]}" aria-pressed="${x[0] === ccDif}">${T(x[1])}</button>`).join('')}</div>
      </div>
      <div class="caca-area">
        <div class="caca-grade" id="cc-grade" style="--n:${tam}">${ccGrade.map((l, y) => l.map((c, x) => `<button type="button" class="cc-l" data-x="${x}" data-y="${y}" aria-label="${c}">${c}</button>`).join('')).join('')}</div>
        <div class="painel-jogo caca-lista"><div class="corpo"><h3>Encontre</h3><ul id="cc-lista">${ccPal.map((p, i) => `<li data-i="${i}"><b>${p.w}</b><small>${esc(p.dica[1])}</small></li>`).join('')}</ul></div></div>
      </div>
      <p class="jogo-status" id="cc-status" aria-live="polite">Toque na primeira letra e depois na última letra da palavra. Ou arraste o dedo por cima dela.</p>
      <div class="btns" style="justify-content:center"><button class="btn clara mini" type="button" id="cc-novo">Novo caça-palavras</button></div>`;
  }
  const letra = (x, y) => caca.querySelector(`.cc-l[data-x="${x}"][data-y="${y}"]`);
  function linhaEntre(a, b) {
    const dx = Math.sign(b.x - a.x), dy = Math.sign(b.y - a.y), nx = Math.abs(b.x - a.x), ny = Math.abs(b.y - a.y);
    if (nx && ny && nx !== ny) return null;
    const n = Math.max(nx, ny);
    return Array.from({ length: n + 1 }, (_, i) => ({ x: a.x + dx * i, y: a.y + dy * i }));
  }
  function marcarSel(cel) {
    caca.querySelectorAll('.cc-l.sel').forEach((b) => b.classList.remove('sel'));
    (cel || []).forEach((c) => letra(c.x, c.y).classList.add('sel'));
  }
  function tentar(a, b) {
    const cel = linhaEntre(a, b);
    marcarSel(null);
    if (!cel) return false;
    const txt = cel.map((c) => ccGrade[c.y][c.x]).join('');
    const p = ccPal.find((q) => !q.achou && (q.w === txt || q.w === txt.split('').reverse().join('')));
    if (!p) { VOZ.som.erro(); $('#cc-status').textContent = 'Não é essa. Tente de novo!'; return false; }
    p.achou = true; ccAchou++;
    const cor = CORES[(ccAchou - 1) % CORES.length];
    cel.forEach((c) => { const l = letra(c.x, c.y); l.classList.add('achada'); l.style.setProperty('--cor', cor); });
    const li = caca.querySelector(`#cc-lista li[data-i="${ccPal.indexOf(p)}"]`);
    li.classList.add('achada'); li.style.setProperty('--cor', cor);
    $('#cc-status').innerHTML = `Achou <b>${p.w}</b>! ${esc(p.dica[1])} (${esc(p.dica[2])})`;
    VOZ.som.acerto();
    if (ccAchou === ccPal.length) { $('#cc-status').innerHTML = 'Parabéns! Você encontrou todas as palavras!'; VOZ.som.vitoria(); VOZ.confete(90); }
    return true;
  }
  let arrasto = null;
  caca.addEventListener('click', (e) => {
    const tm = e.target.closest('[data-cc-tema]');
    if (tm) { ccTema = tm.dataset.ccTema; guarda.por('cc-tema', ccTema); cacaPalavras(); return; }
    const df = e.target.closest('[data-cc-dif]');
    if (df) { ccDif = df.dataset.ccDif; guarda.por('cc-dif', ccDif); cacaPalavras(); return; }
    if (e.target.closest('#cc-novo')) cacaPalavras();
  });
  caca.addEventListener('pointerdown', (e) => {
    const l = e.target.closest('.cc-l');
    if (!l) return;
    e.preventDefault();
    const c = { x: +l.dataset.x, y: +l.dataset.y };
    arrasto = { ini: c, fim: c, antes: ccIni, moveu: false };
    marcarSel(ccIni ? linhaEntre(ccIni, c) || [c] : [c]);
    VOZ.som.toque();
  });
  caca.addEventListener('pointermove', (e) => {
    if (!arrasto) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const l = el && el.closest && el.closest('.cc-l');
    if (!l) return;
    const c = { x: +l.dataset.x, y: +l.dataset.y };
    if (c.x === arrasto.fim.x && c.y === arrasto.fim.y) return;
    arrasto.fim = c; arrasto.moveu = true;
    marcarSel(linhaEntre(arrasto.ini, c) || [arrasto.ini]);
  });
  const soltar = () => {
    if (!arrasto) return;
    const { ini, fim, antes, moveu } = arrasto; arrasto = null;
    const mesma = (a, b) => a.x === b.x && a.y === b.y;
    if (moveu && !mesma(ini, fim)) { ccIni = null; tentar(ini, fim); return; }
    /* foi um toque: primeira letra marca, segunda letra confere */
    if (antes && !mesma(antes, ini)) { ccIni = null; tentar(antes, ini); return; }
    if (antes && mesma(antes, ini)) { ccIni = null; marcarSel(null); return; }
    ccIni = ini; marcarSel([ini]);
  };
  document.addEventListener('pointerup', soltar);
  document.addEventListener('pointercancel', () => { arrasto = null; });

  /* ================= ORDENAR A HISTÓRIA ================= */
  const ordemApp = $('#ordem-app');
  let ordCartas = [], ordLinha = [], ordFeito = false;
  function ordem() {
    /* uma cena de cada parte, sorteadas, até 5 */
    const partes = embaralhar(PARTES.map((_, i) => i)).slice(0, 5).sort((a, b) => a - b);
    ordCartas = embaralhar(partes.map((i) => { const cs = PARTES[i].cenas; return cs[Math.floor(Math.random() * cs.length)]; }));
    ordLinha = []; ordFeito = false;
    desenharOrdem();
  }
  const posicao = (c) => TODAS.indexOf(c);
  function desenharOrdem(resultado) {
    const certa = ordCartas.slice().sort((a, b) => posicao(a) - posicao(b));
    ordemApp.innerHTML = `<p class="jogo-status" style="margin-top:0">Toque nas cenas na ordem em que aconteceram, da primeira até a última. Toque numa cena da linha do tempo para devolver.</p>
      <div class="ord-cartas">${ordCartas.map((c, i) => ordLinha.includes(i) ? `<div class="ord-vaga"></div>` : `<button class="ord-carta" type="button" data-ord="${i}">${miniatura(c)}<small>${esc(c.t)}</small></button>`).join('')}</div>
      <div class="linha-tempo">${ordCartas.map((_, k) => {
        const i = ordLinha[k];
        if (i === undefined) return `<div class="lt-casa"><span class="lt-n">${k + 1}</span></div>`;
        const c = ordCartas[i], ok = resultado ? c === certa[k] : null;
        return `<button class="lt-casa cheia${ok === true ? ' certa' : ok === false ? ' errada' : ''}" type="button" data-volta="${k}"><span class="lt-n">${k + 1}</span>${miniatura(c)}<small>${esc(c.t)}</small>${resultado ? `<em>${esc(c.r)}</em>` : ''}</button>`;
      }).join('')}</div>
      <p class="jogo-status" id="ord-status" aria-live="polite"></p>
      <div class="btns" style="justify-content:center">
        <button class="btn verde mini" type="button" id="ord-verificar" ${ordLinha.length < ordCartas.length || ordFeito ? 'disabled' : ''}>Verificar</button>
        <button class="btn clara mini" type="button" id="ord-novo">Outras cenas</button>
      </div>`;
  }
  ordemApp.addEventListener('click', (e) => {
    if (e.target.closest('#ord-novo')) { ordem(); return; }
    if (ordFeito) return;
    const c = e.target.closest('[data-ord]');
    if (c) { ordLinha.push(+c.dataset.ord); VOZ.som.toque(); desenharOrdem(); return; }
    const v = e.target.closest('[data-volta]');
    if (v) { ordLinha.splice(+v.dataset.volta, 1); desenharOrdem(); return; }
    if (e.target.closest('#ord-verificar')) {
      const certa = ordCartas.slice().sort((a, b) => posicao(a) - posicao(b));
      const acertos = ordLinha.filter((i, k) => ordCartas[i] === certa[k]).length;
      if (acertos === ordCartas.length) {
        ordFeito = true; desenharOrdem(true);
        $('#ord-status').innerHTML = 'Perfeito! Você colocou a história na ordem certa!';
        VOZ.som.vitoria(); VOZ.confete(90);
      } else {
        desenharOrdem(true);
        $('#ord-status').innerHTML = T('Você acertou {n} de {t}. As vermelhas estão fora do lugar: toque nelas para devolver e tente de novo.', { n: acertos, t: ordCartas.length });
        VOZ.som.erro();
      }
    }
  });

  /* ================= COLORIR =================
     Modos: balde (pinta uma parte do desenho), pincel (traço livre), borracha (apaga traços, carimbos
     e a cor de uma parte), carimbos (figuras prontas) e números (pintura por números, nos desenhos que
     têm a chave de cores em NUMEROS). A "Tela em branco" é para desenhar livre com pincel e carimbos.
     Tudo fica só no aparelho: col-<id> guarda as cores das partes e col-x-<id> os traços e carimbos. */
  const PALETA = ['#e8503a', '#f47c3c', '#ffc83a', '#fff3a0', '#7cc36b', '#2f8f4e', '#9fd8f5', '#3aa6dd', '#1f4e8c', '#8b5aa8',
    '#f7b3c4', '#e86a9a', '#a0673a', '#e3b98a', '#ffe0c2', '#8c96a0', '#22303c', '#ffffff'];
  /* pintura por números: 0 fica branco; os outros números são as cores de NUMCORES */
  const NUMCORES = ['#ffffff', '#9fd8f5', '#ffc83a', '#7cc36b', '#2f8f4e', '#a0673a', '#e3b98a', '#e8503a', '#3aa6dd', '#8b5aa8', '#f47c3c', '#ffe0c2', '#8c96a0', '#1f4e8c'];
  const NUMEROS = {
    arca: [1, 7, 10, 2, 3, 8, 2, 0, 2, 2, 11, 5, 13, 5, 5, 0, 0, 3, 8],
    criacao: [1, 2, 2, 2, 2, 2, 12, 0, 12, 3, 8, 10, 5, 4, 7, 7, 7, 9, 2, 7, 2, 10, 10],
    jonas: [1, 2, 0, 0, 8, 13, 13, 1, 13, 13, 0, 13, 11, 10, 2, 7, 6, 5],
    presepio: [13, 2, 2, 2, 2, 2, 11, 5, 5, 5, 4, 8, 2, 1, 6, 10, 2, 5, 6, 5, 5, 2, 0, 6, 0, 12],
    pastor: [1, 2, 0, 4, 3, 5, 4, 8, 2, 11, 6, 5, 0, 12, 0, 12, 0, 12],
    mar: [1, 0, 11, 8, 8, 10, 10, 7, 7, 2, 2, 7, 2, 11, 6, 0, 8, 2, 9, 6, 3, 2, 10, 6]
  };
  /* carimbos: figuras dos desenhos do site, centradas no ponto tocado */
  const DD = () => window.D;
  const CARIMBOS = [
    ['estrela', 'Estrela', () => DD().estrela(0, 0, 16, '#ffd54a')],
    ['pomba', 'Pomba', () => '<g stroke="#22303c" stroke-width="2.2" stroke-linejoin="round"><path d="M-32 6 L-42 -1 L-40 11Z" fill="#fff"/><path d="M-32 6 Q-16 -6 2 -2 Q12 6 4 13 Q-12 18 -32 6Z" fill="#fff"/><circle cx="8" cy="-6" r="7.5" fill="#fff"/><path d="M15 -8 l8 2 -7 3Z" fill="#f4a03a"/><circle cx="10" cy="-8" r="1.4" fill="#22303c" stroke="none"/><path d="M-12 2 Q-8 -24 10 -26 Q6 -10 -2 6Z" fill="#eef4fa"/><path d="M21 -3 q5 5 2 12" fill="none" stroke="#4f7a3a"/><ellipse cx="24" cy="5" rx="3.4" ry="1.8" fill="#7cc36b" stroke-width="1.2"/><ellipse cx="20" cy="10" rx="3.2" ry="1.7" fill="#7cc36b" stroke-width="1.2"/></g>'],
    ['ovelha', 'Ovelha', () => DD().ovelha(0, 16, 1.25)],
    ['peixe', 'Peixe', () => DD().peixe(0, 0, 1.2, '#7fb4e0')],
    ['camelo', 'Camelo', () => DD().camelo(0, 30, .85)],
    ['leao', 'Leão', () => DD().leao(0, 20, .6)],
    ['palmeira', 'Palmeira', () => DD().palmeira(0, 34, .6)],
    ['arvore', 'Árvore', () => DD().arvore(0, 30, .6, true)],
    ['casa', 'Casa', () => DD().casa(-20, 18, 40, 30, '#e9cf9e')],
    ['tenda', 'Tenda', () => DD().tenda(0, 18, .7, '#b98a5a')],
    ['barco', 'Barco', () => DD().barco(0, 10, .55, true)],
    ['nuvem', 'Nuvem', () => '<path d="M-22 10 Q-32 10 -30 1 Q-29 -9 -17 -8 Q-13 -21 2 -17 Q15 -23 19 -10 Q31 -10 30 2 Q29 10 20 10Z" fill="#fff" stroke="#22303c" stroke-width="2.2" stroke-linejoin="round"/>'],
    ['coracao', 'Coração', () => '<path d="M0 14 C-22 0 -20 -16 -9 -16 C-4 -16 -1 -12 0 -9 C1 -12 4 -16 9 -16 C20 -16 22 0 0 14Z" fill="#e8503a" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/>'],
    ['cruz', 'Cruz', () => '<path d="M-4 -30 H4 V-17 H18 V-9 H4 V30 H-4 V-9 H-18 V-17 H-4Z" fill="#a0673a" stroke="#22303c" stroke-width="2.2" stroke-linejoin="round"/>'],
    ['pessoa', 'Pessoa', () => DD().P(0, 30, { c: '#3aa6dd', b: '#ffc83a', s: .75 })],
    ['crianca', 'Criança', () => DD().P(0, 26, { c: '#e8503a', b: '#ffc83a', k: 1, h: 1, m: true, s: .6 })]
  ];
  const BRANCO = () => ({ id: 'branco', t: T('Tela em branco'), r: T('Desenho livre'), svg: '<rect class="p" width="400" height="300"/>', livre: true });
  const LISTA = () => COLORIR.concat([BRANCO()]);
  const MODOS = [['balde', '🪣', 'Balde'], ['pincel', '🖌️', 'Pincel'], ['borracha', '🧽', 'Borracha'], ['carimbo', '⭐', 'Carimbos'], ['numeros', '🔢', 'Números']];
  const GROSSURAS = [[3, 'Fino'], [7, 'Médio'], [14, 'Grosso']];
  const NS = 'http://www.w3.org/2000/svg';
  const col = $('#colorir-app');
  let desenho = guarda.ler('col-desenho', COLORIR[0].id), cor = PALETA[2], pintura = {}, desfazer = [];
  let modo = guarda.ler('col-modo', 'balde'), grossura = 7, carimbo = 'estrela', tamCarimbo = 1, numSel = 0, numPos = null;
  const atual = () => LISTA().find((x) => x.id === desenho) || COLORIR[0];
  function colorir() {
    const d = atual();
    desenho = d.id;
    pintura = guarda.ler('col-' + d.id, {}); desfazer = []; numPos = null;
    if (modo === 'numeros' && !NUMEROS[d.id]) modo = 'balde';
    if (d.livre && modo === 'balde') modo = 'pincel';
    col.innerHTML = `<div class="col-escolha">${LISTA().map((x) => `<button class="col-mini" type="button" data-desenho="${x.id}" aria-pressed="${x.id === d.id}" aria-label="${esc(x.t)}"><svg viewBox="0 0 400 300">${x.livre ? '<rect class="p" width="400" height="300"/><path class="l" d="M150 190 q30 -70 60 -20 t60 -30" style="stroke-dasharray:8 10"/>' : x.svg}</svg><small>${NUMEROS[x.id] ? '🔢 ' : ''}${esc(x.t)}</small></button>`).join('')}</div>
      <div class="col-area">
        <div class="col-folha" data-modo="${modo}"><svg viewBox="0 0 400 300" id="col-svg" role="img" aria-label="${esc(T('Desenho para colorir: {t}', { t: d.t }))}">${d.svg}<g id="col-carimbos"></g><g id="col-tracos"></g><g id="col-nums" pointer-events="none"></g></svg></div>
        <div class="col-ferr">
          <h3>${esc(d.t)}</h3><p class="col-ref">${esc(d.r)}</p>
          <div class="col-modos" role="radiogroup" aria-label="${esc(T('Ferramenta'))}">${MODOS.filter((m) => m[0] !== 'numeros' || NUMEROS[d.id]).map((m) => `<button type="button" class="chip" role="radio" data-modo="${m[0]}" aria-checked="${m[0] === modo}">${m[1]} ${esc(T(m[2]))}</button>`).join('')}</div>
          <div class="col-opcoes"></div>
          <div class="col-cores">
            <div class="paleta" role="radiogroup" aria-label="${esc(T('Cores'))}">${PALETA.map((c) => `<button type="button" role="radio" class="cor" data-cor="${c}" style="--c:${c}" aria-checked="${c === cor}" aria-label="${T('Cor {c}', { c })}"></button>`).join('')}</div>
            <label class="cor-livre">${esc(T('Outra cor'))} <input type="color" id="col-outra" value="#ff8800"></label>
          </div>
          <div class="btns">
            <button class="btn clara mini" type="button" id="col-desfazer">${esc(T('Desfazer'))}</button>
            <button class="btn clara mini" type="button" id="col-limpar">${esc(T('Limpar'))}</button>
            <button class="btn sol mini" type="button" id="col-salvar">${esc(T('Salvar imagem'))}</button>
            <button class="btn azul mini" type="button" id="col-imprimir">${esc(T('Imprimir'))}</button>
          </div>
          <p class="col-dica" id="col-dica"></p>
        </div>
      </div>`;
    aplicarPintura();
    carregarExtra();
    col.querySelectorAll('.col-mini svg').forEach((s, i) => { const p = guarda.ler('col-' + LISTA()[i].id, {}); s.querySelectorAll('.p').forEach((el, k) => { el.style.fill = p[k] || '#fff'; }); });
    mostrarModo();
  }
  const svgEl = () => col.querySelector('#col-svg');
  const areas = () => col.querySelectorAll('#col-svg > .p, #col-svg > g:not([id^="col-"]) .p');
  function aplicarPintura() { areas().forEach((el, k) => { el.style.fill = pintura[k] || '#fff'; }); }
  function salvarPintura() {
    guarda.por('col-' + desenho, pintura);
    const mini = col.querySelector(`.col-mini[data-desenho="${desenho}"] svg`);
    if (mini) mini.querySelectorAll('.p').forEach((el, k) => { el.style.fill = pintura[k] || '#fff'; });
  }

  /* ---------- traços e carimbos ---------- */
  function novoTraco(d, c, w) {
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d); p.setAttribute('fill', 'none'); p.setAttribute('stroke', c); p.setAttribute('stroke-width', w);
    p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round');
    return p;
  }
  function novoCarimbo(n, x, y, e) {
    const c = CARIMBOS.find((k) => k[0] === n); if (!c || !window.D) return null;
    const g = document.createElementNS(NS, 'g');
    g.dataset.n = n; g.dataset.px = x; g.dataset.py = y; g.dataset.e = e;
    g.setAttribute('transform', `translate(${x} ${y}) scale(${e})`);
    g.innerHTML = c[2]();
    return g;
  }
  function carregarExtra() {
    const x = guarda.ler('col-x-' + desenho, { t: [], s: [] });
    const gt = col.querySelector('#col-tracos'), gs = col.querySelector('#col-carimbos');
    (x.s || []).forEach((s) => { const g = novoCarimbo(s[0], s[1], s[2], s[3]); if (g) gs.appendChild(g); });
    (x.t || []).forEach((t) => gt.appendChild(novoTraco(t[0], t[1], t[2])));
  }
  function guardarExtra() {
    const gt = col.querySelector('#col-tracos'), gs = col.querySelector('#col-carimbos');
    guarda.por('col-x-' + desenho, {
      t: [...gt.children].map((p) => [p.getAttribute('d'), p.getAttribute('stroke'), +p.getAttribute('stroke-width')]),
      s: [...gs.children].map((g) => [g.dataset.n, +g.dataset.px, +g.dataset.py, +g.dataset.e])
    });
  }
  const noSvg = (e) => { const s = svgEl(); const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); return { x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 }; };

  /* ---------- modos e opções ---------- */
  function mostrarModo() {
    const folha = col.querySelector('.col-folha'); if (!folha) return;
    folha.dataset.modo = modo;
    col.querySelectorAll('[data-modo]').forEach((b) => { if (b.tagName === 'BUTTON') b.setAttribute('aria-checked', b.dataset.modo === modo); });
    const op = col.querySelector('.col-opcoes'), dica = col.querySelector('#col-dica');
    col.querySelector('.col-cores').hidden = modo === 'borracha' || modo === 'numeros' || modo === 'carimbo';
    let html = '', txt = '';
    if (modo === 'balde') txt = 'Escolha uma cor e toque numa parte do desenho. Para imprimir em branco e pintar com lápis, toque em Limpar e depois em Imprimir.';
    else if (modo === 'pincel') {
      html = `<div class="col-tam" role="radiogroup" aria-label="${esc(T('Grossura do pincel'))}">${GROSSURAS.map((g) => `<button type="button" class="chip" role="radio" data-grossura="${g[0]}" aria-checked="${g[0] === grossura}"><i style="--g:${g[0]}px"></i>${esc(T(g[1]))}</button>`).join('')}</div>`;
      txt = 'Escolha uma cor e desenhe com o dedo ou o mouse por cima do desenho.';
    } else if (modo === 'borracha') txt = 'Passe a borracha num traço ou num carimbo para apagar. Toque numa parte pintada para deixar branca.';
    else if (modo === 'carimbo') {
      html = `<div class="col-carimbos" role="radiogroup" aria-label="${esc(T('Carimbos'))}">${window.D ? CARIMBOS.map((c) => `<button type="button" class="col-car" role="radio" data-carimbo="${c[0]}" aria-checked="${c[0] === carimbo}" aria-label="${esc(T(c[1]))}" title="${esc(T(c[1]))}"><svg viewBox="-30 -30 60 60">${c[2]()}</svg></button>`).join('') : ''}</div>
        <div class="col-tam" role="radiogroup" aria-label="${esc(T('Tamanho'))}">${[[.7, 'Pequeno'], [1, 'Médio'], [1.6, 'Grande']].map((t) => `<button type="button" class="chip" role="radio" data-tamcar="${t[0]}" aria-checked="${t[0] === tamCarimbo}">${esc(T(t[1]))}</button>`).join('')}</div>`;
      txt = 'Escolha um carimbo e toque no desenho para colocar.';
    } else if (modo === 'numeros') {
      const usados = [...new Set(NUMEROS[desenho].filter((n) => n))].sort((a, b) => a - b);
      if (!usados.includes(numSel)) numSel = usados[0];
      html = `<div class="col-legenda" role="radiogroup" aria-label="${esc(T('Cores por número'))}">${usados.map((n) => `<button type="button" role="radio" class="col-num" data-num="${n}" style="--c:${NUMCORES[n]}" aria-checked="${n === numSel}"><b>${n}</b></button>`).join('')}</div><p class="col-falta" id="col-falta"></p>`;
      txt = 'Escolha um número e toque nas partes que têm esse número. As partes sem número ficam brancas.';
    }
    op.innerHTML = html;
    dica.textContent = T(txt);
    if (modo === 'numeros') numerar(); else limparNums();
  }
  function limparNums() { const g = col.querySelector('#col-nums'); if (g) g.innerHTML = ''; }

  /* onde escrever o número de cada parte: o ponto mais "por dentro" que outra parte não cobre */
  function posicoes() {
    if (numPos) return numPos;
    const s = svgEl(), raiz = s.getCTM().inverse(), els = [...areas()];
    const mats = els.map((el) => raiz.multiply(el.getCTM()));
    const invs = mats.map((m) => m.inverse()), postos = [];
    const chave = NUMEROS[desenho] || [];
    numPos = els.map((el, k) => {
      if (!chave[k]) return null;
      let b; try { b = el.getBBox(); } catch (er) { return null; }
      const N = 14, ok = [];
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const lx = b.x + (i + .5) * b.width / N, ly = b.y + (j + .5) * b.height / N;
        let v = el.isPointInFill(new DOMPoint(lx, ly));
        if (v) {
          const r = new DOMPoint(lx, ly).matrixTransform(mats[k]);
          for (let q = k + 1; q < els.length && v; q++) if (els[q].isPointInFill(r.matrixTransform(invs[q]))) v = false;
        }
        ok.push(v);
      }
      const cands = [];
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        if (!ok[i * N + j]) continue;
        let c = 0;
        for (let a = -2; a <= 2; a++) for (let z = -2; z <= 2; z++) { const ii = i + a, jj = j + z; if (ii >= 0 && jj >= 0 && ii < N && jj < N && ok[ii * N + jj]) c++; }
        cands.push({ i, j, nt: c * 100 - Math.abs(i - N / 2) - Math.abs(j - N / 2), r: new DOMPoint(b.x + (i + .5) * b.width / N, b.y + (j + .5) * b.height / N).matrixTransform(mats[k]) });
      }
      if (!cands.length) return null;
      cands.sort((p, q) => q.nt - p.nt);
      /* longe dos números já postos, para não encavalar (as faixas do arco-íris, por exemplo) */
      const livre = cands.find((c) => c.nt >= cands[0].nt * .45 && postos.every((p) => Math.hypot(p.x - c.r.x, p.y - c.r.y) > 16)) || cands[0];
      const r = livre.r;
      postos.push(r);
      const esc2 = Math.hypot(mats[k].a, mats[k].b);
      return { x: r.x, y: r.y, f: Math.max(7, Math.min(16, Math.min(b.width, b.height) * esc2 * .45)) };
    });
    return numPos;
  }
  function numerar() {
    const g = col.querySelector('#col-nums'), chave = NUMEROS[desenho]; if (!g || !chave) return;
    /* com a aba escondida o desenho não tem tamanho: espera aparecer */
    if (!svgEl().getBoundingClientRect().width) { clearTimeout(numerar.t); numerar.t = setTimeout(() => { if (modo === 'numeros') numerar(); }, 400); return; }
    const pos = posicoes();
    let falta = 0;
    g.innerHTML = pos.map((p, k) => {
      const n = chave[k];
      if (!p || !n || pintura[k] === NUMCORES[n]) return '';
      falta++;
      return `<text x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" font-size="${p.f.toFixed(1)}">${n}</text>`;
    }).join('');
    const f = col.querySelector('#col-falta');
    if (f) f.textContent = falta ? T('Faltam {n} partes.', { n: falta }) : '🎉 ' + T('Você pintou tudo pelos números!');
    return falta;
  }

  /* ---------- toques ---------- */
  let riscando = null, apagando = false;
  col.addEventListener('pointerdown', (e) => {
    const s = e.target.closest('#col-svg'); if (!s) return;
    if (modo === 'pincel') {
      e.preventDefault();
      const p = noSvg(e);
      riscando = { el: novoTraco(`M${p.x} ${p.y} l0.1 0`, cor, grossura), pts: [p] };
      col.querySelector('#col-tracos').appendChild(riscando.el);
      try { s.setPointerCapture(e.pointerId); } catch (er) { }
    } else if (modo === 'borracha') {
      e.preventDefault(); apagando = true;
      try { s.setPointerCapture(e.pointerId); } catch (er) { }
      if (!apagarEm(e)) {
        const area = e.target.closest('.p');
        if (area && !area.closest('#col-carimbos')) { const k = [...areas()].indexOf(area); if (k >= 0 && pintura[k]) { desfazer.push(['a', k, pintura[k]]); delete pintura[k]; area.style.fill = '#fff'; salvarPintura(); VOZ.som.toque(); } }
      }
    }
  });
  col.addEventListener('pointermove', (e) => {
    if (riscando) {
      const p = noSvg(e), u = riscando.pts[riscando.pts.length - 1];
      if (Math.hypot(p.x - u.x, p.y - u.y) < 1.5) return;
      riscando.pts.push(p);
      riscando.el.setAttribute('d', 'M' + riscando.pts.map((q) => q.x + ' ' + q.y).join(' L'));
    } else if (apagando) apagarEm(e);
  });
  const soltarTraco = () => {
    if (riscando) { desfazer.push(['t', riscando.el]); riscando = null; guardarExtra(); }
    apagando = false;
  };
  col.addEventListener('pointerup', soltarTraco); col.addEventListener('pointercancel', soltarTraco);
  /* apaga o traço ou o carimbo debaixo do dedo */
  function apagarEm(e) {
    const alvo = document.elementFromPoint(e.clientX, e.clientY);
    const el = alvo && (alvo.closest('#col-tracos > path') || alvo.closest('#col-carimbos > g'));
    if (!el) return false;
    desfazer.push(['r', el, el.parentNode, el.nextSibling]);
    el.remove(); guardarExtra(); VOZ.som.toque();
    return true;
  }

  col.addEventListener('click', (e) => {
    const dz = e.target.closest('[data-desenho]');
    if (dz) { desenho = dz.dataset.desenho; guarda.por('col-desenho', desenho); colorir(); return; }
    const md = e.target.closest('button[data-modo]');
    if (md) { modo = md.dataset.modo; guarda.por('col-modo', modo); mostrarModo(); return; }
    const gr = e.target.closest('[data-grossura]');
    if (gr) { grossura = +gr.dataset.grossura; mostrarModo(); return; }
    const cb = e.target.closest('[data-carimbo]');
    if (cb) { carimbo = cb.dataset.carimbo; col.querySelectorAll('[data-carimbo]').forEach((b) => b.setAttribute('aria-checked', b === cb)); return; }
    const tc = e.target.closest('[data-tamcar]');
    if (tc) { tamCarimbo = +tc.dataset.tamcar; col.querySelectorAll('[data-tamcar]').forEach((b) => b.setAttribute('aria-checked', b === tc)); return; }
    const nb = e.target.closest('[data-num]');
    if (nb) { numSel = +nb.dataset.num; col.querySelectorAll('[data-num]').forEach((b) => b.setAttribute('aria-checked', b === nb)); return; }
    const cr = e.target.closest('[data-cor]');
    if (cr) { cor = cr.dataset.cor; col.querySelectorAll('.cor').forEach((b) => b.setAttribute('aria-checked', b === cr)); if (modo === 'borracha') { modo = 'balde'; mostrarModo(); } return; }
    if (modo === 'carimbo' && e.target.closest('#col-svg')) {
      const p = noSvg(e), g = novoCarimbo(carimbo, p.x, p.y, tamCarimbo);
      if (g) { col.querySelector('#col-carimbos').appendChild(g); desfazer.push(['t', g]); guardarExtra(); VOZ.som.toque(); }
      return;
    }
    const area = (modo === 'balde' || modo === 'numeros') && e.target.closest('#col-svg .p');
    if (area && !area.closest('#col-carimbos')) {
      const k = [...areas()].indexOf(area); if (k < 0) return;
      let nova = cor;
      if (modo === 'numeros') {
        const n = NUMEROS[desenho][k];
        if (!n) return;
        if (n !== numSel) { VOZ.som.erro(); area.classList.remove('col-errou'); void area.getBBox(); area.classList.add('col-errou'); return; }
        nova = NUMCORES[n];
      }
      desfazer.push(['a', k, pintura[k]]);
      if (nova === '#ffffff') delete pintura[k]; else pintura[k] = nova;
      area.style.fill = pintura[k] || '#fff';
      area.classList.remove('pingo'); void area.getBBox(); area.classList.add('pingo');
      VOZ.som.toque();
      salvarPintura();
      if (modo === 'numeros' && numerar() === 0) { VOZ.som.vitoria && VOZ.som.vitoria(); if (VOZ.confete) VOZ.confete(90); if (window.Progresso) Progresso.concluir('colorir'); }
      return;
    }
    if (e.target.closest('#col-desfazer')) {
      const u = desfazer.pop(); if (!u) return;
      if (u[0] === 'a') { if (u[2]) pintura[u[1]] = u[2]; else delete pintura[u[1]]; aplicarPintura(); salvarPintura(); if (modo === 'numeros') numerar(); }
      else if (u[0] === 't') { u[1].remove(); guardarExtra(); }
      else if (u[0] === 'r') { u[2].insertBefore(u[1], u[3] && u[3].parentNode === u[2] ? u[3] : null); guardarExtra(); }
      return;
    }
    if (e.target.closest('#col-limpar')) {
      const tem = Object.keys(pintura).length || col.querySelector('#col-tracos').children.length || col.querySelector('#col-carimbos').children.length;
      if (tem && !confirm(T('Apagar todas as cores, traços e carimbos deste desenho?'))) return;
      pintura = {}; desfazer = []; aplicarPintura(); salvarPintura();
      col.querySelector('#col-tracos').innerHTML = ''; col.querySelector('#col-carimbos').innerHTML = ''; guardarExtra();
      if (modo === 'numeros') numerar();
      return;
    }
    if (e.target.closest('#col-salvar')) { salvarImagem(); if (window.Progresso) Progresso.concluir('colorir'); return; }
    if (e.target.closest('#col-imprimir')) { imprimir(); if (window.Progresso) Progresso.concluir('colorir'); }
  });
  col.addEventListener('input', (e) => {
    if (e.target.id !== 'col-outra') return;
    cor = e.target.value;
    col.querySelectorAll('.cor').forEach((b) => b.setAttribute('aria-checked', false));
  });
  /* SVG completo, com os traços embutidos, para salvar ou imprimir (os números ficam de fora) */
  function svgTexto() {
    const d = atual();
    const s = svgEl().cloneNode(true);
    s.setAttribute('xmlns', NS);
    s.setAttribute('width', '1600'); s.setAttribute('height', '1200');
    const nums = s.querySelector('#col-nums'); if (nums) nums.remove();
    s.querySelectorAll('[class]').forEach((el) => { if (!el.classList.contains('p') && !el.classList.contains('l')) el.removeAttribute('class'); });
    s.querySelectorAll('.p').forEach((el) => { el.setAttribute('fill', el.style.fill || '#fff'); el.removeAttribute('style'); el.removeAttribute('class'); el.setAttribute('stroke', '#22303c'); el.setAttribute('stroke-width', '3'); el.setAttribute('stroke-linejoin', 'round'); });
    s.querySelectorAll('.l').forEach((el) => { const olho = el.classList.contains('olho'); el.setAttribute('fill', olho ? '#22303c' : 'none'); el.setAttribute('stroke', '#22303c'); el.setAttribute('stroke-width', el.style.strokeWidth || '3'); el.setAttribute('stroke-linecap', 'round'); el.removeAttribute('class'); el.removeAttribute('style'); });
    const rodape = document.createElementNS(NS, 'text');
    rodape.setAttribute('x', '392'); rodape.setAttribute('y', '294'); rodape.setAttribute('text-anchor', 'end');
    rodape.setAttribute('font-family', 'Nunito, sans-serif'); rodape.setAttribute('font-size', '9'); rodape.setAttribute('fill', '#22303c');
    rodape.setAttribute('paint-order', 'stroke'); rodape.setAttribute('stroke', '#fff'); rodape.setAttribute('stroke-width', '3');
    rodape.textContent = (d.livre ? '' : d.t + ' · ' + d.r + ' · ') + T('A Bíblia em Desenhos');
    s.appendChild(rodape);
    return new XMLSerializer().serializeToString(s);
  }
  function salvarImagem() {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = 1600; c.height = 1200;
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 1600, 1200); g.drawImage(img, 0, 0, 1600, 1200);
      c.toBlob((b) => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(b); a.download = 'colorir-' + desenho + '.png';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      }, 'image/png');
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgTexto());
  }
  function imprimir() {
    const w = window.open('', '_blank');
    if (!w) { alert(T('O navegador bloqueou a janela de impressão. Permita janelas deste site e tente de novo.')); return; }
    const d = atual();
    w.document.write(`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(d.t)}</title>
      <style>@page{size:landscape;margin:12mm}body{margin:0;font-family:Nunito,sans-serif;text-align:center}h1{font-size:22px;margin:0 0 8px}svg{width:100%;height:auto;max-height:88vh}</style></head>
      <body><h1>${esc(d.t)}</h1>${svgTexto()}<script>onload=function(){setTimeout(function(){print()},300)}<\/script></body></html>`);
    w.document.close();
  }

  /* ================= abas e início ================= */
  const INICIAR = { memoria: memoria, caca: cacaPalavras, ordem: ordem, colorir: colorir };
  const iniciado = {};
  window.addEventListener('abaAtividade', (e) => {
    const k = e.detail;
    if (INICIAR[k] && !iniciado[k]) { iniciado[k] = true; INICIAR[k](); }
  });
  const h = location.hash.slice(1);
  if (INICIAR[h]) { iniciado[h] = true; INICIAR[h](); }
}
