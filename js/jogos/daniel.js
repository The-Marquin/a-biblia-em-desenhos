/* Daniel na Babilônia (Daniel 1–6). Aventura em etapas:
   1. Daniel, Hananias, Misael e Azarias são levados para a Babilônia (1:1-7).
   2. A comida do rei (motor arcade): Daniel decide não se contaminar com as iguarias e o vinho do rei e pede legumes e
      água por dez dias; no fim, eles estão mais saudáveis (1:8-16).
   3. O sonho de Nabucodonosor (motor construir): a estátua de cabeça de ouro, peito e braços de prata, ventre e coxas de
      bronze, pernas de ferro e pés de ferro e barro; a pedra que vira um grande monte, o reino de Deus (2:31-45).
   4. A fornalha: os três amigos não se curvam e o rei vê quatro homens andando no fogo (3:12-27).
   5. A cova dos leões: Daniel ora três vezes por dia, com as janelas abertas para Jerusalém, e Deus fecha a boca dos leões (6:10-23).
   Época: a Babilônia de Nabucodonosor, com tijolos esmaltados de azul e figuras de leões, o zigurate e o rio Eufrates. */
Jogos.registrar('daniel', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const DANIEL = (s, a, f) => D.P(0, 0, { c: '#3a6aa0', b: '#ffc83a', k: 1, h: 0, a: a || 'baixo', s: s || .6, f });
  const AMIGO = (i, s, a) => D.P(0, 0, { c: ['#7cc36b', '#e8503a', '#d9a441'][i], b: '#5e3b1d', k: 1, h: i % 2, a: a || 'baixo', s: s || .55 });
  const REI = (s, a, cor) => D.P(0, 0, { c: cor || '#8b2a5a', b: '#d9b13b', k: 1, h: 1, d: true, r: 1, a: a || 'baixo', s: s || .6 });
  /* a Babilônia: muralha de tijolos esmaltados de azul com leões em relevo, a porta e o zigurate ao longe */
  const LEAO_RELEVO = (x, y) => '<g transform="translate(' + x + ' ' + y + ') scale(.32)"><path d="M-26 0 V-12 Q-24 -22 -8 -22 H8 Q14 -22 16 -16 L24 -18 Q28 -10 20 -6 V0 H12 V-8 H-16 V0Z" fill="#f0c860"/></g>';
  const BABILONIA = (y) => '<path d="M230 ' + (y - 40) + ' h60 v-12 h-46 v-12 h32 v-12 h-18 v-8 h-6 v8 h-14 v12 h-14 v12 h-14Z" fill="#d9b87a" stroke="#22303c" stroke-width="2"/>' +
    '<rect x="0" y="' + (y - 64) + '" width="200" height="64" fill="#2f5fa0" ' + K + '/>' +
    [...Array(5)].map((_, i) => '<path d="M0 ' + (y - 52 + i * 12) + ' H200" stroke="#244b82" stroke-width="1.5"/>').join('') +
    [...Array(12)].map((_, i) => '<rect x="' + (i * 17) + '" y="' + (y - 72) + '" width="10" height="9" fill="#2f5fa0" stroke="#22303c" stroke-width="2"/>').join('') +
    LEAO_RELEVO(30, y - 22) + LEAO_RELEVO(70, y - 22) + LEAO_RELEVO(150, y - 22) +
    '<path d="M96 ' + y + ' V' + (y - 34) + ' a14 14 0 0 1 28 0 V' + y + 'Z" fill="#3a2a1a" ' + K + ' stroke-width="2"/>' +
    D.palmeira(214, y + 6, .6) + D.palmeira(300, y + 8, .5);
  /* a estátua do sonho (Daniel 2:31-33), peça por peça */
  const PECAS = [
    { id: 'cabeca', nome: 'Cabeça de ouro', x: 160, y: 34, r: 16, svg: '<circle cx="160" cy="34" r="13" fill="#ffd54a" ' + K + '/><path d="M152 28 q8 -6 16 0" stroke="#c9902a" stroke-width="2" fill="none"/><circle cx="156" cy="34" r="1.5" fill="#22303c"/><circle cx="164" cy="34" r="1.5" fill="#22303c"/>' },
    { id: 'peito', nome: 'Peito e braços de prata', x: 160, y: 66, r: 22, svg: '<path d="M140 48 H180 L178 84 H142Z" fill="#d6dde3" ' + K + '/><path d="M140 50 L126 84 M180 50 L194 84" stroke="#22303c" stroke-width="10" stroke-linecap="round"/><path d="M140 50 L126 84 M180 50 L194 84" stroke="#d6dde3" stroke-width="6" stroke-linecap="round"/>' },
    { id: 'ventre', nome: 'Ventre e coxas de bronze', x: 160, y: 100, r: 20, svg: '<path d="M142 84 H178 L176 116 H144Z" fill="#c9863a" ' + K + '/><path d="M160 100 V116" stroke="#8a5a22" stroke-width="2"/>' },
    { id: 'pernas', nome: 'Pernas de ferro', x: 160, y: 140, r: 22, svg: '<rect x="145" y="116" width="12" height="44" fill="#6b7680" ' + K + '/><rect x="163" y="116" width="12" height="44" fill="#6b7680" ' + K + '/>' },
    { id: 'pes', nome: 'Pés de ferro e barro', x: 160, y: 168, r: 18, svg: '<path d="M140 160 H158 V174 H140Z M162 160 H180 V174 H162Z" fill="#a0805a" ' + K + '/><path d="M144 162 l4 10 M150 162 l4 10 M166 162 l4 10 M172 162 l4 10" stroke="#6b7680" stroke-width="2.5"/>' }
  ];
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    const CEU = D.ceu('day') + '<path d="M0 150 H320 V200 H0Z" fill="#e2c995"/><path d="M0 176 Q160 168 320 180" stroke="#6fa8d8" stroke-width="8" fill="none"/>';
    (async () => {
      await Painel.conversa(el, { arte: CEU + BABILONIA(150) + [0, 1, 2, 3].map((i) => '<g transform="translate(' + (118 + i * 26) + ' 196)">' + (i ? AMIGO(i - 1, .55) : DANIEL(.6)) + '</g>').join(''),
        titulo: T('Daniel na Babilônia'), fala: T('O rei Nabucodonosor levou para a Babilônia jovens de Judá para servirem no palácio. Entre eles estavam Daniel e os seus amigos Hananias, Misael e Azarias.'), ref: 'Daniel 1:3-6', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + '<rect y="120" width="320" height="80" fill="#c9a46a"/><rect x="40" y="130" width="240" height="14" fill="#8a5a32" ' + K + '/>' +
          D.cesto(90, 130, .8) + '<path d="M150 128 q10 -14 20 0Z" fill="#b5562a" ' + K + ' stroke-width="2"/><path d="M210 128 v-14 h8 v14Z" fill="#7a2f2a" ' + K + ' stroke-width="2"/>' + '<g transform="translate(160 198)">' + DANIEL(.8, 'ora') + '</g>',
        titulo: T('Daniel decidiu ser fiel'), quem: T('Daniel'), fala: T('Faça uma prova com os seus servos durante dez dias: dê-nos apenas legumes para comer e água para beber.'), ref: 'Daniel 1:12', botao: T('Começar a prova') });
      if (!c.vivo()) return;
      erros += await comida();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CEU + BABILONIA(150) + [0, 1, 2, 3].map((i) => '<g transform="translate(' + (118 + i * 26) + ' 196)">' + (i ? AMIGO(i - 1, .55, 'cima') : DANIEL(.6, 'cima')) + '</g>').join(''),
        titulo: T('Dez dias depois'), fala: T('Depois de dez dias, Daniel e os amigos pareciam mais saudáveis e mais fortes do que os outros jovens. E Deus lhes deu sabedoria e entendimento.'), ref: 'Daniel 1:15, 17', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* o sonho do rei */
      const QUARTO = D.ceu('night') + D.estrelas(30, 8, 80) + '<rect x="0" y="110" width="320" height="90" fill="#3b3170"/><rect x="200" y="140" width="100" height="22" rx="6" fill="#8b2a5a" ' + K + '/>';
      await Painel.conversa(el, { arte: QUARTO + '<g transform="translate(250 150) rotate(-80)">' + REI(.55, 'baixo', '#8b2a5a') + '</g><g transform="translate(90 196)">' + DANIEL(.8, 'ora') + '</g>',
        titulo: T('O sonho do rei'), fala: T('O rei Nabucodonosor teve um sonho que o deixou perturbado, e nenhum sábio conseguia dizer o que ele tinha sonhado. Daniel orou com os amigos, e Deus lhe mostrou o sonho de noite.'), ref: 'Daniel 2:1, 18-19', botao: T('Montar a estátua do sonho') });
      if (!c.vivo()) return;
      erros += await estatua();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.chao(176, '#c9b27a') + '<path d="M60 176 Q160 60 260 176Z" fill="#a39a8a" ' + K + '/>' + D.pedra(160, 100, 16, '#8a8270') +
          '<path d="M120 176 l6 -10 l8 4 M190 174 l6 -8 l8 6" stroke="#ffd54a" stroke-width="3" fill="none"/>',
        titulo: T('A pedra que virou um monte'), quem: T('Daniel'), fala: T('Uma pedra, cortada sem ajuda de mãos, bateu nos pés da estátua e a despedaçou. A pedra virou um grande monte que encheu a terra: é o reino que o Deus do céu vai levantar, e que nunca será destruído.'), ref: 'Daniel 2:34-35, 44', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* a fornalha */
      const FORNALHA = D.ceu('dusk') + D.chao(160, '#c9b27a') + '<path d="M90 170 V70 Q160 40 230 70 V170Z" fill="#8a5a32" ' + K + '/><path d="M118 170 V112 a42 42 0 0 1 84 0 V170Z" fill="#ff8a2a" ' + K + '/>' +
        D.fogo(140, 168, 1.2) + D.fogo(182, 168, 1.1);
      await Painel.conversa(el, { arte: D.ceu('day') + D.chao(160, '#c9b27a') + '<rect x="150" y="20" width="20" height="140" fill="#ffd54a" ' + K + '/><circle cx="160" cy="18" r="12" fill="#ffd54a" ' + K + '/>' +
          [0, 1, 2].map((i) => '<g transform="translate(' + (220 + i * 26) + ' 196)">' + AMIGO(i, .6) + '</g>').join('') + [0, 1, 2, 3].map((i) => '<g transform="translate(' + (30 + i * 24) + ' 192)">' + D.P(0, 0, { c: '#9a8a70', k: i % 3, s: .45, a: 'ora' }) + '</g>').join(''),
        titulo: T('A estátua de ouro'), quem: T('Hananias, Misael e Azarias'), fala: T('O nosso Deus pode nos livrar. Mas, mesmo que não livre, saiba, ó rei, que não serviremos aos seus deuses nem adoraremos a estátua de ouro.'), ref: 'Daniel 3:17-18', botao: T('Continuar') });
      if (!c.vivo()) return;
      const opsF = [T('Quatro'), T('Três'), T('Nenhum')];
      erros += await Painel.escolha(el, { arte: FORNALHA + [0, 1, 2].map((i) => '<g transform="translate(' + (132 + i * 18) + ' 164)">' + AMIGO(i, .4, 'cima') + '</g>').join('') + '<g transform="translate(186 164)">' + D.P(0, 0, { c: '#fffaf0', k: 0, l: 1, s: .42 }) + '</g>',
        sub: T('A fornalha'), pergunta: T('Os três amigos foram jogados na fornalha. Quantos homens o rei viu andando soltos no meio do fogo?'),
        opcoes: opsF, certa: 0, ref: 'Daniel 3:25', explica: T('O rei viu quatro homens, e o quarto parecia um ser divino. Eles saíram do fogo sem um fio de cabelo queimado e sem cheiro de fumaça.') });
      if (!c.vivo()) return;
      /* a cova dos leões */
      const JANELA = D.ceu('day') + '<rect width="320" height="200" fill="#e7d2a0"/><rect x="200" y="30" width="80" height="80" rx="6" fill="#bfe0f7" ' + K + '/>' + '<rect x="202" y="60" width="76" height="48" fill="#c9b98a"/>' +
        '<path d="M240 30 V110 M200 70 H280" stroke="#8a5a32" stroke-width="4"/><text x="240" y="128" font-size="12" font-weight="800" fill="#7a5a32" text-anchor="middle">→ ' + c.esc(T('Jerusalém')) + '</text>';
      await Painel.conversa(el, { arte: JANELA + '<g transform="translate(140 196)">' + DANIEL(1, 'ora') + '</g>',
        titulo: T('Daniel continuou orando'), fala: T('Mesmo sabendo que o rei Dario tinha proibido orar a qualquer deus, Daniel foi para casa e, com as janelas abertas na direção de Jerusalém, ajoelhou-se e orou três vezes por dia, como sempre fazia.'), ref: 'Daniel 6:10', botao: T('Continuar') });
      if (!c.vivo()) return;
      const COVA = '<rect width="320" height="200" fill="#3a2e28"/><path d="M0 0 H320 V40 Q160 70 0 40Z" fill="#5a4a3c"/><circle cx="160" cy="16" r="12" fill="#bfe0f7" stroke="#22303c" stroke-width="2"/>' +
        D.leao(60, 186, 1) + D.leao(262, 184, .95, true) + D.leao(110, 196, .8) + '<g transform="translate(176 194)">' + DANIEL(.9, 'ora') + '</g>' + '<g transform="translate(206 190)">' + D.P(0, 0, { c: '#fffaf0', k: 0, l: 1, w: 1, s: .65 }) + '</g>';
      erros += await Painel.montar(el, { arte: COVA, sub: T('A cova dos leões'), titulo: T('Monte o que Daniel disse ao rei'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('O meu Deus'), T('enviou o seu anjo'), T('e fechou a boca dos leões.')] : [T('O meu Deus'), T('enviou o seu anjo'), T('e fechou'), T('a boca dos leões.'), T('Eles não me fizeram mal.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('dawn') + D.chao(150, '#c9b27a') + '<g transform="translate(120 194)">' + REI(.85, 'abertos', '#5a3a8a') + '</g><g transform="translate(190 194)">' + DANIEL(.85, 'cima') + '</g>',
        titulo: T('O Deus vivo'), quem: T('O rei Dario'), fala: T('Daniel saiu da cova sem nenhum ferimento, porque tinha confiado no seu Deus. O rei escreveu a todos os povos: o Deus de Daniel é o Deus vivo, e o seu reino não terá fim.'), ref: 'Daniel 6:23, 26', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('daniel'); Progresso.lugar('Babilônia'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CEU + BABILONIA(150) + '<g transform="translate(250 196)">' + DANIEL(.8, 'cima') + '</g>',
        titulo: T('Fiel em todo lugar'), texto: T('Longe de casa, Daniel e os amigos continuaram fiéis a Deus na comida, na adoração e na oração. E Deus esteve com eles na fornalha e na cova dos leões.'),
        verso: T('Ele é o Deus vivo e permanece para sempre; o seu reino não será destruído.'), ref: 'Daniel 6:26', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- a comida: legumes e água, sem as iguarias e o vinho do rei ---------- */
    function comida() {
      return new Promise((pronto) => {
        const META = [8, 12, 16][nv];
        const BONS = [
          '<path d="M-10 4 Q-12 -8 0 -10 Q12 -8 10 4Z" fill="#7cc36b" ' + K + ' stroke-width="1.8"/><path d="M0 -10 V4 M-5 -6 L0 0 M5 -6 L0 0" stroke="#4a8a3a" stroke-width="1.5"/>',
          '<ellipse cx="0" cy="0" rx="12" ry="5" fill="#8a5a32" ' + K + ' stroke-width="1.8"/>' + [-6, -2, 2, 6].map((x) => '<circle cx="' + x + '" cy="-4" r="2.4" fill="#d9a441" stroke="#22303c" stroke-width=".8"/>').join(''),
          '<path d="M-6 -12 h12 v4 q6 4 6 10 q0 10 -12 10 q-12 0 -12 -10 q0 -6 6 -10Z" fill="#bfe0f7" ' + K + ' stroke-width="1.8"/><path d="M-6 0 q6 3 12 0" stroke="#3aa6dd" stroke-width="1.6" fill="none"/>',
          '<path d="M-4 -12 Q-14 0 -4 10 Q4 12 8 4 Q12 -6 -4 -12Z" fill="#f4e7b0" ' + K + ' stroke-width="1.8"/><path d="M-4 -12 q2 -4 6 -4" stroke="#7cc36b" stroke-width="2" fill="none"/>'
        ];
        const MAUS = [
          '<path d="M-12 -2 Q-12 -12 0 -12 Q12 -12 12 -2 Q12 8 0 8 Q-12 8 -12 -2Z" fill="#b5562a" ' + K + ' stroke-width="1.8"/><path d="M8 -8 l8 -6" stroke="#f3efe4" stroke-width="3" stroke-linecap="round"/>',
          '<path d="M-7 -12 H7 Q8 0 0 2 Q-8 0 -7 -12Z" fill="#7a2f2a" ' + K + ' stroke-width="1.8"/><path d="M0 2 V10 M-5 10 H5" stroke="#d9b13b" stroke-width="2.4"/>'
        ];
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Pegue os legumes e a água. Daniel decidiu não comer as iguarias da mesa do rei nem beber o vinho dele.')) + ' ' + c.biblia('Daniel 1:8') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Arcade.criar(caixa, {
          rotulo: T('A prova dos dez dias'), fundo: D.ceu('day') + '<rect y="0" width="320" height="200" fill="#e7d2a0"/>' + '<path d="M0 30 H320" stroke="#c9a46a" stroke-width="8"/>' +
            [40, 120, 200, 280].map((x) => '<rect x="' + (x - 6) + '" y="30" width="12" height="150" fill="#d9b87a" stroke="#22303c" stroke-width="1.5"/>').join('') + '<path d="M0 184 H320 V200 H0Z" fill="#c9a46a"/>',
          jogador: { svg: '<g transform="translate(160 186)">' + DANIEL(.55) + '</g><g transform="translate(160 168)"><path d="M-14 -2 H14 L10 10 H-10Z" fill="#c9a46a" stroke="#22303c" stroke-width="2"/></g>', y: 168, larg: 30, alt: 20 },
          tempo: nv === 0 ? 0 : 45, vidas: nv === 0 ? 0 : 3,
          acabou: (e) => e.pegos >= META,
          dica: T('Mova Daniel para os lados (setas, A e D, toque ou botões) e pegue os legumes e a água.'),
          intervalo: (t) => Math.max(.5, 1.1 - t / 70),
          nasce: () => {
            if (Math.random() < (nv === 0 ? .25 : .38)) return { svg: MAUS[(Math.random() * 2) | 0], x: 20 + Math.random() * 280, y: -14, vy: 50 + Math.random() * 30 + nv * 10, r: 12, bom: false, aviso: T('Essa é da mesa do rei. Daniel preferiu ser fiel a Deus.') };
            return { svg: BONS[(Math.random() * BONS.length) | 0], x: 20 + Math.random() * 280, y: -14, vy: 45 + Math.random() * 30 + nv * 10, r: 12, pontos: 1 };
          },
          aoFim: (e) => { erros += Math.min(3, e.errados); setTimeout(pronto, 300); }
        });
      });
    }

    /* ---------- a estátua do sonho, de cima para baixo ---------- */
    function estatua() {
      return new Promise((pronto) => {
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Monte a estátua que o rei viu no sonho, da cabeça aos pés.')) + ' ' + c.biblia('Daniel 2:31-33') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        const pecas = PECAS.map((p) => Object.assign({}, p, { nome: T(p.nome) }));
        atual = Construir.criar(caixa, {
          titulo: T('A estátua do sonho'), emOrdem: true, pecas,
          cena: D.ceu('night') + D.estrelas(40, 4, 200) + '<path d="M120 180 H200 V190 H120Z" fill="#5a4a3c"/>' + '<path d="M160 20 V176" stroke="#fff" stroke-width="1" stroke-dasharray="3 5" opacity=".35"/>',
          pedido: (i) => T('Agora: {p}', { p: T(PECAS[i].nome) }),
          aoFim: (e) => { erros += Math.min(3, e.erros); setTimeout(pronto, 500); }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
