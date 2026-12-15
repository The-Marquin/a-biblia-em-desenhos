/* Monte o versículo, Labirinto da ovelhinha e Desafio relâmpago */
{
  const T = window.I18N ? I18N.t : (s, v) => v ? s.replace(/\{(\w+)\}/g, (m, n) => v[n]) : s;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const guarda = {
    ler(k, p) { try { const v = localStorage.getItem('bd-' + k); return v === null ? p : JSON.parse(v); } catch (e) { return p; } },
    por(k, v) { try { localStorage.setItem('bd-' + k, JSON.stringify(v)); } catch (e) { } }
  };
  const VOZ = Interacao;
  const idade = () => Interacao.idade();
  const embaralhar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const NOMES = {};
  LIVROS.forEach((l, i) => { NOMES[l[0]] = i; });
  if (window.I18N) LIVROS.forEach((l, i) => { if (l.ptN) NOMES[l.ptN] = i; });
  function chipBiblia(ref) {
    const m = String(ref || '').match(/^(.+?)\s+(\d+):(\d+)/);
    if (!m || NOMES[m[1]] === undefined) return '';
    const nome = window.I18N ? LIVROS[NOMES[m[1]]][0] : m[1];
    return `<button class="chip" type="button" data-biblia="${NOMES[m[1]]},${m[2]},${m[3]}">${esc(nome + ref.slice(m[1].length))} · ${T('ler na Bíblia')}</button>`;
  }
  const estrela = (on) => `<svg viewBox="0 0 40 40" class="${on ? 'on' : ''}"><path d="M20 3l5 11 12 1.4-9 8 2.6 12L20 29.5 9.4 35.4 12 23.4l-9-8L15 14z" fill="${on ? '#ffc83a' : '#d9d2c2'}" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
  function telaFinal(app, pontos, max, chave, extra) {
    const pct = pontos / max, est = pontos === 0 ? 0 : pct >= .9 ? 3 : pct >= .55 ? 2 : 1;
    const rec = guarda.ler(chave, 0), novo = pontos > rec;
    if (novo) guarda.por(chave, pontos);
    app.innerHTML = `<div class="painel-jogo"><div class="corpo final">
      <div class="estrelas">${[0, 1, 2].map((i) => estrela(i < est)).join('')}</div>
      <div class="grande">${T('{n} pontos', { n: pontos })}</div>
      <p style="margin:10px auto">${extra ? extra + ' ' : ''}${T(est === 3 ? 'Incrível! Você foi muito bem!' : est === 2 ? 'Muito bem! Continue aprendendo.' : 'Bom começo! Tente de novo.')}${novo ? ' <strong>' + T('Novo recorde!') + '</strong>' : rec ? ' ' + T('Seu recorde: {n} pontos.', { n: rec }) : ''}</p>
      <div class="btns" style="justify-content:center"><button class="btn" type="button" data-de-novo="1">${T('Jogar de novo')}</button></div>
    </div></div>`;
    if (window.Progresso) Progresso.concluir(null, { estrelas: est });
    VOZ.som.vitoria();
    if (est >= 2) VOZ.confete(90);
  }

  /* ================= MONTE O VERSÍCULO ================= */
  const mv = $('#montar-app');
  const MV_RODADAS = 5;
  let mvLista = [], mvN = 0, mvPts = 0, mvPecas = [], mvResp = [], mvErros = 0, mvFeito = false, mvMarca = -1;
  /* quantas palavras vão juntas em cada peça: os menores montam pedaços maiores */
  function tamanhoPeca(nPal) {
    const id = idade();
    let t = id === 'pequenos' ? 4 : id === 'criancas' ? 3 : 1;
    while (Math.ceil(nPal / t) > (id === 'todos' ? 28 : 12)) t++;
    return t;
  }
  function mvInicio() { mvLista = embaralhar(VERSICULOS).slice(0, MV_RODADAS); mvN = 0; mvPts = 0; mvRodada(); }
  function mvRodada() {
    const v = mvLista[mvN];
    const pal = v[1].split(/\s+/).filter(Boolean), t = tamanhoPeca(pal.length);
    const pecas = [];
    for (let i = 0; i < pal.length; i += t) pecas.push(pal.slice(i, i + t).join(' '));
    mvPecas = pecas.map((x, i) => ({ t: x, i }));
    let mist; do { mist = embaralhar(mvPecas); } while (mist.length > 1 && mist.every((p, k) => p.i === k));
    mvPecas = mist; mvResp = []; mvErros = 0; mvFeito = false; mvMarca = -1;
    mvDesenhar();
  }
  const certoAte = () => { let k = 0; while (k < mvResp.length && mvResp[k].t === mvCorreto()[k]) k++; return k; };
  const mvCorreto = () => mvPecas.slice().sort((a, b) => a.i - b.i).map((p) => p.t);
  function mvDesenhar(msg) {
    const v = mvLista[mvN], usados = new Set(mvResp);
    mv.innerHTML = `<div class="contador"><span>${T('Rodada')} <b>${mvN + 1}/${mvLista.length}</b></span><span>${T('Pontos')} <b>${mvPts}</b></span></div>
      <div class="painel-jogo"><div class="corpo">
        <p class="mv-ref">${esc(v[0])} · ${esc(window.I18N ? I18N.nomeBiblia() : 'Bíblia Livre')}</p>
        <div class="mv-linha${mvFeito ? ' pronto' : ''}" aria-label="${esc(T('Sua resposta'))}">${mvResp.length ? mvResp.map((p, k) => `<button type="button" class="mv-peca${mvMarca >= 0 ? (k < mvMarca ? ' certa' : ' errada') : ''}" data-tira="${k}" ${mvFeito ? 'disabled' : ''}>${esc(p.t)}</button>`).join('') : `<span class="mv-vazio">${T('Toque nas peças na ordem certa para montar o versículo.')}</span>`}</div>
        <div class="mv-pecas">${mvPecas.map((p, k) => usados.has(p) ? '' : `<button type="button" class="mv-peca" data-poe="${k}">${esc(p.t)}</button>`).join('')}</div>
        <p class="jogo-status" aria-live="polite">${msg || ''}</p>
        <div class="btns" style="justify-content:center">${mvFeito ? `${chipBiblia(v[0])}<button class="btn verde mini" type="button" id="mv-prox">${T(mvN + 1 < mvLista.length ? 'Próximo' : 'Ver resultado')}</button>`
          : `<button class="btn sol mini" type="button" id="mv-dica">${T('Mostrar o começo')}</button><button class="btn clara mini" type="button" id="mv-limpar">${T('Recomeçar')}</button>`}</div>
      </div></div>`;
  }
  function mvConferir() {
    if (mvResp.length < mvPecas.length) { mvDesenhar(); return; }
    const k = certoAte();
    if (k === mvPecas.length) {
      const ganho = Math.max(2, 10 - mvErros * 2);
      mvPts += ganho; mvFeito = true; mvMarca = -1;
      VOZ.som.acerto(); VOZ.confete(40);
      mvDesenhar(T('Acertou! +{n} pontos.', { n: ganho }));
    } else {
      mvErros++; mvMarca = k;
      VOZ.som.erro();
      mvDesenhar(T('Quase! As peças vermelhas estão fora do lugar. Toque nelas para tirar.'));
    }
  }
  if (mv) mv.addEventListener('click', (e) => {
    if (e.target.closest('[data-de-novo]')) { mvInicio(); return; }
    const poe = e.target.closest('[data-poe]');
    if (poe) { mvMarca = -1; mvResp.push(mvPecas[+poe.dataset.poe]); VOZ.som.toque(); mvConferir(); return; }
    const tira = e.target.closest('[data-tira]');
    if (tira) { mvMarca = -1; mvResp.splice(+tira.dataset.tira, 1); mvDesenhar(); return; }
    if (e.target.closest('#mv-limpar')) { mvResp = []; mvMarca = -1; mvDesenhar(); return; }
    if (e.target.closest('#mv-dica')) {
      /* tira o que está errado e coloca a próxima peça certa; custa pontos */
      const k = certoAte(); mvResp = mvResp.slice(0, k);
      const prox = mvPecas.find((p) => p.i === k && !mvResp.includes(p)) || mvPecas.find((p) => p.t === mvCorreto()[k] && !mvResp.includes(p));
      if (prox) { mvResp.push(prox); mvErros++; }
      mvMarca = -1; mvConferir(); return;
    }
    if (e.target.closest('#mv-prox')) { mvN++; if (mvN < mvLista.length) mvRodada(); else telaFinal(mv, mvPts, mvLista.length * 10, 'montar-rec'); mv.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
  });

  /* ================= LABIRINTO DA OVELHINHA ================= */
  const lab = $('#labirinto-app');
  const LAB_NIVEIS = [['facil', 'Fácil', 6], ['medio', 'Médio', 10], ['dificil', 'Difícil', 16], ['desafio', 'Desafio', 24]];
  let labNivel = guarda.ler('lab-nivel', 'medio'), lb = null;
  function gerarLab(n) {
    /* paredes: d = direita aberta, b = baixo aberto */
    const c = Array.from({ length: n * n }, () => ({ d: false, b: false, v: false }));
    const pilha = [0]; c[0].v = true;
    while (pilha.length) {
      const i = pilha[pilha.length - 1], x = i % n, y = Math.floor(i / n);
      const viz = [];
      if (x > 0 && !c[i - 1].v) viz.push([i - 1, 'e']);
      if (x < n - 1 && !c[i + 1].v) viz.push([i + 1, 'd']);
      if (y > 0 && !c[i - n].v) viz.push([i - n, 'c']);
      if (y < n - 1 && !c[i + n].v) viz.push([i + n, 'b']);
      if (!viz.length) { pilha.pop(); continue; }
      const [j, dir] = viz[Math.floor(Math.random() * viz.length)];
      if (dir === 'd') c[i].d = true; else if (dir === 'e') c[j].d = true; else if (dir === 'b') c[i].b = true; else c[j].b = true;
      c[j].v = true; pilha.push(j);
    }
    return c;
  }
  const aberto = (i, dx, dy) => {
    const n = lb.n, x = i % n, y = Math.floor(i / n);
    if (dx === 1) return x < n - 1 && lb.c[i].d;
    if (dx === -1) return x > 0 && lb.c[i - 1].d;
    if (dy === 1) return y < n - 1 && lb.c[i].b;
    return y > 0 && lb.c[i - n].b;
  };
  function labNovo() {
    const n = (LAB_NIVEIS.find((x) => x[0] === labNivel) || LAB_NIVEIS[1])[2];
    lb = { n, c: gerarLab(n), pos: 0, passos: 0, inicio: 0, feito: false, rastro: [0] };
    labDesenhar();
  }
  function labSvg() {
    const n = lb.n, L = 10;
    let p = '';
    for (let i = 0; i < n * n; i++) {
      const x = (i % n) * L, y = Math.floor(i / n) * L;
      if (!lb.c[i].d && i % n < n - 1) p += `M${x + L} ${y}v${L}`;
      if (!lb.c[i].b && Math.floor(i / n) < n - 1) p += `M${x} ${y + L}h${L}`;
    }
    const ctr = (i) => [(i % n) * L + L / 2, Math.floor(i / n) * L + L / 2];
    const ras = lb.rastro.map((i) => ctr(i).join(' ')).join(' L');
    const [ox, oy] = ctr(lb.pos), [gx, gy] = ctr(n * n - 1);
    const f = L * .78;
    return `<svg viewBox="-2 -2 ${n * L + 4} ${n * L + 4}" class="lab-svg" role="img" aria-label="${esc(T('Labirinto'))}">
      <rect x="0" y="0" width="${n * L}" height="${n * L}" fill="#fffaf0"/>
      <path d="M${ras}" fill="none" stroke="#ffc83a" stroke-width="${L * .3}" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
      <path d="${p}" stroke="#22303c" stroke-width="${Math.max(.9, L * .16)}" stroke-linecap="round" fill="none"/>
      <rect x="0" y="0" width="${n * L}" height="${n * L}" fill="none" stroke="#22303c" stroke-width="${Math.max(1.2, L * .22)}"/>
      <text x="${gx}" y="${gy}" font-size="${f}" text-anchor="middle" dominant-baseline="central">🏡</text>
      <text x="${ox}" y="${oy}" font-size="${f}" text-anchor="middle" dominant-baseline="central" class="lab-ovelha">🐑</text>
    </svg>`;
  }
  const SETA = (r) => `<svg viewBox="0 0 24 24" aria-hidden="true" style="transform:rotate(${r}deg)"><path d="M12 4 L20 14 H15 V20 H9 V14 H4Z" fill="#fff" stroke="#22303c" stroke-width="2" stroke-linejoin="round"/></svg>`;
  function labDesenhar(msg) {
    lab.innerHTML = `<div class="jogo-topo"><div class="temas">${LAB_NIVEIS.map((x) => `<button class="chip" type="button" data-lab="${x[0]}" aria-pressed="${x[0] === labNivel}">${T(x[1])}</button>`).join('')}</div>
        <div class="contador"><span>${T('Passos')} <b id="lab-passos">${lb.passos}</b></span></div></div>
      <div class="lab-area">
        <div class="lab-caixa" id="lab-caixa" tabindex="0">${labSvg()}</div>
        <div class="lab-setas" role="group" aria-label="${esc(T('Mover a ovelhinha'))}">
          <button class="ctl-seta" type="button" data-mv="0,-1" aria-label="${esc(T('Para cima'))}" style="grid-area:c">${SETA(0)}</button>
          <button class="ctl-seta" type="button" data-mv="-1,0" aria-label="${esc(T('Para a esquerda'))}" style="grid-area:e">${SETA(-90)}</button>
          <button class="ctl-seta" type="button" data-mv="1,0" aria-label="${esc(T('Para a direita'))}" style="grid-area:d">${SETA(90)}</button>
          <button class="ctl-seta" type="button" data-mv="0,1" aria-label="${esc(T('Para baixo'))}" style="grid-area:b">${SETA(180)}</button>
        </div>
      </div>
      <p class="jogo-status" id="lab-status" aria-live="polite">${msg || T('Leve a ovelhinha 🐑 de volta para casa 🏡. Use as setas, o teclado ou arraste o dedo no labirinto.')}</p>
      <div class="btns" style="justify-content:center">${lb.feito ? chipBiblia('Lucas 15:6') : ''}<button class="btn ${lb.feito ? 'verde' : 'clara'} mini" type="button" id="lab-novo">${T('Novo labirinto')}</button></div>`;
  }
  /* anda numa direção; no corredor sem saída lateral continua sozinha até a próxima curva */
  function labMover(dx, dy, corre) {
    if (!lb || lb.feito) return;
    if (!aberto(lb.pos, dx, dy)) return;
    if (!lb.inicio) lb.inicio = Date.now();
    let i = lb.pos, k = 0;
    do {
      i += dx + dy * lb.n; k++;
      if (lb.rastro.length > 1 && lb.rastro[lb.rastro.length - 2] === i) lb.rastro.pop(); else lb.rastro.push(i);
      const saidas = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => !(a === -dx && b === -dy) && aberto(i, a, b));
      if (!corre || i === lb.n * lb.n - 1 || saidas.length !== 1 || saidas[0][0] !== dx || saidas[0][1] !== dy) break;
    } while (k < lb.n * 2);
    lb.pos = i; lb.passos += k;
    if (lb.pos === lb.n * lb.n - 1) {
      lb.feito = true;
      const seg = Math.round((Date.now() - lb.inicio) / 1000);
      VOZ.som.vitoria(); VOZ.confete(90);
      labDesenhar(T('Você levou a ovelhinha de volta em {n} passos e {s} segundos! Jesus disse: "Alegrem-se comigo, porque achei a minha ovelha perdida."', { n: lb.passos, s: seg }));
      return;
    }
    $('#lab-caixa').innerHTML = labSvg();
    $('#lab-passos').textContent = lb.passos;
  }
  if (lab) {
    lab.addEventListener('click', (e) => {
      const nv = e.target.closest('[data-lab]');
      if (nv) { labNivel = nv.dataset.lab; guarda.por('lab-nivel', labNivel); labNovo(); return; }
      const m = e.target.closest('[data-mv]');
      if (m) { const [dx, dy] = m.dataset.mv.split(',').map(Number); labMover(dx, dy, false); return; }
      if (e.target.closest('#lab-novo')) labNovo();
    });
    document.addEventListener('keydown', (e) => {
      if (!lab.offsetParent || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
      const d = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
      if (!d) return;
      e.preventDefault(); labMover(d[0], d[1], false);
    });
    /* arrastar o dedo: cada arrasto anda até a próxima curva */
    let toque = null;
    lab.addEventListener('pointerdown', (e) => { if (e.target.closest('#lab-caixa')) { toque = [e.clientX, e.clientY]; e.target.closest('#lab-caixa').setPointerCapture(e.pointerId); } });
    lab.addEventListener('pointerup', (e) => {
      if (!toque) return;
      const dx = e.clientX - toque[0], dy = e.clientY - toque[1]; toque = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return;
      if (Math.abs(dx) > Math.abs(dy)) labMover(Math.sign(dx), 0, true); else labMover(0, Math.sign(dy), true);
    });
  }

  /* ================= DESAFIO RELÂMPAGO ================= */
  const rl = $('#relampago-app');
  const RL_SEG = () => idade() === 'todos' ? 45 : 60;
  let rlLista = [], rlK = 0, rlPts = 0, rlErros = 0, rlFim = 0, rlRelogio = null, rlRodando = false;
  function rlInicio() {
    clearInterval(rlRelogio); rlRodando = false;
    rl.innerHTML = `<div class="painel-jogo"><div class="corpo" style="text-align:center">
      <p style="margin-inline:auto">${T('Você tem {n} segundos para responder ao maior número de frases. Cada acerto vale 1 ponto; cada erro tira 1.', { n: RL_SEG() })}</p>
      <button class="btn pulsa" type="button" id="rl-comecar">${T('Começar')}</button>
      ${guarda.ler('relampago-rec', 0) ? `<p class="pequeno" style="margin-top:14px">${T('Seu recorde: {n} pontos.', { n: guarda.ler('relampago-rec', 0) })}</p>` : ''}
    </div></div>`;
  }
  function rlComecar() {
    rlLista = embaralhar(VF); rlK = 0; rlPts = 0; rlErros = 0; rlRodando = true;
    rlFim = Date.now() + RL_SEG() * 1000;
    rlDesenhar();
    clearInterval(rlRelogio);
    rlRelogio = setInterval(() => {
      const r = Math.max(0, Math.ceil((rlFim - Date.now()) / 1000)), el = document.getElementById('rl-seg');
      if (el) el.textContent = r;
      if (r <= 0) { clearInterval(rlRelogio); rlRodando = false; telaFinal(rl, Math.max(0, rlPts), 15, 'relampago-rec', T('{a} acertos e {e} erros.', { a: rlPts + rlErros, e: rlErros })); }
    }, 200);
  }
  function rlDesenhar(efeito) {
    if (rlK >= rlLista.length) { rlLista = embaralhar(VF); rlK = 0; }
    const q = rlLista[rlK];
    rl.innerHTML = `<div class="contador"><span>⏱ <b id="rl-seg">${Math.max(0, Math.ceil((rlFim - Date.now()) / 1000))}</b> s</span><span>${T('Pontos')} <b>${rlPts}</b></span></div>
      <div class="painel-jogo rl-caixa${efeito ? ' ' + efeito : ''}"><div class="corpo">
        <div class="vf-frase"><p>${esc(q[0])}</p></div>
        <div class="vf-bts"><button class="btn verde" type="button" data-rl="1">${T('Verdadeiro')}</button><button class="btn" type="button" data-rl="0">${T('Falso')}</button></div>
      </div></div>`;
  }
  if (rl) rl.addEventListener('click', (e) => {
    if (e.target.closest('#rl-comecar') || e.target.closest('[data-de-novo]')) { rlComecar(); return; }
    const b = e.target.closest('[data-rl]');
    if (!b || !rlRodando) return;
    const certo = (b.dataset.rl === '1') === rlLista[rlK][1];
    if (certo) { rlPts++; VOZ.som.acerto(); } else { rlPts--; rlErros++; VOZ.som.erro(); }
    rlK++;
    rlDesenhar(certo ? 'rl-certo' : 'rl-errado');
  });

  /* ================= início ================= */
  const INICIAR = { montar: mvInicio, labirinto: labNovo, relampago: rlInicio };
  const iniciado = {};
  const abrir = (k) => {
    if (k !== 'relampago' && rlRodando) { clearInterval(rlRelogio); rlRodando = false; rlInicio(); }
    if (INICIAR[k] && !iniciado[k]) { iniciado[k] = true; INICIAR[k](); }
  };
  window.addEventListener('abaAtividade', (e) => abrir(e.detail));
  window.addEventListener('idade', () => {
    labNivel = guarda.ler('lab-nivel', labNivel);
    if (iniciado.labirinto) labNovo();
    if (iniciado.montar) mvInicio();
    if (iniciado.relampago) rlInicio();
  });
  abrir(location.hash.slice(1));
}
