/* Escape room bíblico (C12): uma sala de rolos com a porta trancada por um cadeado de números.
   1) achar na sala os objetos que guardam enigmas (motor cena-busca);
   2) cada enigma tem um número como resposta (Painel.escolha ou Painel.montar);
   3) girar o cadeado com os números. Para os maiores, a ordem é a das histórias na Bíblia. */
Jogos.registrar('escape', (() => {
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const CANTARO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-7 -34 H7 L5 -28 Q16 -20 16 -10 Q16 0 0 0 Q-16 0 -16 -10 Q-16 -20 -5 -28Z" fill="#c9774a" ' + K + '/><path d="M-14 -14 H14" stroke="#f3e6c8" stroke-width="3"/></g>';
  const CANDEIA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-16 -4 Q-14 -12 -6 -12 H8 L18 -15 L14 -7 Q10 0 0 0 Q-12 0 -16 -4Z" fill="#c9774a" ' + K + '/><path d="M16 -17 Q12 -23 16 -30 Q21 -23 16 -17Z" fill="#ffc83a" stroke="#f59b3a" stroke-width="1.6"/></g>';
  const TABUINHA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-12" y="-16" width="24" height="16" rx="3" fill="#c9a77a" ' + K + '/><path d="M-8 -11 h16 M-8 -6 h12" stroke="#7a5a3a" stroke-width="1.6"/></g>';
  /* objetos que podem guardar um enigma: [nome, desenho, x, y, r] */
  const OBJ = [
    ['O rolo', () => D.rolo(150, 50, .62), 150, 50, 14],
    ['O cântaro', () => CANTARO(232, 170, .8), 232, 158, 14],
    ['A candeia', () => CANDEIA(58, 128, .8), 60, 120, 13],
    ['O cesto', () => D.cesto(140, 178, .7), 140, 171, 13],
    ['A tabuinha', () => TABUINHA(204, 94, .85), 204, 87, 12]
  ];
  /* enigmas: [número, pergunta, explicação, referência, ordem da história na Bíblia, nível mínimo, tipo, nome da história] */
  const ENIG = [
    [6, 'Em quantos dias Deus fez os céus, a terra e tudo o que há neles, antes de descansar?', 'Deus fez tudo em seis dias e descansou no sétimo.', 'Gênesis 2:2', 0, 0, '', 'A criação'],
    [8, 'Quantas pessoas entraram na arca e foram salvas do dilúvio?', 'Noé, a mulher dele, os três filhos e as três noras: oito pessoas.', '1 Pedro 3:20', 1, 1, '', 'A arca de Noé'],
    [5, 'Coloque em ordem os cinco livros da Lei, escritos por Moisés. Quantos livros são?', 'Gênesis, Êxodo, Levítico, Números e Deuteronômio: cinco livros.', 'Deuteronômio 31:24', 2, 1, 'montar', 'Os livros da Lei'],
    [7, 'No sétimo dia, quantas voltas o povo deu ao redor de Jericó?', 'No sétimo dia, deram sete voltas, e as muralhas caíram.', 'Josué 6:15', 3, 0, '', 'As muralhas de Jericó'],
    [5, 'Quantas pedras lisas Davi pegou no riacho antes de enfrentar Golias?', 'Davi escolheu cinco pedras lisas e as pôs na sua bolsa de pastor.', '1 Samuel 17:40', 4, 0, '', 'Davi e Golias'],
    [4, 'Na fornalha acesa, quantos homens o rei viu andando no meio do fogo?', 'Foram jogados três amigos, mas o rei viu quatro: Deus estava com eles.', 'Daniel 3:25', 6, 1, '', 'A fornalha acesa'],
    [3, 'Quantos dias e quantas noites Jonas ficou dentro do grande peixe?', 'Jonas ficou três dias e três noites dentro do peixe e orou a Deus.', 'Jonas 1:17', 5, 0, '', 'Jonas e o grande peixe'],
    [2, 'Quantos peixes o menino tinha, junto com os cinco pães?', 'Eram cinco pães e dois peixes, e Jesus alimentou uma multidão.', 'João 6:9', 7, 0, '', 'Os pães e os peixes'],
    [1, 'Dez leprosos foram curados por Jesus. Quantos voltaram para agradecer?', 'Só um voltou para agradecer, louvando a Deus em voz alta.', 'Lucas 17:15-16', 8, 1, '', 'Os dez leprosos']
  ];
  const LIVROS = ['Gênesis', 'Êxodo', 'Levítico', 'Números', 'Deuteronômio'];

  const SALA = () => '<rect width="320" height="200" fill="#c9b08a"/>' +
    [30, 62, 94, 126].map((y, i) => '<path d="M0 ' + y + ' H320" stroke="#b39a74" stroke-width="2"/>' + [0, 1, 2, 3, 4, 5, 6].map((j) => '<path d="M' + (j * 52 + (i % 2) * 26) + ' ' + (y - 32) + ' V' + y + '" stroke="#b39a74" stroke-width="2"/>').join('')).join('') +
    '<rect x="26" y="30" width="56" height="50" rx="4" fill="#9fd4f5" stroke="#22303c" stroke-width="3"/><path d="M54 30 V80 M26 55 H82" stroke="#7a5a3a" stroke-width="4"/>' +
    '<rect y="150" width="320" height="50" fill="#8a6a4a"/><path d="M0 150 H320" stroke="#22303c" stroke-width="2.4"/>' +
    '<rect x="252" y="58" width="52" height="94" rx="4" fill="#7a4a24" stroke="#22303c" stroke-width="3"/><path d="M265 64 V146 M278 64 V146 M291 64 V146" stroke="#5e3a1e" stroke-width="2"/>' +
    '<rect x="256" y="98" width="20" height="18" rx="3" fill="#c9a24a" stroke="#22303c" stroke-width="2.4"/><path d="M260 98 V92 Q266 84 272 92 V98" fill="none" stroke="#22303c" stroke-width="2.4"/>' +
    '<rect x="102" y="28" width="7" height="122" fill="#7a4a24" stroke="#22303c" stroke-width="2"/><rect x="235" y="28" width="7" height="122" fill="#7a4a24" stroke="#22303c" stroke-width="2"/><rect x="108" y="140" width="128" height="6" fill="#8a5a33" stroke="#22303c" stroke-width="2"/>' +
    '<rect x="108" y="60" width="128" height="6" fill="#8a5a33" stroke="#22303c" stroke-width="2"/><rect x="108" y="98" width="128" height="6" fill="#8a5a33" stroke="#22303c" stroke-width="2"/>' +
    [118, 132, 220].map((x) => '<rect x="' + (x - 6) + '" y="38" width="12" height="22" rx="4" fill="#d9c08a" stroke="#22303c" stroke-width="2"/>').join('') +
    [178, 228].map((x) => '<rect x="' + (x - 7) + '" y="74" width="14" height="24" rx="5" fill="#b07a4a" stroke="#22303c" stroke-width="2"/>').join('') +
    '<rect x="16" y="128" width="82" height="8" fill="#a0703f" stroke="#22303c" stroke-width="2.4"/>';
  const FRENTE = () => '<rect x="22" y="136" width="8" height="38" fill="#8a5a33" stroke="#22303c" stroke-width="2"/><rect x="84" y="136" width="8" height="38" fill="#8a5a33" stroke="#22303c" stroke-width="2"/>' +
    '<rect x="160" y="40" width="12" height="20" rx="4" fill="#d9c08a" stroke="#22303c" stroke-width="2"/><rect x="186" y="76" width="12" height="22" rx="5" fill="#b07a4a" stroke="#22303c" stroke-width="2"/>' +
    '<path d="M206 176 q10 -16 24 -8 q14 -6 20 10Z" fill="#a09080" stroke="#22303c" stroke-width="2"/>';

  let atual = null;
  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    const nObj = [3, 3, 4][nv];
    let erros = 0, ajudas = 0;
    /* enigmas com números diferentes, para o código não confundir */
    const pool = c.embaralhar(ENIG.filter((e) => e[5] <= nv));
    const escolhidos = [];
    for (const e of pool) if (escolhidos.length < nObj && !escolhidos.some((x) => x[0] === e[0])) escolhidos.push(e);
    const objs = c.sortear(OBJ, nObj);
    const caderno = [];

    (async () => {
      await Painel.conversa(el, { arte: SALA() + objs.map((o) => o[1]()).join('') + FRENTE(),
        titulo: T('A sala dos rolos'), fala: T('A porta da sala onde se guardavam os rolos das Escrituras está trancada, com um cadeado de {n} números. Ache os objetos que guardam os enigmas: cada resposta é um número do código.', { n: nObj }),
        botao: T('Procurar na sala') });
      if (!c.vivo()) return;
      await new Promise((ok) => {
        el.innerHTML = '<p class="jg-sub">' + esc(T('Ache os objetos que guardam os enigmas')) + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Busca.criar(caixa, { titulo: T('A sala dos rolos'), cena: SALA(), frente: FRENTE(), ajuda: nv === 0 ? 10 : 20,
          alvos: objs.map((o) => ({ nome: T(o[0]), svg: o[1](), x: o[2], y: o[3], r: o[4] })),
          aoFim: (e) => { erros += e.erros; ajudas += e.ajudas; atual = null; setTimeout(ok, 700); } });
      });
      for (let i = 0; i < nObj; i++) {
        if (!c.vivo()) return;
        const o = objs[i], E = escolhidos[i];
        const topo = '<div class="esc-topo"><svg viewBox="' + (o[2] - 22) + ' ' + (o[3] - 22) + ' 44 44" aria-hidden="true">' + o[1]() + '</svg><span>' + esc(T('Enigma {n} de {t}', { n: i + 1, t: nObj })) + ' · ' + esc(T(o[0])) + '</span></div>';
        if (E[6] === 'montar') {
          erros += await Painel.montar(el, { titulo: T('Coloque em ordem os cinco livros da Lei, escritos por Moisés.'), sub: T('Enigma {n} de {t}', { n: i + 1, t: nObj }) + ' · ' + T(o[0]), partes: LIVROS.map((l) => T(l)) });
          if (!c.vivo()) return;
          await Painel.conversa(el, { titulo: T('São cinco livros!'), fala: T(E[2]), ref: E[3], botao: T('Guardar o número {n}', { n: E[0] }) });
        } else {
          const nums = [E[0]].concat(c.sortear([1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== E[0]), 3)).sort((a, b) => a - b);
          erros += await Painel.escolha(el, { topo, pergunta: T(E[1]), opcoes: nums.map(String), certa: nums.indexOf(E[0]), embaralhar: false,
            explica: T(E[2]) + ' ' + T('O número é {n}.', { n: E[0] }), ref: E[3], seguir: T('Guardar o número {n}', { n: E[0] }) });
        }
        caderno.push({ obj: o, E });
      }
      if (!c.vivo()) return;
      cadeado();
    })();

    function cadeado() {
      const ordem = nv === 2 ? caderno.slice().sort((a, b) => a.E[4] - b.E[4]) : caderno;
      const mostrar = nv === 2 ? c.embaralhar(caderno.slice()) : caderno;
      const codigo = ordem.map((x) => x.E[0]);
      const dig = codigo.map(() => 0);
      let tentativas = 0;
      el.innerHTML = '<div class="painel-jogo esc">' + Painel.arte(SALA() + FRENTE(), T('A porta trancada')) +
        '<div class="corpo"><h3>' + esc(T('O cadeado')) + '</h3><p>' + esc(nv === 2 ? T('Ponha os números na ordem em que as histórias aconteceram na Bíblia.') : T('Ponha os números na ordem em que você achou os enigmas.')) + '</p>' +
        '<ol class="esc-caderno">' + mostrar.map((x) => '<li><span class="esc-num">' + x.E[0] + '</span><span><b>' + esc(T(x.obj[0])) + '</b> · ' + esc(T(x.E[7])) + '</span></li>').join('') + '</ol>' +
        '<div class="esc-cad" role="group" aria-label="' + esc(T('O cadeado')) + '">' + dig.map((d, i) =>
          '<div class="esc-roda"><button type="button" class="chip" data-mais="' + i + '" aria-label="' + esc(T('Aumentar o número {n}', { n: i + 1 })) + '">▲</button>' +
          '<output id="esc-d' + i + '" aria-live="polite">0</output><button type="button" class="chip" data-menos="' + i + '" aria-label="' + esc(T('Diminuir o número {n}', { n: i + 1 })) + '">▼</button></div>').join('') + '</div>' +
        '<div class="btns"><button class="btn sol" type="button" data-abrir>🔓 ' + esc(T('Abrir a porta')) + '</button></div><div class="jg-explica" aria-live="polite"></div></div></div>';
      const ex = el.querySelector('.jg-explica');
      el.querySelector('.esc-cad').addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        const i = +(b.dataset.mais !== undefined ? b.dataset.mais : b.dataset.menos), d = b.dataset.mais !== undefined ? 1 : 9;
        dig[i] = (dig[i] + d) % 10; el.querySelector('#esc-d' + i).textContent = dig[i]; c.som('toque');
      });
      el.querySelector('[data-abrir]').onclick = () => {
        if (dig.every((d, i) => d === codigo[i])) {
          c.som('acerto'); el.querySelector('.esc-cad').classList.add('aberto');
          el.querySelectorAll('.esc-cad button, [data-abrir]').forEach((b) => { b.disabled = true; });
          setTimeout(terminar, 900);
          return;
        }
        tentativas++; erros++; c.som('erro');
        const cad = el.querySelector('.esc-cad'); cad.classList.remove('errado'); void cad.offsetWidth; cad.classList.add('errado');
        ex.innerHTML = '<div class="explica"><b>' + esc(T('Ainda não abriu.')) + '</b><p>' + esc(nv === 2 && tentativas >= 2 ? T('Dica: a ordem começa com {h}.', { h: T(ordem[0].E[7]) }) : T('Confira os números e a ordem.')) + '</p></div>';
      };
    }
    function terminar() {
      if (!c.vivo()) return;
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1,
        arte: D.ceu('day') + D.morros(120, '#a9d692', '#86bb6c') + D.chao(150, '#d9c08a') + D.muralha(0, 160, 150, 110, '#c9b08a') + '<rect x="92" y="84" width="40" height="76" rx="4" fill="#3a2a1e" stroke="#22303c" stroke-width="3"/><path d="M132 84 L150 92 V166 L132 160Z" fill="#7a4a24" stroke="#22303c" stroke-width="3"/>' + D.P(206, 186, { c: '#e8503a', k: 1, h: 1, a: 'abertos', s: 1.2 }) + D.sol(268, 40, 18),
        titulo: T('Saída encontrada!'),
        texto: T('Você resolveu {n} enigmas e abriu a porta. Conhecer a Palavra de Deus é a chave que liberta de verdade.', { n: nObj }),
        verso: T('E conhecerão a verdade, e a verdade os libertará.'), ref: 'João 8:32', deNovo: () => iniciar(el, c) });
    }
  }
  return { iniciar, parar() { if (atual) { atual.parar(); atual = null; } } };
})());
