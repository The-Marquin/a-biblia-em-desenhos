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
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const DANIEL = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#3a6aa0', b: '#f2cf5b', k: 1, h: 0, a: a || 'baixo', s: s || .6, f }), R.LISTRAS + R.barra('#25497a', '#f2cf5b') + (mais || ''));
  const COR = ['#5f9a58', '#c9503a', '#d9a441'], ESCURO = ['#33602e', '#7a2a1e', '#8a5a1e'];
  const AMIGO = (i, s, a, f) => R.veste(D.P(0, 0, { c: COR[i], b: '#5e3b1d', k: 1, h: i % 2, a: a || 'baixo', s: s || .55, f }), R.LISTRAS + R.barra(ESCURO[i], '#f4e6bf'));
  /* servo do palácio da Babilônia: barrete e franjas */
  const SERVO = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#e8dcc0', b: '#8b2a3a', k: 1, h: '#241712', d: true, a: a || 'baixo', s, f }), R.barra('#8b2a3a', '#f2cf5b') + '<path d="M-10 -51 Q-10 -62 0 -62 Q10 -62 10 -51 Q0 -55 -10 -51Z" fill="#c94f4f" stroke="#22303c" stroke-width="1.5"/>' + (mais || ''));
  const BABILONIA = R.babilonia;
  /* a estátua do sonho (Daniel 2:31-33), peça por peça */
  const PECAS = [
    { id: 'cabeca', nome: 'Cabeça de ouro', x: 160, y: 34, r: 16, svg: '<path d="M153 42 h14 v8 h-14Z" fill="#e3b23c" ' + K + '/><circle cx="160" cy="33" r="13" fill="#ffd54a" ' + K + '/><path d="M147 32 Q146 17 160 17 Q174 17 173 32 Q167 25 160 25 Q153 25 147 32Z" fill="#e3b23c" ' + K + ' stroke-width="2"/><path d="M150 37 Q151 50 160 51 Q169 50 170 37 Q165 42 160 41 Q155 42 150 37Z" fill="#e3b23c" ' + K + ' stroke-width="1.8"/><circle cx="155.500" cy="32" r="1.600" fill="#22303c"/><circle cx="164.500" cy="32" r="1.600" fill="#22303c"/><path d="M153 21 q3 -2 6 -2" stroke="#fff6c8" stroke-width="2" fill="none"/>' },
    { id: 'peito', nome: 'Peito e braços de prata', x: 160, y: 66, r: 22, svg: '<path d="M143 53 Q127 58 126 84 M177 53 Q193 58 194 84" fill="none" stroke="#22303c" stroke-width="13" stroke-linecap="round"/><path d="M143 53 Q127 58 126 84 M177 53 Q193 58 194 84" fill="none" stroke="#cfd7de" stroke-width="8.500" stroke-linecap="round"/><path d="M121 72 h10 M189 72 h10" stroke="#8d99a4" stroke-width="2.400"/><path d="M140 50 Q160 45 180 50 L177 84 H143Z" fill="#dde4ea" ' + K + '/><path d="M160 54 V80 M145 64 Q152 70 160 65 Q168 70 175 64 M150 76 h20" stroke="#97a3ad" stroke-width="1.800" fill="none"/><path d="M146 54 l-1 10" stroke="#fff" stroke-width="2.400"/>' },
    { id: 'ventre', nome: 'Ventre e coxas de bronze', x: 160, y: 100, r: 20, svg: '<path d="M143 84 H177 L181 118 H139Z" fill="#c9863a" ' + K + '/><path d="M142 90 H178" stroke="#7d4d18" stroke-width="3.400"/><path d="M149 94 L146 116 M156 94 L154 116 M164 94 L166 116 M171 94 L174 116" stroke="#8a5a22" stroke-width="1.800"/><path d="M145 95 l-1 12" stroke="#f0bb76" stroke-width="2"/>' },
    { id: 'pernas', nome: 'Pernas de ferro', x: 160, y: 140, r: 22, svg: '<path d="M144 118 H158 L157 140 L158 160 H146 L143 140Z M162 118 H176 L177 140 L174 160 H162 L163 140Z" fill="#6b7680" ' + K + '/><path d="M146 137 q5 4 10 0 M164 137 q5 4 10 0" stroke="#3e474f" stroke-width="1.800" fill="none"/><path d="M147 122 l0 10 M165 122 l0 10" stroke="#a9b4bd" stroke-width="2"/>' },
    { id: 'pes', nome: 'Pés de ferro e barro', x: 160, y: 168, r: 18, svg: '<path d="M145 160 H158 V174 H136 Q136 166 145 160Z M162 160 H175 Q184 166 184 174 H162Z" fill="#b5764a" ' + K + '/><path d="M146 161 l5 6 -3 7 M154 161 l-2 13 M168 161 l-3 7 3 6 M174 162 l3 12" stroke="#59636c" stroke-width="3" fill="none"/><path d="M141 170 v4 M179 170 v4" stroke="#22303c" stroke-width="1.300"/>' }
  ];
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    const CEU = D.ceu('day') + D.sol(24, 26, 11) + D.nuvem(196, 30, .8) + '<path d="M0 140 H320 V200 H0Z" fill="#e2c995"/>';
    const VISTA = CEU + BABILONIA(140) + R.eufrates(146) + E.papiro(12, 158, .7) + E.papiro(308, 158, .6);
    const JOVENS = (a) => [0, 1, 2, 3].map((i) => g(74 + i * 56, 196, 1, i ? AMIGO(i - 1, 1.4, a) : DANIEL(1.5, a))).join('');
    (async () => {
      await Painel.conversa(el, { arte: VISTA + JOVENS(),
        titulo: T('Daniel na Babilônia'), fala: T('O rei Nabucodonosor levou para a Babilônia jovens de Judá para servirem no palácio. Entre eles estavam Daniel e os seus amigos Hananias, Misael e Azarias.'), ref: 'Daniel 1:3-6', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: R.salaBabilonia() + '<path d="M108 170 H232 V178 H226 V196 H219 V178 H121 V196 H114 V178 H108Z" fill="#a8703c" ' + K + '/><path d="M104 170 H236 V177 H104Z" fill="#8b2a3a" ' + K + '/><path d="M104 177 l4 6 4 -6 4 6 4 -6 4 6 4 -6 4 6 4 -6" fill="none"/>' +
          '<path d="M118 168 Q120 150 138 150 Q156 150 156 168Z" fill="#b5653a" ' + K + ' stroke-width="2"/><path d="M152 154 l9 -7" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M152 154 l9 -7" stroke="#f3efe4" stroke-width="3" stroke-linecap="round"/><path d="M112 169 H162" stroke="#e3b23c" stroke-width="4"/>' + R.taca(178, 167, 1.3) + R.taca(196, 167, 1.3) + '<path d="M206 168 q0 -11 12 -11 q12 0 12 11Z" fill="#7a3a8a" ' + K + ' stroke-width="2"/><path d="M211 162 h1 M217 160 h1 M223 163 h1 M215 165 h1" stroke="#e6c8f0" stroke-width="2.400" stroke-linecap="round"/>' + g(66, 196, 1, DANIEL(1.65, 'ora')) + g(272, 196, 1, SERVO(1.55, 'segura', true)),
        titulo: T('Daniel decidiu ser fiel'), quem: T('Daniel'), fala: T('Faça uma prova com os seus servos durante dez dias: dê-nos apenas legumes para comer e água para beber.'), ref: 'Daniel 1:12', botao: T('Começar a prova') });
      if (!c.vivo()) return;
      await comida();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: VISTA + JOVENS('cima'),
        titulo: T('Dez dias depois'), fala: T('Depois de dez dias, Daniel e os amigos pareciam mais saudáveis e mais fortes do que os outros jovens. E Deus lhes deu sabedoria e entendimento.'), ref: 'Daniel 1:15, 17', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* o sonho do rei */
      const QUARTO = R.salaBabilonia(true);
      await Painel.conversa(el, { arte: QUARTO + R.cama(222, 192, 1.4, '#8b2a3a', true) + R.lampada(142, 186, 1.2) + E.ajoelhado(66, 195, 1.5, '#3a6aa0', DANIEL(1, 'ora')),
        titulo: T('O sonho do rei'), fala: T('O rei Nabucodonosor teve um sonho que o deixou perturbado, e nenhum sábio conseguia dizer o que ele tinha sonhado. Daniel orou com os amigos, e Deus lhe mostrou o sonho de noite.'), ref: 'Daniel 2:1, 18-19', botao: T('Montar a estátua do sonho') });
      if (!c.vivo()) return;
      await estatua();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('dawn') + D.raios(160, 60, '#fff', .3) + E.montanhas(150, '#c4a58c') + '<path d="M-10 176 L46 122 L78 136 L126 62 L160 26 L188 58 L214 88 L246 116 L282 132 L330 176Z" fill="#8f9a86" ' + K + '/><path d="M160 26 L188 58 L214 88 L246 116 L282 132 L330 176 H206 L190 110Z" opacity=".13"/><path d="M160 26 L138 49 L148 56 L158 48 L168 58 L176 45Z" fill="#fff" ' + K + ' stroke-width="1.800"/><path d="M0 170 Q80 140 160 160 T320 158 V200 H0Z" fill="#9fbf74" ' + K + '/>' +
          '<path d="M70 184 l16 -6 6 8 -14 6Z" fill="#ffd54a" ' + K + ' stroke-width="1.800"/><path d="M108 188 l12 -8 10 6 -8 8Z" fill="#d6dde3" ' + K + ' stroke-width="1.800"/><path d="M196 186 l14 -6 8 7 -14 7Z" fill="#c9863a" ' + K + ' stroke-width="1.800"/><path d="M236 182 l10 -4 8 8 -12 4Z" fill="#6b7680" ' + K + ' stroke-width="1.800"/><path d="M160 190 l8 -4 7 5 -8 4Z M266 190 l8 -3 6 5 -9 3Z" fill="#b5764a" ' + K + ' stroke-width="1.800"/>',
        titulo: T('A pedra que virou um monte'), quem: T('Daniel'), fala: T('Uma pedra, cortada sem ajuda de mãos, bateu nos pés da estátua e a despedaçou. A pedra virou um grande monte que encheu a terra: é o reino que o Deus do céu vai levantar, e que nunca será destruído.'), ref: 'Daniel 2:34-35, 44', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* a fornalha */
      /* fornalha de tijolos, larga como a de cozer cerâmica */
      const FORNALHA = D.ceu('dusk') + D.chao(158, '#b99a62') + '<path d="M44 184 V82 Q160 22 276 82 V184Z" fill="#a5623a" ' + K + '/><path d="M46 100 H274 M46 118 H274 M46 136 H274 M46 154 H274 M46 170 H274 M70 82 V100 M250 82 V100 M60 100 V118 M260 100 V118 M74 118 V136 M246 118 V136 M60 136 V154 M260 136 V154 M74 154 V170 M246 154 V170 M110 62 V82 M160 50 V66 M210 62 V82 M84 82 H236" stroke="#7a4426" stroke-width="1.800"/>' +
        '<path d="M80 184 V122 Q82 72 160 72 Q238 72 240 122 V184Z" fill="#f0752a" ' + K + '/><path d="M92 184 V126 Q96 84 160 84 Q224 84 228 126 V184Z" fill="#ffb03a"/><path d="M116 184 V138 Q120 106 160 106 Q200 106 204 138 V184Z" fill="#ffe07a" opacity=".8"/>' + D.fogo(98, 176, 1.7) + D.fogo(222, 176, 1.7) + D.fogo(142, 160, 1.6) + D.fogo(184, 160, 1.6) + '<ellipse class="an-fumaca" cx="160" cy="34" rx="34" ry="11" fill="#6a5a66" opacity=".6"/>';
      /* estátua fina e alta, coberta de ouro, na planície de Dura (Daniel 3:1) */
      const OURO = '<path d="M134 156 H186 V146 H134Z M140 146 H180 V138 H140Z" fill="#e6cf98" ' + K + '/><path d="M147 138 L150 58 Q150 48 160 48 Q170 48 170 58 L173 138Z" fill="#ffd54a" ' + K + '/><path d="M150 62 Q142 78 148 96 M170 62 Q178 78 172 96" stroke="#22303c" stroke-width="7.500" fill="none" stroke-linecap="round"/><path d="M150 62 Q142 78 148 96 M170 62 Q178 78 172 96" stroke="#f2c23c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M149 128 H171 M154 100 V126 M160 98 V126 M166 100 V126 M150 90 H170" stroke="#b5801e" stroke-width="1.700"/><circle cx="160" cy="36" r="11" fill="#ffd54a" ' + K + '/><path d="M149 33 Q149 19 157 17 L160 9 L163 17 Q171 19 171 33 Q160 27 149 33Z" fill="#f2c23c" ' + K + ' stroke-width="1.800"/><path d="M151 39 L153 53 H167 L169 39 Q160 45 151 39Z" fill="#e3ab2e" ' + K + ' stroke-width="1.600"/><circle cx="156" cy="36" r="1.300" fill="#22303c"/><circle cx="164" cy="36" r="1.300" fill="#22303c"/>';
      await Painel.conversa(el, { arte: D.ceu('day') + D.sol(34, 30, 12) + R.zigurate(276, 134, .6) + D.chao(134, '#d9c08a') + OURO + E.curvado(40, 164, .85, '#9a8a70') + E.curvado(100, 168, .85, '#7a8a9a') + E.curvado(36, 192, 1.1, '#a8706a') + E.curvado(112, 194, 1.1, '#8a7a5a') + [0, 1, 2].map((i) => g(200 + i * 44, 196, 1, AMIGO(i, 1.45, 'baixo', true))).join(''),
        titulo: T('A estátua de ouro'), quem: T('Hananias, Misael e Azarias'), fala: T('O nosso Deus pode nos livrar. Mas, mesmo que não livre, saiba, ó rei, que não serviremos aos seus deuses nem adoraremos a estátua de ouro.'), ref: 'Daniel 3:17-18', botao: T('Continuar') });
      if (!c.vivo()) return;
      const opsF = [T('Quatro'), T('Três'), T('Nenhum')];
      erros += await Painel.escolha(el, { arte: FORNALHA + g(196, 184, 1, D.P(0, 0, { c: '#fffdf4', b: '#f2cf5b', k: 0, l: 1, s: 1.2 })) + [0, 1, 2].map((i) => g(108 + i * 30, 186 + i % 2 * 2, 1, AMIGO(i, 1.05, i === 1 ? 'cima' : 'abertos'))).join('') + D.fogo(88, 190, .8) + D.fogo(232, 190, .8) + g(26, 196, 1.25, R.reiBabilonia('aponta')),
        sub: T('A fornalha'), pergunta: T('Os três amigos foram jogados na fornalha. Quantos homens o rei viu andando soltos no meio do fogo?'),
        opcoes: opsF, certa: 0, ref: 'Daniel 3:25', explica: T('O rei viu quatro homens, e o quarto parecia um ser divino. Eles saíram do fogo sem um fio de cabelo queimado e sem cheiro de fumaça.') });
      if (!c.vivo()) return;
      /* a cova dos leões */
      /* o quarto de cima, com as janelas abertas para o lado de Jerusalém (Daniel 6:10) */
      const JANELA = '<rect width="320" height="200" fill="#e4cb98"/><path d="M0 14 H320 M0 34 H140 M20 60 H120 M0 96 H130 M30 126 H150 M286 40 H320 M290 90 H320 M282 120 H320" stroke="#cdb079" stroke-width="2"/><path d="M0 0 H320 V9 H0Z" fill="#8a5a32" ' + K + '/><rect y="156" width="320" height="44" fill="#b98d58"/><path d="M0 156 H320" ' + K + '/><path d="M0 172 H320 M0 188 H320" stroke="#96703f" stroke-width="1.600"/><path d="M60 170 H226 L244 197 H42Z" fill="#8b2a3a" ' + K + '/><path d="M68 175 H219 L231 192 H54Z" fill="none" stroke="#f2cf5b" stroke-width="2.200"/>' +
        '<rect x="196" y="34" width="70" height="76" fill="#bfe0f7" ' + K + '/><path d="M197 84 Q214 66 232 76 T265 72 V109 H197Z" fill="#c9b98a"/><path d="M197 96 Q230 84 265 94 V109 H197Z" fill="#a9b46e"/>' + D.sol(246, 54, 7) + '<path d="M196 34 L170 26 V118 L196 110Z M266 34 L292 26 V118 L266 110Z" fill="#a8703c" ' + K + '/><path d="M176 40 L191 44 M176 58 L191 60 M176 76 L191 76 M176 94 L191 92 M286 40 L271 44 M286 58 L271 60 M286 76 L271 76 M286 94 L271 92" stroke="#6b4423" stroke-width="2"/><path d="M190 111 H272" stroke="#22303c" stroke-width="7"/><path d="M190 111 H272" stroke="#c9a66a" stroke-width="4"/>' +
        '<text x="231" y="133" font-size="12" font-weight="800" fill="#6b4423" text-anchor="middle">→ ' + c.esc(T('Jerusalém')) + '</text>' + E.jarro(28, 168, 1.2) + D.rolo(292, 168, .7);
      await Painel.conversa(el, { arte: JANELA + E.ajoelhado(140, 192, 1.85, '#3a6aa0', DANIEL(1, 'ora')),
        titulo: T('Daniel continuou orando'), fala: T('Mesmo sabendo que o rei Dario tinha proibido orar a qualquer deus, Daniel foi para casa e, com as janelas abertas na direção de Jerusalém, ajoelhou-se e orou três vezes por dia, como sempre fazia.'), ref: 'Daniel 6:10', botao: T('Continuar') });
      if (!c.vivo()) return;
      const COVA = '<rect width="320" height="200" fill="#4a3d34"/><path d="M0 0 H320 V200 H290 Q306 150 288 110 Q300 70 262 46 H60 Q20 72 34 112 Q14 150 32 200 H0Z" fill="#6a5847" ' + K + '/><path d="M10 40 h24 M4 80 h18 M8 130 h16 M286 60 h26 M298 100 h18 M296 150 h20 M60 20 h30 M230 22 h34" stroke="#4e4034" stroke-width="2.200"/><ellipse cx="160" cy="18" rx="44" ry="13" fill="#bfe0f7" ' + K + '/><path d="M120 22 L74 188 H246 L200 22 Q160 36 120 22Z" fill="#fff6c8" opacity=".16"/><path d="M32 178 Q160 160 288 178 V200 H32Z" fill="#8a7458"/>' +
        R.leao(258, 152, .82, true, true) + R.leao(58, 156, .85, false, true) + g(196, 186, 1, D.P(0, 0, { c: '#fffaf0', b: '#f2cf5b', k: 0, l: 1, w: 1, s: 1.3 })) + g(146, 194, 1, DANIEL(1.6, 'ora')) + R.leao(58, 197, 1.12, false, true) + R.leao(266, 197, 1.12, true, true);
      erros += await Painel.montar(el, { arte: COVA, sub: T('A cova dos leões'), titulo: T('Monte o que Daniel disse ao rei'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('O meu Deus'), T('enviou o seu anjo'), T('e fechou a boca dos leões.')] : [T('O meu Deus'), T('enviou o seu anjo'), T('e fechou'), T('a boca dos leões.'), T('Eles não me fizeram mal.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('dawn') + D.raios(200, 70, '#fff', .3) + '<path d="M0 140 H320 V200 H0Z" fill="#dcc08a"/>' + BABILONIA(140) + g(110, 196, 1.6, R.reiPersa('abertos')) + g(206, 196, 1, DANIEL(1.6, 'cima')),
        titulo: T('O Deus vivo'), quem: T('O rei Dario'), fala: T('Daniel saiu da cova sem nenhum ferimento, porque tinha confiado no seu Deus. O rei escreveu a todos os povos: o Deus de Daniel é o Deus vivo, e o seu reino não terá fim.'), ref: 'Daniel 6:23, 26', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('daniel'); Progresso.lugar('Babilônia'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: VISTA + D.raios(160, 60, '#fff', .2) + JOVENS('abertos'),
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
          rotulo: T('A prova dos dez dias'), fundo: R.salaBabilonia() + '<rect width="320" height="200" fill="#f4e6bf" opacity=".5"/>',
          jogador: { svg: '<g transform="translate(160 186)">' + DANIEL(.95, 'segura') + '</g>' + D.cesto(160, 172, .75), y: 168, larg: 30, alt: 20 },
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
          cena: D.ceu('night') + D.estrelas(40, 4, 200) + E.montanhas(176, '#2c3560') + '<path d="M0 176 H320 V200 H0Z" fill="#4a4468"/><path d="M124 174 H196 V182 H124Z M114 182 H206 V192 H114Z" fill="#8a7a92" ' + K + '/>' + '<path d="M160 20 V176" stroke="#fff" stroke-width="1" stroke-dasharray="3 5" opacity=".35"/>',
          pedido: (i) => T('Agora: {p}', { p: T(PECAS[i].nome) }),
          aoFim: (e) => { erros += Math.min(3, e.erros); setTimeout(pronto, 500); }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
