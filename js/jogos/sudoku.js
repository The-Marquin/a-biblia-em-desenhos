/* Sudoku bíblico (C05): símbolos de histórias da Bíblia no lugar dos números.
   Cada linha, cada coluna e cada quadrado tem todos os símbolos, sem repetir.
   Pequenos: 4×4. Crianças: 4×4 e 6×6. Jovens e adultos: dois 6×6.
   O tabuleiro é gerado na hora e sempre tem uma única solução. */
Jogos.registrar('sudoku', (() => {
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  /* [nome, desenho num quadro 40×40, referência, explicação] */
  const SIMB = [
    ['Peixe', '<path d="M6 20 Q16 8 28 16 L36 9 V31 L28 24 Q16 32 6 20Z" fill="#5aa9e6" ' + K + '/><circle cx="13" cy="18" r="1.8" fill="#22303c"/>', 'Lucas 5:6', 'Pedro lançou as redes, e foram tantos peixes que as redes começaram a se romper.'],
    ['Estrela', '<path d="M20 4 L24.4 14.4 L35.6 15.2 L27 22.4 L29.8 33.6 L20 27.4 L10.2 33.6 L13 22.4 L4.4 15.2 L15.6 14.4Z" fill="#ffd54a" ' + K + '/>', 'Mateus 2:9', 'A estrela guiou os magos até o lugar onde estava o menino Jesus.'],
    ['Pão', '<path d="M5 26 Q4 12 20 11 Q36 12 35 26 Q35 31 30 31 H10 Q5 31 5 26Z" fill="#e3a857" ' + K + '/><path d="M13 17 l3 5 M20 15 l3 5 M27 17 l3 5" stroke="#a8743c" stroke-width="2" stroke-linecap="round"/>', 'João 6:35', 'Jesus disse: "Eu sou o pão da vida."'],
    ['Pomba', '<path d="M6 24 Q12 14 22 18 L30 12 Q34 11 35 14 L31 17 Q32 28 20 30 Q10 31 6 24Z" fill="#fff" ' + K + '/><path d="M16 20 Q20 10 27 9 Q25 18 20 22" fill="#e8eef2" ' + K + '/><circle cx="31" cy="14" r="1.2" fill="#22303c"/>', 'Gênesis 8:11', 'A pomba voltou para Noé com uma folha nova de oliveira no bico.'],
    ['Uva', '<path d="M20 5 V10 M20 8 Q26 3 31 6" stroke="#4a7a2a" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + [[14, 14], [21, 13], [28, 14], [17, 20], [24, 20], [20, 26], [14, 26], [26, 26], [20, 32]].slice(0, 8).map((p) => '<circle cx="' + p[0] + '" cy="' + (p[1] + 1) + '" r="4.6" fill="#8a4fb0" stroke="#22303c" stroke-width="1.8"/>').join(''), 'João 15:5', 'Jesus disse: "Eu sou a videira, e vocês são os ramos."'],
    ['Candeia', '<path d="M4 24 Q8 18 14 19 H28 L37 16 L33 23 Q30 31 20 31 Q8 31 4 24Z" fill="#c9774a" ' + K + '/><path d="M35 14 Q31 8 35 2 Q40 8 35 14Z" fill="#ffc83a" stroke="#f59b3a" stroke-width="1.6"/>', 'Salmos 119:105', 'A Palavra de Deus é lâmpada para os nossos pés e luz para o nosso caminho.']
  ];
  const icone = (i) => '<svg viewBox="0 0 40 40" aria-hidden="true">' + SIMB[i][1] + '</svg>';

  /* tabuleiro completo: um padrão que já obedece às regras, embaralhado sem quebrar as regras */
  function gerar(n, br, bc, c) {
    const base = [];
    for (let r = 0; r < n; r++) { base.push([]); for (let k = 0; k < n; k++) base[r].push((r * bc + Math.floor(r / br) + k) % n); }
    const faixas = c.embaralhar([...Array(n / br).keys()]), pilhas = c.embaralhar([...Array(n / bc).keys()]);
    const linhas = [].concat(...faixas.map((f) => c.embaralhar([...Array(br).keys()]).map((x) => f * br + x)));
    const cols = [].concat(...pilhas.map((p) => c.embaralhar([...Array(bc).keys()]).map((x) => p * bc + x)));
    const troca = c.embaralhar([...Array(n).keys()]);
    return linhas.map((r) => cols.map((k) => troca[base[r][k]]));
  }
  function solucoes(g, n, br, bc, lim) {
    let conta = 0;
    const pode = (r, k, v) => {
      for (let i = 0; i < n; i++) if (g[r][i] === v || g[i][k] === v) return false;
      const r0 = r - r % br, k0 = k - k % bc;
      for (let a = 0; a < br; a++) for (let b = 0; b < bc; b++) if (g[r0 + a][k0 + b] === v) return false;
      return true;
    };
    (function vai() {
      for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (g[r][k] < 0) {
        for (let v = 0; v < n && conta < lim; v++) if (pode(r, k, v)) { g[r][k] = v; vai(); g[r][k] = -1; }
        return;
      }
      conta++;
    })();
    return conta;
  }
  function furar(sol, n, br, bc, buracos, c) {
    const g = sol.map((l) => l.slice());
    let feitos = 0;
    for (const p of c.embaralhar([...Array(n * n).keys()])) {
      if (feitos >= buracos) break;
      const r = Math.floor(p / n), k = p % n, v = g[r][k];
      g[r][k] = -1;
      if (solucoes(g.map((l) => l.slice()), n, br, bc, 2) === 1) feitos++; else g[r][k] = v;
    }
    return g;
  }

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    /* [tamanho, buracos] */
    const RODADAS = [[[4, 6], [4, 8]], [[4, 10], [6, 14]], [[6, 18], [6, 22]]][nv];
    let erros = 0, dicas = 0, ronda = 0;
    const usados = new Set();

    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.chao(160, '#e8d5a8') + [0, 1, 2, 3].map((i) => '<g transform="translate(' + (64 + i * 50) + ' 70) scale(1.1)">' + SIMB[i][1] + '</g>').join(''),
        titulo: T('Sudoku bíblico'), fala: T('Cada linha, cada coluna e cada quadrado precisa ter todos os símbolos, sem repetir nenhum. Escolha um símbolo embaixo e toque nos quadradinhos vazios.'), botao: T('Começar') });
      if (!c.vivo()) return;
      rodada();
    })();

    function rodada() {
      if (!c.vivo()) return;
      if (ronda >= RODADAS.length) { terminar(); return; }
      const [n, buracos] = RODADAS[ronda];
      const br = 2, bc = n === 4 ? 2 : 3;
      const simb = n === 4 ? c.sortear([0, 1, 2, 3, 4, 5], 4) : [0, 1, 2, 3, 4, 5];
      simb.forEach((s) => usados.add(s));
      const sol = gerar(n, br, bc, c);
      const g = furar(sol, n, br, bc, buracos, c);
      const fixo = g.map((l) => l.map((v) => v >= 0));
      let atual = 0, faltam = g.flat().filter((v) => v < 0).length;

      el.innerHTML = '<div class="painel-jogo sdk">' + Painel.placar([[T('Tabuleiro'), (ronda + 1) + '/' + RODADAS.length], [T('Faltam'), faltam, 'sdk-f']]) +
        '<div class="corpo"><p class="sdk-dica">' + esc(T('Cada linha, cada coluna e cada quadrado colorido têm todos os símbolos.')) + '</p>' +
        '<div class="sdk-grade n' + n + '" role="grid" aria-label="' + esc(T('Sudoku bíblico')) + '">' +
        g.map((l, r) => '<div role="row" class="sdk-linha">' + l.map((v, k) => {
          const caixa = (Math.floor(r / br) + Math.floor(k / bc)) % 2;
          const cls = 'sdk-cel' + (caixa ? ' cx' : '') + (k % bc === bc - 1 && k < n - 1 ? ' bd' : '') + (r % br === br - 1 && r < n - 1 ? ' bb' : '') + (v >= 0 ? ' fixo' : '');
          return '<button type="button" role="gridcell" class="' + cls + '" data-r="' + r + '" data-k="' + k + '"' + (v >= 0 ? ' aria-disabled="true"' : '') +
            ' aria-label="' + esc(v >= 0 ? T(SIMB[simb[v]][0]) : T('Vazio')) + '">' + (v >= 0 ? icone(simb[v]) : '') + '</button>';
        }).join('') + '</div>').join('') + '</div>' +
        '<div class="sdk-paleta" role="radiogroup" aria-label="' + esc(T('Escolha o símbolo')) + '">' + simb.map((s, i) =>
          '<button type="button" class="sdk-simb' + (i === 0 ? ' sel' : '') + '" role="radio" aria-checked="' + (i === 0) + '" data-v="' + i + '">' + icone(s) + '<span>' + (i + 1) + '. ' + esc(T(SIMB[s][0])) + '</span></button>').join('') + '</div>' +
        '<div class="btns"><button class="btn clara" type="button" data-dica>💡 ' + esc(T('Dica')) + '</button></div>' +
        '<div class="jg-explica" aria-live="polite"></div></div></div>';

      const grade = el.querySelector('.sdk-grade'), paleta = el.querySelector('.sdk-paleta'), hF = el.querySelector('#sdk-f');
      function escolher(i) {
        atual = i;
        paleta.querySelectorAll('.sdk-simb').forEach((b) => { const s = +b.dataset.v === i; b.classList.toggle('sel', s); b.setAttribute('aria-checked', s); });
      }
      function por(b, v, ajuda) {
        const r = +b.dataset.r, k = +b.dataset.k;
        b.innerHTML = icone(simb[v]); b.classList.add('ok', ajuda ? 'dica' : 'novo'); b.setAttribute('aria-disabled', 'true');
        b.setAttribute('aria-label', T(SIMB[simb[v]][0]));
        g[r][k] = v; fixo[r][k] = true; faltam--; hF.textContent = faltam;
        if (!faltam) setTimeout(fim, 350);
      }
      grade.addEventListener('click', (e) => {
        const b = e.target.closest('.sdk-cel'); if (!b) return;
        const r = +b.dataset.r, k = +b.dataset.k;
        if (fixo[r][k]) { const v = g[r][k]; if (v >= 0) escolher(v); return; }
        if (sol[r][k] === atual) { c.som('toque'); por(b, atual); }
        else {
          erros++; c.som('erro'); b.classList.remove('errado'); void b.offsetWidth; b.classList.add('errado');
          setTimeout(() => b.classList.remove('errado'), 500);
        }
      });
      grade.addEventListener('keydown', (e) => {
        const b = e.target.closest('.sdk-cel'); if (!b) return;
        const r = +b.dataset.r, k = +b.dataset.k;
        const m = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
        if (m) { e.preventDefault(); const x = grade.querySelector('[data-r="' + ((r + m[0] + n) % n) + '"][data-k="' + ((k + m[1] + n) % n) + '"]'); if (x) x.focus(); return; }
        const d = parseInt(e.key, 10);
        if (d >= 1 && d <= n) { e.preventDefault(); escolher(d - 1); b.click(); }
      });
      paleta.addEventListener('click', (e) => { const b = e.target.closest('.sdk-simb'); if (b) { c.som('toque'); escolher(+b.dataset.v); } });
      el.querySelector('[data-dica]').onclick = () => {
        const vazios = [...grade.querySelectorAll('.sdk-cel:not(.ok):not(.fixo)')]; if (!vazios.length) return;
        const b = vazios[Math.floor(Math.random() * vazios.length)];
        dicas++; c.som('toque'); por(b, sol[+b.dataset.r][+b.dataset.k], true); b.focus({ preventScroll: true });
      };
      function fim() {
        if (!c.vivo()) return;
        c.som('acerto');
        el.querySelectorAll('.sdk-simb, [data-dica]').forEach((x) => { x.disabled = true; });
        grade.classList.add('pronto');
        const ex = el.querySelector('.jg-explica');
        const s = simb[Math.floor(Math.random() * simb.length)];
        ex.innerHTML = '<div class="explica"><b>' + esc(T('Tabuleiro completo!')) + '</b><p><span class="sdk-ic">' + icone(s) + '</span>' + esc(T(SIMB[s][3])) + '</p>' +
          '<div class="btns">' + Jogos.biblia(SIMB[s][2]) + '<button class="btn sol" type="button" data-seguir>' + esc(ronda < RODADAS.length - 1 ? T('Próximo tabuleiro') : T('Continuar')) + '</button></div></div>';
        const b = ex.querySelector('[data-seguir]'); b.focus({ preventScroll: true });
        ex.scrollIntoView({ block: 'nearest', behavior: document.documentElement.classList.contains('calmo') ? 'auto' : 'smooth' });
        b.onclick = () => { ronda++; rodada(); el.scrollIntoView({ block: 'start' }); };
      }
    }

    function terminar() {
      const falhas = erros + dicas * 2;
      const est = falhas <= 2 ? 3 : falhas <= 8 ? 2 : 1;
      c.final({ estrelas: est,
        arte: D.ceu('day') + D.chao(160, '#e8d5a8') + [...usados].slice(0, 6).map((s, i) => '<g transform="translate(' + (28 + i * 46) + ' 76) scale(1)">' + SIMB[s][1] + '</g>').join(''),
        titulo: T('Mente organizada'),
        texto: T('Você completou {n} tabuleiros com {e} erros. Cada símbolo lembra uma história da Bíblia.', { n: RODADAS.length, e: erros }),
        verso: T('Mas tudo deve ser feito com decência e ordem.'), ref: '1 Coríntios 14:40', deNovo: () => iniciar(el, c) });
    }
  }
  return { iniciar, parar() { } };
})());
