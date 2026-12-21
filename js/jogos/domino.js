/* Dominó bíblico (C09): cada peça tem um personagem de um lado e uma coisa de outra história do outro.
   A ponta aberta da fileira mostra uma coisa; a peça certa começa com o personagem dessa coisa.
   Assim a fileira cresce até a última peça. */
Jogos.registrar('domino', (() => {
  /* [personagem, coisa ligada a ele, referência, frase curta, nível mínimo] */
  const PARES = [
    ['Noé', 'A arca', 'Gênesis 6:14', 'Noé construiu a arca, como Deus mandou.', 0],
    ['Davi', 'A funda e a pedra', '1 Samuel 17:49', 'Davi venceu o gigante Golias com uma funda e uma pedra.', 0],
    ['Moisés', 'As tábuas da Lei', 'Êxodo 31:18', 'Deus deu a Moisés as duas tábuas da Lei no monte Sinai.', 0],
    ['Jonas', 'O grande peixe', 'Jonas 1:17', 'Jonas ficou três dias e três noites dentro de um grande peixe.', 0],
    ['Daniel', 'A cova dos leões', 'Daniel 6:22', 'Deus fechou a boca dos leões, e Daniel saiu sem nenhum ferimento.', 0],
    ['José', 'A túnica especial', 'Gênesis 37:3', 'Jacó deu ao filho José uma túnica muito especial.', 0],
    ['Zaqueu', 'O sicômoro', 'Lucas 19:4', 'Zaqueu subiu num sicômoro para ver Jesus passar.', 0],
    ['Abraão', 'As estrelas do céu', 'Gênesis 15:5', 'Deus disse a Abraão que a sua descendência seria como as estrelas do céu.', 1],
    ['Josué', 'As muralhas de Jericó', 'Josué 6:20', 'O povo gritou, e as muralhas de Jericó caíram.', 1],
    ['Elias', 'O carro de fogo', '2 Reis 2:11', 'Elias foi levado ao céu num redemoinho, com um carro de fogo.', 1],
    ['Pedro', 'As redes cheias', 'Lucas 5:6', 'Pedro obedeceu a Jesus, e as redes ficaram cheias de peixes.', 1],
    ['Ester', 'O cetro de ouro', 'Ester 5:2', 'O rei estendeu o cetro de ouro para a rainha Ester.', 1],
    ['Rute', 'As espigas no campo', 'Rute 2:2', 'Rute recolhia as espigas que sobravam no campo de Boaz.', 2],
    ['Gideão', 'Os cântaros e as tochas', 'Juízes 7:20', 'Os trezentos homens de Gideão quebraram os cântaros e levantaram as tochas.', 2],
    ['Salomão', 'O templo de Jerusalém', '1 Reis 6:14', 'Salomão construiu o templo de Jerusalém.', 2],
    ['Neemias', 'Os muros reconstruídos', 'Neemias 6:15', 'Neemias e o povo reconstruíram os muros de Jerusalém em 52 dias.', 2],
    ['Paulo', 'O caminho de Damasco', 'Atos 9:3', 'Uma luz do céu brilhou ao redor de Paulo no caminho de Damasco.', 2],
    ['Sansão', 'Os cabelos compridos', 'Juízes 16:17', 'Sansão nunca tinha cortado os cabelos, porque era consagrado a Deus.', 2]
  ];
  const PONTOS = (n) => '<span class="dmn-pontos" aria-hidden="true">' + '<i></i>'.repeat(n) + '</span>';

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    const total = [5, 7, 9][nv], nMao = [3, 4, 4][nv];
    const lista = c.sortear(PARES.filter((p) => p[4] <= nv), total);
    /* peça i: [personagem da coisa i-1 | coisa i]; a primeira começa com o sinal de início e a última termina com o fim */
    const pecas = lista.map((p, i) => ({ esq: i ? T(lista[i - 1][0]) : '', dir: T(p[1]), i }));
    pecas.push({ esq: T(lista[total - 1][0]), dir: '', i: total });
    let pos = 1, erros = 0;

    const lado = (t, inicio) => '<span class="dmn-lado">' + (t ? '<span>' + esc(t) + '</span>' : PONTOS(inicio ? 1 : 6)) + '</span>';
    const peca = (p, cls, attrs) => '<span class="dmn-peca ' + (cls || '') + '"' + (attrs || '') + '>' + lado(p.esq, true) + '<span class="dmn-meio" aria-hidden="true"></span>' + lado(p.dir) + '</span>';

    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.chao(150, '#d9c08a') +
        '<g transform="translate(40 92) rotate(-4)"><rect width="120" height="56" rx="10" fill="#fffaf0" stroke="#22303c" stroke-width="3"/><path d="M60 8 V48" stroke="#22303c" stroke-width="2"/><circle cx="30" cy="28" r="6" fill="#22303c"/><circle cx="80" cy="18" r="5" fill="#22303c"/><circle cx="100" cy="38" r="5" fill="#22303c"/></g>' +
        '<g transform="translate(166 88) rotate(5)"><rect width="120" height="56" rx="10" fill="#fffaf0" stroke="#22303c" stroke-width="3"/><path d="M60 8 V48" stroke="#22303c" stroke-width="2"/><circle cx="20" cy="18" r="5" fill="#22303c"/><circle cx="40" cy="38" r="5" fill="#22303c"/><circle cx="90" cy="28" r="6" fill="#e8503a"/></g>',
        titulo: T('Dominó bíblico'), fala: T('Cada peça tem um personagem de um lado e uma coisa de outra história do outro. Veja a coisa na ponta da fileira e escolha a peça que começa com o personagem dela.'), botao: T('Começar') });
      if (!c.vivo()) return;
      el.innerHTML = '<div class="painel-jogo dmn">' + Painel.placar([[T('Peças'), '1/' + (total + 1), 'dmn-n'], [T('Erros'), 0, 'dmn-e']]) +
        '<div class="corpo"><h3 class="dmn-tit">' + esc(T('A fileira')) + '</h3><div class="dmn-mesa" tabindex="0" aria-label="' + esc(T('A fileira de peças')) + '"></div>' +
        '<p class="dmn-ponta" aria-live="polite"></p><h3 class="dmn-tit">' + esc(T('Suas peças')) + '</h3><div class="dmn-mao"></div>' +
        '<div class="jg-explica" aria-live="polite"></div></div></div>';
      mesa(); mao();
    })();

    function mesa() {
      const m = el.querySelector('.dmn-mesa');
      m.innerHTML = pecas.slice(0, pos).map((p, i) => peca(p, i === pos - 1 ? 'ponta' : '')).join('');
      m.scrollLeft = m.scrollWidth;
      el.querySelector('#dmn-n').textContent = pos + '/' + (total + 1);
      const ult = pecas[pos - 1];
      el.querySelector('.dmn-ponta').innerHTML = pos <= total ? esc(T('Ponta aberta:')) + ' <b>' + esc(ult.dir) + '</b>. ' + esc(T('Quem é ligado a isso?')) : '';
    }
    function mao() {
      const box = el.querySelector('.dmn-mao');
      if (pos > total) { box.innerHTML = ''; return; }
      const certa = pecas[pos];
      const resto = pecas.slice(pos + 1);
      const extra = c.sortear(PARES.filter((p) => !lista.includes(p)), nMao).map((p) => ({ esq: T(p[0]), dir: T(c.sortear(PARES, 1)[0][1]), i: -1 }));
      const outras = c.sortear(resto, nMao - 1).concat(extra).filter((p) => p.esq !== certa.esq).slice(0, nMao - 1);
      const ops = c.embaralhar([certa].concat(outras));
      box.innerHTML = ops.map((p, k) => '<button type="button" class="dmn-bt" data-k="' + k + '" aria-label="' + esc(p.esq + ' | ' + (p.dir || T('Fim'))) + '">' + peca(p) + '</button>').join('');
      box.onclick = (e) => {
        const b = e.target.closest('.dmn-bt'); if (!b || b.disabled) return;
        if (ops[+b.dataset.k] === certa) {
          c.som('acerto');
          const p = lista[pos - 1];
          el.querySelector('.jg-explica').innerHTML = '<div class="explica dmn-ok"><b>✔ ' + esc(T(p[0])) + ' · ' + esc(T(p[1])) + '</b><p>' + esc(T(p[3])) + '</p><div class="btns">' + Jogos.biblia(p[2]) + '</div></div>';
          pos++; mesa(); mao();
          if (pos > total) setTimeout(terminar, 1400);
          else { const f = el.querySelector('.dmn-bt'); if (f) f.focus({ preventScroll: true }); }
        } else {
          erros++; c.som('erro'); b.disabled = true; b.classList.add('errado');
          el.querySelector('#dmn-e').textContent = erros;
        }
      };
    }
    function terminar() {
      if (!c.vivo()) return;
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1,
        arte: D.ceu('day') + D.chao(150, '#d9c08a') + [0, 1, 2, 3].map((i) => '<g transform="translate(' + (20 + i * 72) + ' ' + (96 + (i % 2) * 14) + ') rotate(' + (i % 2 ? 4 : -4) + ')"><rect width="70" height="34" rx="7" fill="#fffaf0" stroke="#22303c" stroke-width="3"/><path d="M35 5 V29" stroke="#22303c" stroke-width="2"/><circle cx="17" cy="17" r="4" fill="#22303c"/><circle cx="48" cy="11" r="3.4" fill="#22303c"/><circle cx="58" cy="23" r="3.4" fill="#22303c"/></g>').join(''),
        titulo: T('Mestre do dominó'),
        texto: T('Você ligou {n} personagens às suas histórias, com {e} erros. Cada história é uma peça do grande plano de Deus.', { n: total, e: erros }),
        verso: T('Sabemos que todas as coisas cooperam para o bem daqueles que amam a Deus.'), ref: 'Romanos 8:28', deNovo: () => iniciar(el, c) });
    }
  }
  return { iniciar, parar() { } };
})());
