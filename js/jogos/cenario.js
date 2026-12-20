/* Monte seu cenário: escolha um fundo e arraste pessoas, animais, plantas e casas para montar uma cena.
   Na "cena livre" vale tudo; nos desafios, a lista mostra o que a história bíblica precisa ter.
   Usa o palco comum (js/nucleo/palco.js). Cada desafio guarda a própria cena no aparelho. */
Jogos.registrar('cenario', (() => {
  /* [id, título, referência, fundo sugerido, [[peças aceitas], quantas]] */
  const DESAFIOS = [
    ['eden', 'O jardim do Éden', 'Gênesis 2:8-9', 'jardim', [[['arvore-frutos'], 2], [['leao'], 1], [['ovelha', 'cordeiro'], 1], [['flores'], 1]]],
    ['noe', 'Os animais entram na arca', 'Gênesis 7:8-9', 'campo', [[['arca'], 1], [['elefante'], 2], [['girafa'], 2], [['arcoiris'], 1]]],
    ['sinai', 'Moisés no monte Sinai', 'Êxodo 19:16-20', 'monte', [[['profeta'], 1], [['tabuas'], 1], [['nuvem'], 1], [['fogo'], 1]]],
    ['pastor', 'O bom pastor', 'João 10:11', 'campo', [[['pastor'], 1], [['ovelha', 'cordeiro'], 3], [['arvore', 'palmeira', 'arbusto'], 1]]],
    ['belem', 'Nasceu Jesus', 'Lucas 2:7', 'noite', [[['manjedoura'], 1], [['maria'], 1], [['jose'], 1], [['estrela'], 1], [['ovelha', 'cordeiro', 'jumento'], 1]]],
    ['pesca', 'A pesca maravilhosa', 'Lucas 5:4-6', 'mar', [[['barco'], 1], [['jesus', 'jesus-abre'], 1], [['pescador'], 1], [['peixe'], 3]]],
    ['criancas', 'Jesus e as crianças', 'Marcos 10:14', 'campo', [[['jesus', 'jesus-abre'], 1], [['menino'], 1], [['menina'], 1], [['mulher', 'mulher2'], 1]]],
    ['tumulo', 'O túmulo vazio', 'Mateus 28:5-6', 'jardim', [[['tumulo'], 1], [['anjo'], 1], [['mulher', 'mulher2', 'maria'], 2]]]
  ];
  let est = null, ed = null;

  function iniciar(el, c) {
    const T = c.T, esc = c.esc;
    est = Object.assign({ d: 'livre', cenas: {}, feitos: [], g: 'pessoas' }, c.guarda.ler('cenario', {}));
    if (!est.cenas || typeof est.cenas !== 'object') est.cenas = {};
    if (!Array.isArray(est.feitos)) est.feitos = [];
    const desafio = () => DESAFIOS.find((d) => d[0] === est.d) || null;
    const cenaDe = (id) => {
      if (!est.cenas[id]) { const d = DESAFIOS.find((x) => x[0] === id); est.cenas[id] = { f: d ? d[3] : 'campo', p: [] }; }
      return est.cenas[id];
    };
    el.innerHTML = `<div class="pl">
      <div class="pl-lado">
        <label class="ct-campo">${esc(T('O que montar'))}<select id="cn-desafio">
          <option value="livre">${esc(T('Cena livre'))}</option>
          ${DESAFIOS.map((d) => `<option value="${d[0]}">${esc(T(d[1]))} · ${esc(c.ref(d[2]))}</option>`).join('')}
        </select></label>
        <div id="cn-lista"></div>
      </div>
      <div class="pl-principal">
        <div class="pl-palco" id="cn-palco"></div>
        <div class="pl-sel" id="cn-sel">${Palco.barraSelecao()}</div>
        <p class="pl-dica" id="cn-dica">${esc(T('Toque numa figura para pôr na cena. Depois arraste para mudar de lugar.'))}</p>
        <div id="cn-paleta"></div>
        <details class="pl-mais"><summary>🏞️ ${esc(T('Trocar o fundo'))}</summary><div class="pl-fundos" id="cn-fundos"></div></details>
        <div class="btns">
          <button class="btn mini" type="button" data-acao="desfazer">↩️ ${esc(T('Desfazer'))}</button>
          <button class="btn mini" type="button" id="cn-limpar">🧹 ${esc(T('Limpar'))}</button>
          <button class="btn sol mini" type="button" id="cn-salvar">${esc(T('Salvar imagem'))}</button>
          <button class="btn azul mini" type="button" id="cn-imprimir">${esc(T('Imprimir'))}</button>
        </div>
      </div>
    </div>`;
    const $ = (s) => el.querySelector(s);
    const guardar = () => c.guarda.por('cenario', est);
    const sel = $('#cn-sel');
    sel.querySelectorAll('button').forEach((b) => { b.disabled = true; });
    ed = Palco.editor($('#cn-palco'), {
      cena: cenaDe(est.d), rotulo: T('Cena'),
      mudou: () => { guardar(); lista(); },
      selecao: (p) => { sel.querySelectorAll('button').forEach((b) => { b.disabled = !p; }); }
    });
    function paleta() { $('#cn-paleta').innerHTML = Palco.paleta(est.g, false); }
    function fundos() { $('#cn-fundos').innerHTML = Palco.fundos(ed.cena.f); }
    /* lista do desafio: o que já está na cena */
    function lista() {
      const d = desafio(), box = $('#cn-lista');
      if (!d) {
        box.innerHTML = `<p class="pl-dica">${esc(T('Monte a cena que quiser: uma história da Bíblia, um lugar daquela época ou o seu jeito de ver a criação de Deus.'))}</p>`;
        return;
      }
      const conta = (ids) => ed.cena.p.filter((p) => ids.includes(p.i)).length;
      const itens = d[4].map(([ids, n]) => ({ ids, n, tem: Math.min(n, conta(ids)) }));
      const pronto = itens.every((x) => x.tem >= x.n);
      box.innerHTML = `<h3 class="pl-tit">${esc(T(d[1]))}</h3><p class="pl-dica">${esc(T('Ponha na cena:'))}</p><ul class="pl-lista">${itens.map((x) =>
        `<li class="${x.tem >= x.n ? 'ok' : ''}"><span class="pl-mini">${Palco.miniatura(x.ids[0])}</span><span>${esc(Palco.nome(x.ids[0]))}${x.n > 1 ? ' × ' + x.n : ''}</span><b>${x.tem >= x.n ? '✓' : x.tem + '/' + x.n}</b></li>`).join('')}</ul>
        ${pronto ? `<div class="pl-pronto"><b>🎉 ${esc(T('Cena completa!'))}</b><p>${esc(T('Agora leia a história na Bíblia.'))}</p>${c.biblia(d[2])}</div>` : `<p class="pl-ref">${esc(c.ref(d[2]))}</p>`}`;
      if (pronto && !est.feitos.includes(d[0])) {
        est.feitos.push(d[0]); guardar();
        /* conclui antes do som: o som de vitória sozinho contaria como 3 estrelas */
        if (window.Progresso) Progresso.concluir('cenario', { estrelas: est.feitos.length >= 6 ? 3 : est.feitos.length >= 3 ? 2 : 1 });
        c.som('vitoria'); if (c.voz && c.voz.confete) c.voz.confete(80);
      }
      el.querySelectorAll('#cn-desafio option').forEach((o) => { const f = est.feitos.includes(o.value); o.textContent = o.textContent.replace(/^✓ /, '') ; if (f) o.textContent = '✓ ' + o.textContent; });
    }
    function trocarDesafio(id) {
      est.d = id; guardar();
      ed.trocar(cenaDe(id)); fundos(); lista();
      $('#cn-desafio').value = id;
    }
    el.addEventListener('click', (e) => {
      const g = e.target.closest('[data-grupo]'); if (g) { est.g = g.dataset.grupo; guardar(); paleta(); return; }
      const p = e.target.closest('[data-peca]'); if (p) { ed.por(p.dataset.peca); c.som('toque'); return; }
      const f = e.target.closest('[data-fundo]'); if (f) { ed.fundo(f.dataset.fundo); fundos(); c.som('toque'); return; }
      const a = e.target.closest('[data-acao]');
      if (a) { if (ed.acao(a.dataset.acao) && a.dataset.acao === 'desfazer') fundos(); return; }
      if (e.target.closest('#cn-limpar')) { if (ed.cena.p.length && confirm(T('Tirar todas as figuras desta cena?'))) ed.acao('limpar'); return; }
      if (e.target.closest('#cn-salvar')) {
        Palco.png(Palco.svg(ed.cena, { w: 1280, h: 800 }), 1280, 800, 'cena-biblia-em-desenhos.png');
        if (window.Progresso && ed.cena.p.length) Progresso.concluir('cenario', { estrelas: 1 });
        return;
      }
      if (e.target.closest('#cn-imprimir')) Palco.imprimir(Palco.svg(ed.cena), T('Monte seu cenário'), true);
    });
    $('#cn-desafio').addEventListener('change', (e) => trocarDesafio(e.target.value));
    $('#cn-desafio').value = desafio() ? est.d : 'livre';
    if (!desafio()) est.d = 'livre';
    paleta(); fundos(); lista();
  }
  return { iniciar, parar() { ed = null; } };
})());
