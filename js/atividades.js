/* Atividades: quiz ilustrado e cruzadinhas */
{
  if (window.I18N) I18N.dados();
  const T = window.I18N ? I18N.t : (s, v) => v ? s.replace(/\{(\w+)\}/g, (m, n) => v[n]) : s;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tira = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();
  const guarda = {
    ler(k, p) { try { const v = localStorage.getItem('bd-' + k); return v === null ? p : JSON.parse(v); } catch (e) { return p; } },
    por(k, v) { try { localStorage.setItem('bd-' + k, JSON.stringify(v)); } catch (e) { } }
  };
  const VOZ = Interacao;
  const CENAS = {};
  PARTES.forEach((p) => p.cenas.forEach((c) => { CENAS[c.t] = c; if (c.tPt) CENAS[c.tPt] = c; }));
  const olho = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('ativa', e.isIntersecting))) : null;
  const animar = (raiz) => raiz.querySelectorAll('svg.cena').forEach((s) => olho ? olho.observe(s) : s.classList.add('ativa'));
  const ICO_SOM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff" stroke="#22303c" stroke-width="2" stroke-linejoin="round"/><path d="M16 9a4 4 0 0 1 0 6" fill="none" stroke="#22303c" stroke-width="2" stroke-linecap="round"/></svg>';

  /* abre um versículo na página principal */
  function linkBiblia(ref) {
    const m = String(ref).match(/^(.+?)\s+(\d+)(?::(\d+))?/);
    if (!m) return '';
    const l = LIVROS.findIndex((x) => x[0] === m[1]);
    if (l < 0) return '';
    return `<button class="chip" type="button" data-biblia="${l},${m[2]},${m[3] || 0}">${esc(ref)} · ${T('ler na Bíblia')}</button>`;
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-biblia]');
    if (!b) return;
    const [l, c, v] = b.dataset.biblia.split(',').map(Number);
    guarda.por('cap', { l: l, c: c });
    guarda.por('alvo', v);
    I18N.ir('./#ler-a-biblia');
  });

  /* ---------- abas ---------- */
  const ABAS = ['aventura','tabuleiro','quiz','quem','versiculo','livros','vf','pares','quebra','cruzadinha','memoria','caca','baloes','ordem','colorir','montar','labirinto','relampago','leituras'];
  function aba() {
    const atual = ABAS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'quiz';
    ABAS.forEach((k) => {
      $('#' + k).hidden = k !== atual;
      const b = document.querySelector(`.aba[href="#${k}"]`);
      if (b) b.setAttribute('aria-current', k === atual);
    });
    VOZ.parar();
    window.dispatchEvent(new CustomEvent('abaAtividade', { detail: atual }));
  }
  window.addEventListener('hashchange', aba);
  aba();

  /* ================= QUIZ ================= */
  const TEMAS = [['tudo', 'Tudo misturado'], ['at', 'Antigo Testamento'], ['nt', 'Jesus e a igreja'], ['biblia', 'Conhecendo a Bíblia']];
  const app = $('#quiz-app');
  let relogioQ = null, fimQ = 0;
  const contraRelogio = () => guarda.ler('quiz-relogio', false);
  const SEG = 15;
  let tema = guarda.ler('quiz-tema', 'tudo'), lista = [], n = 0, pontos = 0, seq = 0, melhorSeq = 0, respondeu = false;
  const recorde = () => guarda.ler('quiz-recorde-' + tema, 0);

  function embaralhar(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  function inicio() {
    VOZ.parar();
    clearInterval(relogioQ);
    app.innerHTML = `<div class="painel-jogo">
      <div class="q-arte">${D.cena(CENAS['Davi e Golias'].s, 'Davi enfrenta Golias')}</div>
      <div class="corpo" style="text-align:center">
        <h2>Quiz da Bíblia</h2>
        <p style="margin-inline:auto">Dez perguntas ilustradas. Acerte em sequência para ganhar mais pontos. Escolha um tema:</p>
        <div class="temas" style="justify-content:center">${TEMAS.map((t) => `<button class="chip" type="button" data-tema="${t[0]}" aria-pressed="${t[0] === tema}">${t[1]}</button>`).join('')}</div>
        <div class="temas" style="justify-content:center"><button class="chip" type="button" id="q-relogio" aria-pressed="${contraRelogio()}">⏱ ${T('Contra o relógio ({n} segundos)', { n: SEG })}</button></div>
        <button class="btn pulsa" type="button" id="q-comecar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4 L20 12 L7 20Z" fill="#fff" stroke="#22303c" stroke-width="2" stroke-linejoin="round"/></svg>Começar</button>
        <p class="pequeno" style="margin:16px auto 0" id="q-recorde">${recorde() ? T('Seu recorde neste tema: {n} pontos', { n: recorde() }) : 'Ainda sem recorde neste tema.'}</p>
      </div></div>`;
    animar(app);
  }

  function comecar() {
    const base = QUIZ.filter((q) => tema === 'tudo' || q[6] === tema);
    lista = embaralhar(base).slice(0, 10).map((q) => {
      const ordem = embaralhar([0, 1, 2, 3]);
      return { p: q[0], o: ordem.map((i) => q[1][i]), c: ordem.indexOf(q[2]), e: q[3], r: q[4], cena: q[5] };
    });
    n = 0; pontos = 0; seq = 0; melhorSeq = 0;
    pergunta();
  }

  function pergunta() {
    respondeu = false;
    const q = lista[n], cena = CENAS[q.cena];
    app.innerHTML = `<div class="painel-jogo">
      <div class="placar"><span>${T('Pergunta {n} de {t}', { n: n + 1, t: lista.length })}</span><span class="barra-q"><i style="width:${n / lista.length * 100}%"></i></span>
        <span class="seq" title="Acertos em sequência">${T('Sequência {n}', { n: seq })}</span><span class="pts">${pontos} pts</span></div>
      ${contraRelogio() ? `<div class="q-tempo" aria-hidden="true"><i></i></div><p class="q-seg" aria-live="off"><span id="q-seg">${SEG}</span> s</p>` : ''}
      ${cena ? `<div class="q-arte">${D.cena(cena.s, 'Desenho: ' + esc(cena.t))}</div>` : ''}
      <div class="corpo">
        <h3 class="pergunta">${esc(q.p)}</h3>
        <div class="opcoes">${q.o.map((o, i) => `<button class="opcao" type="button" data-op="${i}"><span class="letra">${'ABCD'[i]}</span><span>${esc(o)}</span></button>`).join('')}</div>
        <div id="q-explica"></div>
        <div class="btns" style="margin-top:16px"><button class="btn sol mini" type="button" id="q-ouvir">${ICO_SOM}<span>Ouvir a pergunta</span></button></div>
      </div></div>`;
    animar(app);
    requestAnimationFrame(() => app.querySelector('.barra-q i').style.width = ((n + 1) / lista.length * 100) + '%');
    clearInterval(relogioQ);
    if (contraRelogio()) {
      fimQ = Date.now() + SEG * 1000;
      const barra = app.querySelector('.q-tempo i');
      requestAnimationFrame(() => { barra.style.transition = `width ${SEG}s linear`; barra.style.width = '0%'; });
      relogioQ = setInterval(() => {
        const r = Math.max(0, Math.ceil((fimQ - Date.now()) / 1000)), el = document.getElementById('q-seg');
        if (el) el.textContent = r;
        if (r <= 0) { clearInterval(relogioQ); responder(-1); }
      }, 250);
    }
  }

  function responder(i) {
    if (respondeu) return;
    respondeu = true;
    clearInterval(relogioQ);
    const barraT = app.querySelector('.q-tempo i'); if (barraT) { barraT.style.width = getComputedStyle(barraT).width; barraT.style.transition = 'none'; }
    VOZ.parar();
    const q = lista[n], certo = i === q.c;
    const bts = app.querySelectorAll('.opcao');
    bts.forEach((b, j) => { b.disabled = true; if (j === q.c) b.classList.add('certa'); });
    if (certo) {
      seq++; melhorSeq = Math.max(melhorSeq, seq);
      const ganho = 10 + Math.min(seq - 1, 4) * 2;
      pontos += ganho;
      VOZ.som.acerto();
      if (seq >= 3) VOZ.confete(30);
      app.querySelector('.pts').textContent = pontos + ' pts';
      app.querySelector('.seq').textContent = T('Sequência {n}', { n: seq });
      app.querySelector('#q-explica').innerHTML = `<div class="explica"><b>${T('Acertou! +{n} pontos', { n: ganho })}</b><p>${esc(q.e)}</p><div class="btns" style="margin-top:10px">${linkBiblia(q.r)}</div></div>`;
    } else {
      seq = 0;
      if (bts[i]) bts[i].classList.add('errada');
      VOZ.som.erro();
      app.querySelector('.seq').textContent = T('Sequência {n}', { n: 0 });
      app.querySelector('#q-explica').innerHTML = `<div class="explica"><b>${T(i < 0 ? 'Acabou o tempo! A resposta é: {r}' : 'Quase! A resposta é: {r}', { r: esc(q.o[q.c]) })}</b><p>${esc(q.e)}</p><div class="btns" style="margin-top:10px">${linkBiblia(q.r)}</div></div>`;
    }
    const ult = n === lista.length - 1;
    app.querySelector('#q-explica .btns').insertAdjacentHTML('beforeend', `<button class="btn mini" type="button" id="q-proxima">${ult ? 'Ver resultado' : 'Próxima pergunta'}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5 L16 12 L9 19" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`);
    app.querySelector('#q-proxima').focus({ preventScroll: true });
  }

  function final() {
    VOZ.parar();
    clearInterval(relogioQ);
    const pct = pontos / (lista.length * 10);
    const est = pontos === 0 ? 0 : pct >= .95 ? 3 : pct >= .6 ? 2 : 1;
    const novo = pontos > recorde();
    if (novo) guarda.por('quiz-recorde-' + tema, pontos);
    const estrela = (on) => `<svg viewBox="0 0 40 40" class="${on ? 'on' : ''}"><path d="M20 3l5 11 12 1.4-9 8 2.6 12L20 29.5 9.4 35.4 12 23.4l-9-8L15 14z" fill="${on ? '#ffc83a' : '#d9d2c2'}" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
    const msg = est === 3 ? 'Incrível! Você conhece muito bem a Bíblia!' : est === 2 ? 'Muito bem! Continue lendo e aprendendo.' : 'Bom começo! Leia as histórias e tente de novo.';
    app.innerHTML = `<div class="painel-jogo">
      <div class="q-arte">${D.cena(CENAS['Tudo se fará novo'].s, T('A cidade de Deus brilhando'))}</div>
      <div class="corpo final">
        <div class="estrelas">${[0, 1, 2].map((i) => estrela(i < est)).join('')}</div>
        <div class="grande">${T('{n} pontos', { n: pontos })}</div>
        <p style="margin:10px auto">${T(msg)} ${T('Maior sequência de acertos: {n}.', { n: melhorSeq })}${novo ? ' <strong>' + T('Novo recorde!') + '</strong>' : ''}</p>
        <div class="btns" style="justify-content:center">
          <button class="btn" type="button" id="q-comecar">Jogar de novo</button>
          <button class="btn clara" type="button" id="q-temas">Escolher outro tema</button>
          <a class="btn azul" href="./#historia">Ler as histórias</a>
        </div>
      </div></div>`;
    animar(app);
    VOZ.som.vitoria();
    if (est >= 2) VOZ.confete(90);
  }

  app.addEventListener('click', (e) => {
    const rl = e.target.closest('#q-relogio');
    if (rl) { guarda.por('quiz-relogio', !contraRelogio()); rl.setAttribute('aria-pressed', contraRelogio()); return; }
    const t = e.target.closest('[data-tema]');
    if (t) { tema = t.dataset.tema; guarda.por('quiz-tema', tema); app.querySelectorAll('[data-tema]').forEach((b) => b.setAttribute('aria-pressed', b === t)); $('#q-recorde').textContent = recorde() ? T('Seu recorde neste tema: {n} pontos', { n: recorde() }) : 'Ainda sem recorde neste tema.'; return; }
    if (e.target.closest('#q-comecar')) { comecar(); app.scrollIntoView({ block: 'start' }); return; }
    if (e.target.closest('#q-temas')) { inicio(); return; }
    const o = e.target.closest('[data-op]');
    if (o) { responder(+o.dataset.op); return; }
    if (e.target.closest('#q-proxima')) { n++; if (n < lista.length) pergunta(); else final(); app.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
    const ouvir = e.target.closest('#q-ouvir');
    if (ouvir) {
      if (VOZ.falando()) { VOZ.parar(); return; }
      const q = lista[n];
      VOZ.narrar([q.p].concat(q.o.map((x, i) => 'ABCD'[i] + ': ' + x + '.')));
    }
  });
  document.addEventListener('keydown', (e) => {
    if ($('#quiz').hidden || respondeu || !lista.length || !app.querySelector('.opcao')) return;
    const i = 'abcd'.indexOf(e.key.toLowerCase());
    if (i >= 0 && !/input|textarea/i.test(document.activeElement.tagName)) responder(i);
  });
  inicio();

  /* ================= CRUZADINHA ================= */
  function gerar(palavras) {
    const ws = palavras.map((p) => ({ r: tira(p[0]).replace(/[^A-Z]/g, ''), d: p[1], ref: p[2] })).sort((a, b) => b.r.length - a.r.length);
    const mapa = new Map(), postas = [];
    const em = (x, y) => mapa.get(x + ',' + y);
    function cabe(w, x, y, dir) {
      const dx = dir ? 0 : 1, dy = dir ? 1 : 0;
      if (em(x - dx, y - dy) || em(x + dx * w.length, y + dy * w.length)) return -1;
      let cruz = 0;
      for (let i = 0; i < w.length; i++) {
        const cx = x + dx * i, cy = y + dy * i, c = em(cx, cy);
        if (c) { if (c !== w[i]) return -1; cruz++; }
        else if (em(cx + dy, cy + dx) || em(cx - dy, cy - dx)) return -1;
      }
      return cruz;
    }
    function por(w, x, y, dir) {
      for (let i = 0; i < w.r.length; i++) mapa.set((x + (dir ? 0 : i)) + ',' + (y + (dir ? i : 0)), w.r[i]);
      postas.push(Object.assign({ x: x, y: y, dir: dir }, w));
    }
    por(ws[0], 0, 0, 0);
    let falta = ws.slice(1);
    for (let volta = 0; volta < 3 && falta.length; volta++) {
      const resto = [];
      for (const w of falta) {
        let melhor = null;
        for (const p of postas) for (let i = 0; i < p.r.length; i++) for (let j = 0; j < w.r.length; j++) {
          if (p.r[i] !== w.r[j]) continue;
          const dir = 1 - p.dir;
          const x = p.dir ? p.x - j : p.x + i, y = p.dir ? p.y + i : p.y - j;
          const c = cabe(w.r, x, y, dir);
          if (c < 1) continue;
          let minX = x, maxX = x + (dir ? 0 : w.r.length - 1), minY = y, maxY = y + (dir ? w.r.length - 1 : 0);
          postas.forEach((q) => { minX = Math.min(minX, q.x); minY = Math.min(minY, q.y); maxX = Math.max(maxX, q.x + (q.dir ? 0 : q.r.length - 1)); maxY = Math.max(maxY, q.y + (q.dir ? q.r.length - 1 : 0)); });
          const area = (maxX - minX + 1) * (maxY - minY + 1), lados = Math.abs((maxX - minX) - (maxY - minY));
          const nota = c * 40 - area - lados * 3;
          if (!melhor || nota > melhor.nota) melhor = { x: x, y: y, dir: dir, nota: nota };
        }
        if (melhor) por(w, melhor.x, melhor.y, melhor.dir); else resto.push(w);
      }
      falta = resto;
    }
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    mapa.forEach((_, k) => { const [x, y] = k.split(',').map(Number); minX = Math.min(minX, x); minY = Math.min(minY, y); maxX = Math.max(maxX, x); maxY = Math.max(maxY, y); });
    postas.forEach((p) => { p.x -= minX; p.y -= minY; });
    const cols = maxX - minX + 1, lins = maxY - minY + 1;
    const letras = {};
    mapa.forEach((v, k) => { const [x, y] = k.split(',').map(Number); letras[(x - minX) + ',' + (y - minY)] = v; });
    postas.sort((a, b) => a.y - b.y || a.x - b.x);
    const nums = {};
    let k = 0;
    postas.forEach((p) => { const key = p.x + ',' + p.y; if (!nums[key]) nums[key] = ++k; p.n = nums[key]; });
    return { cols: cols, lins: lins, letras: letras, nums: nums, palavras: postas, sobrou: falta };
  }

  let cz = null, czTema = guarda.ler('cz-tema', CRUZADINHAS[0].id), dirAtual = 0, celAtual = null;
  const grade = $('#grade');
  $('#cruz-temas').innerHTML = CRUZADINHAS.map((t) => `<button class="chip" type="button" data-cz="${t.id}" aria-pressed="${t.id === czTema}">${esc(t.n)}</button>`).join('');
  $('#cruz-temas').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cz]');
    if (!b) return;
    czTema = b.dataset.cz; guarda.por('cz-tema', czTema);
    $('#cruz-temas').querySelectorAll('[data-cz]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    montar();
  });

  const inp = (x, y) => grade.querySelector(`input[data-x="${x}"][data-y="${y}"]`);
  const salvar = () => { const v = {}; grade.querySelectorAll('input').forEach((i) => { if (i.value) v[i.dataset.x + ',' + i.dataset.y] = i.value; }); guarda.por('cz-' + czTema, v); };
  const palavraEm = (x, y, dir) => cz.palavras.find((p) => p.dir === dir && (dir ? p.x === x && y >= p.y && y < p.y + p.r.length : p.y === y && x >= p.x && x < p.x + p.r.length));
  const casasDe = (p) => Array.from({ length: p.r.length }, (_, i) => inp(p.x + (p.dir ? 0 : i), p.y + (p.dir ? i : 0)));

  function montar() {
    const t = CRUZADINHAS.find((c) => c.id === czTema) || CRUZADINHAS[0];
    cz = gerar(t.palavras);
    const tam = Math.max(26, Math.min(42, Math.floor((Math.min(window.innerWidth, 900) - 60) / cz.cols)));
    grade.style.setProperty('--t', tam + 'px');
    grade.style.gridTemplateColumns = `repeat(${cz.cols}, ${tam}px)`;
    grade.classList.remove('feita');
    const salvo = guarda.ler('cz-' + czTema, {});
    let html = '';
    for (let y = 0; y < cz.lins; y++) for (let x = 0; x < cz.cols; x++) {
      const k = x + ',' + y;
      html += cz.letras[k]
        ? `<div class="casa">${cz.nums[k] ? `<small>${cz.nums[k]}</small>` : ''}<input data-x="${x}" data-y="${y}" maxlength="1" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Casa linha ${y + 1}, coluna ${x + 1}" value="${esc(salvo[k] || '')}"></div>`
        : '<div class="casa" aria-hidden="true"></div>';
    }
    grade.innerHTML = html;
    const lista = (dir) => cz.palavras.filter((p) => p.dir === dir).map((p) => `<li><button type="button" data-pal="${cz.palavras.indexOf(p)}"><b>${p.n}</b><span>${esc(p.d)} <span class="pequeno">${T('({n} letras)', { n: p.r.length })}</span></span></button></li>`).join('');
    $('#cz-dicas').innerHTML = `<h3>Horizontais</h3><ol>${lista(0)}</ol><h3>Verticais</h3><ol>${lista(1)}</ol>`;
    $('#cz-status').textContent = '';
    celAtual = null;
    $('#dica-atual').innerHTML = 'Toque numa casinha para começar.';
    marcarFeitas();
  }

  function destacar() {
    grade.querySelectorAll('.casa.palavra').forEach((c) => c.classList.remove('palavra'));
    $('#cz-dicas').querySelectorAll('.atual').forEach((b) => b.classList.remove('atual'));
    if (!celAtual) return;
    const x = +celAtual.dataset.x, y = +celAtual.dataset.y;
    let p = palavraEm(x, y, dirAtual);
    if (!p) { dirAtual = 1 - dirAtual; p = palavraEm(x, y, dirAtual); }
    if (!p) return;
    casasDe(p).forEach((i) => i.parentNode.classList.add('palavra'));
    const b = $('#cz-dicas').querySelector(`[data-pal="${cz.palavras.indexOf(p)}"]`);
    if (b) b.classList.add('atual');
    $('#dica-atual').innerHTML = `<b>${p.n} ${p.dir ? 'vertical' : 'horizontal'}</b><span>${esc(p.d)}</span>`;
  }
  function marcarFeitas() {
    cz.palavras.forEach((p, i) => {
      const ok = casasDe(p).every((c, j) => c.value === p.r[j]);
      const b = $('#cz-dicas').querySelector(`[data-pal="${i}"]`);
      if (b) b.classList.toggle('feita', ok);
    });
  }
  function completo() {
    const todos = [...grade.querySelectorAll('input')];
    if (todos.every((i) => i.value === cz.letras[i.dataset.x + ',' + i.dataset.y])) {
      grade.classList.add('feita');
      grade.querySelectorAll('input').forEach((i, k) => { i.style.animationDelay = (k * 0.015) + 's'; });
      $('#cz-status').textContent = 'Parabéns! Você completou a cruzadinha!';
      VOZ.som.vitoria(); VOZ.confete(100);
    }
  }
  function mover(passo) {
    if (!celAtual) return;
    const x = +celAtual.dataset.x + (dirAtual ? 0 : passo), y = +celAtual.dataset.y + (dirAtual ? passo : 0);
    const n = inp(x, y);
    if (n) n.focus();
  }

  grade.addEventListener('pointerdown', (e) => {
    const i = e.target.closest('input');
    if (i && i === celAtual) { dirAtual = 1 - dirAtual; setTimeout(destacar, 0); }
  });
  grade.addEventListener('focusin', (e) => { if (e.target.tagName === 'INPUT') { celAtual = e.target; destacar(); } });
  grade.addEventListener('input', (e) => {
    const i = e.target;
    const v = tira(i.value).replace(/[^A-Z]/g, '');
    i.value = v.slice(-1);
    i.parentNode.classList.remove('nao', 'ok', 'revelada');
    salvar(); marcarFeitas();
    if (i.value) { VOZ.som.toque(); mover(1); }
    completo();
  });
  grade.addEventListener('keydown', (e) => {
    const i = e.target;
    if (i.tagName !== 'INPUT') return;
    const setas = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 1], ArrowUp: [1, -1] };
    if (setas[e.key]) { e.preventDefault(); dirAtual = setas[e.key][0]; destacar(); mover(setas[e.key][1]); return; }
    if (e.key === 'Backspace' && !i.value) { e.preventDefault(); mover(-1); if (celAtual && celAtual !== i) { celAtual.value = ''; salvar(); marcarFeitas(); } }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dirAtual = 1 - dirAtual; destacar(); }
    if (/^[a-zA-Z]$/.test(e.key) && i.value) { i.value = ''; }
  });
  $('#cz-dicas').addEventListener('click', (e) => {
    const b = e.target.closest('[data-pal]');
    if (!b) return;
    const p = cz.palavras[+b.dataset.pal];
    dirAtual = p.dir;
    const vazia = casasDe(p).find((c) => !c.value) || casasDe(p)[0];
    vazia.focus();
    destacar();
    grade.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  $('#cz-verificar').addEventListener('click', () => {
    let erradas = 0, vazias = 0;
    grade.querySelectorAll('input').forEach((i) => {
      const c = i.parentNode;
      c.classList.remove('ok', 'nao');
      if (!i.value) { vazias++; return; }
      const ok = i.value === cz.letras[i.dataset.x + ',' + i.dataset.y];
      c.classList.add(ok ? 'ok' : 'nao');
      if (!ok) erradas++;
    });
    $('#cz-status').textContent = erradas ? T(erradas > 1 ? '{n} letras para corrigir.' : '{n} letra para corrigir.', { n: erradas }) : vazias ? T('Tudo certo até aqui! Faltam {n} casinhas.', { n: vazias }) : '';
    (erradas ? VOZ.som.erro : VOZ.som.acerto)();
    setTimeout(() => grade.querySelectorAll('.ok').forEach((c) => c.classList.remove('ok')), 1600);
    completo();
  });
  $('#cz-letra').addEventListener('click', () => {
    const alvos = celAtual ? casasDe(palavraEm(+celAtual.dataset.x, +celAtual.dataset.y, dirAtual) || cz.palavras[0]) : [...grade.querySelectorAll('input')];
    const i = alvos.find((c) => c.value !== cz.letras[c.dataset.x + ',' + c.dataset.y]) || [...grade.querySelectorAll('input')].find((c) => c.value !== cz.letras[c.dataset.x + ',' + c.dataset.y]);
    if (!i) return;
    i.value = cz.letras[i.dataset.x + ',' + i.dataset.y];
    i.parentNode.classList.add('revelada');
    VOZ.som.brilho(); salvar(); marcarFeitas(); completo();
  });
  $('#cz-palavra').addEventListener('click', () => {
    const p = celAtual ? palavraEm(+celAtual.dataset.x, +celAtual.dataset.y, dirAtual) : null;
    if (!p) { $('#cz-status').textContent = T('Toque numa casinha da palavra que quer revelar.'); return; }
    casasDe(p).forEach((c, j) => { if (c.value !== p.r[j]) { c.value = p.r[j]; c.parentNode.classList.add('revelada'); } });
    VOZ.som.brilho(); salvar(); marcarFeitas(); completo();
    $('#cz-status').innerHTML = `${esc(p.r)}: ${esc(p.d)}. ${linkBiblia(p.ref)}`;
  });
  $('#cz-limpar').addEventListener('click', () => { guarda.por('cz-' + czTema, {}); montar(); });
  montar();
  let larg = window.innerWidth;
  window.addEventListener('resize', () => { if (Math.abs(window.innerWidth - larg) > 80) { larg = window.innerWidth; montar(); } });
}
