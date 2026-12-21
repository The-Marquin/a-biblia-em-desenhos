/* Antigo ou Novo Testamento: cada carta (uma história, um personagem ou, no nível desafio, um livro) vai para o lado
   certo. Arrastar a carta para um lado, tocar no lado ou usar as setas ← →. O testamento de cada carta vem da
   referência dela, pelo grupo do livro em js/livros.js (GRUPOS[...].t), então nunca fica errado. */
Jogos.registrar('at-nt', (() => {
  /* [texto, ícone, referência] */
  const CARTAS = [
    ['A criação do mundo', '🌍', 'Gênesis 1:1'], ['Noé e a arca', '🚢', 'Gênesis 6:14'], ['A torre de Babel', '🧱', 'Gênesis 11:4'],
    ['Abraão olha as estrelas', '✨', 'Gênesis 15:5'], ['José, governador do Egito', '🌾', 'Gênesis 41:41'], ['Moisés atravessa o mar Vermelho', '🌊', 'Êxodo 14:21'],
    ['Os Dez Mandamentos', '📜', 'Êxodo 20:3'], ['As muralhas de Jericó', '🎺', 'Josué 6:20'], ['Rute e Noemi', '🧺', 'Rute 1:16'],
    ['Davi e Golias', '🪨', '1 Samuel 17:49'], ['Salomão constrói o templo', '🏛️', '1 Reis 6:14'], ['Elias e o fogo do céu', '🔥', '1 Reis 18:38'],
    ['A rainha Ester', '👑', 'Ester 4:14'], ['Daniel na cova dos leões', '🦁', 'Daniel 6:22'], ['Jonas e o grande peixe', '🐋', 'Jonas 1:17'],
    ['O nascimento de Jesus', '👶', 'Lucas 2:7'], ['Os magos e a estrela', '🎁', 'Mateus 2:11'], ['João Batista batiza Jesus', '💧', 'Mateus 3:16'],
    ['Jesus multiplica os pães', '🐟', 'João 6:11'], ['Zaqueu sobe na árvore', '🌳', 'Lucas 19:4'], ['O bom samaritano', '🩹', 'Lucas 10:33'],
    ['Pedro anda sobre as águas', '🚣', 'Mateus 14:29'], ['A última ceia', '🍞', 'Lucas 22:19'], ['O túmulo vazio', '🌅', 'Lucas 24:6'],
    ['O Espírito Santo no Pentecostes', '🕊️', 'Atos 2:4'], ['Paulo no caminho de Damasco', '💡', 'Atos 9:3'], ['Os doze apóstolos', '👥', 'Marcos 3:14'],
    ['A nova Jerusalém', '🌈', 'Apocalipse 21:2']
  ];
  let fim = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    const idx = {}; LIVROS.forEach((l, i) => { idx[l.ptN || l[0]] = i; });
    const testamento = (ref) => { const m = ref.match(/^(.+?)\s+\d/); const i = idx[m[1]]; return GRUPOS[LIVROS[i][3]].t; };
    const nomeLivro = (ref) => LIVROS[idx[ref.match(/^(.+?)\s+\d/)[1]]][0];
    const nAT = LIVROS.filter((l) => GRUPOS[l[3]].t === 'AT').length, nNT = LIVROS.length - nAT;
    let cartas = c.sortear(CARTAS, [8, 10, 10][nv]).map((x) => ({ t: T(x[0]), ic: x[1], ref: x[2], lado: testamento(x[2]) }));
    if (nv === 2) {
      const livros = c.sortear(LIVROS.map((l, i) => i), 60).slice(0, 4).map((i) => ({ t: T('O livro de {l}', { l: LIVROS[i][0] }), ic: '📖', ref: (LIVROS[i].ptN || LIVROS[i][0]) + ' 1', livro: 1, lado: GRUPOS[LIVROS[i][3]].t }));
      cartas = c.embaralhar(cartas.concat(livros));
    }
    let k = 0, erros = 0, ocupado = false;
    const placa = { AT: [], NT: [] };

    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.chao(150, '#c9b27a') + D.rolo(110, 110, 1.6) + '<g transform="translate(210 110)"><rect x="-34" y="-30" width="68" height="60" rx="5" fill="#a03a3a" stroke="#22303c" stroke-width="3"/><path d="M0 -30 V30" stroke="#22303c" stroke-width="2.5"/><path d="M-10 -12 h20 M0 -20 v20" stroke="#ffc83a" stroke-width="3"/></g>',
        titulo: T('Antigo ou Novo Testamento?'), fala: T('A Bíblia tem duas partes. O Antigo Testamento tem {a} livros e conta a história antes de Jesus nascer. O Novo Testamento tem {n} livros e conta a vida de Jesus e o começo da igreja.', { a: nAT, n: nNT }), ref: 'Lucas 24:27', botao: T('Começar') });
      if (!c.vivo()) return;
      montar();
    })();

    function montar() {
      el.innerHTML = '<div class="painel-jogo atnt">' + Painel.placar([[T('Carta'), '1/' + cartas.length, 'atnt-n'], [T('Erros'), 0, 'atnt-e']]) +
        '<div class="corpo"><h3>' + esc(T('Para que lado vai esta carta?')) + '</h3><p>' + esc(T('Arraste a carta para um lado, toque no lado certo ou use as setas do teclado.')) + '</p>' +
        '<div class="atnt-mesa"><button type="button" class="atnt-lado at" data-lado="AT"><b>← ' + esc(T('Antigo Testamento')) + '</b><small>' + esc(T('{n} livros, antes de Jesus', { n: nAT })) + '</small><span class="atnt-pilha"></span></button>' +
        '<div class="atnt-meio"><div class="atnt-carta" tabindex="0" role="group" aria-live="polite"></div><div class="jg-explica atnt-msg" aria-live="polite"></div></div>' +
        '<button type="button" class="atnt-lado nt" data-lado="NT"><b>' + esc(T('Novo Testamento')) + ' →</b><small>' + esc(T('{n} livros, Jesus e a igreja', { n: nNT })) + '</small><span class="atnt-pilha"></span></button></div></div></div>';
      const carta = el.querySelector('.atnt-carta');
      el.querySelectorAll('[data-lado]').forEach((b) => { b.onclick = () => jogar(b.dataset.lado); });
      /* arrastar para os lados */
      let x0 = null, dx = 0;
      carta.addEventListener('pointerdown', (e) => { if (ocupado) return; x0 = e.clientX; dx = 0; carta.setPointerCapture(e.pointerId); carta.classList.add('pega'); });
      carta.addEventListener('pointermove', (e) => { if (x0 === null) return; dx = e.clientX - x0; carta.style.transform = 'translateX(' + dx + 'px) rotate(' + (dx / 14) + 'deg)'; });
      const solta = () => { if (x0 === null) return; x0 = null; carta.classList.remove('pega'); carta.style.transform = ''; if (Math.abs(dx) > 70) jogar(dx < 0 ? 'AT' : 'NT'); };
      carta.addEventListener('pointerup', solta); carta.addEventListener('pointercancel', solta);
      const tecla = (e) => { if (!el.isConnected || el.closest('section').hidden) return; if (e.key === 'ArrowLeft') { e.preventDefault(); jogar('AT'); } else if (e.key === 'ArrowRight') { e.preventDefault(); jogar('NT'); } };
      addEventListener('keydown', tecla);
      fim = () => removeEventListener('keydown', tecla);
      mostrar();
    }
    function mostrar() {
      const x = cartas[k], carta = el.querySelector('.atnt-carta');
      carta.className = 'atnt-carta';
      carta.innerHTML = '<span class="atnt-ic" aria-hidden="true">' + x.ic + '</span><b>' + esc(x.t) + '</b>';
      el.querySelector('#atnt-n').textContent = (k + 1) + '/' + cartas.length;
    }
    function jogar(lado) {
      if (ocupado || k >= cartas.length || !c.vivo()) return;
      ocupado = true;
      const x = cartas[k], carta = el.querySelector('.atnt-carta'), ex = el.querySelector('.jg-explica');
      const nomeLado = (l) => T(l === 'AT' ? 'Antigo Testamento' : 'Novo Testamento');
      const onde = x.livro ? T('{l} é um livro do {t}.', { l: nomeLivro(x.ref), t: nomeLado(x.lado) }) : T('Está no {t}, em {r}.', { t: nomeLado(x.lado), r: c.ref(x.ref) });
      const certo = lado === x.lado;
      if (certo) c.som('acerto'); else { c.som('erro'); erros++; el.querySelector('#atnt-e').textContent = erros; carta.classList.add('errado'); }
      ex.innerHTML = '<div class="explica"><b>' + esc(certo ? T('Acertou!') : T('É do outro lado!')) + '</b><p>' + esc(onde) + '</p></div>';
      setTimeout(() => {
        carta.classList.add(x.lado === 'AT' ? 'vai-at' : 'vai-nt');
        placa[x.lado].push(x);
        const p = el.querySelector('[data-lado="' + x.lado + '"] .atnt-pilha');
        p.insertAdjacentHTML('beforeend', '<i title="' + esc(x.t) + '">' + x.ic + '</i>');
        setTimeout(() => {
          ocupado = false; k++;
          if (k < cartas.length) { mostrar(); return; }
          if (fim) fim();
          const n = cartas.length;
          c.final({ estrelas: erros <= 1 ? 3 : erros <= Math.round(n / 4) ? 2 : 1, pontos: (n - erros) * 10,
            arte: D.ceu('sunset') + D.chao(150, '#c9b27a') + D.rolo(100, 110, 1.4) + D.J(220, 160, { a: 'abertos', s: .75 }),
            titulo: T('Uma só história'), texto: T('Você acertou {n} de {t}.', { n: n - erros, t: n }) + ' ' + T('O Antigo Testamento prepara a chegada de Jesus, e o Novo conta que ele veio. As duas partes falam do mesmo Deus e do mesmo plano de salvação.'),
            verso: T('Começando por Moisés e todos os Profetas, Jesus explicou a eles o que estava escrito a respeito dele em todas as Escrituras.'), ref: 'Lucas 24:27', deNovo: () => iniciar(el, c) });
        }, 380);
      }, certo ? 450 : 1300);
    }
  }
  return { iniciar, parar() { if (fim) fim(); fim = null; } };
})());
