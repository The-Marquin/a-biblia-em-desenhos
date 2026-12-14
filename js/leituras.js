/* Leituras: planos de leitura com progresso e textos para refletir */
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
  const app = $('#leituras-app');
  const ICO_SOM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff" stroke="#22303c" stroke-width="2" stroke-linejoin="round"/><path d="M16 9a4 4 0 0 1 0 6" fill="none" stroke="#22303c" stroke-width="2" stroke-linecap="round"/></svg>';
  const ICO_OK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- a Bíblia (arquivo grande) só carrega quando precisa ---------- */
  let fila = null;
  function comBiblia(cb) {
    if (typeof BIBLIA !== 'undefined') return cb();
    if (fila) return fila.push(cb);
    fila = [cb];
    const s = document.createElement('script');
    s.src = window.I18N ? I18N.biblia() : 'js/biblia.js?v=21';
    s.onload = () => { const f = fila; fila = null; f.forEach((x) => x()); };
    s.onerror = () => { fila = null; app.querySelectorAll('.carregando-b').forEach((e) => { e.textContent = 'Não foi possível carregar o texto da Bíblia. Verifique a internet e tente de novo.'; }); };
    document.head.appendChild(s);
  }

  /* ---------- referências ---------- */
  const ABREV = {}, NOMES = {};
  LIVROS.forEach((l, i) => { ABREV[l[1]] = i; NOMES[l[0]] = i; if (l.ptA) { ABREV[l.ptA] = i; NOMES[l.ptN] = i; } });
  /* "Gn 1-2" ou "Sl 119:1-48" -> {l, c1, c2, v1, v2} */
  function lerTrecho(s) {
    const m = s.trim().match(/^(\S+)\s+(\d+)(?:-(\d+))?(?::(\d+)(?:-(\d+))?)?$/);
    if (!m || ABREV[m[1]] === undefined) return null;
    return { l: ABREV[m[1]], c1: +m[2], c2: +(m[3] || m[2]), v1: m[4] ? +m[4] : 0, v2: m[5] ? +m[5] : (m[4] ? +m[4] : 0) };
  }
  /* "1 Tessalonicenses 5:16-18" */
  function lerRef(r) {
    const m = r.match(/^(.+?)\s+(\d+):(\d+)(?:-(\d+))?$/);
    if (!m || NOMES[m[1]] === undefined) return null;
    return { l: NOMES[m[1]], c: +m[2], v1: +m[3], v2: +(m[4] || m[3]) };
  }
  const limpa = (x) => String(x).replace(/^\[\([^)]*\)\s*\]\s*:\s*/, '').replace(/\[\s*([^\]]*?)\s*\]/g, '$1');
  const nomeTrecho = (t) => LIVROS[t.l][0] + ' ' + (t.c1 === t.c2 ? t.c1 : t.c1 + '–' + t.c2) + (t.v1 ? ':' + t.v1 + (t.v2 !== t.v1 ? '–' + t.v2 : '') : '');

  /* planos gerados: divide os capítulos de um trecho da Bíblia em N dias */
  function gerarDias(de, ate, n) {
    const caps = [];
    for (let l = de; l <= ate; l++) for (let c = 1; c <= LIVROS[l][2]; c++) caps.push([l, c]);
    return Array.from({ length: n }, (_, i) => {
      const parte = caps.slice(Math.floor(i * caps.length / n), Math.floor((i + 1) * caps.length / n));
      const grupos = [];
      parte.forEach(([l, c]) => { const g = grupos[grupos.length - 1]; if (g && g.l === l && g.c2 === c - 1) g.c2 = c; else grupos.push({ l, c1: c, c2: c }); });
      return grupos.map((g) => LIVROS[g.l][1] + ' ' + (g.c1 === g.c2 ? g.c1 : g.c1 + '-' + g.c2)).join('; ');
    });
  }
  PLANOS.forEach((p) => { if (p.gerar) p.dias = gerarDias(p.gerar[0], p.gerar[1], p.gerar[2]); });
  const feitos = (p) => guarda.ler('plano-' + p.id, []);
  const resumoDia = (s) => s.split(';').map(lerTrecho).filter(Boolean).map(nomeTrecho).join(', ');

  /* ---------- tela inicial ---------- */
  const hoje = () => { const d = new Date(); return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5); };
  const textoDoDia = () => hoje() % REFLEXOES.length;
  function inicio() {
    VOZ.parar();
    const r = REFLEXOES[textoDoDia()];
    const atual = guarda.ler('plano-atual', '');
    const pa = PLANOS.find((p) => p.id === atual);
    app.innerHTML = `
      <div class="lei-hoje">
        <div class="lei-hoje-txt">
          <em>Texto de hoje</em>
          <h3>${esc(r.t)}</h3>
          <p>${esc(r.p[0])}</p>
          <div class="btns"><button class="btn mini" type="button" data-texto="${textoDoDia()}">Ler o texto</button><button class="btn clara mini" type="button" data-textos="1">Ver todos os textos</button></div>
        </div>
        <svg class="lei-livro" viewBox="0 0 120 90" aria-hidden="true"><path d="M8 20 Q34 10 60 22 Q86 10 112 20 V80 Q86 70 60 82 Q34 70 8 80Z" fill="#fff" stroke="#22303c" stroke-width="4" stroke-linejoin="round"/><path d="M60 22 V82" stroke="#22303c" stroke-width="4"/><path d="M20 34 q16 -5 30 0 M20 46 q16 -5 30 0 M20 58 q16 -5 30 0 M70 34 q16 -5 30 0 M70 46 q16 -5 30 0 M70 58 q16 -5 22 0" fill="none" stroke="#9fc7e0" stroke-width="3.5" stroke-linecap="round"/><path d="M60 4 v10 M48 8 l5 7 M72 8 l-5 7" stroke="#ffc83a" stroke-width="4" stroke-linecap="round"/></svg>
      </div>
      ${pa ? `<div class="lei-continuar"><div><small>Continuar lendo</small><b>${esc(pa.t)}</b><span>${T('{n} de {t} dias', { n: feitos(pa).length, t: pa.dias.length })}</span></div><button class="btn verde mini" type="button" data-plano="${pa.id}">Continuar</button></div>` : ''}
      <h3 class="lei-tit">Planos de leitura</h3>
      <p class="lei-sub">Escolha um plano e leia um pouquinho por dia. O texto da Bíblia aparece aqui mesmo, e você pode ouvir a leitura. O progresso fica guardado neste aparelho.</p>
      <div class="planos">${PLANOS.map((p) => {
        const f = feitos(p).length, pct = Math.round(f / p.dias.length * 100);
        return `<button class="plano" type="button" data-plano="${p.id}" style="--c:${p.cor}">
          <span class="plano-dias"><b>${p.dias.length}</b>dias</span>
          <b class="plano-t">${esc(p.t)}</b><span class="plano-d">${esc(p.d)}</span>
          <span class="plano-barra"><i style="width:${pct}%"></i></span><small>${f ? (f === p.dias.length ? 'Concluído!' : T('{n} de {t} dias lidos', { n: f, t: p.dias.length })) : 'Começar'}</small></button>`;
      }).join('')}</div>`;
  }

  /* ---------- um plano ---------- */
  let plano = null, dia = 0, ouvindo = false;
  function abrirPlano(id, d) {
    plano = PLANOS.find((p) => p.id === id);
    guarda.por('plano-atual', id);
    const f = feitos(plano);
    if (d === undefined) { d = guarda.ler('plano-dia-' + id, -1); if (d < 0) { d = plano.dias.findIndex((_, i) => !f.includes(i)); if (d < 0) d = 0; } }
    dia = d; guarda.por('plano-dia-' + id, d);
    VOZ.parar(); ouvindo = false;
    desenharPlano();
  }
  function desenharPlano() {
    const f = feitos(plano), lido = f.includes(dia);
    const trechos = plano.dias[dia].split(';').map(lerTrecho).filter(Boolean);
    app.innerHTML = `
      <button class="btn clara mini" type="button" data-voltar="1">← Leituras</button>
      <div class="plano-cab" style="--c:${plano.cor}">
        <div><h3>${esc(plano.t)}</h3><p>${T('{n} de {t} dias lidos', { n: f.length, t: plano.dias.length })}</p></div>
        <span class="plano-barra"><i style="width:${Math.round(f.length / plano.dias.length * 100)}%"></i></span>
      </div>
      <div class="dias" role="list" aria-label="Dias do plano">${plano.dias.map((_, i) => `<button type="button" role="listitem" class="dia${f.includes(i) ? ' lido' : ''}" data-dia="${i}" aria-current="${i === dia}" title="${esc(resumoDia(plano.dias[i]))}">${i + 1}</button>`).join('')}</div>
      <article class="pagina leitura">
        <div class="leitura-topo">
          <div><small>${T('Dia {n}', { n: dia + 1 })}</small><h3>${esc(trechos.map(nomeTrecho).join(', '))}</h3></div>
          <button class="btn sol mini" type="button" id="lei-ouvir">${ICO_SOM}<span>${ouvindo ? 'Parar' : 'Ouvir a leitura'}</span></button>
        </div>
        <div id="lei-texto"><p class="carregando-b">Carregando o texto da Bíblia...</p></div>
        <div class="leitura-fim">
          <button class="btn ${lido ? 'clara' : 'verde'}" type="button" id="lei-lido">${ICO_OK}<span>${lido ? 'Lido (tocar para desmarcar)' : 'Marquei como lido'}</span></button>
          <div class="btns">${dia > 0 ? `<button class="btn clara mini" type="button" data-dia="${dia - 1}">← Dia ${dia}</button>` : ''}${dia < plano.dias.length - 1 ? `<button class="btn clara mini" type="button" data-dia="${dia + 1}">Dia ${dia + 2} →</button>` : ''}</div>
        </div>
      </article>`;
    const atual = app.querySelector('.dia[aria-current=true]');
    if (atual) atual.parentElement.scrollLeft = atual.offsetLeft - atual.parentElement.clientWidth / 2;
    comBiblia(() => {
      const caixa = $('#lei-texto');
      if (!caixa) return;
      caixa.innerHTML = trechos.map((t) => {
        let h = '';
        for (let c = t.c1; c <= t.c2; c++) {
          const vs = (BIBLIA[t.l][c - 1] || []).map((x, i) => [i + 1, x]).filter(([n]) => !t.v1 || (n >= t.v1 && n <= t.v2));
          h += `<h4>${esc(LIVROS[t.l][0])} ${c}</h4><div class="texto-b">${vs.map(([n, x]) => `<span><sup>${n}</sup>${esc(x)} </span>`).join('')}</div>`;
        }
        return h;
      }).join('');
    });
  }
  function textosDoDia() {
    const trechos = plano.dias[dia].split(';').map(lerTrecho).filter(Boolean);
    const out = [];
    trechos.forEach((t) => {
      for (let c = t.c1; c <= t.c2; c++) {
        out.push(T('{l}, capítulo {n}.', { l: LIVROS[t.l][0], n: c }));
        (BIBLIA[t.l][c - 1] || []).forEach((x, i) => { if (!t.v1 || (i + 1 >= t.v1 && i + 1 <= t.v2)) out.push(limpa(x)); });
      }
    });
    return out;
  }

  /* ---------- textos para refletir ---------- */
  function listaTextos() {
    VOZ.parar();
    app.innerHTML = `<button class="btn clara mini" type="button" data-voltar="1">← Leituras</button>
      <h3 class="lei-tit">Textos para refletir</h3>
      <p class="lei-sub">Pequenas reflexões com um versículo, uma pergunta para pensar e uma oração. Bom para ler sozinho, em família ou com as crianças.</p>
      <div class="textos">${REFLEXOES.map((r, i) => `<button class="texto-card${i === textoDoDia() ? ' hoje' : ''}" type="button" data-texto="${i}">${i === textoDoDia() ? '<em>Hoje</em>' : ''}<b>${esc(r.t)}</b><small>${esc(r.r)}</small></button>`).join('')}</div>`;
  }
  let textoAtual = 0;
  function abrirTexto(i) {
    VOZ.parar(); ouvindo = false;
    textoAtual = i;
    const r = REFLEXOES[i], ref = lerRef(r.r);
    app.innerHTML = `<div class="btns"><button class="btn clara mini" type="button" data-voltar="1">← Leituras</button><button class="btn clara mini" type="button" data-textos="1">Todos os textos</button></div>
      <article class="pagina reflexao">
        <div class="leitura-topo"><h3>${esc(r.t)}</h3><button class="btn sol mini" type="button" id="ref-ouvir">${ICO_SOM}<span>Ouvir</span></button></div>
        <blockquote class="versiculo" id="ref-vers"><span class="carregando-b">Carregando o versículo...</span><cite>${esc(r.r)} · ${esc(window.I18N ? I18N.nomeBiblia() : "Bíblia Livre")}</cite></blockquote>
        ${r.p.map((x) => `<p>${esc(x)}</p>`).join('')}
        <div class="ref-caixa pensar"><b>Para pensar</b><p>${esc(r.q)}</p></div>
        <div class="ref-caixa orar"><b>Oração</b><p>${esc(r.o)}</p></div>
        <div class="btns" style="margin-top:18px">
          ${ref ? `<button class="chip" type="button" data-biblia="${ref.l},${ref.c},${ref.v1}">${esc(T('Ler {l} {n} na Bíblia', { l: LIVROS[ref.l][0], n: ref.c }))}</button>` : ''}
          ${i > 0 ? `<button class="btn clara mini" type="button" data-texto="${i - 1}">← Anterior</button>` : ''}
          ${i < REFLEXOES.length - 1 ? `<button class="btn clara mini" type="button" data-texto="${i + 1}">Próximo →</button>` : ''}
        </div>
      </article>`;
    if (ref) comBiblia(() => {
      const el = $('#ref-vers');
      if (!el) return;
      const vs = (BIBLIA[ref.l][ref.c - 1] || []).slice(ref.v1 - 1, ref.v2);
      el.innerHTML = `${esc(vs.map(limpa).join(' '))}<cite>${esc(r.r)} · ${esc(window.I18N ? I18N.nomeBiblia() : "Bíblia Livre")}</cite>`;
    });
    app.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  /* ---------- cliques ---------- */
  function trocarOuvir(btn, falar) {
    if (VOZ.falando()) { VOZ.parar(); btn.querySelector('span').textContent = btn.id === 'ref-ouvir' ? 'Ouvir' : 'Ouvir a leitura'; return; }
    if (!VOZ.temVoz()) { alert('Este navegador não tem leitura em voz alta.'); return; }
    btn.querySelector('span').textContent = 'Parar';
    VOZ.narrar(falar(), { fim: () => { const b = document.getElementById(btn.id); if (b) b.querySelector('span').textContent = btn.id === 'ref-ouvir' ? 'Ouvir' : 'Ouvir a leitura'; } });
  }
  app.addEventListener('click', (e) => {
    const t = (s) => e.target.closest(s);
    if (t('[data-voltar]')) { inicio(); app.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
    if (t('[data-textos]')) { listaTextos(); app.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
    const tx = t('[data-texto]');
    if (tx) { abrirTexto(+tx.dataset.texto); return; }
    const pl = t('[data-plano]');
    if (pl) { abrirPlano(pl.dataset.plano); app.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
    const d = t('[data-dia]');
    if (d) { abrirPlano(plano.id, +d.dataset.dia); if (d.closest('.leitura-fim')) app.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
    if (t('#lei-ouvir')) { comBiblia(() => trocarOuvir($('#lei-ouvir'), textosDoDia)); return; }
    if (t('#ref-ouvir')) {
      const r = REFLEXOES[textoAtual], ref = lerRef(r.r);
      comBiblia(() => trocarOuvir($('#ref-ouvir'), () => [r.t + '.', ref ? (BIBLIA[ref.l][ref.c - 1] || []).slice(ref.v1 - 1, ref.v2).map(limpa).join(' ') + ' ' + r.r + '.' : ''].concat(r.p, [T('Para pensar:') + ' ' + r.q, T('Oração:') + ' ' + r.o])));
      return;
    }
    if (t('#lei-lido')) {
      let f = feitos(plano);
      if (f.includes(dia)) { f = f.filter((x) => x !== dia); guarda.por('plano-' + plano.id, f); desenharPlano(); return; }
      f.push(dia); guarda.por('plano-' + plano.id, f);
      VOZ.som.acerto();
      if (f.length === plano.dias.length) {
        VOZ.som.vitoria(); VOZ.confete(120);
        desenharPlano();
        $('#lei-lido').insertAdjacentHTML('afterend', '<p class="parabens-plano">Parabéns! Você concluiu este plano de leitura! Que tal começar outro?</p>');
        return;
      }
      const prox = plano.dias.findIndex((_, i) => i > dia && !f.includes(i));
      const alvo = prox >= 0 ? prox : plano.dias.findIndex((_, i) => !f.includes(i));
      abrirPlano(plano.id, alvo);
      VOZ.confete(25);
      app.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
  });

  let iniciado = false;
  const comecar = () => { if (!iniciado) { iniciado = true; inicio(); } };
  window.addEventListener('abaAtividade', (e) => { if (e.detail === 'leituras') comecar(); });
  if (location.hash === '#leituras') comecar();
}
