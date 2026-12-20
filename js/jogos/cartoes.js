/* Estúdio de cartões: cartão, marcador de Bíblia e pergaminho com um versículo.
   A pessoa escolhe o modelo, o versículo (os mesmos do versículo do dia, js/versiculo-dia.js), o desenho,
   a cor e o título; no cartão pode escrever "Para" e "De". Salva em PNG ou imprime (o marcador sai 3 por folha).
   Os nomes de "Para" e "De" não são guardados no aparelho. */
Jogos.registrar('cartoes', (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const CORES = ['#e8503a', '#f47c3c', '#e8a82a', '#5aa64b', '#3aa6dd', '#1f4e8c', '#8b5aa8', '#e86a9a', '#a0673a'];
  const mistura = (hex, alvo, f) => {
    const a = parseInt(hex.slice(1), 16), b = parseInt(alvo.slice(1), 16);
    const c = [16, 8, 0].map((s) => Math.round(((a >> s) & 255) * (1 - f) + ((b >> s) & 255) * f));
    return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
  };
  const MODELOS = [['cartao', '💌', 'Cartão', 'Deus te ama!'], ['marcador', '🔖', 'Marcador de Bíblia', 'Minha Bíblia'], ['pergaminho', '📜', 'Pergaminho', 'Palavra de Deus']];
  const NUVEM = (x, y, s) => '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M-22 10 Q-32 10 -30 1 Q-29 -9 -17 -8 Q-13 -21 2 -17 Q15 -23 19 -10 Q31 -10 30 2 Q29 10 20 10Z" fill="#fff" ' + K + '/>';
  const FLOR = (x, y, c) => '<path d="M' + x + ' ' + (y + 34) + ' V' + y + '" stroke="#4f8a3a" stroke-width="3"/><path d="M' + x + ' ' + (y + 22) + ' q10 -2 12 -10 q-10 0 -12 10Z" fill="#7cc36b" ' + K + ' stroke-width="1.8"/>' +
    [0, 72, 144, 216, 288].map((a) => '<circle cx="' + (x + 8 * Math.cos(a * Math.PI / 180)).toFixed(1) + '" cy="' + (y + 8 * Math.sin(a * Math.PI / 180)).toFixed(1) + '" r="6.5" fill="' + c + '" ' + K + ' stroke-width="1.8"/>').join('') +
    '<circle cx="' + x + '" cy="' + y + '" r="5" fill="#ffc83a" ' + K + ' stroke-width="1.8"/>';
  /* desenhos, centrados em 0,0 (mais ou menos de -45 a 45) */
  const ARTES = [
    ['pomba', 'Pomba', () => '<g transform="scale(1.6)" stroke="#22303c" stroke-width="1.8" stroke-linejoin="round"><path d="M-32 6 L-42 -1 L-40 11Z" fill="#fff"/><path d="M-32 6 Q-16 -6 2 -2 Q12 6 4 13 Q-12 18 -32 6Z" fill="#fff"/><circle cx="8" cy="-6" r="7.5" fill="#fff"/><path d="M15 -8 l8 2 -7 3Z" fill="#f4a03a"/><circle cx="10" cy="-8" r="1.4" fill="#22303c" stroke="none"/><path d="M-12 2 Q-8 -24 10 -26 Q6 -10 -2 6Z" fill="#eef4fa"/><path d="M21 -3 q5 5 2 12" fill="none" stroke="#4f7a3a"/><ellipse cx="24" cy="5" rx="3.4" ry="1.8" fill="#7cc36b" stroke-width="1.2"/><ellipse cx="20" cy="10" rx="3.2" ry="1.7" fill="#7cc36b" stroke-width="1.2"/></g>'],
    ['arcoiris', 'Arco-íris', (D) => '<g transform="translate(0 22)">' + D.arcoiris(0, 0, 46) + '</g>' + NUVEM(-38, 22, .7) + NUVEM(38, 22, .7)],
    ['ovelha', 'Ovelha', (D) => D.ovelha(6, 24, 1.6)],
    ['estrela', 'Estrela', (D) => D.estrela(0, 0, 34) + D.estrela(-36, -26, 8) + D.estrela(38, 24, 7)],
    ['cruz', 'Cruz', () => [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => '<path d="M' + (40 * Math.cos(a * Math.PI / 180)).toFixed(1) + ' ' + (40 * Math.sin(a * Math.PI / 180)).toFixed(1) + ' L' + (50 * Math.cos(a * Math.PI / 180)).toFixed(1) + ' ' + (50 * Math.sin(a * Math.PI / 180)).toFixed(1) + '" stroke="#ffc83a" stroke-width="4" stroke-linecap="round"/>').join('') +
      '<path d="M-6 -40 H6 V-20 H24 V-9 H6 V42 H-6 V-9 H-24 V-20 H-6Z" fill="#a0673a" ' + K + '/>'],
    ['coracao', 'Coração', () => '<path d="M0 34 C-50 4 -44 -34 -20 -34 C-9 -34 -2 -26 0 -20 C2 -26 9 -34 20 -34 C44 -34 50 4 0 34Z" fill="#e8503a" ' + K + ' stroke-width="3"/><path d="M-22 -22 Q-32 -16 -30 -4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>'],
    ['flores', 'Flores', () => FLOR(-26, -4, '#e86a9a') + FLOR(0, -18, '#f7b3c4') + FLOR(26, -2, '#8b5aa8') + '<path d="M-40 32 Q0 22 40 32" fill="none" stroke="#5aa64b" stroke-width="4" stroke-linecap="round"/>'],
    ['peixes', 'Peixes', (D) => D.peixe(-10, -12, 1.6, '#7fb4e0') + D.peixe(14, 16, 1.3, '#f4a03a', true) + '<path d="M-40 38 q10 -6 20 0 t20 0 t20 0 t20 0" fill="none" stroke="#3aa6dd" stroke-width="3" stroke-linecap="round"/>'],
    ['biblia', 'Bíblia aberta', () => '<path d="M0 -20 Q-22 -32 -46 -26 V30 Q-22 24 0 34Z" fill="#fffaf0" ' + K + '/><path d="M0 -20 Q22 -32 46 -26 V30 Q22 24 0 34Z" fill="#fffaf0" ' + K + '/>' +
      '<path d="M-38 -12 Q-20 -18 -8 -10 M-38 -2 Q-20 -8 -8 0 M-38 8 Q-20 2 -8 10 M38 -12 Q20 -18 8 -10 M38 -2 Q20 -8 8 0 M38 8 Q20 2 8 10" fill="none" stroke="#b9a98a" stroke-width="2"/>' +
      '<path d="M0 34 V40" stroke="#c0392b" stroke-width="4"/><path d="M22 -36 V-26 M17 -31 H27" stroke="#c0392b" stroke-width="3" stroke-linecap="round"/>']
  ];
  let est = null, para = '', de = '';

  /* quebra o texto em linhas que cabem na largura (medida aproximada pela letra) */
  function linhas(t, larg, fs, fator) {
    const max = Math.max(6, Math.floor(larg / (fs * (fator || .52))));
    /* no francês, "!", "?", ":" e ";" não ficam sozinhos no começo da linha */
    const ws = String(t).replace(/ ([!?:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').split(/[ \t\n]+/), out = [];
    let l = '';
    ws.forEach((w) => { if ((l + ' ' + w).trim().length > max && l) { out.push(l); l = w; } else l = (l + ' ' + w).trim(); });
    if (l) out.push(l);
    return out;
  }
  /* escolhe o maior tamanho de letra em que o texto cabe na caixa */
  function caber(t, larg, alt, fsMax, fsMin, fator, lh) {
    for (let fs = fsMax; fs >= fsMin; fs--) { const ls = linhas(t, larg, fs, fator); if (ls.length * fs * (lh || 1.3) <= alt) return { fs, ls }; }
    return { fs: fsMin, ls: linhas(t, larg, fsMin, fator) };
  }
  function bloco(x, y, b, o) {
    const lh = b.fs * (o.lh || 1.3);
    return '<text x="' + x + '" y="' + y + '" font-family="' + (o.fonte || 'Nunito, Arial, sans-serif') + '" font-weight="' + (o.peso || 700) + '" font-size="' + b.fs + '" fill="' + (o.cor || '#22303c') + '" text-anchor="' + (o.ancora || 'middle') + '"' + (o.italico ? ' font-style="italic"' : '') + '>' +
      b.ls.map((l, i) => '<tspan x="' + x + '" dy="' + (i ? lh : 0) + '">' + BD.esc(l) + '</tspan>').join('') + '</text>';
  }

  function desenhar(c) {
    const D = c.D, T = c.T;
    const arte = ARTES.find((a) => a[0] === est.arte) || ARTES[0];
    const cor = CORES[est.cor] || CORES[0], clara = mistura(cor, '#ffffff', .82), escura = mistura(cor, '#000000', .35);
    const vs = window.VERSICULOS_DIA || [['João 3:16', 'Porque Deus amou o mundo de tal maneira…']];
    const v = vs[est.verso % vs.length];
    const ref = c.ref(v[0]), texto = '“' + v[1] + '”';
    const titulo = est.titulo[est.modelo] != null ? est.titulo[est.modelo] : T(MODELOS.find((m) => m[0] === est.modelo)[3]);
    const art = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + arte[2](D) + '</g>';
    const rodape = (x, y) => '<text x="' + x + '" y="' + y + '" font-family="Nunito, Arial, sans-serif" font-size="10" font-weight="700" fill="' + escura + '" text-anchor="middle" opacity=".75">' + BD.esc(T('A Bíblia em Desenhos')) + '</text>';
    if (est.modelo === 'marcador') {
      const tb = caber(titulo, 160, 64, 26, 16, .56, 1.15);
      let s = '<rect x="6" y="6" width="188" height="588" rx="18" fill="' + clara + '" stroke="' + cor + '" stroke-width="8"/>' +
        '<rect x="16" y="16" width="168" height="568" rx="12" fill="none" stroke="' + cor + '" stroke-width="2" stroke-dasharray="6 6"/>' +
        '<circle cx="100" cy="40" r="9" fill="#fff" stroke="#22303c" stroke-width="2.5"/>' +
        '<circle cx="100" cy="135" r="62" fill="#fff" stroke="' + cor + '" stroke-width="4"/>' + art(100, 135, 1.15);
      s += bloco(100, 232, tb, { cor: escura, peso: 900, fonte: '"Baloo 2", Nunito, Arial, sans-serif', lh: 1.15 });
      const y0 = 232 + tb.ls.length * tb.fs * 1.15 + 22;
      const vb = caber(texto, 150, 536 - y0 - 34, 20, 10, .56, 1.3);
      s += bloco(100, y0, vb, {});
      s += bloco(100, y0 + vb.ls.length * vb.fs * 1.3 + 8, { fs: 15, ls: [ref] }, { cor: escura, peso: 800 });
      return { w: 200, h: 600, svg: s + rodape(100, 572) };
    }
    if (est.modelo === 'pergaminho') {
      const papel = '#f6ead0', rolo = '#e2c99a';
      const tb = caber(titulo, 400, 50, 36, 20, .55, 1.1);
      let s = '<path d="M70 52 Q300 40 530 52 V368 Q300 380 70 368Z" fill="' + papel + '" ' + K + '/>' +
        '<path d="M86 70 Q300 60 514 70 M86 350 Q300 360 514 350" fill="none" stroke="' + cor + '" stroke-width="2" opacity=".6"/>' +
        [[40, rolo], [380, rolo]].map(([y]) => '<rect x="50" y="' + (y - 4) + '" width="500" height="26" rx="13" fill="' + rolo + '" ' + K + '/><path d="M62 ' + (y + 2) + ' H538" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/>' +
          '<rect x="30" y="' + (y - 2) + '" width="24" height="22" rx="8" fill="#8a5a32" ' + K + '/><rect x="546" y="' + (y - 2) + '" width="24" height="22" rx="8" fill="#8a5a32" ' + K + '/>').join('');
      s += bloco(300, 110, tb, { cor: escura, peso: 700, fonte: 'Georgia, "Times New Roman", serif', lh: 1.1 });
      const ty = 110 + (tb.ls.length - 1) * tb.fs * 1.1;
      s += '<path d="M230 ' + (ty + 14) + ' H370" stroke="' + cor + '" stroke-width="2.5" stroke-linecap="round"/>';
      const vb = caber(texto, 420, 296 - (ty + 22) - 26, 26, 12, .5, 1.3);
      const y0 = ty + 22 + vb.fs;
      s += bloco(300, y0, vb, { fonte: 'Georgia, "Times New Roman", serif', peso: 400, italico: true });
      s += bloco(300, y0 + vb.ls.length * vb.fs * 1.3 + 4, { fs: 16, ls: [ref] }, { cor: escura, peso: 700, fonte: 'Georgia, "Times New Roman", serif' });
      s += art(300, 328, .42);
      return { w: 600, h: 420, svg: s + rodape(300, 360) };
    }
    /* cartão */
    const temPara = para.trim(), temDe = de.trim();
    const tb = caber(titulo, 270, 96, 40, 22, .55, 1.1), vb = caber(texto, 270, 160 - (temDe ? 24 : 0) - (temPara ? 24 : 0) - (tb.ls.length - 1) * tb.fs, 22, 12, .54, 1.3);
    let s = '<rect x="6" y="6" width="588" height="388" rx="26" fill="' + clara + '" stroke="' + cor + '" stroke-width="10"/>' +
      [[34, 34], [566, 34], [34, 366], [566, 366]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="7" fill="' + cor + '"/>').join('') +
      '<circle cx="160" cy="200" r="112" fill="#fff" stroke="' + cor + '" stroke-width="5"/>' + art(160, 200, 1.85);
    let y = 66;
    /* uma linha só: a letra diminui se o nome for comprido */
    const umaLinha = (t) => ({ fs: Math.max(10, Math.min(18, Math.floor(270 / (t.length * .56)))), ls: [t] });
    if (temPara) { s += bloco(440, y, umaLinha(T('Para: {n}', { n: temPara.slice(0, 30) })), { cor: escura, peso: 800 }); y += 30; }
    s += bloco(440, y + tb.fs * .8, tb, { cor: escura, peso: 900, fonte: '"Baloo 2", Nunito, Arial, sans-serif', lh: 1.1 });
    y += tb.fs * .8 + (tb.ls.length - 1) * tb.fs * 1.1 + tb.fs * .3 + 14 + vb.fs;
    s += bloco(440, y, vb, {});
    y += (vb.ls.length - 1) * vb.fs * 1.3 + 26;
    s += bloco(440, y, { fs: 16, ls: [ref] }, { cor: escura, peso: 800 });
    if (temDe) s += bloco(440, Math.max(y + 36, 340), umaLinha(T('Com carinho, {n}', { n: temDe.slice(0, 30) })), { cor: escura, peso: 800 });
    return { w: 600, h: 400, svg: s + rodape(300, 384) };
  }

  function svgCompleto(r, w, h) {
    return '<svg xmlns="' + NS + '" viewBox="0 0 ' + r.w + ' ' + r.h + '"' + (w ? ' width="' + w + '" height="' + h + '"' : '') + '>' + r.svg + '</svg>';
  }

  function iniciar(el, c) {
    const T = c.T, esc = c.esc;
    if (window.I18N) I18N.dados();
    est = Object.assign({ modelo: 'cartao', verso: 0, arte: 'pomba', cor: 4, titulo: {} }, c.guarda.ler('cartoes', {}));
    if (!est.titulo || typeof est.titulo !== 'object') est.titulo = {};
    para = ''; de = '';
    const vs = window.VERSICULOS_DIA || [];
    el.innerHTML = `<div class="ct">
      <div class="ct-folha" id="ct-folha"></div>
      <div class="ct-ferr">
        <div class="ct-modelos" role="radiogroup" aria-label="${esc(T('Modelo'))}">${MODELOS.map((m) => `<button type="button" class="chip" role="radio" data-modelo="${m[0]}">${m[1]} ${esc(T(m[2]))}</button>`).join('')}</div>
        <label class="ct-campo">${esc(T('Título'))}<input type="text" id="ct-titulo" maxlength="40" autocomplete="off"></label>
        <div class="ct-pessoas">
          <label class="ct-campo">${esc(T('Para'))}<input type="text" id="ct-para" maxlength="30" autocomplete="off" placeholder="${esc(T('nome'))}"></label>
          <label class="ct-campo">${esc(T('De'))}<input type="text" id="ct-de" maxlength="30" autocomplete="off" placeholder="${esc(T('nome'))}"></label>
          <p class="ct-aviso">${esc(T('Os nomes não ficam guardados no aparelho.'))}</p>
        </div>
        <label class="ct-campo">${esc(T('Versículo'))}<select id="ct-verso">${vs.map((v, i) => `<option value="${i}">${esc(c.ref(v[0]))} · ${esc(v[1].slice(0, 46))}${v[1].length > 46 ? '…' : ''}</option>`).join('')}</select></label>
        <button type="button" class="chip" id="ct-sortear">🎲 ${esc(T('Sortear versículo'))}</button>
        <p class="ct-rot">${esc(T('Desenho'))}</p>
        <div class="ct-artes" role="radiogroup" aria-label="${esc(T('Desenho'))}">${ARTES.map((a) => `<button type="button" class="ct-arte" role="radio" data-arte="${a[0]}" aria-label="${esc(T(a[1]))}" title="${esc(T(a[1]))}"><svg viewBox="-55 -55 110 110">${a[2](c.D)}</svg></button>`).join('')}</div>
        <p class="ct-rot">${esc(T('Cor'))}</p>
        <div class="ct-cores" role="radiogroup" aria-label="${esc(T('Cor'))}">${CORES.map((k, i) => `<button type="button" class="cor" role="radio" data-cor="${i}" style="--c:${k}" aria-label="${esc(T('Cor {c}', { c: k }))}"></button>`).join('')}</div>
        <div class="btns">
          <button class="btn sol mini" type="button" id="ct-salvar">${esc(T('Salvar imagem'))}</button>
          <button class="btn azul mini" type="button" id="ct-imprimir">${esc(T('Imprimir'))}</button>
        </div>
        <p class="ct-aviso" id="ct-dica"></p>
      </div>
    </div>`;
    const folha = el.querySelector('#ct-folha');
    const guardar = () => c.guarda.por('cartoes', est);
    function atualizar() {
      const r = desenhar(c);
      folha.dataset.modelo = est.modelo;
      folha.innerHTML = svgCompleto(r);
      el.querySelectorAll('[data-modelo]').forEach((b) => b.setAttribute('aria-checked', b.dataset.modelo === est.modelo));
      el.querySelectorAll('[data-arte]').forEach((b) => b.setAttribute('aria-checked', b.dataset.arte === est.arte));
      el.querySelectorAll('[data-cor]').forEach((b) => b.setAttribute('aria-checked', +b.dataset.cor === est.cor));
      el.querySelector('.ct-pessoas').hidden = est.modelo !== 'cartao';
      const ti = el.querySelector('#ct-titulo');
      if (document.activeElement !== ti) ti.value = est.titulo[est.modelo] != null ? est.titulo[est.modelo] : T(MODELOS.find((m) => m[0] === est.modelo)[3]);
      el.querySelector('#ct-verso').value = String(est.verso % Math.max(1, vs.length));
      el.querySelector('#ct-dica').textContent = T(est.modelo === 'marcador' ? 'Ao imprimir, saem 3 marcadores por folha. Recorte e, se quiser, passe uma fitinha pelo furo.' : est.modelo === 'pergaminho' ? 'Fica bonito impresso em papel cor de creme, enrolado e amarrado com uma fita.' : 'Imprima, dobre ao meio ou recorte, e entregue para alguém especial.');
    }
    el.addEventListener('click', (e) => {
      const m = e.target.closest('[data-modelo]'); if (m) { est.modelo = m.dataset.modelo; guardar(); atualizar(); c.som('toque'); return; }
      const a = e.target.closest('[data-arte]'); if (a) { est.arte = a.dataset.arte; guardar(); atualizar(); c.som('toque'); return; }
      const k = e.target.closest('[data-cor]'); if (k) { est.cor = +k.dataset.cor; guardar(); atualizar(); c.som('toque'); return; }
      if (e.target.closest('#ct-sortear')) { est.verso = Math.floor(Math.random() * Math.max(1, vs.length)); guardar(); atualizar(); c.som('brilho'); return; }
      if (e.target.closest('#ct-salvar')) { salvar(); return; }
      if (e.target.closest('#ct-imprimir')) { imprimir(); }
    });
    el.addEventListener('input', (e) => {
      if (e.target.id === 'ct-titulo') { est.titulo[est.modelo] = e.target.value; guardar(); atualizar(); }
      else if (e.target.id === 'ct-para') { para = e.target.value; atualizar(); }
      else if (e.target.id === 'ct-de') { de = e.target.value; atualizar(); }
      else if (e.target.id === 'ct-verso') { est.verso = +e.target.value; guardar(); atualizar(); }
    });
    const feito = () => { if (window.Progresso) Progresso.concluir('cartoes', { estrelas: 3 }); };
    function salvar() {
      const r = desenhar(c), esc2 = 3;
      const img = new Image();
      img.onload = () => {
        const cv = document.createElement('canvas'); cv.width = r.w * esc2; cv.height = r.h * esc2;
        const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(img, 0, 0, cv.width, cv.height);
        cv.toBlob((b) => {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(b); a.download = est.modelo + '-biblia-em-desenhos.png';
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        }, 'image/png');
      };
      /* passa pelo leitor de HTML: alguns desenhos repetem um atributo, e a imagem precisa de XML válido */
      const tmp = document.createElement('div'); tmp.innerHTML = svgCompleto(r, r.w * esc2, r.h * esc2);
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(tmp.firstElementChild));
      feito();
    }
    function imprimir() {
      const w = window.open('', '_blank');
      if (!w) { alert(T('O navegador bloqueou a janela de impressão. Permita janelas deste site e tente de novo.')); return; }
      const r = desenhar(c), um = svgCompleto(r);
      const corpo = est.modelo === 'marcador' ? '<div class="m">' + um + um + um + '</div>' : '<div class="u">' + um + '</div>';
      w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(T('Estúdio de cartões'))}</title>
        <style>@page{size:${est.modelo === 'marcador' ? 'portrait' : 'landscape'};margin:10mm}body{margin:0}.u svg{width:100%;height:auto;max-height:92vh;display:block;margin:0 auto}.m{display:flex;gap:8mm;justify-content:center}.m svg{height:92vh;width:auto}</style></head>
        <body>${corpo}<script>onload=function(){setTimeout(function(){print()},300)}<\/script></body></html>`);
      w.document.close();
      feito();
    }
    atualizar();
  }
  return { iniciar, parar() { } };
})());
