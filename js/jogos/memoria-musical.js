/* Memória musical (H05, que absorve C13 e H03): quatro instrumentos tocam uma sequência que cresce a cada rodada;
   a pessoa repete na mesma ordem. Errou? A sequência toca de novo (até três vezes). */
Jogos.registrar('memoria-musical', (() => {
  /* [instrumento, nome, nota, cor] */
  const PADS = [
    ['harpa', 'Harpa', 'C4', '#3aa6dd'],
    ['flauta', 'Flauta', 'G5', '#2fbf4a'],
    ['tamborim', 'Tamborim', 'C3', '#e8503a'],
    ['campainhas', 'Campainhas de ouro', 'E6', '#ffc83a']
  ];
  let vivo = false, timers = [];
  const espera = (ms) => new Promise((r) => timers.push(setTimeout(r, ms)));

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    const meta = [5, 7, 9][nv], passo = [720, 620, 520][nv];
    let seq = [], pos = 0, erros = 0, ouvindo = true;
    vivo = true;
    const tocar = (i, dur) => {
      const p = PADS[i]; Musica.nota(p[0], p[2], 0, dur || .4, p[0] === 'tamborim' ? .6 : .5);
      const b = el.querySelector('.mm-pad[data-i="' + i + '"]'); if (b) { b.classList.add('luz'); timers.push(setTimeout(() => b.classList.remove('luz'), Math.min(380, passo - 120))); }
    };
    (async () => {
      await Painel.conversa(el, { arte: '<rect width="320" height="200" fill="#2a2350"/>' + PADS.map((p, i) => '<g transform="translate(' + ((i % 2) * 150 + 10) + ' ' + (Math.floor(i / 2) * 96 + 4) + ') scale(.46)"><rect width="320" height="200" rx="30" fill="' + p[3] + '"/>' + Musica.DESENHOS[p[0]] + '</g>').join(''),
        titulo: T('Memória musical'), fala: T('Os instrumentos vão tocar uma sequência. Ouça com atenção e toque na mesma ordem. A cada rodada, entra mais um som.'), ref: '1 Crônicas 15:16', botao: T('Começar') });
      if (!c.vivo()) return;
      el.innerHTML = '<div class="painel-jogo mm"><div class="corpo">' + Painel.placar([[T('Sequência'), '0/' + meta, 'mm-n'], [T('Erros'), '0', 'mm-e']]) +
        '<p class="mm-msg" aria-live="polite"></p><div class="mm-grade">' + PADS.map((p, i) => '<button type="button" class="mm-pad" data-i="' + i + '" style="--c:' + p[3] + '" disabled><svg viewBox="0 0 320 200" aria-hidden="true">' + Musica.DESENHOS[p[0]] + '</svg><span>' + esc(T(p[1])) + '</span></button>').join('') + '</div>' +
        '<p class="mm-dica">' + esc(T('No computador, use as teclas de 1 a 4.')) + '</p></div></div>';
      Musica.aviso(el.querySelector('.corpo'), T);
      const msg = el.querySelector('.mm-msg'), grade = el.querySelector('.mm-grade');
      const liberar = (sim) => { ouvindo = !sim; grade.querySelectorAll('.mm-pad').forEach((b) => { b.disabled = !sim; }); };
      let fim = null;
      const acabou = new Promise((r) => { fim = r; });
      async function tocarSeq() {
        liberar(false); msg.textContent = T('Ouça...');
        await espera(600);
        for (const i of seq) { if (!vivo || !c.vivo()) return; tocar(i); await espera(passo); }
        if (!vivo || !c.vivo()) return;
        pos = 0; liberar(true); msg.textContent = T('Sua vez! Toque na mesma ordem.');
      }
      async function nova() {
        seq.push(Math.floor(Math.random() * PADS.length));
        el.querySelector('#mm-n').textContent = (seq.length - 1) + '/' + meta;
        await tocarSeq();
      }
      async function apertar(i) {
        if (ouvindo || !vivo) return;
        tocar(i, .3);
        if (i === seq[pos]) {
          pos++;
          if (pos === seq.length) {
            liberar(false); el.querySelector('#mm-n').textContent = seq.length + '/' + meta;
            if (seq.length >= meta) { msg.textContent = T('Muito bem!'); await espera(700); fim(true); return; }
            msg.textContent = T('Isso! Agora com mais um som.'); await espera(900); nova();
          }
        } else {
          erros++; el.querySelector('#mm-e').textContent = erros; liberar(false);
          if (window.Interacao) Interacao.som.erro();
          if (erros >= 3) { msg.textContent = T('Fim das tentativas.'); await espera(900); fim(false); return; }
          msg.textContent = T('Ops! Ouça de novo.'); await espera(900); tocarSeq();
        }
      }
      grade.addEventListener('pointerdown', (e) => { const b = e.target.closest('.mm-pad'); if (b && !b.disabled) { e.preventDefault(); apertar(+b.dataset.i); } });
      grade.addEventListener('keydown', (e) => { const b = e.target.closest('.mm-pad'); if (b && !b.disabled && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); apertar(+b.dataset.i); } });
      const tecla = (e) => { if (!el.isConnected || !vivo) return document.removeEventListener('keydown', tecla); const i = '1234'.indexOf(e.key); if (i >= 0 && !e.repeat) { e.preventDefault(); apertar(i); } };
      document.addEventListener('keydown', tecla);
      nova();
      const ok = await acabou;
      document.removeEventListener('keydown', tecla);
      if (!c.vivo()) return;
      const chegou = ok ? meta : seq.length - 1;
      c.final({ estrelas: !ok ? 1 : erros === 0 ? 3 : erros === 1 ? 2 : 1,
        arte: '<rect width="320" height="200" fill="#2a2350"/>' + PADS.map((p, i) => '<g transform="translate(' + (i * 78 + 8) + ' 70) scale(.22)"><rect width="320" height="200" rx="30" fill="' + p[3] + '"/>' + Musica.DESENHOS[p[0]] + '</g>').join('') + D.estrela(160, 40, 16, '#ffc83a'),
        titulo: ok ? T('Memória de músico') : T('Quase lá!'),
        texto: T('Você lembrou uma sequência de {n} sons, com {e} erros.', { n: chegou, e: erros }),
        verso: T('Cantem ao Senhor um cântico novo.'), ref: 'Salmos 96:1', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { vivo = false; timers.forEach(clearTimeout); timers = []; if (window.Musica) Musica.parar(); } };
})());
