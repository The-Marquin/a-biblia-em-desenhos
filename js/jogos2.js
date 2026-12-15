/* Mais jogos: Quem sou eu?, Complete o versículo, Livros da Bíblia e Salve os balões */
{
  const T = window.I18N ? I18N.t : (s, v) => v ? s.replace(/\{(\w+)\}/g, (m, n) => v[n]) : s;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tira = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();
  const guarda = {
    ler(k, p) { try { const v = localStorage.getItem('bd-' + k); return v === null ? p : JSON.parse(v); } catch (e) { return p; } },
    por(k, v) { try { localStorage.setItem('bd-' + k, JSON.stringify(v)); } catch (e) { } }
  };
  const VOZ = Interacao;
  const embaralhar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const CENAS = {};
  PARTES.forEach((p) => p.cenas.forEach((c) => { CENAS[c.t] = c; }));
  const NOMES = {};
  LIVROS.forEach((l, i) => { NOMES[l[0]] = i; });
  /* botão que abre o versículo no leitor da Bíblia (o clique é tratado em atividades.js) */
  function chipBiblia(ref) {
    const m = ref.match(/^(.+?)\s+(\d+):(\d+)/);
    if (!m || NOMES[m[1]] === undefined) return '';
    return `<button class="chip" type="button" data-biblia="${NOMES[m[1]]},${m[2]},${m[3]}">${esc(ref)} · ${T('ler na Bíblia')}</button>`;
  }
  const estrela = (on) => `<svg viewBox="0 0 40 40" class="${on ? 'on' : ''}"><path d="M20 3l5 11 12 1.4-9 8 2.6 12L20 29.5 9.4 35.4 12 23.4l-9-8L15 14z" fill="${on ? '#ffc83a' : '#d9d2c2'}" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
  /* tela final comum aos jogos com rodadas */
  function telaFinal(app, pontos, max, chave, extra) {
    const pct = pontos / max, est = pontos === 0 ? 0 : pct >= .9 ? 3 : pct >= .55 ? 2 : 1;
    const rec = guarda.ler(chave, 0), novo = pontos > rec;
    if (novo) guarda.por(chave, pontos);
    app.innerHTML = `<div class="painel-jogo"><div class="corpo final">
      <div class="estrelas">${[0, 1, 2].map((i) => estrela(i < est)).join('')}</div>
      <div class="grande">${T('{n} pontos', { n: pontos })}</div>
      <p style="margin:10px auto">${T(est === 3 ? 'Incrível! Você foi muito bem!' : est === 2 ? 'Muito bem! Continue aprendendo.' : 'Bom começo! Tente de novo.')}${extra || ''}${novo ? ' <strong>' + T('Novo recorde!') + '</strong>' : rec ? ' ' + T('Seu recorde: {n} pontos.', { n: rec }) : ''}</p>
      <div class="btns" style="justify-content:center"><button class="btn" type="button" data-de-novo="1">Jogar de novo</button></div>
    </div></div>`;
    if (window.Progresso) Progresso.concluir(null, { estrelas: est });
    VOZ.som.vitoria();
    if (est >= 2) VOZ.confete(90);
  }
  const barra = (n, total, pontos) => `<div class="contador"><span>Rodada <b>${n + 1}/${total}</b></span><span>Pontos <b>${pontos}</b></span></div>`;

  /* ================= QUEM SOU EU? ================= */
  const quem = $('#quem-app');
  const VALE = [40, 30, 20, 10];
  let qLista = [], qN = 0, qPts = 0, qDica = 0, qFim = false, qOpcoes = [], qErradas = [];
  function quemInicio() {
    qLista = embaralhar(QUEM_SOU).slice(0, 8); qN = 0; qPts = 0;
    quemRodada();
  }
  function quemRodada() {
    const q = qLista[qN];
    qDica = 0; qFim = false; qErradas = [];
    qOpcoes = embaralhar([q[0]].concat(embaralhar(QUEM_SOU.filter((x) => x[0] !== q[0])).slice(0, 3).map((x) => x[0])));
    quemDesenhar();
  }
  function quemDesenhar(msg) {
    const q = qLista[qN], cena = CENAS[q[3]];
    quem.innerHTML = `${barra(qN, qLista.length, qPts)}
      <div class="painel-jogo quem">
        <div class="corpo">
          <div class="quem-cab"><span class="quem-ic" aria-hidden="true">?</span><div><b>Quem sou eu?</b><small>${qFim ? '' : T('Acerte com menos dicas para ganhar mais pontos: agora vale {n}.', { n: VALE[qDica] })}</small></div>
            <button class="btn sol mini" type="button" id="q-ouvir-dica" aria-label="Ouvir as dicas"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff" stroke="#22303c" stroke-width="2" stroke-linejoin="round"/><path d="M16 9a4 4 0 0 1 0 6" fill="none" stroke="#22303c" stroke-width="2" stroke-linecap="round"/></svg></button></div>
          <ol class="dicas-quem">${q[1].map((d, i) => i <= qDica || qFim ? `<li class="mostra">${esc(d)}</li>` : `<li class="tampa">${T('Dica {n}', { n: i + 1 })}</li>`).join('')}</ol>
          ${qFim ? `<div class="quem-resp">${cena ? `<div class="quem-arte">${D.cena(cena.s, cena.t)}</div>` : ''}<div><b class="quem-nome">${esc(q[0])}</b><p>${msg || ''}</p><div class="btns">${chipBiblia(q[2])}<button class="btn verde mini" type="button" id="q-prox">${qN + 1 < qLista.length ? 'Próximo' : 'Ver resultado'}</button></div></div></div>`
          : `<div class="opcoes-quem">${qOpcoes.map((o) => `<button class="opcao-q" type="button" data-quem="${esc(o)}" ${qErradas.includes(o) ? 'disabled aria-disabled="true"' : ''}>${esc(o)}</button>`).join('')}</div>
            ${qDica < 3 ? `<div class="btns" style="justify-content:center;margin-top:14px"><button class="btn clara mini" type="button" id="q-mais">Mais uma dica</button></div>` : ''}`}
          <p class="jogo-status" aria-live="polite">${!qFim && msg ? msg : ''}</p>
        </div>
      </div>`;
    if (qFim) quem.querySelectorAll('svg.cena').forEach((s) => s.classList.add('ativa'));
  }
  quem.addEventListener('click', (e) => {
    if (e.target.closest('[data-de-novo]')) { quemInicio(); return; }
    if (e.target.closest('#q-ouvir-dica')) { if (VOZ.falando()) VOZ.parar(); else VOZ.narrar([T('Quem sou eu?')].concat(qLista[qN][1].slice(0, qFim ? 4 : qDica + 1))); return; }
    if (e.target.closest('#q-mais')) { qDica = Math.min(3, qDica + 1); VOZ.som.toque(); quemDesenhar(); return; }
    if (e.target.closest('#q-prox')) { VOZ.parar(); qN++; if (qN < qLista.length) quemRodada(); else telaFinal(quem, qPts, qLista.length * 40, 'quem-rec'); quem.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
    const o = e.target.closest('[data-quem]');
    if (!o || qFim) return;
    const q = qLista[qN];
    if (o.dataset.quem === q[0]) {
      const ganhou = VALE[qDica];
      qPts += ganhou; qFim = true; VOZ.som.acerto();
      if (qDica === 0) VOZ.confete(30);
      quemDesenhar(T('Acertou! +{n} pontos.', { n: ganhou }));
    } else {
      qErradas.push(o.dataset.quem); VOZ.som.erro();
      if (qDica < 3) { qDica++; quemDesenhar(T('Não é {q}. Veja mais uma dica!', { q: o.dataset.quem })); }
      else { qFim = true; quemDesenhar(T('Era {q}. Na próxima você acerta!', { q: q[0] })); }
    }
  });

  /* ================= COMPLETE O VERSÍCULO ================= */
  const vers = $('#versiculo-app');
  let vLista = [], vN = 0, vPts = 0, vFeito = false, vOps = [];
  function versInicio() { vLista = embaralhar(VERSICULOS).slice(0, 10); vN = 0; vPts = 0; versRodada(); }
  function versRodada() {
    const v = vLista[vN];
    vFeito = false;
    vOps = embaralhar([v[2]].concat(v[3]));
    versDesenhar();
  }
  const reVers = (p) => new RegExp('(^|[^\\p{L}])(' + p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?=[^\\p{L}]|$)', 'gu');
  function versDesenhar(escolha) {
    const v = vLista[vN];
    const texto = esc(v[1]).replace(reVers(esc(v[2])), (_, a, b) => a + (vFeito ? `<mark class="${escolha === v[2] ? 'certo' : 'revela'}">${b}</mark>` : '<span class="lacuna">______</span>'));
    vers.innerHTML = `${barra(vN, vLista.length, vPts)}
      <div class="painel-jogo"><div class="corpo">
        <blockquote class="vers-jogo"><p>${texto}</p><cite>${esc(v[0])} · ${esc(window.I18N ? I18N.nomeBiblia() : "Bíblia Livre")}</cite></blockquote>
        <div class="opcoes-quem">${vOps.map((o) => `<button class="opcao-q${vFeito && o === v[2] ? ' certa' : ''}${vFeito && o === escolha && o !== v[2] ? ' errada' : ''}" type="button" data-vers="${esc(o)}" ${vFeito ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>
        <p class="jogo-status" aria-live="polite">${vFeito ? (escolha === v[2] ? 'Muito bem! +10 pontos.' : T('A palavra certa é "{p}".', { p: esc(v[2]) })) : 'Qual palavra completa o versículo?'}</p>
        ${vFeito ? `<div class="btns" style="justify-content:center">${chipBiblia(v[0])}<button class="btn sol mini" type="button" id="v-ouvir">Ouvir o versículo</button><button class="btn verde mini" type="button" id="v-prox">${vN + 1 < vLista.length ? 'Próximo' : 'Ver resultado'}</button></div>` : ''}
      </div></div>`;
  }
  vers.addEventListener('click', (e) => {
    if (e.target.closest('[data-de-novo]')) { versInicio(); return; }
    if (e.target.closest('#v-ouvir')) { const v = vLista[vN]; if (VOZ.falando()) VOZ.parar(); else VOZ.narrar([v[1], v[0] + '.']); return; }
    if (e.target.closest('#v-prox')) { VOZ.parar(); vN++; if (vN < vLista.length) versRodada(); else telaFinal(vers, vPts, vLista.length * 10, 'vers-rec'); vers.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
    const o = e.target.closest('[data-vers]');
    if (!o || vFeito) return;
    vFeito = true;
    const ok = o.dataset.vers === vLista[vN][2];
    if (ok) { vPts += 10; VOZ.som.acerto(); } else VOZ.som.erro();
    versDesenhar(o.dataset.vers);
  });

  /* ================= LIVROS DA BÍBLIA ================= */
  const liv = $('#livros-app');
  const MODOS = [['testamento', 'Antigo ou Novo?'], ['ordem', 'Qual vem primeiro?']];
  let lModo = guarda.ler('livros-modo', 'testamento'), lN = 0, lPts = 0, lRod = [], lFeito = false;
  const RODADAS = 12;
  function livInicio() {
    lN = 0; lPts = 0;
    lRod = Array.from({ length: RODADAS }, () => {
      if (lModo === 'testamento') return [Math.floor(Math.random() * 66)];
      const a = Math.floor(Math.random() * 66);
      let b; do { b = Math.floor(Math.random() * 66); } while (b === a || Math.abs(a - b) > 20);
      return [a, b];
    });
    livDesenhar();
  }
  const testamento = (i) => i < 39 ? 'AT' : 'NT';
  function livDesenhar(escolha) {
    const r = lRod[lN];
    const topo = `<div class="jogo-topo"><div class="temas">${MODOS.map((m) => `<button class="chip" type="button" data-livmodo="${m[0]}" aria-pressed="${m[0] === lModo}">${m[1]}</button>`).join('')}</div>${barra(lN, RODADAS, lPts)}</div>`;
    let corpo;
    if (lModo === 'testamento') {
      const l = LIVROS[r[0]], g = GRUPOS[l[3]];
      corpo = `<p class="liv-perg">Este livro está no...</p>
        <div class="liv-nome" style="--c:${g.cor}">${esc(l[0])}</div>
        <div class="liv-duas">
          <button class="liv-bt at${lFeito && testamento(r[0]) === 'AT' ? ' certa' : ''}${lFeito && escolha === 'AT' && testamento(r[0]) !== 'AT' ? ' errada' : ''}" type="button" data-test="AT" ${lFeito ? 'disabled' : ''}><b>Antigo</b>Testamento</button>
          <button class="liv-bt nt${lFeito && testamento(r[0]) === 'NT' ? ' certa' : ''}${lFeito && escolha === 'NT' && testamento(r[0]) !== 'NT' ? ' errada' : ''}" type="button" data-test="NT" ${lFeito ? 'disabled' : ''}><b>Novo</b>Testamento</button>
        </div>
        ${lFeito ? `<p class="jogo-status">${T(escolha === testamento(r[0]) ? 'Certo!' : 'Ops!')} ${T('{l} é o {n}º livro da Bíblia, do grupo {g}.', { l: esc(l[0]), n: r[0] + 1, g: esc(g.n) })} ${esc(l[4])}</p>` : ''}`;
    } else {
      const certo = Math.min(r[0], r[1]);
      corpo = `<p class="liv-perg">Qual destes livros vem primeiro na Bíblia?</p>
        <div class="liv-duas">${r.map((i) => `<button class="liv-bt livro${lFeito && i === certo ? ' certa' : ''}${lFeito && escolha === i && i !== certo ? ' errada' : ''}" type="button" data-primeiro="${i}" ${lFeito ? 'disabled' : ''} style="--c:${GRUPOS[LIVROS[i][3]].cor}"><b>${esc(LIVROS[i][0])}</b>${lFeito ? T('{n}º livro', { n: i + 1 }) : '&nbsp;'}</button>`).join('')}</div>
        ${lFeito ? `<p class="jogo-status">${T(escolha === certo ? 'Certo!' : 'Ops!')} ${T('{a} é o {n}º e {b} é o {m}º livro.', { a: esc(LIVROS[certo][0]), n: certo + 1, b: esc(LIVROS[Math.max(r[0], r[1])][0]), m: Math.max(r[0], r[1]) + 1 })}</p>` : ''}`;
    }
    liv.innerHTML = topo + `<div class="painel-jogo"><div class="corpo liv-corpo">${corpo}
      ${lFeito ? `<div class="btns" style="justify-content:center"><button class="btn verde mini" type="button" id="l-prox">${lN + 1 < RODADAS ? 'Próximo' : 'Ver resultado'}</button></div>` : ''}</div></div>`;
  }
  liv.addEventListener('click', (e) => {
    if (e.target.closest('[data-de-novo]')) { livInicio(); return; }
    const m = e.target.closest('[data-livmodo]');
    if (m) { lModo = m.dataset.livmodo; guarda.por('livros-modo', lModo); lFeito = false; livInicio(); return; }
    if (e.target.closest('#l-prox')) { lN++; lFeito = false; if (lN < RODADAS) livDesenhar(); else telaFinal(liv, lPts, RODADAS * 10, 'livros-rec-' + lModo, ' ' + T('Dica: os 39 primeiros livros são do Antigo Testamento, e os 27 últimos, do Novo.')); return; }
    const t = e.target.closest('[data-test]'), p = e.target.closest('[data-primeiro]');
    if ((!t && !p) || lFeito) return;
    lFeito = true;
    const r = lRod[lN];
    let esc2, ok;
    if (t) { esc2 = t.dataset.test; ok = esc2 === testamento(r[0]); } else { esc2 = +p.dataset.primeiro; ok = esc2 === Math.min(r[0], r[1]); }
    if (ok) { lPts += 10; VOZ.som.acerto(); } else VOZ.som.erro();
    livDesenhar(esc2);
  });

  /* ================= SALVE OS BALÕES (adivinhe a palavra) ================= */
  const bal = $('#baloes-app');
  const PALAVRAS = [];
  CRUZADINHAS.forEach((c) => c.palavras.forEach((p) => { if (p[0].length >= 3 && p[0].length <= 11) PALAVRAS.push(p); }));
  const COR_BAL = ['#e8503a', '#ffc83a', '#3aa6dd', '#7cc36b', '#8b5aa8', '#f47c3c'];
  let bPal = null, bTent = [], bErros = 0, bSeq = 0, bFim = false, bPop = false;
  let VIDAS = 6;
  function balNova() {
    let p; do { p = PALAVRAS[Math.floor(Math.random() * PALAVRAS.length)]; } while (bPal && p[0] === bPal[0] && PALAVRAS.length > 1);
    bPal = p; bTent = []; bErros = 0; bFim = false;
    VIDAS = Interacao.idade() === 'todos' ? 4 : 6;
    balDesenhar();
  }
  const balao = (i, estado) => `<svg class="balao${estado ? ' ' + estado : ''}" viewBox="0 0 40 70" aria-hidden="true" style="--d:${i * .3}s">
    <path d="M20 40 q-2 10 2 18 q-4 6 0 12" fill="none" stroke="#22303c" stroke-width="1.6"/>
    <ellipse cx="20" cy="20" rx="16" ry="19" fill="${COR_BAL[i]}" stroke="#22303c" stroke-width="2.5"/><path d="M17 38 h6 l-3 4z" fill="${COR_BAL[i]}" stroke="#22303c" stroke-width="2"/>
    <ellipse cx="13" cy="12" rx="4" ry="6" fill="#fff" opacity=".55"/></svg>`;
  function balDesenhar(msg, pop) {
    bPop = !!pop;
    const w = bPal[0];
    const venceu = w.split('').every((c) => bTent.includes(c));
    bal.innerHTML = `<div class="contador" style="justify-content:center;margin-bottom:14px"><span>Palavras seguidas <b>${bSeq}</b></span><span>Recorde <b>${guarda.ler('bal-rec', 0)}</b></span></div>
      <div class="painel-jogo"><div class="corpo bal-corpo">
        <div class="baloes-fila">${Array.from({ length: VIDAS }, (_, i) => balao(i, i < bErros ? (i === bErros - 1 && bPop ? 'estourou' : 'foi') : '')).join('')}</div>
        <p class="bal-dica"><b>Dica:</b> ${esc(bPal[1])} <small>(${esc(bPal[2])})</small></p>
        <div class="bal-palavra">${w.split('').map((c) => `<span class="${bTent.includes(c) || bFim ? 'vista' : ''}${bFim && !bTent.includes(c) ? ' faltou' : ''}">${bTent.includes(c) || bFim ? c : ''}</span>`).join('')}</div>
        <p class="jogo-status" aria-live="polite">${msg || (bFim ? '' : 'Escolha uma letra. Cada letra errada estoura um balão!')}</p>
        ${bFim ? `<div class="btns" style="justify-content:center">${chipBiblia(bPal[2])}<button class="btn verde mini" type="button" id="b-nova">${T('Nova palavra')}</button></div>`
        : `<div class="teclado">${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((c) => `<button type="button" data-letra="${c}" class="${bTent.includes(c) ? (w.includes(c) ? 'tem' : 'nao') : ''}" ${bTent.includes(c) ? 'disabled' : ''}>${c}</button>`).join('')}</div>`}
      </div></div>`;
    return venceu;
  }
  function balLetra(c) {
    if (bFim || bTent.includes(c)) return;
    bTent.push(c);
    const w = bPal[0];
    if (w.includes(c)) {
      VOZ.som.toque();
      if (w.split('').every((x) => bTent.includes(x))) {
        bFim = true; bSeq++;
        if (bSeq > guarda.ler('bal-rec', 0)) guarda.por('bal-rec', bSeq);
        VOZ.som.vitoria(); VOZ.confete(70);
        balDesenhar(T('Parabéns! A palavra é <b>{w}</b>. Todos os balões que sobraram foram salvos!', { w }));
        return;
      }
      balDesenhar();
    } else {
      bErros++; VOZ.som.erro();
      if (bErros >= VIDAS) { bFim = true; bSeq = 0; balDesenhar(T('Os balões acabaram! A palavra era <b>{w}</b>.', { w }), true); return; }
      balDesenhar(T(VIDAS - bErros === 1 ? 'Não tem a letra {c}. Resta 1 balão.' : 'Não tem a letra {c}. Restam {n} balões.', { c, n: VIDAS - bErros }), true);
    }
  }
  bal.addEventListener('click', (e) => {
    if (e.target.closest('#b-nova')) { balNova(); return; }
    const l = e.target.closest('[data-letra]');
    if (l) balLetra(l.dataset.letra);
  });
  document.addEventListener('keydown', (e) => {
    if ($('#baloes').hidden || /input|textarea/i.test(document.activeElement.tagName) || e.ctrlKey || e.metaKey) return;
    const c = tira(e.key);
    if (/^[A-Z]$/.test(c)) balLetra(c);
  });

  /* ================= início ================= */
  const INICIAR = { quem: quemInicio, versiculo: versInicio, livros: livInicio, baloes: balNova };
  const iniciado = {};
  const abrir = (k) => { if (INICIAR[k] && !iniciado[k]) { iniciado[k] = true; INICIAR[k](); } };
  window.addEventListener('abaAtividade', (e) => abrir(e.detail));
  abrir(location.hash.slice(1));
}
