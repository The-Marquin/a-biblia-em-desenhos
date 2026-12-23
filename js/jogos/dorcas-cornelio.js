/* Dorcas e Cornélio (Atos 9:36-43; 10:1-48). Aventura em etapas:
   1. Dorcas, em Jope (9:36). 2. Costurar para as viúvas (9:39), com Painel.tocar. 3. Os amigos chamam Pedro (9:37-39).
   4. "Tabita, levante-se" (9:40-42). 5. Cornélio, o centurião, e o anjo (10:1-6). 6. O lençol do céu (10:9-16), com Painel.tocar.
   7. Pedro entende (10:28, 34-35), com Painel.montar. 8. Na casa de Cornélio (10:24, 44-48). 9. O que aprendemos, com Painel.ligar.
   Cuidado com as crianças: a doença e a morte de Dorcas são só contadas, com poucas palavras.
   Época: uns dez anos depois da ressurreição de Jesus. Jope era um porto; Cesareia, a cidade romana na mesma costa, a um dia
   e pouco de viagem. Dorcas (em grego) e Tabita (em aramaico) querem dizer gazela. Simão, o curtidor, trabalhava com couro. */
Jogos.registrar('dorcas-cornelio', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const DORCAS = (s, a, f) => D.P(0, 0, { c: '#3a8a8a', b: '#f0d9a4', m: 1, v: '#fbe9d0', k: 1, h: 1, a: a || 'baixo', s: s || 1, f });
  const VIUVA = (i, s, a, f, o) => D.P(0, 0, { c: ['#5a5a72', '#7a5a5a', '#5a6a5a', '#6a5a7a'][i % 4], b: '#c9b48a', m: 1, v: ['#cfc8bc', '#d9cdb8', '#c4ccd0', '#d8c8cc'][i % 4], k: (i + 1) % 3, h: i % 2 ? 0 : 3, a: a || 'baixo', s: s || 1, f, o });
  const PEDRO = (s, a, f, o) => D.P(0, 0, { c: '#6c8fb3', b: '#a0703f', k: 1, h: 3, d: true, a: a || 'baixo', s: s || 1, f, o });
  const IRMAO = (i, s, a, f) => D.P(0, 0, { c: ['#8a6a4a', '#5a8a5a'][i % 2], b: '#d9b97a', d: i % 2 === 0, k: 1 + i % 2, h: i % 2, a: a || 'baixo', s: s || 1, f });
  const FAMILIA = (i, s, a, f) => D.P(0, 0, { c: ['#f0e6d0', '#d98a7a', '#8aa8c8', '#c9a4d0'][i % 4], b: ['#a8322a', '#f4d9a0', '#5a3a1c', '#8a5a7a'][i % 4], m: i % 2, k: i % 3 === 2 ? 1 : 0, h: (i + 1) % 3, a: a || 'baixo', s: s || 1, f });
  const ANJO = (s, a, f) => D.P(0, 0, { c: '#fffaf0', k: 0, l: 1, w: 1, a: a || 'aponta', s: s || 1, f });
  /* centurião: túnica branca, couraça de couro com tiras, capa vermelha */
  const CORNELIO = (s, a, f) => '<g transform="scale(' + (f ? -s : s) + ' ' + s + ')"><path d="M-9 -37 Q-20 -18 -18 -3 H18 Q20 -18 9 -37Z" fill="#a8322a" ' + K + '/>' + D.P(0, 0, { c: '#f4ecd8', k: 0, h: 1, a: a || 'baixo' }) + '<path d="M-7 -36 Q0 -31 7 -36 L9 -19 H-9Z" fill="#8a5a32" ' + K + ' stroke-width="1.8"/><path d="M-8 -26 H8" stroke="#d9b13b" stroke-width="2"/><path d="M-9 -19 L-10 -10 M-4.500 -19 V-9 M0 -19 V-9 M4.500 -19 V-9 M9 -19 L10 -10" stroke="#22303c" stroke-width="4"/><path d="M-9 -19 L-10 -10 M-4.500 -19 V-9 M0 -19 V-9 M4.500 -19 V-9 M9 -19 L10 -10" stroke="#a8743f" stroke-width="2"/></g>';
  const JOELHOS = (fig, cor, s) => '<clipPath id="dc-joe"><rect x="-60" y="-120" width="120" height="105"/></clipPath><g transform="scale(' + s + ')"><ellipse cy="1" rx="22" ry="3.6" opacity=".2"/><g transform="translate(0 8)"><g clip-path="url(#dc-joe)">' + fig + '</g></g><path d="M-13 -14 H13 L18 -4 Q18 2 9 2 Q1 2 0 -3 Q-1 2 -9 2 Q-18 2 -18 -4Z" fill="' + cor + '" ' + K + '/><path d="M0 -13 V-3" stroke="#22303c" stroke-width="1.6" opacity=".6"/></g>';
  const SENTADO = (fig, cor, s) => '<clipPath id="dc-sent"><rect x="-60" y="-120" width="120" height="103"/></clipPath><g transform="scale(' + s + ')"><ellipse cy="1" rx="25" ry="4" opacity=".2"/><g transform="translate(0 7)"><g clip-path="url(#dc-sent)">' + fig + '</g></g><path d="M-23 -1 Q-25 -11 -11 -13 H11 Q25 -11 23 -1 Q0 5 -23 -1Z" fill="' + cor + '" ' + K + '/><path d="M-13 -5 Q0 -11 13 -5" fill="none" stroke="#22303c" stroke-width="1.6" opacity=".5"/></g>';
  /* quarto de cima em Jope, com janela para o mar */
  const QUARTO = (ceu) => '<rect width="320" height="200" fill="#ecd9b4"/><path d="M0 34 q80 5 160 0 t160 0 M0 88 q80 5 160 0 t160 0 M0 122 q80 5 160 0 t160 0" stroke="#dcc494" stroke-width="2" fill="none"/><path d="M0 12 H320" stroke="#22303c" stroke-width="15"/><path d="M0 12 H320" stroke="#8a5a32" stroke-width="11"/><rect x="118" y="34" width="84" height="56" fill="' + (ceu || '#aee0f5') + '"/><rect x="118" y="66" width="84" height="24" fill="#3f8fc0"/><path d="M128 74 q6 -3 12 0 M168 80 q6 -3 12 0" stroke="#bfe4f5" stroke-width="2" fill="none"/><path d="M176 66 L172 60 H190 L186 66Z" fill="#a66a3a" stroke="#22303c" stroke-width="1.6"/><path d="M181 60 V44 L190 56 H181" fill="#fffaf0" stroke="#22303c" stroke-width="1.6"/><rect x="118" y="34" width="84" height="56" fill="none" ' + K + '/><path d="M160 34 V90" stroke="#8a5a32" stroke-width="3.4"/><rect y="142" width="320" height="58" fill="#b8905e"/><path d="M0 142 H320" ' + K + '/><path d="M0 160 H320 M0 180 H320 M60 142 V160 M200 142 V160 M130 160 V180 M270 160 V180 M40 180 V200 M180 180 V200" stroke="#9a7444" stroke-width="1.6"/>';
  /* túnica do primeiro século: reta, comprida, com duas faixas de alto a baixo; só o molde riscado ou pronta */
  const CORT = ['#d9705a', '#4a8ab8', '#e8b23a', '#7a9a4a', '#a86aa8'];
  const TUN = 'M-8 -30 Q0 -26 8 -30 L24 -28 L24 -13 L12 -14 L15 20 H-15 L-12 -14 L-24 -13 L-24 -28Z';
  const TUNICA = (i, s) => '<g transform="scale(' + s + ')"><path d="' + TUN + '" fill="' + CORT[i] + '" ' + K + '/><path d="M-7 -29 L-8 19 M7 -29 L8 19" stroke="#fff4d8" stroke-width="2.6"/></g>';
  const MOLDE = (i, s) => '<g transform="scale(' + s + ')"><path d="' + TUN + '" fill="#f6eedc" stroke="#22303c" stroke-width="2" stroke-dasharray="5 4"/><path d="M-7 4 L7 -10" stroke="#22303c" stroke-width="3" stroke-linecap="round"/><path d="M-7 4 L7 -10" stroke="#dfe6ea" stroke-width="1.4" stroke-linecap="round"/><path d="M7 -10 q7 -5 4 4 q-3 7 5 5" fill="none" stroke="' + CORT[i] + '" stroke-width="2.2"/></g>';
  const VARAL = '<path d="M14 40 Q66 52 112 42 M208 42 Q258 52 306 40" fill="none" stroke="#22303c" stroke-width="3"/><path d="M14 40 Q66 52 112 42 M208 42 Q258 52 306 40" fill="none" stroke="#d9b97a" stroke-width="1.4"/>';
  /* o terraço da casa de Simão, junto ao mar */
  const TERRACO = (ceu) => D.ceu(ceu || 'day') + '<rect y="112" width="320" height="46" fill="#3f8fc0"/><path d="M0 112 H320" stroke="#22303c" stroke-width="2"/><path d="M20 124 q10 -4 20 0 M250 122 q10 -4 20 0 M286 134 q10 -4 20 0 M60 138 q10 -4 20 0" stroke="#bfe4f5" stroke-width="2.2" fill="none"/>' + D.barco(280, 126, .5) + '<rect y="150" width="320" height="50" fill="#dcc08a" ' + K + '/><path d="M0 142 H320 V154 H0Z" fill="#ead3a2" ' + K + '/><path d="M0 172 H320 M70 154 V172 M180 154 V172 M270 154 V172 M30 172 V200 M130 172 V200 M230 172 V200" stroke="#bfa066" stroke-width="1.6"/>';
  /* casa romana em Cesareia: colunas, parede pintada e piso de mosaico */
  const COL = (x) => '<rect x="' + (x - 11) + '" y="28" width="22" height="116" fill="#fbf6ea" ' + K + '/><path d="M' + (x - 4) + ' 32 V142 M' + (x + 4) + ' 32 V142" stroke="#cfc6b0" stroke-width="1.8"/><rect x="' + (x - 17) + '" y="18" width="34" height="11" fill="#efe6d0" ' + K + '/><rect x="' + (x - 16) + '" y="140" width="32" height="9" fill="#efe6d0" ' + K + '/>';
  const ROMANA = '<rect width="320" height="200" fill="#c8705a"/><rect y="22" width="320" height="10" fill="#f0d9a4"/><path d="M52 44 H138 V122 H52Z M182 44 H268 V122 H182Z" fill="#b55a48" stroke="#f0d9a4" stroke-width="3"/><rect width="320" height="20" fill="#f4ecd8" ' + K + '/>' + [22, 160, 298].map(COL).join('') + '<rect y="146" width="320" height="54" fill="#e6dcc4"/><path d="M0 146 H320" ' + K + '/><g fill="#8aa0a8" opacity=".55">' + [...Array(11)].map((_, i) => '<path d="M' + (i * 32 - 16) + ' 156 l10 6 l-10 6 l-10 -6Z M' + (i * 32) + ' 178 l12 7 l-12 7 l-12 -7Z"/>').join('') + '</g>';
  /* os animais do lençol, apoiados em (0,0) */
  const BICHO = [
    ['Ovelha', D.ovelha(0, 0, .95)],
    ['Porco', '<path d="M-14 0 V-7 M-7 0 V-6 M7 0 V-6 M13 0 V-7" stroke="#22303c" stroke-width="5"/><path d="M-20 -13 Q-20 -25 0 -25 Q12 -25 15 -21 L22 -23 L21 -17 Q27 -15 26 -9 H19 Q14 -4 0 -4 Q-20 -4 -20 -13Z" fill="#e8a090" ' + K + '/><circle cx="17" cy="-16" r="1.5" fill="#22303c"/><path d="M-20 -16 q-7 -3 -3 -7" stroke="#22303c" stroke-width="2.2" fill="none"/>'],
    ['Lagarto', '<path d="M-26 -3 Q-16 -8 -8 -8 H8 Q12 -13 19 -11 Q25 -9 22 -5 Q14 -2 6 -3 H-8 Q-16 -3 -26 -3Z" fill="#7a9a4a" ' + K + '/><path d="M-6 -4 l-5 5 M8 -4 l5 5" stroke="#22303c" stroke-width="2.8"/><circle cx="18" cy="-8" r="1.3" fill="#22303c"/><path d="M-6 -6 h.1 M0 -6 h.1 M6 -6 h.1" stroke="#4a6a2a" stroke-width="2.4" stroke-linecap="round"/>'],
    ['Pássaro', '<path d="M-3 0 V-6 M4 0 V-6" stroke="#22303c" stroke-width="2.4"/><path d="M-22 -14 L-10 -14 Q-4 -24 8 -22 Q12 -28 18 -24 L25 -21 L18 -18 Q16 -5 0 -5 Q-10 -6 -22 -14Z" fill="#8a6a4a" ' + K + '/><path d="M-8 -13 Q2 -20 9 -14 Q2 -8 -8 -13Z" fill="#6b4e34" stroke="#22303c" stroke-width="1.6"/><circle cx="14" cy="-22" r="1.4" fill="#22303c"/>'],
    ['Camelo', D.camelo(0, 0, .7)]];

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: QUARTO() + VARAL + g(62, 78, TUNICA(1, .9)) + g(256, 78, TUNICA(2, .9)) + g(160, 192, SENTADO(DORCAS(1, 'segura'), '#3a8a8a', 1.85)) + g(160, 158, '<path d="M-24 0 Q-20 -13 0 -12 Q20 -13 24 0 Q10 7 0 5 Q-10 7 -24 0Z" fill="#d9705a" ' + K + '/><path d="M-12 -4 h5 M-3 -4 h5 M6 -4 h5" stroke="#fff4d8" stroke-width="2"/>') + D.cesto(256, 192, 1.1) + '<circle cx="248" cy="174" r="8" fill="#4a8ab8" ' + K + '/><circle cx="263" cy="173" r="8" fill="#e8b23a" ' + K + '/><path d="M242 172 q6 -4 12 2 M257 170 q6 4 12 5" stroke="#22303c" stroke-width="1.2" fill="none"/>',
        titulo: T('Mãos que amavam'), fala: T('Na cidade de Jope, à beira do mar, vivia uma discípula de Jesus chamada Tabita, ou Dorcas. Ela fazia muitas coisas boas e ajudava os pobres. Com agulha e linha, costurava roupas para quem precisava.'), ref: 'Atos 9:36', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const NT = [3, 4, 5][nv], tx = (i) => NT === 3 ? [64, 160, 256][i] : NT === 4 ? [44, 121, 199, 276][i] : [34, 97, 160, 223, 286][i], ts = NT === 5 ? 1.18 : 1.36;
      await Painel.tocar(el, { sub: T('Uma túnica de cada vez'), ref: 'Atos 9:39', titulo: T('Costure com Dorcas'), total: NT,
        texto: T('Naquele tempo, muitas viúvas não tinham quem as sustentasse. Dorcas fazia túnicas e roupas para elas. Toque em cada molde para costurar.'),
        fim: { titulo: T('Quentinhas e bonitas!'), texto: T('Cada ponto da agulha dizia: "Deus se importa com você." Até uma coisa simples pode mostrar muito amor.') },
        desenho: (n, feitos) => ({
          fundo: '<rect width="320" height="200" fill="#ecd9b4"/><path d="M0 12 H320" stroke="#22303c" stroke-width="15"/><path d="M0 12 H320" stroke="#8a5a32" stroke-width="11"/><rect y="142" width="320" height="58" fill="#b8905e"/><path d="M0 142 H320" ' + K + '/><path d="M0 34 Q160 46 320 34" fill="none" stroke="#22303c" stroke-width="3.4"/><path d="M0 34 Q160 46 320 34" fill="none" stroke="#d9b97a" stroke-width="1.6"/>' +
            feitos.map((i) => g(tx(i), 78, TUNICA(i, ts))).join('') + g(160, 196, DORCAS(1.3, n >= NT ? 'cima' : 'segura')) + g(60, 196, VIUVA(0, 1.2, n >= NT ? 'cima' : 'baixo')) + g(104, 194, VIUVA(1, 1.15, n >= NT ? 'abertos' : 'ora')) + g(218, 194, VIUVA(2, 1.15, n >= NT ? 'abertos' : 'ora', true)) + g(262, 196, VIUVA(3, 1.2, n >= NT ? 'cima' : 'baixo', true)),
          alvos: Array.from({ length: NT }, (_, i) => ({ i, nome: T('Túnica {n}', { n: i + 1 }), area: [tx(i) - 29, 38, 58, 64], svg: g(tx(i), 78, MOLDE(i, ts)) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: QUARTO('#c4ccd8') + g(160, 194, PEDRO(1.65, 'segura')) + [0, 1, 2, 3].map((i) => g([40, 92, 230, 284][i], 194, VIUVA(i, 1.42, 'segura', i > 1, 1)) + g([40, 92, 230, 284][i], 162, TUNICA(i, .72))).join(''),
        sub: T('Os amigos chamam Pedro'), pergunta: T('Dorcas ficou doente e morreu, e todos choraram muito. Os discípulos mandaram chamar Pedro, que estava perto. O que as viúvas mostraram a ele?'),
        opcoes: [T('As túnicas e roupas que Dorcas tinha feito'), T('Um baú cheio de ouro'), T('O caminho de volta')], certa: 0, ref: 'Atos 9:37-39',
        explica: T('Cada roupa contava uma história de carinho. O bem que fazemos fica guardado no coração das pessoas.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: QUARTO() + D.raios(160, 60, '#fff3b0', .2) + g(160, 193, JOELHOS(PEDRO(1, 'ora', false, 1), '#6c8fb3', 2)),
        sub: T('Sozinho no quarto'), pergunta: T('Pedro pediu que todos saíssem do quarto. O que ele fez primeiro?'),
        opcoes: [T('Ajoelhou-se e orou'), T('Procurou um remédio'), T('Escreveu uma carta')], certa: 0, ref: 'Atos 9:40',
        explica: T('Pedro sabia que o poder não era dele, era de Deus. Por isso, primeiro ele orou.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: QUARTO('#ffe2a8') + D.raios(160, 70, '#fff', .3) + g(130, 194, PEDRO(1.6, 'abertos')) + g(188, 194, DORCAS(1.65, 'cima')) + g(38, 194, VIUVA(0, 1.4, 'cima')) + g(80, 188, VIUVA(1, 1.3, 'cima')) + g(244, 188, VIUVA(2, 1.3, 'cima', true)) + g(288, 194, VIUVA(3, 1.4, 'cima', true)),
        titulo: T('"Tabita, levante-se!"'), fala: T('Pedro disse: "Tabita, levante-se!" Ela abriu os olhos, viu Pedro e se sentou. Ele deu a mão a ela, chamou todos e mostrou que Dorcas estava viva! A notícia correu por toda a cidade, e muita gente creu no Senhor.'), ref: 'Atos 9:40-42' });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: ROMANA + '<circle cx="222" cy="104" r="84" fill="#fff3b0" opacity=".4"/>' + g(222, 190, ANJO(1.6, 'aponta', true)) + g(92, 194, CORNELIO(1.7, 'abertos')),
        sub: T('Enquanto isso, em Cesareia'), pergunta: T('Cornélio era um centurião, chefe de soldados romanos. Ele orava sempre e ajudava os pobres. Um anjo de Deus apareceu a ele. O que o anjo mandou fazer?'),
        opcoes: [T('Chamar Pedro, que estava em Jope'), T('Preparar o exército para a guerra'), T('Construir um palácio')], certa: 0, ref: 'Atos 10:1-6',
        explica: T('Deus tinha ouvido as orações de Cornélio. O anjo disse até onde Pedro estava: na casa de Simão, o curtidor, junto ao mar.') });
      if (!c.vivo()) return;
      const NB = [3, 4, 5][nv], ax = (i) => NB === 3 ? [100, 160, 220][i] : NB === 4 ? [82, 134, 186, 238][i] : [70, 115, 160, 205, 250][i], ay = (i) => 96 + (NB === 5 ? [-7, 1, 5, 1, -7][i] : NB === 4 ? [-5, 3, 3, -5][i] : [-1, 5, -1][i]);
      await Painel.tocar(el, { sub: T('O lençol que desceu do céu'), ref: 'Atos 10:9-16', titulo: T('O que há no lençol?'), total: NB,
        texto: T('No dia seguinte, Pedro subiu ao terraço para orar e teve uma visão: um grande lençol descia do céu, preso pelas quatro pontas, cheio de animais. Toque para ver.'),
        fim: { titulo: T('Uma lição de Deus'), texto: T('Pela lei, os judeus não comiam vários desses animais. Mas a voz disse três vezes: "Não chame de impuro o que Deus purificou." Pedro ficou pensando: o que será que isso quer dizer?') },
        desenho: (n, feitos) => ({
          fundo: TERRACO() + D.raios(160, 0, '#fff', .3) + D.nuvem(20, 24, .9) + D.nuvem(256, 28, .9) + '<path d="M30 48 Q92 -2 118 -8 M290 48 Q228 -2 202 -8" stroke="#22303c" stroke-width="4" fill="none"/><path d="M30 48 Q92 -2 118 -8 M290 48 Q228 -2 202 -8" stroke="#fff" stroke-width="2" fill="none"/><path d="M30 46 Q60 64 160 62 Q260 64 290 46 Q276 104 226 118 Q160 130 94 118 Q44 104 30 46Z" fill="#f2ead6" ' + K + '/><path d="M30 46 Q60 64 160 62 Q260 64 290 46 Q270 78 160 78 Q50 78 30 46Z" fill="#d8ccb0" stroke="#22303c" stroke-width="1.6"/><path d="M70 84 Q76 104 96 112 M250 84 Q244 104 224 112" stroke="#cfc2a4" stroke-width="2.4" fill="none"/>' +
            feitos.map((i) => g(ax(i), ay(i), '<g transform="scale(' + (NB === 5 ? .94 : 1.1) + ')">' + BICHO[i][1] + '</g>')).join('') + g(160, 196, PEDRO(1.12, n >= NB ? 'abertos' : 'cima')),
          alvos: Array.from({ length: NB }, (_, i) => ({ i, nome: T('Animal {n}', { n: i + 1 }), area: [ax(i) - 22, ay(i) - 32, 44, 44], svg: '<circle cx="' + ax(i) + '" cy="' + (ay(i) - 10) + '" r="17" fill="#fff8e4" stroke="#22303c" stroke-width="2" stroke-dasharray="5 4"/><text x="' + ax(i) + '" y="' + (ay(i) - 3) + '" text-anchor="middle" font-size="20" font-weight="800" fill="#22303c">?</text>' })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: ROMANA + g(98, 194, PEDRO(1.7, 'aponta')) + g(206, 194, CORNELIO(1.65, 'segura', true)) + g(258, 192, FAMILIA(1, 1.4, 'ora', true)) + g(294, 196, FAMILIA(2, 1.05, 'baixo', true)),
        sub: T('Agora Pedro entendeu'), titulo: T('Monte o que Pedro disse'), texto: T('Os homens de Cornélio chegaram, e Pedro foi com eles. Um judeu não costumava entrar na casa de um estrangeiro. Mas Deus tinha mostrado a Pedro uma coisa nova. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Deus não faz diferença'), T('entre as pessoas:'), T('ele recebe gente de toda nação.')] : [T('Deus não faz diferença'), T('entre as pessoas:'), T('em toda nação,'), T('ele recebe quem o teme'), T('e faz o que é justo.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: ROMANA + D.raios(160, 40, '#fff3b0', .32) + D.pomba(160, 56, .8) + g(122, 194, PEDRO(1.6, 'abertos')) + g(196, 194, CORNELIO(1.6, 'cima')) + g(244, 190, FAMILIA(1, 1.4, 'cima', true)) + g(288, 194, FAMILIA(0, 1.4, 'cima', true)) + g(72, 190, IRMAO(0, 1.4, 'abertos')) + g(30, 194, IRMAO(1, 1.35, 'abertos')),
        titulo: T('Uma casa cheia de alegria'), fala: T('Cornélio tinha chamado os parentes e os amigos. Pedro falou de Jesus: da cruz, da ressurreição e do perdão para todo aquele que crê. Enquanto ele falava, o Espírito Santo veio sobre todos! Eles louvaram a Deus e foram batizados.'), ref: 'Atos 10:24-48' });
      if (!c.vivo()) return;
      const pares = [
        [T('Dorcas costurava para as viúvas'), T('Posso usar o que sei fazer para ajudar'), T('Ela serviu a Deus com agulha e linha.'), 'Atos 9:36-39'],
        [T('Pedro se ajoelhou e orou'), T('Posso pedir a Deus antes de agir'), T('Quem faz o milagre é Deus.'), 'Atos 9:40'],
        [T('Cornélio orava e ajudava os pobres'), T('Deus ouve quem o procura'), T('O anjo disse que as orações dele tinham chegado até Deus.'), 'Atos 10:4'],
        [T('Pedro entrou na casa de um estrangeiro'), T('Posso ser amigo de quem é diferente de mim'), T('O evangelho é para todos os povos.'), 'Atos 10:28']];
      erros += await Painel.ligar(el, { arte: TERRACO('gold') + g(62, 194, DORCAS(1.5, 'segura')) + g(62, 161, TUNICA(0, .74)) + g(132, 194, PEDRO(1.55, 'abertos')) + g(208, 194, CORNELIO(1.55, 'segura', true)) + g(268, 194, FAMILIA(1, 1.4, 'baixo', true)),
        sub: T('Para guardar no coração'), titulo: T('Ligue a história à nossa vida'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      /* os carimbos de Jope e Cesareia entram junto com os lugares no mapa (Parte 4 da Fase 13) */
      if (window.Progresso) { Progresso.personagem('dorcas'); Progresso.personagem('cornelio'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: TERRACO('gold') + D.raios(160, 60, '#fff', .3) + g(160, 194, PEDRO(1.7, 'cima')) + g(96, 194, DORCAS(1.6, 'cima')) + g(226, 194, CORNELIO(1.6, 'cima', true)) + g(40, 194, VIUVA(1, 1.4, 'cima')) + g(284, 194, FAMILIA(2, 1.35, 'cima', true)),
        titulo: T('Uma família de todos os povos'), texto: T('Dorcas serviu com as mãos, e Cornélio abriu a casa para ouvir de Jesus. Deus quer gente de todos os lugares na sua família. Quem você pode ajudar hoje?'),
        verso: T('Deus não faz acepção de pessoas.'), ref: 'Atos 10:34', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
