/* Tabuleiro bíblico: de 1 a 4 jogadores no mesmo aparelho. Joga o dado, anda pelas casas e responde
   às perguntas do quiz. Casas especiais fazem avançar, voltar ou jogar de novo. Ganha quem chegar
   primeiro à Nova Jerusalém. */
{
  const T = window.I18N ? I18N.t : (s, v) => v ? s.replace(/\{(\w+)\}/g, (m, n) => v[n]) : s;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const app = document.getElementById('tabuleiro-app');
  if (app && window.QUIZ) iniciar();

  function iniciar() {
    if (window.I18N) I18N.dados();
    const VOZ = window.Interacao;
    const som = (n) => { try { VOZ && VOZ.som[n] && VOZ.som[n](); } catch (e) { } };
    const embaralhar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

    const FIM = 35;
    /* casas especiais: [tipo, texto, passos] */
    const ESPECIAIS = {
      5: ['avanca', 'A arca de Noé te levou em segurança: avance 2 casas!', 2],
      9: ['volta', 'Como Jonas, você fugiu de Deus: volte 3 casas.', -3],
      11: ['estrela', 'Davi confiou em Deus e venceu o gigante: jogue de novo!', 0],
      13: ['avanca', 'O mar se abriu para o povo passar: avance 3 casas!', 3],
      17: ['volta', 'O povo reclamou no deserto: volte 2 casas.', -2],
      20: ['estrela', 'O filho que estava perdido voltou para casa: jogue de novo!', 0],
      22: ['avanca', 'Jesus disse: Venham, sigam-me! Avance 2 casas.', 2],
      26: ['volta', 'Pedro teve medo e afundou na água: volte 2 casas.', -2],
      29: ['avanca', 'Pentecostes: o Espírito Santo deu força aos discípulos! Avance 2 casas.', 2],
      32: ['volta', 'Os discípulos dormiram no Getsêmani: volte 3 casas.', -3]
    };
    const ICONE = { inicio: '🏁', fim: '✨', pergunta: '?', avanca: '➜', volta: '↩', estrela: '★' };
    const tipoDe = (i) => i === 0 ? 'inicio' : i === FIM ? 'fim' : ESPECIAIS[i] ? ESPECIAIS[i][0] : 'pergunta';
    const CORES = ['#e8503a', '#3aa6dd', '#7cc36b', '#8b5aa8'];

    let jogadores = [], vez = 0, ocupado = false, baralho = [];
    const pergunta = () => { if (!baralho.length) baralho = embaralhar(QUIZ); return baralho.pop(); };

    function telaInicio() {
      app.innerHTML = `<div class="painel-jogo"><div class="corpo tb-inicio">
        <h3>${esc(T('Quantos jogadores?'))}</h3>
        <div class="tb-qtd">${[1, 2, 3, 4].map((n) => `<button class="btn ${n === 2 ? 'sol' : 'clara'}" type="button" data-n="${n}">${n}</button>`).join('')}</div>
        <ul class="av-lista tb-regras">
          <li>${esc(T('Na sua vez, jogue o dado e ande as casas.'))}</li>
          <li>${esc(T('Caiu numa casa de pergunta? Acertou, fica e ganha uma estrela. Errou, volta para onde estava.'))}</li>
          <li>${esc(T('As casas especiais contam histórias da Bíblia e fazem você avançar, voltar ou jogar de novo.'))}</li>
          <li>${esc(T('Ganha quem chegar primeiro à Nova Jerusalém!'))}</li>
        </ul></div></div>`;
      app.querySelector('.tb-qtd').addEventListener('click', (e) => {
        const b = e.target.closest('[data-n]'); if (!b) return;
        jogadores = Array.from({ length: +b.dataset.n }, (_, i) => ({ nome: T('Jogador {n}', { n: i + 1 }), cor: CORES[i], pos: 0, estrelas: 0 }));
        vez = 0; ocupado = false; baralho = embaralhar(QUIZ);
        telaJogo();
      });
    }

    function telaJogo() {
      app.innerHTML = `<div class="tb">
        <div class="tb-topo"><div class="tb-vez" id="tb-vez"></div>
          <div class="tb-acoes"><div class="tb-dado" id="tb-dado" aria-live="polite">🎲</div><button class="btn sol" type="button" id="tb-jogar">${esc(T('Jogar o dado'))}</button></div></div>
        <div class="tb-placar" id="tb-placar"></div>
        <div class="tb-grade" id="tb-grade"></div>
        <div class="tb-msg" id="tb-msg" role="status"></div>
        <div class="tb-painel" id="tb-painel" hidden></div>
        <div class="btns" style="justify-content:center;margin-top:12px"><button class="chip" type="button" id="tb-novo">${esc(T('Novo jogo'))}</button></div>
      </div>`;
      montarGrade(); atualizar();
      app.querySelector('#tb-jogar').onclick = jogar;
      app.querySelector('#tb-novo').onclick = telaInicio;
    }

    /* o caminho em zigue-zague: 6 colunas no celular, 9 no computador */
    let colunas = 0;
    function montarGrade() {
      const g = app.querySelector('#tb-grade'); if (!g) return;
      colunas = app.clientWidth < 560 ? 6 : 9;
      const linhas = Math.ceil((FIM + 1) / colunas);
      g.style.gridTemplateColumns = `repeat(${colunas}, minmax(0, 1fr))`;
      let html = '';
      for (let i = 0; i <= FIM; i++) {
        const l = Math.floor(i / colunas), c = l % 2 ? colunas - 1 - (i % colunas) : i % colunas;
        const tp = tipoDe(i);
        html += `<div class="tb-casa tb-${tp}" style="grid-row:${linhas - l};grid-column:${c + 1}" data-c="${i}" title="${esc(ESPECIAIS[i] ? T(ESPECIAIS[i][1]) : '')}">
          <span class="tb-num">${i === 0 ? esc(T('Início')) : i === FIM ? esc(T('Nova Jerusalém')) : i}</span><span class="tb-ico" aria-hidden="true">${ICONE[tp]}</span><span class="tb-peoes"></span></div>`;
      }
      g.innerHTML = html;
      desenharPeoes();
    }
    addEventListener('resize', () => { const n = app.clientWidth < 560 ? 6 : 9; if (n !== colunas) montarGrade(); });

    function desenharPeoes() {
      app.querySelectorAll('.tb-peoes').forEach((p) => { p.innerHTML = ''; });
      jogadores.forEach((j, k) => {
        const c = app.querySelector(`.tb-casa[data-c="${j.pos}"] .tb-peoes`);
        if (c) c.insertAdjacentHTML('beforeend', `<i class="tb-peao${k === vez ? ' vez' : ''}" style="--c:${j.cor}" title="${esc(j.nome)}">${k + 1}</i>`);
      });
    }
    function atualizar() {
      const j = jogadores[vez];
      app.querySelector('#tb-vez').innerHTML = `<i class="tb-peao" style="--c:${j.cor}">${vez + 1}</i> ${esc(T('Vez de {n}', { n: j.nome }))}`;
      app.querySelector('#tb-placar').innerHTML = jogadores.map((x, k) => `<span class="${k === vez ? 'vez' : ''}"><i class="tb-peao" style="--c:${x.cor}">${k + 1}</i> ${esc(x.nome)} · ${esc(T('casa {n}', { n: x.pos }))} · ★ ${x.estrelas}</span>`).join('');
      desenharPeoes();
    }
    const msg = (t) => { app.querySelector('#tb-msg').textContent = t; };

    async function andar(j, passos) {
      const dir = Math.sign(passos);
      for (let k = 0; k < Math.abs(passos); k++) {
        const n = j.pos + dir; if (n < 0 || n > FIM) break;
        j.pos = n; som('toque'); desenharPeoes(); await esperar(260);
      }
      atualizar();
    }

    async function jogar() {
      if (ocupado) return; ocupado = true;
      const j = jogadores[vez], bt = app.querySelector('#tb-jogar'), dado = app.querySelector('#tb-dado');
      bt.disabled = true; msg('');
      let n = 1;
      for (let k = 0; k < 10; k++) { n = 1 + Math.floor(Math.random() * 6); dado.textContent = '⚀⚁⚂⚃⚄⚅'[n - 1]; dado.classList.toggle('gira'); await esperar(70); }
      msg(T('{n} tirou {d}!', { n: j.nome, d: n }));
      const antes = j.pos;
      await andar(j, Math.min(n, FIM - j.pos));
      let deNovo = false;
      if (j.pos === FIM) return vitoria(j);
      const esp = ESPECIAIS[j.pos];
      if (esp) {
        await aviso(esp[0], T(esp[1]));
        if (esp[2]) { await andar(j, esp[2]); if (j.pos === FIM) return vitoria(j); }
        else deNovo = true;
      } else {
        const ok = await perguntar(j);
        if (ok) { j.estrelas++; } else { await andar(j, antes - j.pos); }
      }
      if (!deNovo) vez = (vez + 1) % jogadores.length;
      atualizar(); bt.disabled = false; ocupado = false;
      if (jogadores.length > 1) msg(T('Agora é a vez de {n}.', { n: jogadores[vez].nome }));
    }

    const painel = () => app.querySelector('#tb-painel');
    function abrir(html) { const p = painel(); p.innerHTML = `<div class="av-caixa">${html}</div>`; p.hidden = false; const b = p.querySelector('button'); if (b) b.focus({ preventScroll: true }); }
    function fechar() { const p = painel(); p.hidden = true; p.innerHTML = ''; }

    function aviso(tipo, texto) {
      som(tipo === 'volta' ? 'erro' : 'brilho');
      return new Promise((ok) => {
        abrir(`<p class="av-sub">${esc(T({ avanca: 'Casa de bênção', volta: 'Casa de cuidado', estrela: 'Casa da estrela' }[tipo]))}</p><h3>${ICONE[tipo]} ${esc(texto)}</h3><div class="btns"><button class="btn sol" type="button">${esc(T('Ok'))}</button></div>`);
        painel().querySelector('button').onclick = () => { fechar(); ok(); };
      });
    }
    function perguntar(j) {
      const q = pergunta();
      const ops = q[1].map((o, i) => [o, i]);
      return new Promise((ok) => {
        abrir(`<p class="av-sub">${esc(T('Pergunta para {n}', { n: j.nome }))}</p><h3>${esc(q[0])}</h3><div class="av-ops">${ops.map(([o, i]) => `<button class="btn clara" type="button" data-i="${i}">${esc(o)}</button>`).join('')}</div>`);
        painel().querySelector('.av-ops').addEventListener('click', (e) => {
          const b = e.target.closest('[data-i]'); if (!b || painel().querySelector('.tb-resp')) return;
          const certo = +b.dataset.i === q[2];
          som(certo ? 'acerto' : 'erro');
          b.classList.add(certo ? 'tb-certo' : 'av-errou');
          if (!certo) painel().querySelector(`[data-i="${q[2]}"]`).classList.add('tb-certo');
          painel().querySelector('.av-caixa').insertAdjacentHTML('beforeend', `<div class="tb-resp"><p><b>${esc(T(certo ? 'Acertou! Você ganhou uma estrela.' : 'Não foi dessa vez: volte para onde estava.'))}</b> ${esc(q[3] || '')}${q[4] ? ' (' + esc(window.I18N && I18N.ref ? I18N.ref(q[4]) : q[4]) + ')' : ''}</p><div class="btns"><button class="btn sol" type="button" id="tb-ok">${esc(T('Continuar'))}</button></div></div>`);
          const c = painel().querySelector('#tb-ok'); c.focus({ preventScroll: true });
          c.onclick = () => { fechar(); ok(certo); };
        });
      });
    }
    function vitoria(j) {
      som('vitoria'); if (VOZ) VOZ.confete(160);
      const ranking = jogadores.slice().sort((a, b) => b.pos - a.pos || b.estrelas - a.estrelas);
      abrir(`<div style="text-align:center"><h3>✨ ${esc(T('{n} chegou à Nova Jerusalém!', { n: j.nome }))}</h3>
        <p>${esc(T('“Eis que faço novas todas as coisas.”'))} (${esc(window.I18N && I18N.ref ? I18N.ref('Apocalipse 21:5') : 'Apocalipse 21:5')})</p>
        <ol class="av-lista" style="text-align:left;display:inline-grid">${ranking.map((x) => `<li>${esc(x.nome)} · ★ ${x.estrelas}</li>`).join('')}</ol>
        <div class="btns" style="justify-content:center"><button class="btn sol" type="button" id="tb-denovo">${esc(T('Jogar de novo'))}</button></div></div>`);
      painel().querySelector('#tb-denovo').onclick = telaInicio;
      ocupado = false;
    }

    telaInicio();
    if (location.hostname === 'localhost') window.__tb = { get jogadores() { return jogadores; }, jogar, ESPECIAIS };
  }
}
