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
    const tam = desafio ? 14 : dificil ? 12 : 10;
    const palavras = embaralhar(t.palavras.filter((p) => p[0].length <= tam)).slice(0, desafio ? 12 : dificil ? 10 : 7);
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

  /* ================= COLORIR ================= */
  const PALETA = ['#e8503a', '#f47c3c', '#ffc83a', '#fff3a0', '#7cc36b', '#2f8f4e', '#9fd8f5', '#3aa6dd', '#1f4e8c', '#8b5aa8',
    '#f7b3c4', '#e86a9a', '#a0673a', '#e3b98a', '#ffe0c2', '#8c96a0', '#22303c', '#ffffff'];
  const col = $('#colorir-app');
  let desenho = guarda.ler('col-desenho', COLORIR[0].id), cor = PALETA[2], pintura = {}, desfazer = [];
  function colorir() {
    const d = COLORIR.find((x) => x.id === desenho) || COLORIR[0];
    desenho = d.id;
    pintura = guarda.ler('col-' + d.id, {}); desfazer = [];
    col.innerHTML = `<div class="col-escolha">${COLORIR.map((x) => `<button class="col-mini" type="button" data-desenho="${x.id}" aria-pressed="${x.id === d.id}" aria-label="${esc(x.t)}"><svg viewBox="0 0 400 300">${x.svg}</svg><small>${esc(x.t)}</small></button>`).join('')}</div>
      <div class="col-area">
        <div class="col-folha"><svg viewBox="0 0 400 300" id="col-svg" role="img" aria-label="${esc(T('Desenho para colorir: {t}', { t: d.t }))}">${d.svg}</svg></div>
        <div class="col-ferr">
          <h3>${esc(d.t)}</h3><p class="col-ref">${esc(d.r)}</p>
          <div class="paleta" role="radiogroup" aria-label="Cores">${PALETA.map((c) => `<button type="button" role="radio" class="cor" data-cor="${c}" style="--c:${c}" aria-checked="${c === cor}" aria-label="${T('Cor {c}', { c })}"></button>`).join('')}</div>
          <label class="cor-livre">Outra cor <input type="color" id="col-outra" value="#ff8800"></label>
          <div class="btns">
            <button class="btn clara mini" type="button" id="col-desfazer">Desfazer</button>
            <button class="btn clara mini" type="button" id="col-limpar">Limpar</button>
            <button class="btn sol mini" type="button" id="col-salvar">Salvar imagem</button>
            <button class="btn azul mini" type="button" id="col-imprimir">Imprimir</button>
          </div>
          <p class="col-dica">Escolha uma cor e toque numa parte do desenho. Para imprimir em branco e pintar com lápis, toque em Limpar e depois em Imprimir.</p>
        </div>
      </div>`;
    aplicarPintura();
    col.querySelectorAll('.col-mini svg').forEach((s, i) => { const p = guarda.ler('col-' + COLORIR[i].id, {}); s.querySelectorAll('.p').forEach((el, k) => { el.style.fill = p[k] || '#fff'; }); });
  }
  const areas = () => col.querySelectorAll('#col-svg .p');
  function aplicarPintura() { areas().forEach((el, k) => { el.style.fill = pintura[k] || '#fff'; }); }
  function salvarPintura() {
    guarda.por('col-' + desenho, pintura);
    const mini = col.querySelector(`.col-mini[data-desenho="${desenho}"] svg`);
    if (mini) mini.querySelectorAll('.p').forEach((el, k) => { el.style.fill = pintura[k] || '#fff'; });
  }
  col.addEventListener('click', (e) => {
    const dz = e.target.closest('[data-desenho]');
    if (dz) { desenho = dz.dataset.desenho; guarda.por('col-desenho', desenho); colorir(); return; }
    const cr = e.target.closest('[data-cor]');
    if (cr) { cor = cr.dataset.cor; col.querySelectorAll('.cor').forEach((b) => b.setAttribute('aria-checked', b === cr)); return; }
    const area = e.target.closest('#col-svg .p');
    if (area) {
      const k = [...areas()].indexOf(area);
      desfazer.push([k, pintura[k]]);
      if (cor === '#ffffff') delete pintura[k]; else pintura[k] = cor;
      area.style.fill = pintura[k] || '#fff';
      area.classList.remove('pingo'); void area.getBBox(); area.classList.add('pingo');
      VOZ.som.toque();
      salvarPintura();
      return;
    }
    if (e.target.closest('#col-desfazer')) { const u = desfazer.pop(); if (!u) return; if (u[1]) pintura[u[0]] = u[1]; else delete pintura[u[0]]; aplicarPintura(); salvarPintura(); return; }
    if (e.target.closest('#col-limpar')) { if (Object.keys(pintura).length && !confirm('Apagar todas as cores deste desenho?')) return; pintura = {}; desfazer = []; aplicarPintura(); salvarPintura(); return; }
    if (e.target.closest('#col-salvar')) { salvarImagem(); if (window.Progresso) Progresso.concluir('colorir'); return; }
    if (e.target.closest('#col-imprimir')) { imprimir(); if (window.Progresso) Progresso.concluir('colorir'); }
  });
  col.addEventListener('input', (e) => {
    if (e.target.id !== 'col-outra') return;
    cor = e.target.value;
    col.querySelectorAll('.cor').forEach((b) => b.setAttribute('aria-checked', false));
  });
  /* SVG completo, com os traços embutidos, para salvar ou imprimir */
  function svgTexto() {
    const d = COLORIR.find((x) => x.id === desenho);
    const s = $('#col-svg').cloneNode(true);
    s.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    s.setAttribute('width', '1600'); s.setAttribute('height', '1200');
    s.querySelectorAll('.p').forEach((el) => { el.setAttribute('fill', el.style.fill || '#fff'); el.removeAttribute('style'); el.removeAttribute('class'); el.setAttribute('stroke', '#22303c'); el.setAttribute('stroke-width', '3'); el.setAttribute('stroke-linejoin', 'round'); });
    s.querySelectorAll('.l').forEach((el) => { const olho = el.classList.contains('olho'); el.setAttribute('fill', olho ? '#22303c' : 'none'); el.setAttribute('stroke', '#22303c'); el.setAttribute('stroke-width', el.style.strokeWidth || '3'); el.setAttribute('stroke-linecap', 'round'); el.removeAttribute('class'); el.removeAttribute('style'); });
    const rodape = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    rodape.setAttribute('x', '392'); rodape.setAttribute('y', '294'); rodape.setAttribute('text-anchor', 'end');
    rodape.setAttribute('font-family', 'Nunito, sans-serif'); rodape.setAttribute('font-size', '9'); rodape.setAttribute('fill', '#22303c');
    rodape.setAttribute('paint-order', 'stroke'); rodape.setAttribute('stroke', '#fff'); rodape.setAttribute('stroke-width', '3');
    rodape.textContent = d.t + ' · ' + d.r + ' · A Bíblia em Desenhos';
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
    if (!w) { alert('O navegador bloqueou a janela de impressão. Permita janelas deste site e tente de novo.'); return; }
    const d = COLORIR.find((x) => x.id === desenho);
    w.document.write(`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(d.t)} - para colorir</title>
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
