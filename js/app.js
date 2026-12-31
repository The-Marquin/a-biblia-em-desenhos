/* A Bíblia em Desenhos — monta o site */
{
  const d = D;
  const T = I18N.t;
  I18N.dados();
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tira = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
  const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const guarda = {
    ler(k, p) { try { const v = localStorage.getItem('bd-' + k); return v === null ? p : JSON.parse(v); } catch (e) { return p; } },
    por(k, v) { try { localStorage.setItem('bd-' + k, JSON.stringify(v)); } catch (e) { } }
  };

  /* ---------- narração: utilidades ---------- */
  const VOZ = Interacao;
  const falavel = (r) => String(r).replace(/(\d+):(\d+)(?:-(\d+))?/g, (m, c, v, v2) => c + T(', versículo ') + v + (v2 ? T(' a ') + v2 : ''));
  function emFrases(textos) {
    let n = 0;
    return textos.map((t) => VOZ.frases(t).filter((f) => f.trim()).map((f) => `<span class="s" data-s="${n++}">${esc(f.trim())}</span>`).join(' '));
  }
  const ICO_SOM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff" stroke="#22303c" stroke-width="2" stroke-linejoin="round"/><path d="M16 9a4 4 0 0 1 0 6" fill="none" stroke="#22303c" stroke-width="2" stroke-linecap="round"/></svg>';
  const DEDO = '<span class="dica-toque" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 11V5a2 2 0 0 1 4 0v5l4 .8a2 2 0 0 1 1.6 2.3L17.6 19a3 3 0 0 1-3 2.5H11a3 3 0 0 1-2.4-1.2L5.4 16a1.8 1.8 0 0 1 2.6-2.4L9 14.6" fill="#ffe0c2" stroke="#22303c" stroke-width="1.8" stroke-linejoin="round"/></svg>Toque!</span>';

  /* ---------- todas as cenas em sequência ---------- */
  const CENAS = [];
  PARTES.forEach((p, ip) => p.cenas.forEach((c) => CENAS.push(Object.assign({ parte: ip }, c))));
  const total = CENAS.length;
  document.querySelectorAll('.numeros b')[3].textContent = total;

  /* ---------- animação só do que está na tela ---------- */
  const olho = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('ativa', e.isIntersecting)), { rootMargin: '80px' }) : null;
  const animar = (raiz) => raiz.querySelectorAll('svg.cena').forEach((s) => olho ? olho.observe(s) : s.classList.add('ativa'));

  /* ---------- abertura ---------- */
  const livroAberto = '<g>' + d.an('an-pulsa', '<ellipse cx="160" cy="178" rx="80" ry="22" fill="#fff3b0" opacity=".55"/>') +
    '<path d="M70 196 C110 176 140 178 160 190 C180 178 210 176 250 196 L250 206 L70 206Z" fill="#8b2f2a" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M76 190 C112 170 140 172 160 184 L160 200 C140 190 112 188 76 204Z" fill="#fffaf0" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M244 190 C208 170 180 172 160 184 L160 200 C180 190 208 188 244 204Z" fill="#fbf2dc" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M92 190 C116 180 138 182 152 188 M92 196 C116 186 138 188 152 194 M168 188 C182 182 204 180 228 190 M168 194 C182 188 204 186 228 196" stroke="#c9b48a" stroke-width="2" fill="none"/>' +
    '<path d="M150 188 L156 206 L162 188" fill="#e8503a" stroke="#22303c" stroke-width="1.5"/></g>';
  /* os morros da abertura são uma linha só, da ponta esquerda à direita: sem emenda em tela larga */
  const M1 = 'M-420 150 C-330 118 -250 124 -170 138 S-60 190 0 162 S120 134 170 150 S270 124 320 152';
  const M2 = 'M-420 176 C-320 152 -230 160 -150 170 S-60 198 0 178 S150 162 200 172 S290 156 320 170';
  const morrosAbertura = '<path d="' + M1 + ' V200 H-420Z" fill="#b7dfa0"/><path d="' + M1 + '" fill="none" stroke="#fff" stroke-width="3" opacity=".22"/>' +
    '<path d="' + M2 + ' V204 H-424 V176Z" fill="#7cc36b" stroke="#22303c" stroke-width="2.5"/>';
  const abertura = '<g transform="translate(214 70) scale(2.6) translate(-214 -70)">' + d.raios(214, 70, '#fff', .3) + '</g>' + d.sol(214, 70, 22) + d.nuvem(20, 40, 1) + d.nuvem(120, 24, .7) + d.nuvem(262, 46, .8) +
    '<path d="M110 150 Q214 74 320 150Z" fill="#a9d68f" stroke="#22303c" stroke-width="2.5"/>' + d.cruz(214, 106, .55, '#8a5a33') +
    morrosAbertura + '<!--esquerda-->' +
    '<path d="M150 200 C120 184 196 170 182 156 C172 146 206 132 214 112 L220 112 C216 134 188 148 196 158 C212 176 170 186 196 200Z" fill="#f2d49a" stroke="#22303c" stroke-width="2"/>' +
    d.arvore(40, 176, .9, '#e8503a') + d.arvore(290, 172, .8) + d.palmeira(76, 168, .6) + d.ovelha(260, 186) + d.ovelha(286, 192, .9, true) +
    d.P(196, 150, { c: '#e8503a', s: .35, m: 1, k: 1 }) + d.P(204, 146, { c: '#3aa6dd', s: .38, k: 2 }) + d.pomba(70, 80, .8) + d.pomba(110, 98, .5, true) + livroAberto;
  /* o desenho da abertura ocupa a tela toda: o céu e os morros continuam para a esquerda, onde fica o texto */
  const ceuAbertura = '<rect x="-420" width="740" height="200" fill="url(#g-dawn)"/>' + d.nuvem(-330, 30, .8) + d.nuvem(-190, 52, .6) + d.nuvem(-80, 22, .9);
  const extensao = d.pomba(-120, 70, .6) +
    d.arvore(-250, 176, .8) + d.palmeira(-150, 170, .55) + d.ovelha(-60, 188, .9) + d.arbusto(-330, 186, .9);
  const montarAbertura = () => {
    const largo = matchMedia('(min-width: 761px)').matches;
    $('#arte-abertura').innerHTML = d.cena(ceuAbertura + abertura.replace('<!--esquerda-->', extensao), 'Uma Bíblia aberta diante de um caminho que leva a uma colina com uma cruz, sob o nascer do sol. Toque no desenho.')
      /* a luz e a sombra das bordas cobrem o quadro inteiro, não só os 320 da direita */
      .replace(/<rect width="320" height="200" fill="url\(#d-(luz|vinheta)\)"/g, largo ? '<rect x="-420" width="740" height="200" fill="url(#d-$1)"' : '$&')
      .replace('viewBox="0 0 320 200"', 'viewBox="' + (largo ? '-300 0 620 200' : '120 0 200 200') + '" preserveAspectRatio="' + (largo ? 'xMaxYMax slice' : 'xMidYMax slice') + '"');
    animar($('.abertura'));
  };
  montarAbertura();
  matchMedia('(min-width: 761px)').addEventListener('change', montarAbertura);

  /* ---------- ícones das partes ---------- */
  const IC = [
    '<circle cx="20" cy="20" r="11" fill="#ffd54a" stroke="#22303c" stroke-width="2.5"/><path d="M20 3v4M20 33v4M3 20h4M33 20h4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
    '<path d="M20 5l4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z" fill="#fff3b0" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/>',
    '<path d="M9 34V13a5 5 0 0 1 10 0v21zM21 34V13a5 5 0 0 1 10 0v21z" fill="#e9e2d2" stroke="#22303c" stroke-width="2.5"/>',
    '<path d="M6 34V16h4v-4h4v4h4v-4h4v4h4v-4h4v4h4v18z" fill="#f2d49a" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/>',
    '<path d="M7 30V13l7 6 6-10 6 10 7-6v17z" fill="#ffc83a" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/>',
    '<rect x="8" y="11" width="24" height="18" fill="#fbf0d4" stroke="#22303c" stroke-width="2.5"/><path d="M13 17h14M13 23h10" stroke="#b9a37a" stroke-width="2.5"/>',
    '<circle cx="20" cy="20" r="13" fill="#e8a64a" stroke="#22303c" stroke-width="2.5"/><circle cx="20" cy="21" r="8" fill="#f4c66a" stroke="#22303c" stroke-width="2"/><circle cx="17" cy="19" r="1.4" fill="#22303c"/><circle cx="23" cy="19" r="1.4" fill="#22303c"/>',
    '<rect x="17" y="5" width="6" height="30" fill="#fff" stroke="#22303c" stroke-width="2.5"/><rect x="9" y="12" width="22" height="6" fill="#fff" stroke="#22303c" stroke-width="2.5"/>',
    '<path d="M5 22c6-8 16-8 22-1l7-3-3 8c-6 7-18 7-26-4z" fill="#fff" stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"/>'
  ];
  $('#trilha').innerHTML = PARTES.map((p, i) => `<a class="parada" href="#${p.id}" style="--c:${p.cor}"><div class="bola"><svg viewBox="0 0 40 40" aria-hidden="true">${IC[i]}</svg></div><b>${esc(p.n)}</b><span>${p.cenas.length} cenas</span></a>`).join('');

  /* texto da cena: para os pequenos (3 a 6 anos) usa a versão curta, se houver */
  const txt = (c) => (VOZ.idade() === 'pequenos' && window.HISTORIA_PEQUENOS && HISTORIA_PEQUENOS[c.t]) || c.x;
  /* ---------- as partes e cenas ---------- */
  const bolhas = () => [12, 28, 47, 63, 81, 92].map((x, i) => `<i style="left:${x}%;bottom:-40px;width:${18 + i * 7}px;height:${18 + i * 7}px;animation-delay:-${i * 1.6}s"></i>`).join('');
  /* o jogo que conta a mesma história (JOGO_DA_HISTORIA, em js/historia.js) */
  const botaoJogo = (c) => { const j = JOGO_DA_HISTORIA.jogo(c); return j && j.proprio ? `<a class="btn verde mini" href="atividades#${j.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4 L20 12 L7 20Z" fill="#fff" stroke="#22303c" stroke-width="2" stroke-linejoin="round"/></svg>${esc(T('Jogar esta história'))}</a>` : ''; };
  let gi = 0;
  $('#partes').innerHTML = PARTES.map((p) => {
    const cenas = p.cenas.map((c) => {
      const i = gi++;
      const fr = emFrases([c.t, txt(c), c.v]);
      return `<article class="cena-bloco" id="cena-${i + 1}">
        <div class="quadro">${d.cena(c.s, 'Desenho: ' + esc(c.t))}<span class="num">${i + 1} de ${total}</span>${DEDO}</div>
        <div class="cena-texto">
          <span class="ref">${esc(c.r)}</span>
          <h3>${fr[0]}</h3>
          <p>${fr[1]}</p>
          <blockquote class="versiculo">${fr[2]}<cite><button class="chip" type="button" data-ref="${esc(c.vr)}" style="min-height:36px;padding:0 12px;margin-top:6px">${esc(c.vr)} · ${T('ler')}</button></cite></blockquote>
          <div class="btns">
            <button class="btn sol mini" type="button" data-ouvir="${i}">${ICO_SOM}<span>Ouvir</span></button>
            <button class="btn azul mini" type="button" data-abrir="${i}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>Tela cheia
            </button>
            <button class="btn clara mini" type="button" data-ref="${esc(c.r.split('·')[0].trim())}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5 Q8 3 12 6 Q16 3 20 5 V19 Q16 17 12 20 Q8 17 4 19Z" fill="#fbe6b4" stroke="#22303c" stroke-width="2" stroke-linejoin="round"/><path d="M12 6 V20" stroke="#22303c" stroke-width="2"/></svg>Ler na Bíblia
            </button>
            ${botaoJogo(c)}
          </div>
        </div>
      </article>`;
    }).join('');
    return `<section id="${p.id}">
      <div class="band parte-cab" style="--c:${p.cor}"><div class="bolhas" aria-hidden="true">${bolhas()}</div>
        <div class="in"><div><div class="livros">${esc(p.livros)}</div><h2>${esc(p.n)}</h2><p>${esc(p.resumo)}</p></div>
        <button class="btn clara" type="button" data-abrir="${CENAS.findIndex((c) => c.t === p.cenas[0].t)}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4 L20 12 L7 20Z" fill="${p.cor}" stroke="#22303c" stroke-width="2" stroke-linejoin="round"/></svg>Ler esta parte</button></div>
      </div>
      <div class="band"><div class="in cenas">${cenas}</div></div>
    </section>`;
  }).join('');
  animar(document);

  /* quando a idade muda, troca o texto das cenas na hora */
  window.addEventListener('idade', () => {
    CENAS.forEach((c, i) => {
      const el = document.querySelector('#cena-' + (i + 1) + ' .cena-texto p');
      if (el) el.innerHTML = emFrases([c.t, txt(c), c.v])[1];
    });
    const nota = $('#idade-hist');
    if (nota) nota.hidden = VOZ.idade() !== 'pequenos';
    VOZ.definirVelocidade(VOZ.idade() === 'pequenos' ? 0.8 : 1);
    document.querySelectorAll('[data-vel]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.vel === VOZ.velocidade()));
  });
  if ($('#idade-hist')) $('#idade-hist').hidden = VOZ.idade() !== 'pequenos';
  /* ---------- narrar cenas ---------- */
  let narrando = -1, noDialogo = false;
  function marcar(raiz, n) {
    raiz.querySelectorAll('.s.lendo').forEach((e) => e.classList.remove('lendo'));
    const s = raiz.querySelector('[data-s="' + n + '"]');
    if (s) s.classList.add('lendo');
  }
  function limparMarcas() {
    document.querySelectorAll('.lendo').forEach((e) => e.classList.remove('lendo'));
    document.querySelectorAll('.quadro.falando').forEach((e) => e.classList.remove('falando'));
    document.querySelectorAll('.btn.ouvindo').forEach((b) => { b.classList.remove('ouvindo'); const s = b.querySelector('span'); if (s) s.textContent = b.dataset.rotulo || 'Ouvir'; });
  }
  function pararTudo() { VOZ.parar(); limparMarcas(); narrando = -1; noDialogo = false; }
  function ouvirCena(i, raiz, botao, fim) {
    VOZ.parar(); limparMarcas();
    narrando = i;
    const c = CENAS[i];
    const q = raiz.querySelector('.quadro');
    if (q) q.classList.add('falando');
    if (botao) { botao.classList.add('ouvindo'); const s = botao.querySelector('span'); if (s) { botao.dataset.rotulo = botao.dataset.rotulo || s.textContent; s.textContent = 'Parar'; } }
    const ok = VOZ.narrar([c.t, txt(c), c.v + ' ' + falavel(c.vr)], {
      frase: (n) => marcar(raiz, n),
      fim: () => { limparMarcas(); narrando = -1; if (fim) fim(); }
    });
    if (!ok) { limparMarcas(); narrando = -1; }
  }
  function ouvirDialogo() {
    noDialogo = true;
    ouvirCena(atual, $('#dl-corpo'), $('#dl-ouvir'), () => {
      if ($('#dl-auto').checked && atual < total - 1 && dlg.open) setTimeout(() => { if (dlg.open && noDialogo) mostrar(atual + 1, 1); }, 900);
      else noDialogo = false;
    });
  }

  /* ---------- leitor em tela cheia ---------- */
  const dlg = $('#livro');
  /* onde a leitura parou: guardado pelo título, para não mudar quando entram cenas novas.
     Antes da v109 era o número da cena, na lista sem as cenas que têm `a`. */
  const nomeCena = (c) => c.tPt || c.t;
  let atual = Math.max(0, CENAS.indexOf(CENAS.find((c) => nomeCena(c) === guarda.ler('leitura', '')) || CENAS.filter((c) => !c.a)[guarda.ler('cena', 0)]));
  function mostrar(i, dir) {
    atual = Math.max(0, Math.min(total - 1, i));
    guarda.por('leitura', nomeCena(CENAS[atual]));
    const c = CENAS[atual], p = PARTES[c.parte];
    const corpo = $('#dl-corpo');
    const fr = emFrases([c.t, txt(c), c.v]);
    corpo.innerHTML = `<div class="quadro">${d.cena(c.s, 'Desenho: ' + esc(c.t))}${DEDO}</div>
      <div class="cena-texto"><span class="ref">${esc(p.n)} · ${esc(c.r)}</span><h3>${fr[0]}</h3><p>${fr[1]}</p>
      <blockquote class="versiculo">${fr[2]}<cite>${esc(c.vr)}</cite></blockquote><div class="btns">${botaoJogo(c)}</div></div>`;
    corpo.querySelector('svg').classList.add('ativa');
    corpo.classList.remove('virando', 'voltando');
    void corpo.offsetWidth;
    if (dir) corpo.classList.add(dir > 0 ? 'virando' : 'voltando');
    corpo.scrollTop = 0;
    $('#dl-titulo').textContent = p.n;
    $('#dl-pos').textContent = (atual + 1) + ' de ' + total;
    $('#dl-barra').style.width = ((atual + 1) / total * 100) + '%';
    $('#dl-ant').disabled = atual === 0;
    $('#dl-prox').disabled = atual === total - 1;
    if (noDialogo) ouvirDialogo();
  }
  function abrirLivro(i) {
    mostrar(i, 0);
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  $('#comecar').addEventListener('click', () => abrirLivro(atual));
  $('#fechar').addEventListener('click', () => dlg.close ? dlg.close() : dlg.removeAttribute('open'));
  dlg.addEventListener('close', () => { if (noDialogo) pararTudo(); });
  $('#dl-ouvir').addEventListener('click', () => { if (noDialogo && VOZ.falando()) pararTudo(); else ouvirDialogo(); });
  $('#dl-auto').checked = guarda.ler('auto', false);
  $('#dl-auto').addEventListener('change', (e) => { guarda.por('auto', e.target.checked); if (e.target.checked && !VOZ.falando()) ouvirDialogo(); });
  $('#dl-ant').addEventListener('click', () => mostrar(atual - 1, -1));
  $('#dl-prox').addEventListener('click', () => mostrar(atual + 1, 1));
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  document.addEventListener('keydown', (e) => {
    if (!dlg.open) return;
    if (e.key === 'ArrowRight') mostrar(atual + 1, 1);
    if (e.key === 'ArrowLeft') mostrar(atual - 1, -1);
  });

  /* ---------- livros: nomes e referências ---------- */
  const CHAVES = {};
  LIVROS.forEach((l, i) => {
    const add = (k) => { k = norm(k).replace(/[\s.]/g, ''); if (k && !(k in CHAVES)) CHAVES[k] = i; };
    add(l[0]); add(l[1]); l[5].split(' ').forEach(add); add(l[5]);
  });
  CHAVES.jo = 42; CHAVES.joao = 42;
  const NOMES = LIVROS.map((l) => norm(l[0]).replace(/\s/g, ''));
  function livroDe(txt, original, comNumero) {
    if (/(^|\s)j[óÓ](\s|$|\d)/.test(original) || /^j[óÓ]$/i.test(original.trim())) return 17;
    const k = norm(txt).replace(/[\s.]/g, '');
    if (k in CHAVES) return CHAVES[k];
    if (comNumero && k.length >= 2) { const i = NOMES.findIndex((n) => n.startsWith(k)); if (i >= 0) return i; }
    return -1;
  }
  function lerRef(q) {
    const o = String(q).replace(/[–—]/g, '-').trim();
    const m = norm(o).match(/^([1-3]?\s*[a-z]+(?:\s+(?:dos|das|de|do)?\s*[a-z]+)*?)\.?\s*(\d+)?(?:\s*[:.,]\s*(\d+)(?:\s*-\s*(\d+))?)?(?:\s*-\s*(\d+))?$/);
    if (!m) return null;
    const li = livroDe(m[1], o, !!m[2]);
    if (li < 0) return null;
    const cap = Math.min(+(m[2] || 1), LIVROS[li][2]);
    return { l: li, c: cap, v: m[3] ? +m[3] : 0, v2: m[4] ? +m[4] : (m[3] ? +m[3] : 0) };
  }

  /* ---------- Bíblia: leitor ---------- */
  const sel = $('#sel-livro'), caps = $('#caps'), pag = $('#pagina');
  sel.innerHTML = '<optgroup label="Antigo Testamento">' + LIVROS.slice(0, 39).map((l, i) => `<option value="${i}">${esc(l[0])}</option>`).join('') + '</optgroup>' +
    '<optgroup label="Novo Testamento">' + LIVROS.slice(39).map((l, i) => `<option value="${i + 39}">${esc(l[0])}</option>`).join('') + '</optgroup>';
  let pos = guarda.ler('cap', { l: 42, c: 3 });
  const pronta = () => typeof BIBLIA !== 'undefined';

  function desenharCaps() {
    const n = LIVROS[pos.l][2];
    caps.innerHTML = Array.from({ length: n }, (_, i) => `<button type="button" data-cap="${i + 1}" aria-current="${i + 1 === pos.c}" aria-label="Capítulo ${i + 1}">${i + 1}</button>`).join('');
  }
  /* ---------- leitor: versículos separados, em páginas ---------- */
  const POR_PAG = 10;
  let modo = guarda.ler('leitor-modo', 'versos');      // 'versos' = um por linha, em páginas; 'corrido' = texto corrido
  let fonte = guarda.ler('leitor-fonte', 19);
  let pg = 0, selV = 0, marcados = [0, 0];
  /* sem páginas: o capítulo inteiro rola dentro do quadro (pedido do usuário) */
  const nPags = () => 1;
  const pagDe = (v, n) => nPags(n) === 1 ? 0 : Math.min(nPags(n) - 1, Math.floor((v - 1) / POR_PAG));
  /* texto do versículo: [palavra] = palavra acrescentada pelos tradutores (itálico); [(Álefe)]: = letra hebraica do Salmo 119 */
  function versoHTML(t) {
    let rot = '';
    t = String(t).replace(/^\[\(([^)]*)\)\s*\]\s*:\s*/, (_, x) => { rot = x; return ''; });
    const h = esc(t).replace(/\[\s*([^\]]*?)\s*\]/g, '<i class="acr" title="Palavra acrescentada pelos tradutores para dar sentido">$1</i>');
    return (rot ? `<span class="letra-heb">${esc(rot)}</span>` : '') + h;
  }
  const versoTexto = (t) => String(t).replace(/^\[\([^)]*\)\s*\]\s*:\s*/, '').replace(/\[\s*([^\]]*?)\s*\]/g, '$1');
  const SETA_E = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 L8 12 L15 19" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const SETA_D = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5 L16 12 L9 19" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function abrirCap(l, c, v, v2, rolar, ultimaPag) {
    /* numeração diferente entre as Bíblias (ex.: Jonas 1:17 é Jonas 2:1 em espanhol e francês): o versículo que passa do fim do capítulo continua no seguinte */
    if (pronta() && v && BIBLIA[l][c - 1] && BIBLIA[l][c]) {
      const cap = BIBLIA[l][c - 1]; let n = cap.length;
      while (n && !String(cap[n - 1]).trim()) n--;
      if (v > n) { v -= n; if (v2) v2 = Math.max(v, v2 - n); c += 1; }
    }
    pos = { l: l, c: c };
    guarda.por('cap', pos);
    sel.value = l;
    desenharCaps();
    const nome = LIVROS[l][0];
    if (!pronta()) { pag.innerHTML = `<h3>${esc(nome)} ${c}</h3><p>Carregando a Bíblia…</p>`; return; }
    const vs = BIBLIA[l][c - 1] || [];
    const anterior = c > 1 ? [l, c - 1] : (l > 0 ? [l - 1, LIVROS[l - 1][2]] : null);
    const proximo = c < LIVROS[l][2] ? [l, c + 1] : (l < 65 ? [l + 1, 1] : null);
    if (narrandoCap) { VOZ.parar(); narrandoCap = false; }
    marcados = [v || 0, v2 || v || 0];
    selV = 0;
    pg = v ? pagDe(v, vs.length) : (ultimaPag ? nPags(vs.length) - 1 : 0);
    pag.innerHTML = `<div class="pag-topo">
        <h3 id="cap-titulo" tabindex="-1">${esc(nome)} ${c} <span class="pequeno">${vs.length} versículos</span></h3>
        <button class="btn sol mini" type="button" data-ouvircap="1">${ICO_SOM}<span>Ouvir capítulo</span></button>
      </div>
      <div class="ajustes-leitura" role="group" aria-label="Ajustes de leitura">
        <button class="chip" type="button" data-modo="versos" aria-pressed="${modo === 'versos'}"><span class="longo">Por versículo</span><span class="curto">Versos</span></button>
        <button class="chip" type="button" data-modo="corrido" aria-pressed="${modo === 'corrido'}"><span class="longo">Texto corrido</span><span class="curto">Corrido</span></button>
        <button class="chip" type="button" data-fonte="-1" aria-label="Diminuir a letra">A−</button>
        <button class="chip" type="button" data-fonte="1" aria-label="Aumentar a letra">A+</button>
        <details class="baixar-menu">
          <summary class="chip" aria-label="Baixar o texto" title="Baixar o texto"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="longo">Baixar</span></summary>
          <div class="baixar-opcoes">
            <button type="button" data-baixar="cap">${esc(nome)} ${c}</button>
            <button type="button" data-baixar="livro">${esc(nome)} inteiro</button>
            <small>Arquivo de texto, para ler sem internet</small>
          </div>
        </details>
      </div>
      <div id="corpo-cap" class="corpo-cap" tabindex="-1"></div>
      <div id="rodape-cap"></div>
      <p class="sr" id="pag-aviso" aria-live="polite"></p>`;
    desenharPagina();
    rotuloOuvir();
    if (rolar) {
      const alvo = v ? pag.querySelector('#v-' + v) : null;
      (alvo || pag).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: alvo ? 'center' : 'start' });
    }
  }

  /* desenha só os versículos da página atual e os botões de página (não interrompe a narração) */
  function desenharPagina() {
    const corpo = $('#corpo-cap');
    if (!corpo) return;
    const vs = BIBLIA[pos.l][pos.c - 1] || [], n = vs.length, tot = nPags(n);
    pg = Math.max(0, Math.min(tot - 1, pg));
    const ini = tot === 1 ? 0 : pg * POR_PAG, fim = tot === 1 ? n : Math.min(n, ini + POR_PAG);
    const marcado = (k) => marcados[0] && k >= marcados[0] && k <= marcados[1];
    const l = pos.l, c = pos.c;
    const capAnt = c > 1 ? [l, c - 1] : (l > 0 ? [l - 1, LIVROS[l - 1][2]] : null);
    const capProx = c < LIVROS[l][2] ? [l, c + 1] : (l < 65 ? [l + 1, 1] : null);
    const lendo = narrandoCap ? (pag.dataset.lendo | 0) : 0;
    let h;
    if (modo === 'corrido') {
      h = `<div class="texto-b" style="font-size:${fonte}px">${vs.map((t, i) => `<span id="v-${i + 1}" class="${marcado(i + 1) ? 'alvo' : ''}${lendo === i + 1 ? ' lendo' : ''}"><sup>${i + 1}</sup>${versoHTML(t)} </span>`).join('')}</div>`;
    } else {
      h = `<ol class="versos" start="${ini + 1}" style="font-size:${fonte}px" aria-label="Versículos ${ini + 1} a ${fim}">` +
        vs.slice(ini, fim).map((t, k) => {
          const i = ini + k + 1;
          return `<li class="verso${marcado(i) ? ' alvo' : ''}${selV === i ? ' sel' : ''}${lendo === i ? ' lendo' : ''}" id="v-${i}">
            <button type="button" class="verso-bt" data-verso="${i}" aria-expanded="${selV === i}"><span class="num" aria-hidden="true">${i}</span><span class="vt"><span class="sr">Versículo ${i}: </span>${versoHTML(t)}</span></button>
            ${selV === i ? `<div class="v-acoes" role="group" aria-label="Ações do versículo ${i}">
              <button class="chip" type="button" data-vacao="ouvir">${ICO_SOM}Ouvir</button>
              <button class="chip" type="button" data-vacao="copiar">Copiar</button>
              <button class="chip" type="button" data-vacao="compartilhar">Compartilhar</button>
              <button class="chip" type="button" data-vacao="link">Copiar link</button>
            </div>` : ''}
          </li>`;
        }).join('') + '</ol>';
    }
    /* rodapé numa linha só: [anterior] [páginas] [próxima]; nas pontas vira capítulo anterior/próximo */
    const nums = [];
    for (let k = 0; k < tot; k++) if (k === 0 || k === tot - 1 || Math.abs(k - pg) <= 1) nums.push(k); else if (nums[nums.length - 1] !== -1) nums.push(-1);
    const esq = pg > 0
      ? `<button class="btn clara mini" type="button" data-pag="${pg - 1}" aria-label="Página anterior">${SETA_E}<span>Anterior</span></button>`
      : capAnt ? `<button class="btn clara mini" type="button" data-ir="${capAnt[0]},${capAnt[1]}" data-fim="1" aria-label="Capítulo anterior: ${esc(LIVROS[capAnt[0]][0])} ${capAnt[1]}">${SETA_E}<span>${esc(LIVROS[capAnt[0]][0])} ${capAnt[1]}</span></button>` : '<span class="vazio"></span>';
    const dir = pg < tot - 1
      ? `<button class="btn mini" type="button" data-pag="${pg + 1}" aria-label="Próxima página"><span>Próxima</span>${SETA_D}</button>`
      : capProx ? `<button class="btn mini" type="button" data-ir="${capProx[0]},${capProx[1]}" aria-label="Próximo capítulo: ${esc(LIVROS[capProx[0]][0])} ${capProx[1]}"><span>${esc(LIVROS[capProx[0]][0])} ${capProx[1]}</span>${SETA_D}</button>` : '<span class="vazio"></span>';
    const meio = tot > 1
      ? `<div class="pag-nums">${nums.map((k) => k < 0 ? '<span aria-hidden="true">…</span>' : `<button type="button" data-pag="${k}" ${k === pg ? 'aria-current="page"' : ''} aria-label="Página ${k + 1}, versículos ${k * POR_PAG + 1} a ${Math.min(n, (k + 1) * POR_PAG)}">${k + 1}</button>`).join('')}</div><span class="pag-curta">${pg + 1} / ${tot}</span>`
      : `<span class="pag-curta sempre">${esc(LIVROS[l][0])} ${c}</span>`;
    $('#rodape-cap').innerHTML = `<nav class="paginacao" aria-label="${tot > 1 ? 'Páginas do capítulo' : 'Capítulos'}" >${esq}<div class="pag-meio">${meio}</div>${dir}</nav>`;
    corpo.innerHTML = h;
  }
  function irPagina(k, foco) {
    const n = (BIBLIA[pos.l][pos.c - 1] || []).length, tot = nPags(n);
    if (k < 0 || k >= tot) return;
    pg = k; selV = 0;
    desenharPagina();
    $('#corpo-cap').scrollTop = 0;
    $('#pag-aviso').textContent = `Página ${pg + 1} de ${tot}`;
    if (foco) { $('#cap-titulo').focus({ preventScroll: true }); $('#cap-titulo').scrollIntoView({ block: 'start', behavior: 'smooth' }); }
  }

  /* ações de um versículo */
  const refDe = (v) => `${LIVROS[pos.l][0]} ${pos.c}:${v}`;
  const linkDe = (v) => urlBase() + './?ref=' + encodeURIComponent(refDe(v)) + '#ler-a-biblia';
  const urlBase = () => location.protocol.startsWith('http') && !/localhost|127\.0\.0\.1/.test(location.host) ? location.origin + location.pathname.replace(/[^/]*$/, '') : 'https://abibliaemdesenhos.com.br/';
  function avisoLeitor(t) {
    let a = $('#leitor-aviso');
    if (!a) { a = document.createElement('div'); a.id = 'leitor-aviso'; a.className = 'leitor-aviso'; a.setAttribute('role', 'status'); document.body.appendChild(a); }
    a.textContent = t; a.classList.add('on');
    clearTimeout(a._t); a._t = setTimeout(() => a.classList.remove('on'), 1800);
  }
  const copiar = (t, ok) => (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => avisoLeitor(ok), () => avisoLeitor('Não deu para copiar'));
  function acaoVerso(acao, v) {
    const t = versoTexto(BIBLIA[pos.l][pos.c - 1][v - 1]), ref = refDe(v);
    if (acao === 'ouvir') { pararTudo(); narrandoCap = false; VOZ.narrar([t, falavel(ref)]); }
    if (acao === 'copiar') copiar(`“${t}” (${ref}, ${I18N.nomeBiblia()})`, T('Versículo copiado!'));
    if (acao === 'link') copiar(linkDe(v), 'Link copiado!');
    if (acao === 'compartilhar') {
      if (navigator.share) navigator.share({ title: ref, text: `“${t}” (${ref})`, url: linkDe(v) }).catch(() => {});
      else window.open('https://wa.me/?text=' + encodeURIComponent(`“${t}” (${ref})\n${linkDe(v)}`), '_blank', 'noopener');
    }
  }

  let narrandoCap = false;
  /* onde a leitura parou: ao apertar de novo, continua do mesmo versículo (fica guardado mesmo fechando o site) */
  let pausa = guarda.ler('pausa-cap', null);
  const pausaAqui = () => pausa && pausa.l === pos.l && pausa.c === pos.c && pausa.v > 1 ? pausa.v : 0;
  function rotuloOuvir() {
    const b = pag.querySelector('[data-ouvircap]');
    if (!b || narrandoCap) return;
    const v = pausaAqui();
    b.querySelector('span').textContent = v ? T('Continuar do versículo {v}', { v: v }) : T('Ouvir capítulo');
    b.dataset.rotulo = b.querySelector('span').textContent;
    pag.querySelectorAll('.verso.parou').forEach((e) => e.classList.remove('parou'));
    const el = v && pag.querySelector('#v-' + v);
    if (el) el.classList.add('parou');
  }
  function ouvirCap(botao) {
    if (narrandoCap) {
      const lendo = +pag.dataset.lendo || 0;
      pararTudo(); narrandoCap = false; pag.dataset.lendo = 0;
      pausa = lendo > 0 ? { l: pos.l, c: pos.c, v: lendo } : pausa;
      guarda.por('pausa-cap', pausa);
      rotuloOuvir();
      return;
    }
    pararTudo();
    const vs = (BIBLIA[pos.l][pos.c - 1] || []).map(versoTexto);
    const ini = Math.max(0, (pausaAqui() || 1) - 1);
    narrandoCap = true;
    pag.querySelectorAll('.verso.parou').forEach((e) => e.classList.remove('parou'));
    botao.classList.add('ouvindo'); botao.querySelector('span').textContent = T('Parar');
    VOZ.narrar([LIVROS[pos.l][0] + T(', capítulo ') + pos.c + (ini ? T(', a partir do versículo ') + (ini + 1) : '') + '.'].concat(vs.slice(ini)), {
      frase: (n, k) => {
        if (k === 0) return;
        const vk = k + ini;
        pag.dataset.lendo = vk;
        pag.querySelectorAll('#corpo-cap .lendo').forEach((e) => e.classList.remove('lendo'));
        const v = pag.querySelector('#v-' + vk);
        if (v) {
          v.classList.add('lendo');
          const c = $('#corpo-cap');
          if (c && getComputedStyle(c).overflowY === 'auto') { const r = v.getBoundingClientRect(), rc = c.getBoundingClientRect(); if (r.top < rc.top || r.bottom > rc.bottom) c.scrollTo({ top: c.scrollTop + r.top - rc.top - 20, behavior: 'smooth' }); }
          else v.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      },
      fim: () => {
        narrandoCap = false; pag.dataset.lendo = 0; limparMarcas();
        if (pausaAqui()) { pausa = null; guarda.por('pausa-cap', null); }
        rotuloOuvir();
      }
    });
  }
  sel.addEventListener('change', () => abrirCap(+sel.value, 1, 0, 0, false));
  caps.addEventListener('click', (e) => { const b = e.target.closest('[data-cap]'); if (b) abrirCap(pos.l, +b.dataset.cap, 0, 0, true); });
  pag.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ir]');
    if (b) { const [l, c] = b.dataset.ir.split(',').map(Number); abrirCap(l, c, 0, 0, true, !!b.dataset.fim); return; }
    const pb = e.target.closest('[data-pag]');
    if (pb) { irPagina(+pb.dataset.pag, true); return; }
    const vb = e.target.closest('[data-verso]');
    if (vb) { const k = +vb.dataset.verso; selV = selV === k ? 0 : k; desenharPagina(); const nb = pag.querySelector(`[data-verso="${k}"]`); if (nb) nb.focus(); return; }
    const va = e.target.closest('[data-vacao]');
    if (va) { acaoVerso(va.dataset.vacao, selV); return; }
    const md = e.target.closest('[data-modo]');
    if (md) {
      const n = (BIBLIA[pos.l][pos.c - 1] || []).length, primeiro = modo === 'versos' ? pg * POR_PAG + 1 : 1;
      modo = md.dataset.modo; guarda.por('leitor-modo', modo);
      pag.querySelectorAll('[data-modo]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.modo === modo));
      pg = pagDe(primeiro, n); selV = 0; desenharPagina(); return;
    }
    const fo = e.target.closest('[data-fonte]');
    if (fo) { fonte = Math.max(15, Math.min(30, fonte + 2 * fo.dataset.fonte)); guarda.por('leitor-fonte', fonte); pag.querySelectorAll('.versos, .texto-b').forEach((x) => { x.style.fontSize = fonte + 'px'; }); return; }
    const bx = e.target.closest('[data-baixar]');
    if (bx) { baixarTexto(bx.dataset.baixar === 'livro'); bx.closest('details').open = false; return; }
    const oc = e.target.closest('[data-ouvircap]');
    if (oc) { ouvirCap(oc); return; }
    const r = e.target.closest('[data-vai]');
    if (r) { const [l, c, v] = r.dataset.vai.split(',').map(Number); abrirCap(l, c, v, v, true); }
  });
  document.addEventListener('click', (e) => { const m = pag.querySelector('.baixar-menu[open]'); if (m && !m.contains(e.target)) m.open = false; });
  /* setas do teclado mudam de página (quando não está digitando) */
  pag.addEventListener('keydown', (e) => {
    if (modo !== 'versos' || e.altKey || e.ctrlKey || e.metaKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); irPagina(pg + 1, true); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); irPagina(pg - 1, true); }
  });
  /* baixa o capítulo ou o livro inteiro num arquivo de texto, com a fonte e o aviso de uso livre */
  function baixarTexto(livroTodo) {
    const limpa = (x) => String(x).replace(/^\[\([^)]*\)\s*\]\s*:\s*/, '').replace(/\[\s*([^\]]*?)\s*\]/g, '$1');
    const nome = LIVROS[pos.l][0], caps = livroTodo ? Array.from({ length: LIVROS[pos.l][2] }, (_, i) => i + 1) : [pos.c];
    const linhas = [livroTodo ? nome : nome + ' ' + pos.c, ''];
    caps.forEach((c) => {
      if (livroTodo) linhas.push('', 'Capítulo ' + c, '');
      (BIBLIA[pos.l][c - 1] || []).forEach((t, i) => linhas.push((i + 1) + ' ' + limpa(t)));
    });
    linhas.push('', '—', ...(I18N.lingua() === 'pt' || !I18N.temBiblia() ? ['Texto: Bíblia Livre, edição de 2018. Copyright © 2018 Diego Santos, Mario Sérgio e Marco Teles.', 'Licença Creative Commons Atribuição 3.0 Brasil (CC BY 3.0 BR): https://creativecommons.org/licenses/by/3.0/br/'] : [I18N.nomeBiblia() + ' — ' + T('domínio público')]), 'Baixado de A Bíblia em Desenhos: https://abibliaemdesenhos.com.br/');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([linhas.join('\r\n')], { type: 'text/plain;charset=utf-8' }));
    a.download = (livroTodo ? nome : nome + ' ' + pos.c) + '.txt';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  function abrirRef(txt) {
    const r = lerRef(txt);
    if (!r) return false;
    if (dlg.open) dlg.close();
    abrirCap(r.l, r.c, r.v, r.v2, true);
    return true;
  }

  /* ---------- Bíblia: busca ---------- */
  let indice = null;
  function construirIndice() {
    indice = [];
    BIBLIA.forEach((lv, l) => lv.forEach((cp, c) => cp.forEach((t, v) => indice.push([l, c + 1, v + 1, t, norm(t)]))));
    return indice;
  }
  function buscar(q) {
    q = q.trim();
    if (!q) return;
    if (abrirRef(q)) return;
    const PEQ = new Set(['a', 'o', 'e', 'as', 'os', 'ao', 'aos', 'de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na', 'nos', 'nas', 'um', 'uma', 'que', 'se', 'por', 'para', 'com']);
    const frase = norm(q).replace(/\s+/g, ' ');
    let termos = [frase];
    if (frase.includes(' ')) {
      if (!pronta() || !(indice || construirIndice()).some((it) => it[4].includes(frase))) {
        termos = frase.split(' ').filter((t) => t.length > 1 && !PEQ.has(t));
      }
    }
    if (!termos.length) termos = [frase];
    const casa = (s) => termos.every((t) => s.includes(t));
    const hl = (txt) => {
      const n = norm(txt), marcas = [];
      termos.forEach((t) => { let i = n.indexOf(t); while (i >= 0) { marcas.push([i, i + t.length]); i = n.indexOf(t, i + t.length); } });
      marcas.sort((a, b) => a[0] - b[0]);
      let out = '', ult = 0;
      marcas.forEach(([a, b]) => { if (a < ult) return; out += esc(txt.slice(ult, a)) + '<mark>' + esc(txt.slice(a, b)) + '</mark>'; ult = b; });
      return out + esc(txt.slice(ult));
    };
    const naHistoria = CENAS.map((c, i) => [c, i]).filter(([c]) => casa(norm(c.t + ' ' + c.x + ' ' + c.v))).slice(0, 6);
    let html = `<div class="pag-topo"><h3>${T('Resultados para “{q}”', { q: esc(q) })}</h3><button class="btn clara mini" type="button" data-ir="${pos.l},${pos.c}">${T('Voltar à leitura')}</button></div><div class="corpo-cap busca-res">`;
    if (naHistoria.length) {
      html += `<div class="res-grupo">${T('Nas histórias desenhadas')}</div><div class="resultados">` +
        naHistoria.map(([c, i]) => `<button class="res" type="button" data-abrir="${i}"><b>${esc(c.t)}</b> · ${esc(c.r)}</button>`).join('') + '</div>';
    }
    /* busca no site todo: seções, atividades, livros e louvores */
    const SITE = [
      ['#historia', 'A história da Bíblia', 'historia desenhos cenas criacao jesus linha do tempo'],
      ['#vinda-e-volta', 'A vinda e a volta de Jesus', 'profecias natal cruz volta segunda vinda'],
      ['#ler-a-biblia', 'Ler a Bíblia', 'leitor capitulo versiculo ler ouvir baixar'],
      ['#livros', 'Os 66 livros', 'livros antigo novo testamento'],
      ['#criancas', 'Para crianças', 'criancas infantil pequenos desenhos musicas'],
      ['#louvores', 'Louvores', 'musicas louvor gospel hinos cancoes player'],
      ['#deus-te-ama', 'Deus te ama', 'salvacao oracao evangelho amor de deus'],
      ['#versiculo-do-dia', 'Versículo do dia', 'versiculo diario widget hoje instalar app'],
      ['atividades#quiz', 'Quiz', 'atividades perguntas jogo'],
      ['atividades#quem', 'Quem sou eu?', 'atividades personagens adivinhar jogo'],
      ['atividades#versiculo', 'Complete o versículo', 'atividades memorizar jogo'],
      ['atividades#livros', 'Livros da Bíblia', 'atividades ordem dos livros jogo'],
      ['atividades#baloes', 'Salve os balões', 'atividades jogo baloes'],
      ['atividades#vf', 'Verdadeiro ou falso', 'atividades jogo'],
      ['atividades#pares', 'Ligue os pares', 'atividades jogo pares'],
      ['atividades#quebra', 'Quebra-cabeça', 'atividades jogo quebra cabeca'],
      ['atividades#cruzadinha', 'Cruzadinha', 'atividades palavras cruzadas jogo'],
      ['atividades#memoria', 'Memória', 'atividades jogo da memoria'],
      ['atividades#caca', 'Caça-palavras', 'atividades caca palavras jogo'],
      ['atividades#ordem', 'Ordem da história', 'atividades sequencia jogo'],
      ['atividades#colorir', 'Colorir', 'atividades pintar desenhos colorir'],
      ['atividades#montar', 'Monte o versículo', 'atividades ordem palavras versiculo jogo'],
      ['atividades#labirinto', 'Labirinto', 'atividades labirinto ovelha jogo'],
      ['atividades#relampago', 'Desafio relâmpago', 'atividades relogio rapido verdadeiro falso jogo'],
      ['atividades#leituras', 'Leituras', 'atividades plano de leitura biblica'],
      ['creditos', 'Créditos', 'creditos direitos autores licenca fontes']
    ];
    const noSite = SITE.filter(([, t, k]) => casa(norm(T(t) + ' ' + t + ' ' + k))).slice(0, 8);
    if (noSite.length) {
      html += `<div class="res-grupo">${T('No site')}</div><div class="resultados">` +
        noSite.map(([h, t]) => `<a class="res" href="${h}"><b>${esc(T(t))}</b></a>`).join('') + '</div>';
    }
    const nosLivros = LIVROS.map((l, i) => [l, i]).filter(([l]) => casa(norm(l[0] + ' ' + (l[5] || '')))).slice(0, 6);
    if (nosLivros.length) {
      html += `<div class="res-grupo">${T('Livros da Bíblia')}</div><div class="resultados">` +
        nosLivros.map(([l, i]) => `<button class="res" type="button" data-vai="${i},1,0"><b>${esc(l[0])}</b> · ${esc(l[4] || '')}</button>`).join('') + '</div>';
    }
    const vistosL = new Set();
    const nosLouvores = (window.GOSPEL || []).map((m) => [m, 'gospel'])
      .filter(([m]) => !vistosL.has(m[0]) && casa(norm(m[1] + ' ' + m[2])) && vistosL.add(m[0])).slice(0, 8);
    if (nosLouvores.length) {
      html += `<div class="res-grupo">${T('Nos louvores')}</div><div class="resultados">` +
        nosLouvores.map(([m, l]) => `<button class="res" type="button" data-louvor="${esc(m[0])}" data-lista="${l}" data-nome="${esc(m[1])}"><b>${esc(m[1])}</b> · © ${esc(m[2])}</button>`).join('') + '</div>';
    }
    if (!pronta()) { pag.innerHTML = html + `<p>${T('A Bíblia ainda está carregando. Tente de novo em um instante.')}</p></div>`; return; }
    if (!indice) construirIndice();
    const achados = [];
    let n = 0;
    for (const it of indice) { if (casa(it[4])) { n++; if (achados.length < 150) achados.push(it); } }
    html += `<div class="res-grupo">${T(n === 1 ? 'Na Bíblia: {n} versículo' : 'Na Bíblia: {n} versículos', { n: n.toLocaleString(I18N.html()) })}${n > 150 ? ' ' + T('(mostrando os 150 primeiros)') : ''}</div>`;
    html += n ? '<div class="resultados">' + achados.map(([l, c, v, t]) => `<button class="res" type="button" data-vai="${l},${c},${v}"><b>${esc(LIVROS[l][0])} ${c}:${v}</b> ${hl(t)}</button>`).join('') + '</div>'
      : `<p>${T('Nenhum versículo encontrado. Tente outra palavra, ou uma referência como João 3:16.')}</p>`;
    pag.innerHTML = html + '</div>';
    pag.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  $('#form-busca').addEventListener('submit', (e) => { e.preventDefault(); buscar($('#busca').value); });
  /* resultado de louvor: vai até o player, filtra a lista e toca a música */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-louvor]');
    if (!b) return;
    const sec = $('#louvores');
    sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const aba = sec.querySelector('[data-modo="' + b.dataset.lista + '"][aria-pressed="false"]');
    if (aba) aba.click();
    const tm = $('#pl-tema');
    if (tm && tm.value) { tm.value = ''; tm.dispatchEvent(new Event('change')); }
    const f = $('#pl-filtro');
    if (f) { f.value = b.dataset.nome; f.dispatchEvent(new Event('input', { bubbles: true })); }
    setTimeout(() => { const it = sec.querySelector('#lista-louvores .faixa[data-id="' + b.dataset.louvor + '"]'); if (it) it.click(); }, 400);
  });
  /* busca pelo botão do topo */
  window.buscarBiblia = (txt) => { $('#busca').value = txt; buscar(txt); if (!lerRef(txt)) $('#ler-a-biblia').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  /* exemplos na língua da pessoa: o que está escrito no botão é o que ele procura */
  const EXEMPLOS = (window.TRAD && window.I18N && TRAD[I18N.lingua()] || {}).exemplosBusca || ['João 3:16', 'Salmos 23', 'Romanos 8:28', '1 Coríntios 13', 'Isaías 53', 'amor', 'esperança', 'não temas'];
  $('#sugestoes').innerHTML = EXEMPLOS.map((s) => `<button class="chip" type="button" data-busca="${esc(s)}">${esc(s)}</button>`).join('');
  $('#sugestoes').addEventListener('click', (e) => { const b = e.target.closest('[data-busca]'); if (b) { $('#busca').value = b.dataset.busca; buscar(b.dataset.busca); } });

  /* ---------- cliques que valem para a página toda ---------- */
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-ouvir]');
    if (o) {
      const i = +o.dataset.ouvir;
      if (narrando === i && !noDialogo) pararTudo(); else { noDialogo = false; ouvirCena(i, o.closest('.cena-bloco'), o); }
      return;
    }
    const a = e.target.closest('[data-abrir]');
    if (a) { pararTudo(); abrirLivro(+a.dataset.abrir); return; }
    const r = e.target.closest('[data-ref]');
    if (r) abrirRef(r.dataset.ref);
  });

  /* ---------- vinda e volta ---------- */
  const achar = (t) => CENAS.find((c) => (c.tPt || c.t) === t);
  $('#arte-vinda').innerHTML = d.cena(achar('Nasce Jesus').s, 'Jesus nasce na manjedoura sob a estrela');
  $('#arte-volta').innerHTML = d.cena(achar('Jesus vai voltar').s, 'Jesus volta nas nuvens com os anjos');
  const PROF = [
    ['Miqueias 5:2', 'Nasceria em Belém', 'Mateus 2:1'],
    ['Isaías 7:14', 'Nasceria de uma virgem', 'Mateus 1:23'],
    ['Isaías 40:3', 'Um mensageiro prepararia o caminho', 'Mateus 3:3'],
    ['Zacarias 9:9', 'Entraria em Jerusalém num jumentinho', 'Mateus 21:5'],
    ['Salmos 41:9', 'Seria traído por um amigo', 'João 13:18'],
    ['Zacarias 11:12', 'Vendido por trinta moedas de prata', 'Mateus 26:15'],
    ['Salmos 22:18', 'Lançariam sorte sobre as suas roupas', 'João 19:24'],
    ['Isaías 53:5', 'Ferido pelos nossos pecados', '1 Pedro 2:24'],
    ['Salmos 16:10', 'Não ficaria no túmulo', 'Atos 2:31']
  ];
  $('#profecias').innerHTML = PROF.map((p) => `<div class="linha"><div><button type="button" data-ref="${p[0]}">${p[0]}</button><small>${p[1]}</small></div><span class="seta" aria-label="cumprido em">→</span><div><button type="button" data-ref="${p[2]}">${p[2]}</button><small>Cumprido</small></div></div>`).join('');
  const PROM = [
    ['João 14:3', 'Ele prometeu voltar para nos buscar e nos levar para estar com ele.'],
    ['Atos 1:11', 'Voltará do mesmo modo que os discípulos o viram subir ao céu.'],
    ['Mateus 24:14', 'Antes do fim, o evangelho será pregado a todas as nações.'],
    ['Mateus 24:36', 'Ninguém sabe o dia nem a hora, por isso devemos estar sempre prontos.'],
    ['Mateus 24:30', 'Todos o verão vindo sobre as nuvens, com poder e grande glória.'],
    ['1 Tessalonicenses 4:16-17', 'Ao som da trombeta, os mortos em Cristo ressuscitarão, e os vivos serão arrebatados para encontrá-lo.'],
    ['Apocalipse 21:4', 'Não haverá mais morte, nem choro, nem dor.'],
    ['Apocalipse 22:20', 'As últimas palavras de Jesus na Bíblia: certamente venho em breve.']
  ];
  $('#promessas').innerHTML = PROM.map((p, i) => `<div class="promessa"><span class="ic">${i + 1}</span><p>${esc(p[1])} <button type="button" data-ref="${p[0]}">${p[0]}</button></p></div>`).join('');

  /* ---------- os 66 livros ---------- */
  let filtro = 'todos';
  function desenharLivros() {
    const html = Object.keys(GRUPOS).filter((g) => filtro === 'todos' || GRUPOS[g].t === filtro).map((g) => {
      const G = GRUPOS[g];
      const ls = LIVROS.map((l, i) => [l, i]).filter(([l]) => l[3] === g);
      return `<div class="grupo-livros"><h3 style="--c:${G.cor}"><i></i>${esc(G.n)} <span class="pequeno">${ls.length} ${ls.length === 1 ? 'livro' : 'livros'}</span></h3><div class="livros">` +
        ls.map(([l, i]) => `<button class="livro" type="button" data-ref="${esc(l[0])} 1" style="--c:${G.cor}"><span class="lombada">${esc(l[1])}</span><div><b>${esc(l[0])}</b><small>${l[2]} ${l[2] === 1 ? 'capítulo' : 'capítulos'}</small><span>${esc(l[4])}</span></div></button>`).join('') + '</div></div>';
    }).join('');
    $('#lista-livros').innerHTML = html;
  }
  $('#filtros').addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]');
    if (!b) return;
    filtro = b.dataset.f;
    document.querySelectorAll('#filtros .chip').forEach((c) => c.setAttribute('aria-pressed', c === b));
    desenharLivros();
  });
  desenharLivros();

  /* ---------- louvores: peças compartilhadas pelos dois players ---------- */
  const PLAY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4 L20 12 L7 20Z" fill="#fff" stroke="#22303c" stroke-width="2" stroke-linejoin="round"/></svg>';
  const canal = (c) => String(c || '').replace(/ - Topic$/, ' (oficial)');
  const PULA = new Set((window.PULAR || []).map((x) => x[0]));
  const info = {}; /* id -> {t, a} vindo do oEmbed do YouTube */
  const GOSPEL = window.GOSPEL || [];
  /* listas tocadas vídeo a vídeo pelo site (as playlists infantis tocam direto do YouTube) */
  /* uma lista só (a antiga Seleção foi unida a ela) */
  const LISTAS = { gospel: GOSPEL };
  GOSPEL.forEach((m) => { info[m[0]] = { t: m[1], a: m[3], art: m[2] }; });
  /* temas: separados pelas palavras do título (e, no pagode e samba, pelo artista) */
  const TEMAS = [
    ['adoracao', 'Adoração', /\b(adora|louv|santo|digno|aleluia|gloria|exalt|hosana|grandioso|majestade|aclam|bendit|rei\b|reina|tu es\b|soberano|altissimo|magnific|quao grande|so tu|teu nome|o nome|presenca|face)/],
    ['espirito', 'Espírito Santo', /\b(espirito|fogo|aviva|chama|uncao|derrama|azeite|inflama|abrasa|pentecost|chuva|chover|enche|sopra|vento|rio\b|aguas|mover|atos 2|brasa)/],
    ['cruz', 'Jesus e a cruz', /\b(cruz|sangue|cordeiro|calvario|jesus|salva|graca|perdao|ressurr|ressusc|tetelestai|cristo|yeshua|galileu|getsemani|nazare|carpinteiro|vida aos)/],
    ['fe', 'Fé e confiança', /\b(fe\b|confi|promessa|milagre|impossivel|crer\b|creio|prove|jireh|fiel|fidelidade|deus vai|detalhe|plano|processo|espera|sonho|realiza|tempo de deus|nao para|ele cumpr|escritor)/],
    ['consolo', 'Consolo e cura', /\b(chor|lagrima|dor\b|dores|deserto|prova\b|calma|calmaria|aquieta|alivio|paz\b|descans|socorro|cura|sara\b|vai passar|sustent|abraco|colo\b|consol|desist|levanta|tranquil|respira|ferida|quebrant|cuida de mim|cuidando|nao estou so|vai ficar tudo bem|esta tudo bem)/],
    ['vitoria', 'Vitória e força', /\b(vitori|venc|guerra|batalha|forca|forte|leao|conquist|poder|livramento|ousad|gigante|muralha|resist|campeao|trofeu|guerreiro|marcha)/],
    ['gratidao', 'Gratidão e alegria', /\b(obrigad|agrade|gratid|alegr|feliz|celebr|danca|festa|sorri|bondade|e bom\b|deus e bom|canta)/],
    ['historias', 'Histórias da Bíblia', /\b(daniel|jose\b|jaco|davi\b|moises|farao|joquebede|jonas|sansao|golias|rute|ester\b|elias|eliseu|lazaro|samaritano|prodigo|saulo|abraao|noe\b|isaque|jerico|jo\b|zaqueu|bartimeu|naama|dracma|gideao|josue|salomao|ezequiel|ossos|sepulcro|mar vermelho|egito|canaa|betel|rebeca|maria\b|marta|jairo|samaria|ana\b|ninive|babel|jerusalem|sadraque|fornalha|cova dos)/],
    ['ceu', 'A volta de Jesus e o céu', /\b(maranata|volta\b|voltara|ceu\b|eternidade|trombeta|arrebat|noivo|morar|nova jerusalem|ele vem|vinda|grande dia|o dia|coroa|mansao|nuvem)/],
    ['amor', 'Amor e família', /\b(amor|ama\b|amar\b|amo\b|te amo|familia|casa\b|lar\b|mae\b|filho|filha|amigo|amiga|amizade|irmao|coracao|abraca)/],
    ['samba', 'Pagode e samba', /pagode|samba|marcados|pagodah|restaura|waguinho|elias mello|thiago e jessica|100 preconceito|chega mais pra cristo|\bbelo\b|ferrugem|dilsinho|xanddy|ivanzinho|dupla honra|daniel luz/]
  ];
  const temasCache = {};
  const temasDe = (m) => temasCache[m[0]] || (temasCache[m[0]] = TEMAS.filter(([k, , re]) =>
    k === 'samba' ? re.test(tira(m[2] + ' ' + m[3]).toLowerCase()) || /pagode|samba/i.test(m[1]) : re.test(tira(m[1]).toLowerCase())).map((x) => x[0]));
  /* "Salvar playlist no YT Music": o YouTube monta uma lista com até 50 vídeos; salva na conta,
     ela aparece também na biblioteca do YT Music */
  const YTM = 'https://www.youtube.com/watch_videos?video_ids=';
  function buscarInfo(id) {
    if (info[id]) return Promise.resolve(info[id]);
    return fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + id))
      .then((r) => r.ok ? r.json() : Promise.reject(r.status))
      .then((j) => (info[id] = { t: j.title, a: j.author_name }))
      .catch(() => (info[id] = { t: 'Vídeo indisponível', a: '', off: true }));
  }
  const REPO = 'https://github.com/The-Marquin/a-biblia-em-desenhos';
  function linkAviso(id, titulo) {
    const corpo = `**Vídeo:** ${titulo}\nhttps://www.youtube.com/watch?v=${id}\n\n**O que aconteceu?**\n- [ ] Não é um conteúdo cristão\n- [ ] Não é adequado para crianças\n- [ ] Não toca ou está com problema\n- [ ] Sou dono dos direitos e quero que seja retirado\n- [ ] Outro motivo\n\n**Conte mais (opcional):**\n`;
    return REPO + '/issues/new?labels=louvor&title=' + encodeURIComponent('Aviso sobre o vídeo: ' + titulo) + '&body=' + encodeURIComponent(corpo);
  }
  let apiPedida = false;
  const filaApi = [];
  const rodarFila = () => { while (filaApi.length) filaApi.shift()(); };
  function carregarApi() {
    if (apiPedida) return;
    apiPedida = true;
    window.onYouTubeIframeAPIReady = rodarFila;
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => { apiPedida = 'falhou'; rodarFila(); };
    document.head.appendChild(s);
  }
  if (location.protocol === 'file:') document.querySelectorAll('.aviso-arquivo').forEach((a) => { a.hidden = false; });
  /* o vídeo fica travado: sem controles do YouTube, sem tela cheia, sem links; só a imagem */
  const VARS = { autoplay: 1, controls: 0, disablekb: 1, fs: 0, rel: 0, iv_load_policy: 3, modestbranding: 1, playsinline: 1, cc_load_policy: 0 };
  const mmss = (t) => { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
  const PLAYERS = [];

  /* monta um player completo dentro de uma seção. pre = prefixo dos ids ('' ou 'k-') */
  function montarPlayer(pre, cfg) {
    const q = (id) => document.getElementById(pre + id);
    const raiz = q('player-raiz');
    const tela = q('tela'), lista = q('lista-louvores'), escudo = q('escudo'), caixaPlayer = q('player');
    let modo = cfg.inicial, faixa = -1, player = null, pronto = false, tocando = false, falhas = 0, pendente = null;
    const local = () => !!LISTAS[modo];
    const temaSel = q('pl-tema');
    let tema = '', filtrada = null;
    const fonte = () => {
      const L = LISTAS[modo] || GOSPEL;
      if (!tema || !local()) return L;
      if (!filtrada || filtrada.k !== modo + tema) filtrada = { k: modo + tema, l: L.filter((m) => temasDe(m).includes(tema)) };
      return filtrada.l;
    };
    let ordem = [], idsLista = [], idAtual = '', listaNoPlayer = '';
    let plSub = cfg.subs ? guarda.ler(cfg.chaveSub, cfg.subs[0][0]) : null;
    if (cfg.subs && !cfg.subs.some((x) => x[0] === plSub)) plSub = cfg.subs[0][0];
    let plId = plSub;
    let aleatorio = guarda.ler('aleatorio', false), repetir = guarda.ler('repetir', false), volume = guarda.ler('volume', 80), mudo = false;
    let legenda = guarda.ler('legenda', false), tamLeg = guarda.ler('legenda-tam', 1), legAplicada = '';
    /* durante uma leitura em voz alta, o louvor fica mais baixo */
    let abaixado = false, agoraInfo = null;
    const volEfetivo = () => abaixado ? Math.round(volume * .3) : volume;
    const eu = {
      pausar: () => { if (player && pronto && player.getPlayerState() === 1) player.pauseVideo(); },
      /* usados pela barrinha que aparece quando a pessoa vai para outra página */
      ativo: () => !!player, tocando: () => tocando, titulo: () => agoraInfo || { t: q('agora').textContent.trim(), a: '' }, raiz: () => raiz,
      alternar: () => alternar(), proxima: () => proxima(1), anterior: () => proxima(-1),
      abaixar: (sim) => { if (sim === abaixado) return; abaixado = sim; if (player && pronto) player.setVolume(volEfetivo()); },
      /* usados pelo painel da playlist que abre pela barrinha */
      faixas: () => local()
        ? fonte().map((m, i) => ({ i, id: m[0], t: m[1], a: m[2] }))
        : idsLista.map((id, i) => ({ i, id, t: (info[id] && info[id].t) || '...', a: (info[id] && info[id].a) ? canal(info[id].a) : '' })).filter((x) => !PULA.has(x.id)),
      atual: () => idAtual,
      nomeLista: () => local() ? (q('pl-tema') && q('pl-tema').value ? q('pl-tema').selectedOptions[0].text.replace(/\s*\([\d.,\s]+\)$/, '') : raiz.querySelector('[data-modo][aria-pressed="true"]')?.textContent || T('Playlist')) : (raiz.querySelector('[data-sub][aria-pressed="true"]')?.textContent || T('Playlist')),
      escolher: (i) => local() ? tocar(i) : tocarLista(i)
    };
    PLAYERS.push(eu);

    const itemHtml = (i, id, nome, art, dir) => `<button class="faixa" type="button" role="listitem" data-faixa="${i}" data-id="${id}" aria-current="false" data-busca="${esc(tira(nome + ' ' + art).toLowerCase())}">
      <span class="nr">${String(i + 1).padStart(2, '0')}</span><span class="play">${PLAY_SVG}</span>
      <span class="nm"><b>${esc(nome)}</b><small>${esc(art)}</small><small class="dir">${esc(dir)}</small></span><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span></button>`;
    const olhoLista = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      olhoLista.unobserve(e.target);
      const b = e.target;
      buscarInfo(b.dataset.id).then((x) => {
        b.querySelector('b').textContent = x.t;
        b.querySelector('small').textContent = x.a ? 'canal ' + canal(x.a) : '';
        b.querySelector('.dir').textContent = x.a ? '© ' + (cfg.direitosCurto || 'artista, compositores e gravadora') : '';
        b.dataset.busca = tira(x.t + ' ' + x.a).toLowerCase();
        b.classList.toggle('fora', !!x.off);
      });
    }), { root: lista, rootMargin: '200px' }) : null;

    function montarTemas() {
      if (!temaSel) return;
      q('pl-extra').hidden = !local();
      if (!local()) return;
      const L = LISTAS[modo], n = {};
      L.forEach((m) => temasDe(m).forEach((k) => { n[k] = (n[k] || 0) + 1; }));
      temaSel.innerHTML = `<option value="">${esc(T('Todos os temas'))} (${L.length.toLocaleString(I18N.html())})</option>` +
        TEMAS.filter(([k]) => n[k]).map(([k, nome]) => `<option value="${k}"${k === tema ? ' selected' : ''}>${esc(T(nome))} (${n[k]})</option>`).join('');
      if (tema && !n[tema]) { tema = ''; temaSel.value = ''; }
      q('ytm-partes').hidden = true;
    }
    /* nome da lista no YouTube: "Playlist da Bíblia em Desenhos · tema (parte n)" */
    function abrirYtm(ids, parte) {
      const t = tema && temaSel ? temaSel.selectedOptions[0].text.replace(/\s*\([\d.,\s]+\)$/, '') : '';
      const nome = T('Playlist da Bíblia em Desenhos') + (t ? ' · ' + t : '') + (parte ? ' (' + T('parte {n}', { n: parte }) + ')' : '');
      window.open(YTM + ids.join(',') + '&title=' + encodeURIComponent(nome), '_blank', 'noopener');
    }
    function montarLista() {
      q('pl-filtro').value = ''; q('pl-vazio').hidden = true;
      montarTemas();
      if (local()) {
        const L = fonte();
        q('pl-conta').textContent = T('{n} louvores', { n: L.length.toLocaleString(I18N.html()) });
        lista.innerHTML = L.map((m, i) => itemHtml(i, m[0], m[1], m[2], '© ' + m[2] + (m[3] ? ' · canal ' + canal(m[3]) : ''))).join('');
      } else if (!idsLista.length) {
        q('pl-conta').textContent = '';
        lista.innerHTML = listaNoPlayer === plId
          ? '<p class="pl-vazio">Carregando a playlist do YouTube...</p>'
          : '<p class="pl-vazio">Toque em "Tocar a playlist" para começar.</p>';
      } else {
        q('pl-conta').textContent = idsLista.length + ' vídeos';
        lista.innerHTML = idsLista.map((id, i) => PULA.has(id) ? '' : itemHtml(i, id, 'Carregando...', '', '')).join('');
        if (olhoLista) lista.querySelectorAll('.faixa').forEach((b) => olhoLista.observe(b));
      }
      marcarAtual();
    }
    function marcarAtual() {
      let atual = null;
      lista.querySelectorAll('.faixa').forEach((f) => { const ok = f.dataset.id === idAtual; f.setAttribute('aria-current', ok); if (ok) atual = f; });
      if (atual) lista.scrollTo({ top: atual.offsetTop - lista.clientHeight / 2 + atual.offsetHeight / 2, behavior: 'smooth' });
    }
    const embaralha = () => { ordem = fonte().map((_, i) => i); if (aleatorio) for (let i = ordem.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ordem[i], ordem[j]] = [ordem[j], ordem[i]]; } };
    embaralha();
    const marcaBotoes = () => {
      q('aleatorio').setAttribute('aria-pressed', aleatorio);
      q('repetir').setAttribute('aria-pressed', repetir);
      q('volume').value = mudo ? 0 : volume;
      q('volume').style.setProperty('--p', (mudo ? 0 : volume) + '%');
      q('mudo').classList.toggle('sem-som', mudo || volume === 0);
      caixaPlayer.classList.toggle('tocando', tocando);
      q('pp').setAttribute('aria-label', tocando ? 'Pausar' : 'Tocar');
      raiz.querySelectorAll('[data-modo]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.modo === modo));
      q('cc').setAttribute('aria-pressed', legenda);
      q('leg-tam').hidden = !legenda;
    };
    /* legenda: o YouTube diz se o vídeo tem legenda própria, automática ou nenhuma */
    function aplicarLegenda() {
      if (!player || !pronto) return;
      const vid = (player.getVideoData() || {}).video_id;
      legAplicada = vid;
      if (!legenda) { try { player.unloadModule('captions'); } catch (e) { } q('leg-info').textContent = ''; return; }
      try { player.loadModule('captions'); } catch (e) { }
      q('leg-info').textContent = 'Procurando legenda...';
      setTimeout(() => {
        if (!player || !pronto || legAplicada !== vid || !legenda) return;
        let t = {};
        try { t = player.getOption('captions', 'track') || {}; } catch (e) { }
        if (t.languageCode) {
          try { player.setOption('captions', 'fontSize', tamLeg); } catch (e) { }
          q('leg-info').textContent = t.kind === 'asr' ? 'Legenda automática do YouTube (pode ter alguns erros).' : 'Legenda do próprio vídeo.';
        } else {
          try { player.unloadModule('captions'); } catch (e) { }
          q('leg-info').textContent = 'Este vídeo não tem legenda.';
        }
      }, 1600);
    }
    function mostrarCreditos(id) {
      idAtual = id;
      q('abrir-yt').href = 'https://www.youtube.com/watch?v=' + id;
      q('avisar').href = linkAviso(id, (info[id] && info[id].t) || id);
      q('avisar').hidden = false;
      marcarAtual();
      buscarInfo(id).then((x) => {
        if (idAtual !== id) return;
        q('avisar').href = linkAviso(id, x.t);
        q('capa-titulo').textContent = x.t;
        q('agora').innerHTML = `<b>${esc(x.t)}</b>${x.art ? ' · ' + esc(x.art) : ''}`;
        agoraInfo = { t: x.t, a: x.art || (x.a ? canal(x.a) : '') };
        q('direitos').textContent = x.art
          ? `© Todos os direitos de "${x.t}" pertencem a ${x.art}, compositores e gravadora.${x.a ? ' Vídeo publicado no YouTube pelo canal ' + canal(x.a) + '.' : ''}`
          : `© Todos os direitos deste vídeo pertencem ${cfg.direitos || 'ao artista, aos compositores e à gravadora'}. Vídeo publicado no YouTube pelo canal ${canal(x.a)}.`;
      });
    }
    function comPlayer(acao, inicial) {
      if (player && pronto) return acao(player);
      if (!(window.YT && YT.Player)) {
        if (apiPedida === 'falhou') return falhaApi(inicial);
        filaApi.push(() => comPlayer(acao, inicial));
        return carregarApi();
      }
      pendente = acao;
      if (player) return;
      q('yt-host').innerHTML = `<div id="${pre}yt"></div>`;
      const opcoes = { host: 'https://www.youtube-nocookie.com', playerVars: Object.assign({}, VARS, inicial.vars || {}) };
      if (inicial.video) opcoes.videoId = inicial.video;
      player = new YT.Player(pre + 'yt', Object.assign(opcoes, {
        events: {
          onReady: (e) => {
            pronto = true;
            e.target.setVolume(volEfetivo()); if (mudo) e.target.mute();
            const p = pendente; pendente = null; if (p) p(e.target);
          },
          onError: () => {
            q('agora').innerHTML = 'Este vídeo não pôde tocar aqui. Pulando...';
            if (++falhas < 25) setTimeout(() => proxima(1), 1200);
          },
          onStateChange: (e) => {
            tocando = e.data === 1 || e.data === 3;
            if (e.data === 1) {
              falhas = 0; PLAYERS.forEach((o) => { if (o !== eu) o.pausar(); });
              const v = (player.getVideoData() || {}).video_id;
              if (v && v !== legAplicada) aplicarLegenda();
              if (temaSel) avisoSegundoPlano();
            }
            marcaBotoes();
            if (!local()) {
              const l = player.getPlaylist() || [];
              if (l.length && l.join() !== idsLista.join()) { idsLista = l; montarLista(); }
              const id = (player.getVideoData() || {}).video_id;
              if (id && PULA.has(id)) { player.nextVideo(); return; }
              if (id && id !== idAtual) mostrarCreditos(id);
            }
            if (e.data === 0) {
              if (repetir) { player.seekTo(0); player.playVideo(); }
              else if (local()) proxima(1);
            }
          }
        }
      }));
    }
    function falhaApi(inicial) {
      const qs = Object.entries(Object.assign({}, VARS, inicial.vars || {})).map(([k, v]) => k + '=' + encodeURIComponent(v)).join('&');
      q('yt-host').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${inicial.video || 'videoseries'}?${qs}" title="Vídeo" allow="autoplay; encrypted-media"></iframe>`;
      escudo.hidden = true;
    }
    function abrirTela() { q('capa').hidden = true; escudo.hidden = false; }
    function destruir() { if (player) { try { player.destroy(); } catch (e) { } player = null; pronto = false; } }
    function tocar(i) {
      if (!local()) trocarModo('gospel', true);
      const L = fonte();
      faixa = (i + L.length) % L.length;
      const id = L[faixa][0];
      abrirTela();
      mostrarCreditos(id);
      if (listaNoPlayer) destruir();
      listaNoPlayer = '';
      comPlayer((p) => p.loadVideoById(id), { video: id });
    }
    function tocarLista(i) {
      abrirTela();
      i = i || 0;
      /* mesma playlist: só pula para a faixa */
      if (player && pronto && listaNoPlayer === plId) { player.playVideoAt(i); return; }
      /* outra playlist: o YouTube às vezes toca a lista anterior, então o player é recriado */
      destruir();
      listaNoPlayer = plId;
      montarLista();
      comPlayer((p) => setTimeout(() => p.setShuffle(aleatorio), 1500), { vars: { listType: 'playlist', list: plId, index: i } });
    }
    function proxima(passo) {
      if (!local()) { if (player && pronto) passo > 0 ? player.nextVideo() : player.previousVideo(); else tocarLista(0); return; }
      if (faixa < 0) return tocar(0);
      const k = ordem.indexOf(faixa);
      tocar(ordem[(k + passo + ordem.length) % ordem.length]);
    }
    function alternar() {
      if (!player || !pronto) return !local() ? tocarLista(0) : tocar(aleatorio ? ordem[0] : 0);
      if (player.getPlayerState() === 1) player.pauseVideo(); else player.playVideo();
    }
    function trocarModo(m, semLista) {
      if (!LISTAS[m] && plSub !== plId) { plId = plSub; idsLista = []; }
      if (LISTAS[m] && m !== modo) faixa = -1;
      modo = m;
      if (LISTAS[m]) embaralha();
      marcaBotoes();
      if (!semLista) montarLista();
      if (!LISTAS[m] && !idsLista.length) tocarLista(0);
    }
    /* no celular o YouTube pausa com a tela apagada (tocar em segundo plano é do Premium,
       e o site não contorna isso): avisa uma vez por visita e oferece abrir no YT Music */
    function avisoSegundoPlano() {
      if (!matchMedia('(pointer: coarse), (max-width: 700px)').matches) return;
      try { if (localStorage.getItem('bd-aviso-ytm') || sessionStorage.getItem('bd-aviso-ytm')) return; sessionStorage.setItem('bd-aviso-ytm', '1'); } catch (e) { return; }
      const a = document.createElement('div');
      a.className = 'aviso-ytm'; a.setAttribute('role', 'status');
      a.innerHTML = `<p>${esc(T('Para ouvir com a tela apagada, abra a lista no YT Music.'))}</p>` +
        `<button class="btn ytm-btn" type="button" data-a="abrir">${esc(T('Abrir no YT Music'))}</button>` +
        `<button class="aviso-fecha" type="button" data-a="fechar" aria-label="${esc(T('Não mostrar de novo'))}" title="${esc(T('Não mostrar de novo'))}">×</button>`;
      a.addEventListener('click', (e) => {
        const b = e.target.closest('[data-a]'); if (!b) return;
        if (b.dataset.a === 'abrir') {
          const L = fonte(), i = Math.max(0, L.findIndex((m) => m[0] === idAtual));
          abrirYtm(L.slice(i, i + 50).map((m) => m[0]));
        } else { try { localStorage.setItem('bd-aviso-ytm', '1'); } catch (er) {} }
        a.remove();
      });
      document.body.appendChild(a);
      setTimeout(() => a.remove(), 15000);
    }
    if (temaSel) {
      temaSel.addEventListener('change', () => {
        tema = temaSel.value;
        faixa = fonte().findIndex((m) => m[0] === idAtual);
        embaralha(); montarLista();
      });
      /* o YouTube Music recebe até 50 louvores por vez: listas maiores vão em partes */
      q('ytm').addEventListener('click', () => {
        const ids = fonte().map((m) => m[0]), partes = q('ytm-partes');
        if (ids.length <= 50) return abrirYtm(ids);
        if (!partes.hidden) { partes.hidden = true; return; }
        const n = Math.ceil(ids.length / 50);
        partes.innerHTML = `<p>${esc(T('O YouTube monta listas de até 50 louvores. Escolha uma parte (ou um tema acima):'))}</p><div>` +
          Array.from({ length: n }, (_, i) => `<button class="chip" type="button" data-parte="${i}">${i * 50 + 1}–${Math.min(ids.length, i * 50 + 50)}</button>`).join('') + '</div>';
        partes.hidden = false;
      });
      q('ytm-partes').addEventListener('click', (e) => {
        const b = e.target.closest('[data-parte]');
        if (b) abrirYtm(fonte().slice(b.dataset.parte * 50, b.dataset.parte * 50 + 50).map((m) => m[0]), +b.dataset.parte + 1);
      });
    }
    if (cfg.subs) {
      q('pl-sub').innerHTML = cfg.subs.map((x) => `<button class="chip" type="button" data-sub="${x[0]}" aria-pressed="${x[0] === plSub}">${esc(x[1])}</button>`).join('');
      q('pl-sub').addEventListener('click', (e) => {
        const b = e.target.closest('[data-sub]');
        if (!b || b.dataset.sub === plId) return;
        plSub = plId = b.dataset.sub; idsLista = [];
        guarda.por(cfg.chaveSub, plSub);
        q('pl-sub').querySelectorAll('[data-sub]').forEach((x) => x.setAttribute('aria-pressed', x === b));
        tocarLista(0);
      });
    }
    let arrastando = false;
    setInterval(() => {
      if (!player || !pronto || arrastando) return;
      const d = player.getDuration() || 0, t = player.getCurrentTime() || 0;
      q('t-atual').textContent = mmss(t); q('t-total').textContent = mmss(d);
      const b = q('t-barra');
      b.value = d ? Math.round(t / d * 1000) : 0;
      b.style.setProperty('--p', (b.value / 10) + '%');
    }, 500);
    q('t-barra').addEventListener('input', (e) => { arrastando = true; e.target.style.setProperty('--p', (e.target.value / 10) + '%'); });
    q('t-barra').addEventListener('change', (e) => { arrastando = false; if (player && pronto) player.seekTo(player.getDuration() * e.target.value / 1000, true); });
    q('volume').addEventListener('input', (e) => { volume = +e.target.value; mudo = false; guarda.por('volume', volume); if (player && pronto) { player.setVolume(volEfetivo()); player.unMute(); } marcaBotoes(); });
    q('mudo').addEventListener('click', () => { mudo = !mudo; if (player && pronto) mudo ? player.mute() : player.unMute(); marcaBotoes(); });
    q('aleatorio').addEventListener('click', () => { aleatorio = !aleatorio; guarda.por('aleatorio', aleatorio); embaralha(); if (!local() && player && pronto) player.setShuffle(aleatorio); marcaBotoes(); });
    /* tela cheia: a tela inteira (com o bloqueio) vai para tela cheia; no iPhone usa um modo próprio */
    function telaCheia() {
      const doc = document, el = tela;
      const ativo = doc.fullscreenElement || doc.webkitFullscreenElement;
      if (ativo) return (doc.exitFullscreen || doc.webkitExitFullscreen).call(doc);
      if (el.classList.contains('tela-cheia')) { el.classList.remove('tela-cheia'); doc.body.classList.remove('sem-rolar'); return; }
      const pedir = el.requestFullscreen || el.webkitRequestFullscreen;
      const modoProprio = () => { el.classList.add('tela-cheia'); doc.body.classList.add('sem-rolar'); };
      if (!pedir) return modoProprio();
      try { const r = pedir.call(el); if (r && r.catch) r.catch(modoProprio); } catch (e) { modoProprio(); }
    }
    const sair = document.createElement('button');
    sair.type = 'button'; sair.className = 'sair-cheia'; sair.setAttribute('aria-label', 'Sair da tela cheia'); sair.textContent = '✕';
    sair.addEventListener('click', telaCheia);
    tela.appendChild(sair);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && tela.classList.contains('tela-cheia')) telaCheia(); });
    q('cheia').addEventListener('click', telaCheia);
    escudo.addEventListener('dblclick', (e) => { e.preventDefault(); telaCheia(); });
    q('cc').addEventListener('click', () => { legenda = !legenda; guarda.por('legenda', legenda); marcaBotoes(); if (player && pronto) aplicarLegenda(); else q('leg-info').textContent = legenda ? 'A legenda aparece quando o vídeo tiver.' : ''; });
    const mudaTam = (d) => { tamLeg = Math.max(-1, Math.min(3, tamLeg + d)); guarda.por('legenda-tam', tamLeg); try { if (player && pronto) player.setOption('captions', 'fontSize', tamLeg); } catch (e) { } };
    q('leg-menos').addEventListener('click', () => mudaTam(-1));
    q('leg-mais').addEventListener('click', () => mudaTam(1));
    q('repetir').addEventListener('click', () => { repetir = !repetir; guarda.por('repetir', repetir); marcaBotoes(); });
    escudo.addEventListener('click', alternar);
    escudo.addEventListener('contextmenu', (e) => e.preventDefault());
    q('pp').addEventListener('click', alternar);
    lista.addEventListener('click', (e) => {
      const b = e.target.closest('[data-faixa]');
      if (!b) return;
      if (local()) tocar(+b.dataset.faixa); else tocarLista(+b.dataset.faixa);
    });
    q('tocar-primeira').addEventListener('click', () => !local() ? tocarLista(0) : tocar(aleatorio ? ordem[0] : 0));
    q('proxima').addEventListener('click', () => proxima(1));
    q('anterior').addEventListener('click', () => proxima(-1));
    const abas = raiz.querySelector('.pl-abas');
    if (abas) abas.addEventListener('click', (e) => { const b = e.target.closest('[data-modo]'); if (b && b.dataset.modo !== modo) trocarModo(b.dataset.modo); });
    q('pl-filtro').addEventListener('input', (e) => {
      const t = tira(e.target.value).toLowerCase().trim();
      let n = 0;
      lista.querySelectorAll('.faixa').forEach((f) => { const ok = !t || f.dataset.busca.includes(t); f.hidden = !ok; if (ok) n++; });
      q('pl-vazio').hidden = n > 0;
    });
    marcaBotoes();
    montarLista();
  }
  montarPlayer('k-', { inicial: 'infantil', subs: PLAYLISTS_INFANTIS, chaveSub: 'pl-infantil', direitos: 'ao canal oficial, aos autores e à produtora', direitosCurto: 'canal oficial, autores e produtora' });
  montarPlayer('', { inicial: 'gospel' });

  /* ---------- voltar para onde a pessoa estava ----------
     Do devocional (ou do versículo do dia, dos filmes, dos 66 livros) a pessoa toca numa sugestão e a página
     pula para outra parte. Aparece "Voltar ao devocional", e o voltar do navegador/celular também volta. */
  (() => {
    const ORIGENS = { 'devocional': 'Voltar ao devocional', 'versiculo-do-dia': 'Voltar ao versículo do dia', 'filmes': 'Voltar aos filmes', 'ebd': 'Voltar à mini EBD', 'livros': 'Voltar aos 66 livros' };
    let origem = null, botao = null;
    function mostrar() {
      if (!botao) {
        botao = document.createElement('button');
        botao.type = 'button'; botao.className = 'btn mini sol voltar-flutua';
        botao.addEventListener('click', () => { history.state && history.state.volta ? history.back() : voltar(); });
        document.body.appendChild(botao);
      }
      botao.innerHTML = '<span aria-hidden="true">←</span> ' + esc(T(ORIGENS[origem.id]));
      botao.hidden = false;
    }
    function esconder() { origem = null; if (botao) botao.hidden = true; }
    function voltar() {
      if (!origem) return;
      const y = origem.y;
      esconder();
      window.scrollTo({ top: y, behavior: 'instant' });
    }
    document.addEventListener('click', (e) => {
      const el = e.target.closest('[data-ref], [data-louvor], [data-livro], a[href^="#"]');
      if (!el || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const sec = el.closest('section[id]');
      if (!sec || !ORIGENS[sec.id]) return;
      let alvo = '';
      if (el.matches('a[href^="#"]')) {
        alvo = el.getAttribute('href');
        const d = alvo.length > 1 && document.getElementById(decodeURIComponent(alvo.slice(1)));
        if (!d || sec.contains(d)) return;
        e.preventDefault();
        setTimeout(() => d.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      }
      origem = { id: sec.id, y: scrollY };
      history.pushState({ volta: origem }, '', alvo || (location.pathname + location.search));
      mostrar();
    }, true);
    window.addEventListener('popstate', (e) => { if (origem && !(e.state && e.state.volta)) voltar(); });
    /* chegou de novo à parte de onde saiu (rolando a página): o botão some */
    let espera = 0;
    window.addEventListener('scroll', () => {
      if (!origem || espera) return;
      espera = setTimeout(() => {
        espera = 0;
        const s = origem && document.getElementById(origem.id);
        if (s && Math.abs(scrollY - origem.y) < innerHeight * .4) { const r = s.getBoundingClientRect(); if (r.top < innerHeight * .6 && r.bottom > innerHeight * .3) esconder(); }
      }, 300);
    }, { passive: true });
  })();

  /* ---------- trocar de página sem parar o louvor ----------
     Com um louvor (ou a narração) tocando, Atividades e Créditos abrem por cima desta página,
     numa moldura do tamanho da tela. Esta página continua aberta por baixo, e o som não para. */
  const NAV = (() => {
    const aqui = location.pathname.replace(/(index\.html)?$/, '');
    const ehInicio = (u) => u.origin === location.origin && u.pathname.replace(/(index\.html)?$/, '') === aqui;
    const outraPagina = (u) => u.origin === location.origin && !ehInicio(u) && /\/(atividades|creditos|professores)(\.html)?$/.test(u.pathname);
    const ativo = () => PLAYERS.find((p) => p.ativo && p.tocando()) || PLAYERS.find((p) => p.ativo && p.ativo());
    const precisa = () => !!ativo() || VOZ.falando();
    let caixa = null, moldura = null, barra = null, linguaInicial = I18N.lingua();
    /* fechada: a pessoa tocou no X; a barrinha só volta quando algo começar a tocar de novo */
    let fechada = false, tocavaAntes = false;
    const ICO = {
      ant: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 5 L8 12 L18 19Z M6 5v14" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
      prox: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5 L16 12 L6 19Z M18 5v14" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
      play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4 L20 12 L7 20Z" fill="currentColor"/></svg>',
      pausa: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4" width="4.5" height="16" rx="1.5" fill="currentColor"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.5" fill="currentColor"/></svg>'
    };
    const aberta = () => !!caixa && caixa.classList.contains('aberta');
    function vozDaMoldura() { try { const w = aberta() && moldura.contentWindow; return !!(w && ((w.Interacao && w.Interacao.falando()) || (w.Musica && w.Musica.tocando()))); } catch (e) { return false; } }
    function atualizarBarra() {
      const p = ativo();
      const falando = !p && VOZ.falando();
      const tocando = p ? p.tocando() : falando;
      if (tocando && !tocavaAntes) fechada = false;
      tocavaAntes = !!tocando;
      /* na página inicial a barrinha aparece quando o player sai da tela; por cima das outras páginas, sempre */
      const mostrar = !fechada && (aberta() ? (!!p || falando) : (!!p && p.raiz().dataset.visivel !== '1'));
      if (!mostrar) { fecharPainel(); if (barra && !barra.hidden) { barra.hidden = true; document.documentElement.classList.remove('com-barra'); } return; }
      if (!barra) montarBarra();
      if (barra.hidden) { barra.hidden = false; document.documentElement.classList.add('com-barra'); }
      const ti = p ? p.titulo() : { t: T('Narração da Bíblia'), a: '' };
      barra.querySelector('.mb-musica').textContent = ti.t;
      const ar = barra.querySelector('.mb-artista'); ar.textContent = ti.a; ar.hidden = !ti.a;
      const pp = barra.querySelector('[data-mb="pp"]');
      pp.innerHTML = tocando ? ICO.pausa : ICO.play;
      pp.setAttribute('aria-label', T(tocando ? 'Pausar' : 'Tocar'));
      barra.querySelectorAll('[data-mb="ant"],[data-mb="prox"],[data-mb="lista"]').forEach((b) => { b.hidden = !p; });
      if (painelAberto()) marcarPainel();
      barra.classList.toggle('tocando', !!tocando);
      document.documentElement.style.setProperty('--mb-h', barra.offsetHeight + 'px');
    }
    /* a cada instante: abaixa o louvor enquanto alguém lê em voz alta (aqui ou dentro da moldura) e atualiza a barrinha */
    setInterval(() => {
      const lendo = VOZ.falando() || (window.Musica && Musica.tocando()) || vozDaMoldura();
      PLAYERS.forEach((p) => p.abaixar(lendo));
      atualizarBarra();
    }, 300);
    if ('IntersectionObserver' in window) {
      const olho = new IntersectionObserver((es) => {
        es.forEach((e) => { e.target.dataset.visivel = e.isIntersecting ? '1' : ''; });
      }, { threshold: .25 });
      PLAYERS.forEach((p) => olho.observe(p.raiz()));
    }
    function montarBarra() {
      barra = document.createElement('div');
      barra.className = 'mini-barra';
      barra.hidden = true;
      barra.setAttribute('role', 'region');
      barra.setAttribute('aria-label', T('Tocando agora'));
      barra.innerHTML = `<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="mb-titulo"><b class="mb-musica"></b><small class="mb-artista"></small></span>
          <button class="ctl" type="button" data-mb="ant" aria-label="${esc(T('Anterior'))}">${ICO.ant}</button>
          <button class="ctl grande" type="button" data-mb="pp"></button>
          <button class="ctl" type="button" data-mb="prox" aria-label="${esc(T('Próxima'))}">${ICO.prox}</button>
          <button class="ctl mb-lista" type="button" data-mb="lista" aria-expanded="false" aria-label="${esc(T('Ver a playlist'))}" title="${esc(T('Ver a playlist'))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h11M4 11h11M4 16h7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M17 13.5v6.2a2 2 0 1 1-1.6-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M17 13.5l3.5-1.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
          <button class="btn mini sol mb-voltar" type="button" data-mb="voltar">${esc(T('Voltar ao player'))}</button>
          <button class="ctl mb-fechar" type="button" data-mb="fechar" aria-label="${esc(T('Fechar o player'))}" title="${esc(T('Fechar o player'))}">✕</button>`;
      document.body.appendChild(barra);
      barra.addEventListener('click', (e) => {
        const b = e.target.closest('[data-mb]'); if (!b) return;
        const p = ativo(), acao = b.dataset.mb;
        if (acao === 'pp') { if (p) p.alternar(); else if (VOZ.falando()) VOZ.parar(); }
        else if (acao === 'ant' && p) p.anterior();
        else if (acao === 'prox' && p) p.proxima();
        else if (acao === 'lista') { painelAberto() ? fecharPainel() : abrirPainel(); return; }
        else if (acao === 'voltar') { fecharPainel(); fechar(true); const r = p && p.raiz(); if (r) setTimeout(() => r.scrollIntoView({ block: 'start' }), 50); }
        else if (acao === 'fechar') { fecharPainel(); PLAYERS.forEach((o) => o.pausar()); if (!p) VOZ.parar(); fechada = true; tocavaAntes = false; }
        setTimeout(atualizarBarra, 400);
      });
    }
    /* painel da playlist: abre pela barrinha, na lateral, para escolher outro louvor sem sair da página */
    let painel = null, painelDe = null, painelAtual = '';
    const painelAberto = () => !!painel && !painel.hidden;
    function abrirPainel() {
      const p = ativo(); if (!p) return;
      if (!painel) {
        painel = document.createElement('aside');
        painel.className = 'mb-painel';
        painel.hidden = true;
        painel.setAttribute('aria-label', T('Playlist'));
        painel.innerHTML = `<div class="mbp-topo"><div><b class="mbp-nome"></b><small class="mbp-conta"></small></div>
            <button class="ctl" type="button" data-mbp="fechar" aria-label="${esc(T('Fechar'))}" title="${esc(T('Fechar'))}">✕</button></div>
          <input type="search" class="mbp-busca" placeholder="${esc(T('Procurar louvor ou artista'))}" aria-label="${esc(T('Procurar louvor ou artista'))}">
          <div class="mbp-lista" role="list"></div>`;
        document.body.appendChild(painel);
        painel.addEventListener('click', (e) => {
          if (e.target.closest('[data-mbp="fechar"]')) return fecharPainel();
          const b = e.target.closest('[data-i]');
          if (b && painelDe) { painelDe.escolher(+b.dataset.i); setTimeout(atualizarBarra, 400); }
        });
        painel.querySelector('.mbp-busca').addEventListener('input', (e) => {
          const t = tira(e.target.value).toLowerCase().trim();
          painel.querySelectorAll('[data-i]').forEach((b) => { b.hidden = !!t && !b.dataset.busca.includes(t); });
        });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && painelAberto()) fecharPainel(); });
      }
      painelDe = p; painelAtual = '';
      const fx = p.faixas();
      painel.querySelector('.mbp-nome').textContent = p.nomeLista();
      painel.querySelector('.mbp-conta').textContent = T('{n} louvores', { n: fx.length.toLocaleString(I18N.html()) });
      painel.querySelector('.mbp-busca').value = '';
      painel.querySelector('.mbp-lista').innerHTML = fx.map((x, k) => `<button type="button" role="listitem" data-i="${x.i}" data-id="${esc(x.id)}" data-busca="${esc(tira(x.t + ' ' + x.a).toLowerCase())}"><span class="nr">${k + 1}</span><span><b>${esc(x.t)}</b><small>${esc(x.a)}</small></span></button>`).join('');
      painel.hidden = false;
      barra.querySelector('[data-mb="lista"]').setAttribute('aria-expanded', 'true');
      marcarPainel(true);
    }
    function fecharPainel() {
      if (!painelAberto()) return;
      painel.hidden = true;
      if (barra) barra.querySelector('[data-mb="lista"]').setAttribute('aria-expanded', 'false');
    }
    function marcarPainel(rolar) {
      const p = ativo();
      if (p !== painelDe) { if (p) abrirPainel(); else fecharPainel(); return; }
      const id = p.atual();
      if (id === painelAtual && !rolar) return;
      painelAtual = id;
      let b = null;
      painel.querySelectorAll('[data-i]').forEach((x) => { const ok = x.dataset.id === id; x.setAttribute('aria-current', ok); if (ok) b = x; });
      if (b) { const l = painel.querySelector('.mbp-lista'); l.scrollTop = b.offsetTop - l.clientHeight / 2 + b.offsetHeight / 2; }
    }
    function montar() {
      caixa = document.createElement('div');
      caixa.className = 'sobre';
      caixa.innerHTML = `<iframe title="${esc(T('Página'))}"></iframe>`;
      document.body.appendChild(caixa);
      moldura = caixa.querySelector('iframe');
      moldura.addEventListener('load', () => {
        let w; try { w = moldura.contentWindow; w.document; } catch (e) { return; }
        const u = new URL(w.location.href);
        if (ehInicio(u)) { ir(u.href); return; }
        document.title = w.document.title;
        moldura.dataset.url = u.href;
        if (history.state && history.state.sobre !== u.href) history.replaceState({ sobre: u.href }, '', u.href);
        if (w.I18N && w.I18N.lingua() !== linguaInicial) caixa.dataset.lingua = '1';
        /* links de dentro da moldura que voltam para esta página */
        w.document.addEventListener('click', (e) => {
          const a = e.target.closest && e.target.closest('a[href]');
          if (!a || a.target === '_blank' || e.ctrlKey || e.metaKey || e.shiftKey) return;
          const d = new URL(a.href, w.location.href);
          if (ehInicio(d)) { e.preventDefault(); ir(d.href); }
        });
      });
    }
    function abrir(url, semHistorico) {
      if (!caixa) montar();
      if (!semHistorico) history.pushState({ sobre: url }, '', url);
      if (moldura.dataset.url !== url) { moldura.dataset.url = url; moldura.contentWindow ? moldura.contentWindow.location.replace(url) : (moldura.src = url); }
      caixa.classList.add('aberta');
      document.documentElement.classList.add('com-sobre');
      atualizarBarra();
      moldura.focus();
    }
    function fechar(comHistorico) {
      if (!caixa || !caixa.classList.contains('aberta')) return;
      if (caixa.dataset.lingua) { location.href = aqui; return; }
      caixa.classList.remove('aberta');
      document.documentElement.classList.remove('com-sobre');
      atualizarBarra();
      document.title = TITULO;
      if (comHistorico) history.pushState(null, '', aqui + location.hash);
    }
    /* vai para um endereço desta página (ex.: ./#ler-a-biblia ou ./?busca=amor) */
    function ir(href) {
      const u = new URL(href, location.href);
      if (!ehInicio(u)) { abrir(u.href); return; }
      fechar(false);
      history.pushState(null, '', aqui + u.hash);
      const busca = u.searchParams.get('busca');
      if (busca) { window.buscarBiblia(busca); return; }
      if (u.hash === '#ler-a-biblia') {
        const alvo = guarda.ler('alvo', 0), cap = guarda.ler('cap', null);
        guarda.por('alvo', 0);
        if (cap) { pos = { l: cap.l, c: cap.c }; abrirCap(cap.l, cap.c, alvo, alvo, true); }
      }
      const el = u.hash && document.getElementById(decodeURIComponent(u.hash.slice(1)));
      if (el) setTimeout(() => el.scrollIntoView({ block: 'start', behavior: /^#cena-/.test(u.hash) ? 'instant' : 'auto' }), 30);
    }
    const TITULO = document.title;
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || a.target === '_blank' || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      const u = new URL(a.href, location.href);
      if (outraPagina(u) && precisa()) { e.preventDefault(); abrir(u.href); }
    });
    window.addEventListener('popstate', (e) => {
      if (e.state && e.state.sobre) abrir(e.state.sobre, true);
      else fechar(false);
    });
    return { ir };
  })();
  window.BD_IR = NAV.ir;
  window.BD_PAUSAR_LOUVOR = () => PLAYERS.forEach((o) => o.pausar());

  /* menus que abrem (ex.: baixar o capítulo): sempre dentro da tela */
  document.addEventListener('toggle', (e) => {
    const m = e.target;
    if (!m.matches || !m.matches('details.baixar-menu') || !m.open) return;
    const o = m.querySelector('.baixar-opcoes'); if (!o) return;
    o.style.left = '0'; o.style.right = 'auto';
    const r = o.getBoundingClientRect(), W = document.documentElement.clientWidth;
    if (r.right > W - 8) { o.style.left = 'auto'; o.style.right = '0'; if (o.getBoundingClientRect().left < 8) { o.style.right = 'auto'; o.style.left = (8 - m.getBoundingClientRect().left) + 'px'; } }
  }, true);

  /* ---------- Deus te ama ---------- */
  const penhasco = (luz) => '<path d="M0 200 V112 Q60 104 118 114 L128 200Z" fill="#a39274" stroke="#22303c" stroke-width="2.5"/><path d="M320 200 V112 Q260 104 202 114 L192 200Z" fill="' + (luz ? '#c9b27a' : '#a39274') + '" stroke="#22303c" stroke-width="2.5"/><path d="M128 200 L118 114 Q160 140 202 114 L192 200Z" fill="#2a2230"/>';
  const ponte = '<rect x="96" y="104" width="128" height="12" rx="3" fill="#8a5a33" stroke="#22303c" stroke-width="2.5"/><rect x="132" y="88" width="12" height="44" rx="3" fill="#8a5a33" stroke="#22303c" stroke-width="2.5"/>';
  const PASSOS = [
    ['Deus te ama', 'Deus te criou e te ama com um amor que não depende do que você fez. Ele quer ter um relacionamento com você.', 'Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito...', 'João 3:16',
      d.ceu('day') + d.raios(160, 90, '#fff', .35) + d.nuvem(20, 30) + d.nuvem(240, 24, .8) + d.morros(160) +
      d.an('an-pulsa', '<path d="M124 82 a22 22 0 0 1 36 -16 a22 22 0 0 1 36 16 q0 28 -36 50 q-36 -22 -36 -50Z" fill="#e8503a" stroke="#22303c" stroke-width="3"/>') + '<path d="M134 74 q6 -10 16 -8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>' +
      d.P(70, 192, { c: '#3aa6dd', a: 'cima', k: 1 }) + d.P(250, 192, { c: '#f59b3a', m: 1, h: 2, a: 'cima', f: 1, k: 2 })],
    ['O pecado nos separa', 'Todos nós já erramos e escolhemos nosso próprio caminho. Isso abre um abismo entre nós e Deus, que nenhum esforço nosso consegue atravessar.', 'Todos pecaram e destituídos estão da glória de Deus.', 'Romanos 3:23',
      d.ceu('storm') + d.raios(270, 40, '#fff3b0', .3) + d.an('an-pulsa', '<circle cx="270" cy="40" r="30" fill="#ffe9a6" opacity=".7"/>') + penhasco(true) + d.P(70, 112, { c: '#8a7a6a', k: 1, o: 1, a: 'ora' })],
    ['Jesus é a ponte', 'Jesus, o Filho de Deus, morreu na cruz em nosso lugar e ressuscitou. Ele é o único caminho de volta para Deus.', 'Eu sou o caminho, e a verdade e a vida; ninguém vem ao Pai senão por mim.', 'João 14:6',
      d.ceu('dawn') + d.raios(250, 40, '#fff', .35) + d.sol(250, 40, 18) + penhasco(true) + d.an('an-pulsa', ponte) + d.P(60, 112, { c: '#8a7a6a', k: 1, a: 'aponta' })],
    ['Receba pela fé', 'A salvação é um presente. Não se compra nem se merece: se recebe, crendo em Jesus e entregando a vida a ele.', 'Se com a tua boca confessares ao Senhor Jesus, e em teu coração creres... serás salvo.', 'Romanos 10:9',
      d.ceu('gold') + d.raios(260, 60, '#fff', .45) + penhasco(true) + ponte + d.an('an-louva', d.P(150, 104, { c: '#8a7a6a', k: 1, a: 'cima', s: .9 })) + d.J(262, 112, { a: 'abertos', l: 1, f: 1 })]
  ];
  $('#passos').innerHTML = PASSOS.map((p) => `<article class="passo">${d.cena(p[4], 'Desenho: ' + esc(p[0]))}<div class="corpo"><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p><p class="citacao">${esc(p[2])} <button type="button" data-ref="${p[3]}">${p[3]}</button></p></div></article>`).join('');
  animar($('#vinda-e-volta'));
  animar($('#deus-te-ama'));
  animar($('.abertura'));

  /* ---------- painel de narração ---------- */
  const marcarChips = () => {
    document.querySelectorAll('[data-voz]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.voz === VOZ.voz()));
    document.querySelectorAll('[data-vel]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.vel === VOZ.velocidade()));
  };
  marcarChips();
  $('#idade-narrador').innerHTML = VOZ.chipsIdade();
  $('#narrador').addEventListener('click', (e) => {
    const v = e.target.closest('[data-voz]'), r = e.target.closest('[data-vel]');
    if (v) { VOZ.definirVoz(v.dataset.voz); marcarChips(); VOZ.narrar([v.dataset.voz === 'homem' ? 'Olá! Agora eu vou contar as histórias.' : 'Olá! Agora eu vou contar as histórias.']); }
    if (r) { VOZ.definirVelocidade(+r.dataset.vel); marcarChips(); }
  });
  $('#testar-voz').addEventListener('click', () => VOZ.narrar(['Olá! Eu vou contar para você a história da Bíblia, do começo ao fim.']));
  $('#sons').checked = VOZ.sons();
  $('#sons').addEventListener('change', (e) => VOZ.definirSons(e.target.checked));
  if (!VOZ.temVoz()) $('#sem-voz').hidden = false;

  /* ---------- versículo do dia: instalar o app e código para outros sites ---------- */
  let pedidoInstalar = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); pedidoInstalar = e; });
  const jaInstalado = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (jaInstalado) $('#instalar').hidden = true;
  $('#instalar').addEventListener('click', () => {
    const ajuda = $('#instalar-ajuda');
    if (pedidoInstalar) { pedidoInstalar.prompt(); pedidoInstalar.userChoice.then(() => { pedidoInstalar = null; }); return; }
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    ajuda.textContent = ios
      ? 'No iPhone: toque no botão Compartilhar do Safari e depois em "Adicionar à Tela de Início".'
      : 'No celular: abra o menu do navegador (⋮) e toque em "Instalar app" ou "Adicionar à tela inicial". No computador: use o ícone de instalar na barra de endereço do Chrome ou do Edge.';
    ajuda.hidden = false;
  });
  const urlSite = location.protocol.startsWith('http') && !/localhost|127\.0\.0\.1/.test(location.host) ? location.origin + location.pathname.replace(/[^/]*$/, '') : 'https://abibliaemdesenhos.com.br/';
  /* ---------- mini EBD de domingo ----------
     Aparece só aos domingos (ou com ?ebd=1). A cada semana vem a próxima cena da história,
     de Gênesis ao Apocalipse, e depois recomeça. */
  (() => {
    const sec = $('#ebd'), app = $('#ebd-app');
    const hoje = new Date();
    if (!sec || !app || !(hoje.getDay() === 0 || /[?&]ebd=1/.test(location.search))) return;
    const semana = Math.floor((Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate()) - Date.UTC(2026, 0, 4)) / 6048e5);
    const n = CENA_DA_SEMANA(semana), c = CENAS[n];
    const aula = (window.AULAS || []).find((a) => a[0] === c.parte), jg = JOGO_DA_HISTORIA.jogo(c);
    const data = hoje.toLocaleDateString(I18N.html(), { weekday: 'long', day: 'numeric', month: 'long' });
    app.innerHTML = `<article class="dev-cartao ebd-cartao">
      <p class="dev-data">${esc(data)} · ${esc(T('Aula {n}', { n: semana + 1 }))}</p>
      <h3>${esc(c.t)}</h3>
      <div class="ebd-arte">${d.cena(c.s, 'Desenho: ' + esc(c.t))}</div>
      <ol class="dev-passos">
        <li><b>${esc(T('Ouça'))}</b><div><span>${esc(txt(c))}</span><button class="chip" type="button" id="ebd-ouvir">🔊 <span>${esc(T('Ouvir a história'))}</span></button></div></li>
        <li><b>${esc(T('Decore'))}</b><div><span><i>“${esc(c.v)}”</i></span><button class="chip" type="button" data-ref="${esc(c.vr)}">${esc(c.vr)} · ${esc(T('ler'))}</button></div></li>
        <li><b>${esc(T('Converse'))}</b><div><span>${esc(T('O que aconteceu nesta história?'))}</span><span>${esc(T('O que ela nos ensina sobre Deus?'))}</span><span>${esc(T('Como você pode viver isso nesta semana?'))}</span></div></li>
        ${aula ? `<li><b>${esc(T('Faça'))}</b><div><span>${esc(T(aula[4]))}</span></div></li>` : ''}
        <li><b>${esc(T('Ore'))}</b><div><span class="dev-oracao">${esc(T('Senhor, obrigado por esta história. Ajuda-me a viver o que aprendi hoje. Em nome de Jesus, amém.'))}</span></div></li>
        <li><b>${esc(T('Jogue'))}</b><div><span>${esc(T(jg.proprio ? 'Para fechar, um jogo que conta esta mesma história:' : 'Para fechar, um jogo que combina com esta história:'))}</span><a class="chip" href="atividades#${jg.id}">🎮 ${esc(T(jg.nome))}</a></div></li>
      </ol>
    </article>`;
    sec.hidden = false;
    const bt = $('#ebd-ouvir');
    bt.addEventListener('click', () => {
      if (bt.classList.contains('ouvindo')) { VOZ.parar(); bt.classList.remove('ouvindo'); bt.querySelector('span').textContent = T('Ouvir a história'); return; }
      bt.classList.add('ouvindo'); bt.querySelector('span').textContent = T('Parar');
      VOZ.narrar([c.t, txt(c), c.v + ' ' + falavel(c.vr)], { fim: () => { bt.classList.remove('ouvindo'); bt.querySelector('span').textContent = T('Ouvir a história'); } });
    });
  })();

  /* à noite (das 19h às 6h) o título vira "Versículo da noite", igual ao do widget */
  { const h = new Date().getHours(); if (h >= 19 || h < 6) { const t2 = $('#versiculo-do-dia h3'); if (t2) t2.textContent = T('Versículo da noite'); } }
  $('#codigo-txt').value = `<iframe src="${urlSite}widget?raio=20" title="Versículo do dia" width="100%" height="340" style="border:0;border-radius:20px;max-width:760px" loading="lazy" allow="geolocation"></iframe>`;
  $('#codigo-bt').addEventListener('click', (e) => { const c = $('#codigo'); c.hidden = !c.hidden; e.currentTarget.setAttribute('aria-expanded', !c.hidden); });
  $('#codigo-copiar').addEventListener('click', (e) => {
    const b = e.currentTarget, t = $('#codigo-txt');
    t.select();
    (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(() => { b.textContent = 'Copiado!'; }, () => { document.execCommand('copy'); b.textContent = 'Copiado!'; });
    setTimeout(() => { b.textContent = 'Copiar código'; }, 2000);
  });

  /* quem chega por um link para uma cena ou parte (./#cena-24, vindo de um jogo ou de uma aula) vai direto a ela.
     O navegador se perde no caminho, porque a página ainda está crescendo. Ao voltar (histórico), fica onde estava. */
  {
    const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    const cena = /^#(cena|parte)-\d+$/.test(location.hash) && (!nav || nav.type === 'navigate') && document.getElementById(location.hash.slice(1));
    if (cena) {
      const ir = () => cena.scrollIntoView({ block: 'start', behavior: 'instant' });
      ir();
      if (document.readyState !== 'complete') window.addEventListener('load', () => setTimeout(ir), { once: true });
    }
  }

  /* ---------- quando a Bíblia terminar de carregar ---------- */
  const alvo = guarda.ler('alvo', 0);
  guarda.por('alvo', 0);
  /* endereço com ?ref=João 3:16 (vem do widget do versículo do dia) */
  const refUrl = new URLSearchParams(location.search).get('ref');
  const pedido = refUrl ? lerRef(refUrl) : null;
  if (pedido) { pos = { l: pedido.l, c: pedido.c }; history.replaceState(null, '', location.pathname + location.hash); }
  const iniciar = () => pedido ? (abrirCap(pedido.l, pedido.c, pedido.v, pedido.v2, false), setTimeout(() => { const v = $('#v-' + pedido.v); if (v) v.scrollIntoView({ block: 'center' }); }, 700)) : abrirCap(pos.l, pos.c, alvo, alvo, location.hash === '#ler-a-biblia' && alvo > 0);
  const buscaUrl = new URLSearchParams(location.search).get('busca');
  const comecar = () => { iniciar(); if (buscaUrl) { history.replaceState(null, '', location.pathname + location.hash); setTimeout(() => window.buscarBiblia(buscaUrl), 300); } };
  /* texto de um versículo (usado pelo devocional) */
  window.BD_VERSO = (ref) => { const x = lerRef(ref); if (!x || !x.v || !pronta()) return ''; const t = (BIBLIA[x.l][x.c - 1] || [])[x.v - 1]; return t ? versoTexto(t) : ''; };
  const avisaBiblia = () => window.dispatchEvent(new Event('bd-biblia'));
  if (pronta()) { comecar(); setTimeout(avisaBiblia); }
  else {
    abrirCap(pos.l, pos.c, 0, 0, false);
    const sb = document.createElement('script');
    sb.src = I18N.biblia();
    sb.onload = () => { indice = null; comecar(); avisaBiblia(); };
    document.body.appendChild(sb);
  }
}
