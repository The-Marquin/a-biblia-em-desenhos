/* Quebra-cabeça, Ligue os pares, Verdadeiro ou falso e o filtro de idade das atividades */
{
  const T = window.I18N ? I18N.t : (s, v) => v ? s.replace(/\{(\w+)\}/g, (m, n) => v[n]) : s;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const guarda = {
    ler(k, p) { try { const v = localStorage.getItem('bd-' + k); return v === null ? p : JSON.parse(v); } catch (e) { return p; } },
    por(k, v) { try { localStorage.setItem('bd-' + k, JSON.stringify(v)); } catch (e) { } }
  };
  const VOZ = Interacao;
  const embaralhar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const TODAS = [];
  PARTES.forEach((p) => p.cenas.forEach((c) => TODAS.push(c)));
  const NOMES = {};
  LIVROS.forEach((l, i) => { NOMES[l[0]] = i; });
  function chipBiblia(ref) {
    const m = String(ref || '').match(/^(.+?)\s+(\d+):(\d+)/);
    if (!m || NOMES[m[1]] === undefined) return '';
    return `<button class="chip" type="button" data-biblia="${NOMES[m[1]]},${m[2]},${m[3]}">${esc(ref)} · ${T('ler na Bíblia')}</button>`;
  }
  const ICO_SOM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff" stroke="#22303c" stroke-width="2" stroke-linejoin="round"/><path d="M16 9a4 4 0 0 1 0 6" fill="none" stroke="#22303c" stroke-width="2" stroke-linecap="round"/></svg>';
  const estrela = (on) => `<svg viewBox="0 0 40 40" class="${on ? 'on' : ''}"><path d="M20 3l5 11 12 1.4-9 8 2.6 12L20 29.5 9.4 35.4 12 23.4l-9-8L15 14z" fill="${on ? '#ffc83a' : '#d9d2c2'}" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
  function telaFinal(app, pontos, max, chave) {
    const pct = pontos / max, est = pontos === 0 ? 0 : pct >= .9 ? 3 : pct >= .55 ? 2 : 1;
    const rec = guarda.ler(chave, 0), novo = pontos > rec;
    if (novo) guarda.por(chave, pontos);
    app.innerHTML = `<div class="painel-jogo"><div class="corpo final">
      <div class="estrelas">${[0, 1, 2].map((i) => estrela(i < est)).join('')}</div>
      <div class="grande">${T('{n} pontos', { n: pontos })}</div>
      <p style="margin:10px auto">${T(est === 3 ? 'Incrível! Você foi muito bem!' : est === 2 ? 'Muito bem! Continue aprendendo.' : 'Bom começo! Tente de novo.')}${novo ? ' <strong>' + T('Novo recorde!') + '</strong>' : rec ? ' ' + T('Seu recorde: {n} pontos.', { n: rec }) : ''}</p>
      <div class="btns" style="justify-content:center"><button class="btn" type="button" data-de-novo="1">Jogar de novo</button></div>
    </div></div>`;
    VOZ.som.vitoria();
    if (est >= 2) VOZ.confete(90);
  }

  /* ================= QUEBRA-CABEÇA ================= */
  const TAMANHOS = [['p', 'Fácil', 3, 2], ['m', 'Médio', 3, 3], ['d', 'Difícil', 4, 4], ['md', 'Muito difícil', 8, 4], ['x', 'Desafio', 8, 8]];
  const qc = $('#quebra-app');
  let qcTam = guarda.ler('quebra-tam', 'm'), qcCena = null, qcPos = [], qcSel = -1, qcMov = 0, qcFeito = false;
  function quebra(novaCena) {
    if (novaCena !== false || !qcCena) qcCena = TODAS[Math.floor(Math.random() * TODAS.length)];
    const [, , cols, lins] = TAMANHOS.find((t) => t[0] === qcTam) || TAMANHOS[1];
    const n = cols * lins;
    do { qcPos = embaralhar(Array.from({ length: n }, (_, i) => i)); } while (qcPos.every((p, i) => p === i));
    qcSel = -1; qcMov = 0; qcFeito = false;
    desenharQuebra();
  }
  function peca(idx, cols, lins) {
    const w = 320 / cols, h = 200 / lins, x = (idx % cols) * w, y = Math.floor(idx / cols) * h;
    return `<svg viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${qcCena.s}</svg>`;
  }
  function desenharQuebra() {
    const [, , cols, lins] = TAMANHOS.find((t) => t[0] === qcTam) || TAMANHOS[1];
    qc.innerHTML = `<div class="jogo-topo">
        <div class="temas">${TAMANHOS.map((t) => `<button class="chip" type="button" data-qtam="${t[0]}" aria-pressed="${t[0] === qcTam}">${T('{a} ({n} peças)', { a: T(t[1]), n: t[2] * t[3] })}</button>`).join('')}</div>
        <div class="contador"><span>Trocas <b>${qcMov}</b></span></div>
      </div>
      <div class="quebra-area">
        <div class="quebra${qcFeito ? ' pronto' : ''}" style="--cols:${cols};--lins:${lins}">${qcFeito
          ? `<div class="quebra-inteiro">${D.cena(qcCena.s, qcCena.t)}</div>`
          : qcPos.map((idx, k) => `<button type="button" class="peca${k === qcSel ? ' sel' : ''}${idx === k ? ' certa' : ''}" data-peca="${k}" aria-label="${T('Peça {n}', { n: k + 1 })}">${peca(idx, cols, lins)}</button>`).join('')}</div>
        <div class="quebra-lado">
          <b>${esc(qcCena.t)}</b><small>${esc(qcCena.r)}</small>
          <div class="quebra-modelo">${D.cena(qcCena.s, 'Modelo: ' + qcCena.t)}</div>
          <p class="pequeno">Toque numa peça e depois em outra para trocar as duas de lugar.</p>
        </div>
      </div>
      <p class="jogo-status" aria-live="polite">${qcFeito ? T('Parabéns! Você montou "{t}" com {n} trocas.', { t: esc(qcCena.t), n: qcMov }) : ''}</p>
      <div class="btns" style="justify-content:center">${qcFeito ? '<button class="btn sol mini" type="button" id="qc-ouvir">' + ICO_SOM + '<span>Ouvir a história</span></button>' : ''}<button class="btn ${qcFeito ? 'verde' : 'clara'} mini" type="button" id="qc-novo">Outro desenho</button></div>`;
    if (qcFeito) qc.querySelector('.quebra-inteiro svg').classList.add('ativa');
  }
  qc.addEventListener('click', (e) => {
    const t = e.target.closest('[data-qtam]');
    if (t) { qcTam = t.dataset.qtam; guarda.por('quebra-tam', qcTam); quebra(false); return; }
    if (e.target.closest('#qc-novo')) { VOZ.parar(); quebra(); return; }
    if (e.target.closest('#qc-ouvir')) { if (VOZ.falando()) VOZ.parar(); else VOZ.narrar([qcCena.t, texto(qcCena)]); return; }
    const p = e.target.closest('[data-peca]');
    if (!p || qcFeito) return;
    const k = +p.dataset.peca;
    if (qcSel < 0) { qcSel = k; VOZ.som.toque(); desenharQuebra(); return; }
    if (qcSel === k) { qcSel = -1; desenharQuebra(); return; }
    [qcPos[qcSel], qcPos[k]] = [qcPos[k], qcPos[qcSel]];
    qcSel = -1; qcMov++;
    if (qcPos.every((x, i) => x === i)) { qcFeito = true; VOZ.som.vitoria(); VOZ.confete(90); }
    else if (qcPos[k] === k) VOZ.som.acerto(); else VOZ.som.toque();
    desenharQuebra();
  });
  const texto = (c) => (Interacao.idade() === 'pequenos' && window.HISTORIA_PEQUENOS && HISTORIA_PEQUENOS[c.t]) || c.x;

  /* ================= LIGUE OS PARES ================= */
  const lp = $('#pares-app');
  const CORES = ['#ffd36e', '#9fd8f5', '#b6e3a0', '#f7b3c4', '#d2b8ee'];
  let lpRod = 0, lpLista = [], lpDir = [], lpSel = null, lpFeitos = [], lpPts = 0, lpErrou = {};
  const RODADAS = 3, POR = 5;
  function pares() {
    const todos = embaralhar(PARES);
    lpLista = Array.from({ length: RODADAS }, (_, r) => todos.slice(r * POR, r * POR + POR));
    lpRod = 0; lpPts = 0;
    rodadaPares();
  }
  function rodadaPares() { lpDir = embaralhar(lpLista[lpRod].map((_, i) => i)); lpSel = null; lpFeitos = []; lpErrou = {}; desenharPares(); }
  function desenharPares(msg) {
    const l = lpLista[lpRod];
    lp.innerHTML = `<div class="contador" style="justify-content:center;margin-bottom:14px"><span>Rodada <b>${lpRod + 1}/${RODADAS}</b></span><span>Pontos <b>${lpPts}</b></span></div>
      <div class="painel-jogo"><div class="corpo">
        <div class="pares">
          <div class="pares-col">${l.map((p, i) => { const f = lpFeitos.indexOf(i); return `<button type="button" class="par-bt${lpSel === i ? ' sel' : ''}${f >= 0 ? ' feito' : ''}" data-esq="${i}" ${f >= 0 ? `disabled style="--cor:${CORES[f]}"` : ''}>${esc(p[0])}</button>`; }).join('')}</div>
          <div class="pares-meio" aria-hidden="true">${l.map(() => '<span>→</span>').join('')}</div>
          <div class="pares-col">${lpDir.map((i) => { const f = lpFeitos.indexOf(i); return `<button type="button" class="par-bt dir${f >= 0 ? ' feito' : ''}" data-dir="${i}" ${f >= 0 ? `disabled style="--cor:${CORES[f]}"` : ''}>${esc(l[i][1])}</button>`; }).join('')}</div>
        </div>
        <p class="jogo-status" aria-live="polite">${msg || 'Toque num personagem e depois no que combina com ele.'}</p>
        ${lpFeitos.length === POR ? `<div class="btns" style="justify-content:center"><button class="btn verde mini" type="button" id="lp-prox">${lpRod + 1 < RODADAS ? 'Próxima rodada' : 'Ver resultado'}</button></div>` : ''}
      </div></div>`;
  }
  lp.addEventListener('click', (e) => {
    if (e.target.closest('[data-de-novo]')) { pares(); return; }
    if (e.target.closest('#lp-prox')) { lpRod++; if (lpRod < RODADAS) rodadaPares(); else telaFinal(lp, lpPts, RODADAS * POR * 10, 'pares-rec'); return; }
    const a = e.target.closest('[data-esq]');
    if (a) { lpSel = +a.dataset.esq; VOZ.som.toque(); desenharPares(); return; }
    const b = e.target.closest('[data-dir]');
    if (!b) return;
    if (lpSel === null) { desenharPares(T('Primeiro toque num personagem da coluna da esquerda.')); return; }
    const l = lpLista[lpRod], i = +b.dataset.dir;
    if (i === lpSel) {
      lpFeitos.push(i);
      if (!lpErrou[i]) lpPts += 10;
      lpSel = null; VOZ.som.acerto();
      if (lpFeitos.length === POR) VOZ.confete(40);
      desenharPares(`${T('Isso!')} ${esc(l[i][0])}: ${esc(/^(God|Dios|Dieu|Deus)\b/.test(l[i][1]) ? l[i][1] : l[i][1].charAt(0).toLowerCase() + l[i][1].slice(1))}. ${chipBiblia(l[i][2])}`);
    } else {
      lpErrou[lpSel] = true; VOZ.som.erro();
      const errado = lp.querySelector(`[data-dir="${i}"]`);
      errado.classList.remove('treme'); void errado.offsetWidth; errado.classList.add('treme');
      lp.querySelector('.jogo-status').textContent = 'Não combina. Tente outro!';
    }
  });

  /* ================= VERDADEIRO OU FALSO ================= */
  const vf = $('#vf-app');
  let vfLista = [], vfN = 0, vfPts = 0, vfResp = null;
  function vfInicio() { vfLista = embaralhar(VF).slice(0, 10); vfN = 0; vfPts = 0; vfRodada(); }
  function vfRodada() { vfResp = null; desenharVf(); if (Interacao.idade() === 'pequenos') VOZ.narrar([vfLista[vfN][0], T('Verdadeiro ou falso?')]); }
  function desenharVf() {
    const q = vfLista[vfN], certo = vfResp !== null && vfResp === q[1];
    vf.innerHTML = `<div class="contador" style="justify-content:center;margin-bottom:14px"><span>Pergunta <b>${vfN + 1}/${vfLista.length}</b></span><span>Pontos <b>${vfPts}</b></span></div>
      <div class="painel-jogo"><div class="corpo vf-corpo">
        <div class="vf-frase"><p>${esc(q[0])}</p><button class="btn sol mini" type="button" id="vf-ouvir" aria-label="Ouvir a frase">${ICO_SOM}</button></div>
        <div class="vf-bts">
          <button type="button" class="vf-bt sim${vfResp !== null && q[1] ? ' certa' : ''}${vfResp === true && !q[1] ? ' errada' : ''}" data-vf="1" ${vfResp !== null ? 'disabled' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Verdadeiro</button>
          <button type="button" class="vf-bt nao${vfResp !== null && !q[1] ? ' certa' : ''}${vfResp === false && q[1] ? ' errada' : ''}" data-vf="0" ${vfResp !== null ? 'disabled' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>Falso</button>
        </div>
        ${vfResp !== null ? `<p class="jogo-status">${T(certo ? 'Acertou!' : 'Não foi dessa vez.')} ${esc(q[2])}</p>
          <div class="btns" style="justify-content:center">${chipBiblia(q[3])}<button class="btn verde mini" type="button" id="vf-prox">${vfN + 1 < vfLista.length ? 'Próxima' : 'Ver resultado'}</button></div>` : ''}
      </div></div>`;
  }
  vf.addEventListener('click', (e) => {
    if (e.target.closest('[data-de-novo]')) { vfInicio(); return; }
    if (e.target.closest('#vf-ouvir')) { const q = vfLista[vfN]; if (VOZ.falando()) VOZ.parar(); else VOZ.narrar(vfResp === null ? [q[0], 'Verdadeiro ou falso?'] : [q[0], q[2]]); return; }
    if (e.target.closest('#vf-prox')) { VOZ.parar(); vfN++; if (vfN < vfLista.length) vfRodada(); else telaFinal(vf, vfPts, vfLista.length * 10, 'vf-rec'); vf.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
    const b = e.target.closest('[data-vf]');
    if (!b || vfResp !== null) return;
    vfResp = b.dataset.vf === '1';
    if (vfResp === vfLista[vfN][1]) { vfPts += 10; VOZ.som.acerto(); } else VOZ.som.erro();
    VOZ.parar();
    desenharVf();
  });

  /* ================= FILTRO DE IDADE ================= */
  /* para quem cada atividade é indicada: p = pequenos, c = crianças, t = jovens e adultos */
  const INDICADA = {
    quiz: 'ct', quem: 'ct', versiculo: 'ct', livros: 'ct', vf: 'pct', pares: 'ct', cruzadinha: 'ct', memoria: 'pct',
    caca: 'ct', baloes: 'ct', ordem: 'ct', quebra: 'pct', colorir: 'pc', leituras: 'pct', montar: 'ct', labirinto: 'pct', relampago: 'ct'
  };
  /* nível que cada jogo começa, conforme a idade */
  const NIVEL = { pequenos: { 'mem-nivel': 'facil', 'cc-dif': 'facil', 'quebra-tam': 'p', 'quiz-relogio': false, 'lab-nivel': 'facil' }, criancas: { 'mem-nivel': 'medio', 'cc-dif': 'facil', 'quebra-tam': 'm', 'quiz-relogio': false, 'lab-nivel': 'medio' }, todos: { 'mem-nivel': 'desafio', 'cc-dif': 'desafio', 'quebra-tam': 'md', 'quiz-relogio': true, 'lab-nivel': 'dificil' } };
  const caixa = $('#filtro-idade');
  let verTodas = false;
  function filtrar() {
    const id = Interacao.idade(), letra = { pequenos: 'p', criancas: 'c', todos: 't' }[id];
    let fora = 0;
    document.querySelectorAll('.abas .aba').forEach((a) => {
      const k = a.getAttribute('href').slice(1);
      const ok = !letra || (INDICADA[k] || 'pct').includes(letra);
      a.classList.toggle('fora-idade', !ok);
      a.hidden = !ok && !verTodas;
      if (!ok) fora++;
    });
    const nome = (Interacao.IDADES.find((x) => x[0] === id) || [])[1];
    $('#idade-nota').innerHTML = !id ? 'Escolha a idade para ver as atividades mais indicadas e começar no nível certo.'
      : `Mostrando as atividades indicadas para <b>${esc(nome)}</b>.${fora ? ` <button class="link-bt" type="button" id="ver-todas">${verTodas ? 'Mostrar só as indicadas' : T('Ver todas as atividades (+{n})', { n: fora })}</button>` : ''}`;
  }
  if (caixa) {
    caixa.innerHTML = `<span class="idade-tit">Para quem?</span><div class="idade-chips">${Interacao.chipsIdade()}</div><p class="pequeno" id="idade-nota"></p>`;
    caixa.addEventListener('click', (e) => { if (e.target.closest('#ver-todas')) { verTodas = !verTodas; filtrar(); } });
    window.addEventListener('idade', (e) => {
      const n = NIVEL[e.detail];
      if (n) Object.keys(n).forEach((k) => guarda.por(k, n[k]));
      qcTam = guarda.ler('quebra-tam', qcTam);
      if (iniciado.quebra) quebra(false);
      verTodas = false;
      filtrar();
    });
    filtrar();
  }

  /* ================= início ================= */
  const INICIAR = { quebra: () => quebra(), pares: pares, vf: vfInicio };
  const iniciado = {};
  const abrir = (k) => { if (INICIAR[k] && !iniciado[k]) { iniciado[k] = true; INICIAR[k](); } };
  window.addEventListener('abaAtividade', (e) => abrir(e.detail));
  abrir(location.hash.slice(1));
}
