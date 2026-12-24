/* Samuel, o menino que ouviu Deus (1 Samuel 1–3). Aventura em etapas:
   1. Ana não tinha filhos; em Siló, ela orou chorando e prometeu dedicar o filho ao Senhor. O sacerdote Eli a abençoou (1:9-17).
   2. Samuel nasceu, e Ana o levou a Siló para servir ao Senhor com Eli (1:20, 24-28).
   3. A casa do Senhor em Siló (motor cena-busca): a lâmpada de Deus, a arca de Deus, o éfode de linho que Samuel usava,
      a pequena túnica que a mãe fazia todo ano, a cadeira de Eli e as portas que Samuel abria de manhã (1:9; 2:18-19; 3:3, 15).
   4. A noite (Painel.escolha): o Senhor chama Samuel três vezes, e ele corre até Eli, porque ainda não conhecia a voz do Senhor;
      na quarta vez ele responde: "Fala, porque o teu servo ouve" (3:4-10).
   5. Samuel cresceu, o Senhor estava com ele, e todo Israel soube que ele era profeta do Senhor (3:19-20).
   Época: Siló, onde ficava o tabernáculo antes do templo; Eli era sacerdote e juiz. */
Jogos.registrar('samuel', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  /* o menino, com o éfode de linho sobre a túnica que a mãe fazia (2:18-19) */
  const EFODE_V = '<path d="M-7 -37 L-9.500 -14 H9.500 L7 -37 L4 -38 L0 -33 L-4 -38Z" fill="#fbf6e8" ' + F + '/><path d="M-9 -22 H9" stroke="#c9a24a" stroke-width="2.600"/><path d="M-4 -20 L-5 -15 M0 -20 V-15 M4 -20 L5 -15" stroke="#d3c6a2" stroke-width="1.200"/>';
  const MENINO = { c: '#4f7fb0', k: 1, h: 0 };
  const SAMUEL = (s, a, f) => R.veste(D.P(0, 0, Object.assign({}, MENINO, { a: a || 'baixo', s, f })), EFODE_V + R.barra('#2f5680', '#f2cf5b') + (a === 'ora' ? '<circle cx="-2" cy="-27" r="3.600" fill="#c98d62" ' + F + '/><circle cx="2" cy="-27" r="3.600" fill="#c98d62" ' + F + '/>' : a === 'segura' ? '<circle cx="-9" cy="-24" r="3.600" fill="#c98d62" ' + F + '/><circle cx="9" cy="-24" r="3.600" fill="#c98d62" ' + F + '/>' : ''));
  const ANA = (s, a, f, o) => R.veste(D.P(0, 0, { c: '#8a4a6a', b: '#d9b45a', k: 1, h: 0, m: 1, v: '#efe0bc', a: a || 'baixo', s, f, o }), R.barra('#5a2a44', '#f0d9a4'));
  /* Eli, sacerdote idoso: linho branco, faixa bordada e turbante */
  const O_ELI = { c: '#f4eedd', b: '#7a4a9a', k: 1, h: 3, d: true, u: '#fbf8ef' };
  const ELI = (s, a, f) => R.veste(D.P(0, 0, Object.assign({}, O_ELI, { a: a || 'baixo', s, f })), R.barra('#3a6aa0', '#f2cf5b') + '<path d="M-3 -21 L-4 -8 M1 -22 L2 -9" stroke="#7a4a9a" stroke-width="2.600" stroke-linecap="round"/>');
  const POVO = (i, s, a, f) => { const m = i % 2; return R.veste(D.P(0, 0, { c: ['#a8854e', '#a8486a', '#5f8250', '#56788a', '#b5673a'][i % 5], b: '#5a3a1c', m, v: m ? '#efe0bc' : 0, u: !m && i % 4 === 0 ? '#e8dcc0' : 0, k: 1 + (i >> 1) % 2, h: i % 3, d: !m, a: a || 'baixo', s, f }), R.barra('#5a3a2a', '#eadbb0')); };
  /* a casa do Senhor em Siló: a tenda com as cobertas, o cercado de cortinas de linho, o altar e, em volta, os montes de Efraim */
  const SILO = (ceu) => D.ceu(ceu || 'day') + (ceu ? '' : D.nuvem(30, 28, .65) + D.nuvem(236, 22, .55)) + D.morros(98, '#c3cf92', '#a5b86c') + '<path d="M0 122 Q160 112 320 122 V200 H0Z" fill="#d6c38c" ' + K + '/>' +
    '<path d="M74 122 V66 L92 48 H232 L250 66 V122Z" fill="#6e4a38" ' + K + '/><path d="M74 66 H250" ' + K + '/><path d="M92 48 L88 66 M120 48 L118 66 M148 48 V66 M176 48 V66 M204 48 L206 66 M232 48 L236 66" stroke="#4a3024" stroke-width="1.600"/><path d="M74 78 H250 M74 72 H250" stroke="#a8483a" stroke-width="3"/>' +
    '<path d="M132 122 V74 H192 V122Z" fill="#3a5aa0" ' + K + '/><path d="M142 74 V122 M152 74 V122 M172 74 V122 M182 74 V122" stroke="#7a3f9a" stroke-width="4"/><path d="M147 74 V122 M177 74 V122" stroke="#c0403a" stroke-width="2.600"/>' + [132, 152, 172, 192].map((x) => '<path d="M' + (x - 2.500) + ' 122 V72 h5 V122Z" fill="#e3b23c" ' + F + '/>').join('') +
    [0, 1].map((q) => '<g transform="translate(' + (q ? 320 : 0) + ' 0) scale(' + (q ? -1 : 1) + ' 1)"><path d="M-4 142 V100 H112 V142Z" fill="#fbf6e8" ' + K + '/><path d="M8 102 V141 M34 102 V141 M50 102 V141 M76 102 V141 M92 102 V141" stroke="#d8ccaa" stroke-width="1.600"/>' + [20, 62, 104].map((x) => '<path d="M' + (x - 2.500) + ' 144 V95 h5 V144Z" fill="#b5793a" ' + F + '/><circle cx="' + x + '" cy="94" r="3" fill="#dfe5ea" ' + F + '/>').join('') + '</g>').join('') +
    g(160, 142, .72, '<path d="M-20 0 L-17 -20 H17 L20 0Z" fill="#b5793a" ' + K + '/><path d="M-17 -20 l-3 -7 l7 5 M17 -20 l3 -7 l-7 5" fill="#d99a4e" ' + F + '/><path d="M-16 -10 H16" stroke="#7a4a24" stroke-width="1.800"/>' + D.fogo(0, -20, .5)) + '<path d="M40 160 q12 -3 24 0 M250 170 q12 -3 24 0 M150 182 q12 -3 24 0" stroke="#b8a468" stroke-width="2" fill="none"/>';
  /* dentro: o lugar santo, com paredes douradas, o candelabro, a mesa dos pães e o véu; a arca aparece pela abertura do véu */
  const DENTRO = (noite) => '<rect width="320" height="200" fill="' + (noite ? '#6b5236' : '#dfb85e') + '"/>' + [0, 1, 2, 3, 4].map((i) => '<path d="M' + i * 42 + ' 22 V150" stroke="' + (noite ? '#4a3824' : '#b58a34') + '" stroke-width="2.400"/>').join('') + '<path d="M0 62 H200 M0 104 H200" stroke="' + (noite ? '#8a6c40' : '#f2d98a') + '" stroke-width="4"/>' +
    '<path d="M0 0 H320 V20 Q300 30 280 20 Q260 30 240 20 Q220 30 200 20 Q180 30 160 20 Q140 30 120 20 Q100 30 80 20 Q60 30 40 20 Q20 30 0 20Z" fill="' + (noite ? '#2f3a66' : '#3a5aa0') + '" ' + K + '/><path d="M0 7 H320" stroke="' + (noite ? '#6b3a5a' : '#c0403a') + '" stroke-width="3.400"/>' +
    '<rect y="150" width="320" height="50" fill="' + (noite ? '#5a4632' : '#cfb27a') + '"/><path d="M0 150 H320" ' + K + '/><path d="M0 168 H320 M0 186 H320 M60 150 L44 200 M140 150 L134 200 M220 150 L226 200" stroke="' + (noite ? '#48371f' : '#ab8c54') + '" stroke-width="1.400"/>' +
    '<rect x="200" y="20" width="120" height="132" fill="' + (noite ? '#2c2340' : '#54406e') + '" ' + K + '/>' +
    [[200, 226, 0], [320, 296, 1]].map(([a, b]) => '<path d="M' + a + ' 20 H' + (a < b ? b + 14 : b - 14) + ' Q' + b + ' 80 ' + (a < b ? b - 8 : b + 8) + ' 152 H' + a + 'Z" fill="' + (noite ? '#3d3f7e' : '#5a62b8') + '" ' + K + '/><path d="M' + (a < b ? a + 9 : a - 9) + ' 22 V150" stroke="' + (noite ? '#7a2f4a' : '#c0403a') + '" stroke-width="4"/><path d="M' + (a < b ? a + 18 : a - 16) + ' 22 V148" stroke="' + (noite ? '#5a2f7a' : '#8a4fb0') + '" stroke-width="4"/>').join('') + '<path d="M196 20 H320" stroke="#e3b23c" stroke-width="5"/>' + (noite ? '<g class="an-pulsa"><circle cx="96" cy="86" r="96" fill="#ffcf70" opacity=".13"/><circle cx="96" cy="86" r="56" fill="#ffdf9a" opacity=".2"/></g>' : '');
  const CEU7 = 'M0 0 V-46 M-24 -46 Q-24 -16 0 -16 Q24 -16 24 -46 M-16 -46 Q-16 -24 0 -24 Q16 -24 16 -46 M-8 -46 Q-8 -32 0 -32 Q8 -32 8 -46';
  const LAMPADA = (x, y, s) => g(x, y, s || 1, '<path d="M-13 30 L-6 20 H6 L13 30Z" fill="#e3b23c" ' + F + '/>' + g(0, 22, 1, '<path d="' + CEU7 + '" stroke="#22303c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="' + CEU7 + '" stroke="#e8b93e" stroke-width="3.200" fill="none" stroke-linecap="round"/>' + [-24, -16, -8, 0, 8, 16, 24].map((dx) => '<path d="M' + (dx - 3.500) + ' -47 h7 l-1.500 4 h-4Z" fill="#f2cf5b" ' + F + ' stroke-width="1"/>' + D.fogo(dx, -47, .2)).join('')));
  /* a arca, com as varas e os dois querubins de ouro (Êxodo 25:10-22) */
  const ARCA = (x, y, s) => g(x, y, s || 1, '<path d="M-34 6 H34" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M-34 6 H34" stroke="#c99a2e" stroke-width="3" stroke-linecap="round"/><rect x="-23" y="-12" width="46" height="24" fill="#e3b23c" ' + K + '/><path d="M-19 -6 H19 M-19 7 H19" stroke="#a8781a" stroke-width="1.600"/><path d="M-26 -12 H26 V-17 H-26Z" fill="#f2cf5b" ' + F + '/><path d="M-20 -17 q-2 -9 4 -11 q5 1 4 6 Q-6 -31 2 -28 Q-3 -20 -10 -17Z M20 -17 q2 -9 -4 -11 q-5 1 -4 6 Q6 -31 -2 -28 Q3 -20 10 -17Z" fill="#f2cf5b" ' + F + '/><circle cx="-16" cy="-30" r="3.400" fill="#f2cf5b" ' + F + '/><circle cx="16" cy="-30" r="3.400" fill="#f2cf5b" ' + F + '/><circle cx="-26" cy="6" r="2.600" fill="#f2cf5b" ' + F + '/><circle cx="26" cy="6" r="2.600" fill="#f2cf5b" ' + F + '/>');
  const EFODE = (x, y, s) => g(x, y, s || 1, '<path d="M-22 -22 H22" stroke="#22303c" stroke-width="5" stroke-linecap="round"/><path d="M-22 -22 H22" stroke="#8a5a32" stroke-width="2.600" stroke-linecap="round"/><path d="M-6 -20 L-12 18 H12 L6 -20 Q0 -13 -6 -20Z" fill="#fbf6e8" ' + K + ' stroke-width="1.900"/><path d="M-10 2 H10" stroke="#c9a24a" stroke-width="3.400"/><path d="M4 3 l3 11 M7 3 l5 9" stroke="#c9a24a" stroke-width="2"/><path d="M-5 -10 L-7 -1 M-5 6 L-7 16 M0 6 V16" stroke="#d3c6a2" stroke-width="1.300"/>');
  const TUNICA = (x, y, s) => g(x, y, s || 1, '<path d="M-7 -14 L-22 -4 L-17 5 L-9 0 L-11 17 H11 L9 0 L17 5 L22 -4 L7 -14 Q0 -8 -7 -14Z" fill="#4f7fb0" ' + K + ' stroke-width="1.900"/><path d="M-11 12 H11 M-19 0 l-3 -5 M19 0 l3 -5" stroke="#f2cf5b" stroke-width="2.400"/><path d="M-4 -2 L-5 10 M4 -2 L5 10" stroke="#fff" stroke-width="1.400" opacity=".4"/>');
  const CADEIRA = (x, y, s) => g(x, y, s || 1, '<path d="M-14 20 V-28 M-14 20 V0 M14 20 V0" stroke="#22303c" stroke-width="7.500" stroke-linecap="round"/><path d="M-14 20 V-28 M14 20 V0" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/><path d="M-14 -26 H-2 V-6 H-14Z" fill="#a8703c" ' + F + '/><path d="M-18 -4 H18 V3 H-18Z" fill="#c98f4e" ' + K + ' stroke-width="1.900"/><path d="M-14 -5 q14 -7 30 0" fill="#7a4a9a" ' + F + '/>');
  const PORTAS = (x, y, s) => g(x, y, s || 1, '<path d="M-26 32 V-30 H26 V32Z" fill="#7a4a24" ' + K + '/><path d="M-20 32 V-24 H-1 V32Z M1 32 V-24 H20 V32Z" fill="#b5793a" ' + F + '/><path d="M-20 -8 H-1 M1 -8 H20 M-20 14 H-1 M1 14 H20" stroke="#7a4a24" stroke-width="2.600"/><circle cx="-5" cy="4" r="2.200" fill="#e3b23c" ' + F + '/><circle cx="5" cy="4" r="2.200" fill="#e3b23c" ' + F + '/>');
  const MESA = (x, y, s) => g(x, y, s, '<path d="M-20 0 V-22 M20 0 V-22" stroke="#22303c" stroke-width="7"/><path d="M-20 0 V-22 M20 0 V-22" stroke="#e3b23c" stroke-width="3.800"/><path d="M-27 -28 H27 V-21 H-27Z" fill="#f2cf5b" ' + K + '/>' + [-12, 12].map((a) => [0, 1, 2].map((i) => '<ellipse cx="' + a + '" cy="' + (-31 - i * 4) + '" rx="10" ry="3.200" fill="#d9a45a" ' + F + '/>').join('')).join(''));
  const NOITE_S = () => DENTRO(true) + LAMPADA(96, 122, 1.1) + ARCA(260, 134, .8);
  const DORME = (x, y, s) => R.dorme(x, y, s, { cor: '#4f7fb0', cab: '#4a2c17', apoio: 'esteira', lista: '#dcebf5' });
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: SILO() + E.ajoelhado(112, 194, 1.6, '#8a4a6a', ANA(1, 'ora', false, 1)) + CADEIRA(238, 172, 1.2) + E.sentado(244, 186, 1.35, '#f4eedd', ELI(1, 'baixo'), true),
        titulo: T('Samuel, o menino que ouviu Deus'), quem: T('Ana'), fala: T('Senhor dos Exércitos, se olhares para a tua serva e me deres um filho, eu o entregarei ao Senhor por todos os dias da vida dele.'), ref: '1 Samuel 1:10-11', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SILO() + g(112, 196, 1, ANA(1.6, 'ora')) + g(214, 196, 1, ELI(1.6, 'abertos', true)),
        titulo: T('Eli abençoa Ana'), quem: T('Eli'), fala: T('O sacerdote Eli viu Ana orando em silêncio, só mexendo os lábios, e pensou que ela estivesse bêbada. Ana explicou que estava contando a Deus a sua tristeza. Então Eli disse: "Vá em paz, e que o Deus de Israel atenda o seu pedido."'), ref: '1 Samuel 1:13-17', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SILO('dawn') + g(84, 196, 1, ANA(1.6, 'baixo')) + g(142, 196, 1, SAMUEL(1.05, 'cima')) + g(222, 196, 1, ELI(1.6, 'baixo', true)),
        titulo: T('Pedi ao Senhor'), quem: T('Ana'), fala: T('Deus deu um filho a Ana, e ela o chamou Samuel, porque disse: "Eu o pedi ao Senhor." Quando o menino cresceu um pouco, ela o levou a Siló: "Pedi este menino, e o Senhor me deu. Agora eu o entrego ao Senhor."'), ref: '1 Samuel 1:20, 27-28', botao: T('Entrar na casa do Senhor') });
      if (!c.vivo()) return;
      await casa();
      if (!c.vivo()) return;
      /* a noite: o Senhor chama */
      await Painel.conversa(el, { arte: NOITE_S() + DORME(150, 190, 1.05),
        titulo: T('De noite, na casa do Senhor'), fala: T('Naqueles dias, quase não se ouvia a palavra do Senhor. Certa noite, a lâmpada de Deus ainda não tinha apagado, e Samuel estava deitado na casa do Senhor, onde estava a arca de Deus.'), ref: '1 Samuel 3:1-3', botao: T('Continuar') });
      if (!c.vivo()) return;
      const OPS = () => [T('Correr até Eli e dizer: "Aqui estou, você me chamou."'), T('Responder: "Fala, porque o teu servo ouve."'), T('Virar para o lado e continuar dormindo')];
      const NOITE = (eliPerto) => NOITE_S() + g(172, 197, 1, SAMUEL(1.25, 'abertos')) + '<path d="M212 196 L216 189 H308 L311 196Z" fill="#c9a064" ' + F + '/><path d="M258 189 q6 -10 22 -8 q20 1 24 9Z" fill="#4f7fb0" ' + F + '/>' + '<text x="160" y="52" text-anchor="middle" font-size="22" font-weight="800" fill="#fff3c4" stroke="#22303c" stroke-width="4" paint-order="stroke">“Samuel!”</text>';
      for (let vez = 1; vez <= 3; vez++) {
        if (!c.vivo()) return;
        erros += await Painel.escolha(el, { arte: NOITE(false), sub: T('{n}ª vez', { n: vez }), pergunta: vez === 1 ? T('O Senhor chamou: "Samuel!" O menino ainda não conhecia a voz do Senhor. O que ele fez?') : T('O Senhor chamou de novo: "Samuel!" O que o menino fez?'),
          opcoes: OPS(), certa: 0, ref: vez === 1 ? '1 Samuel 3:4-5' : vez === 2 ? '1 Samuel 3:6-7' : '1 Samuel 3:8',
          explica: vez < 3 ? T('Samuel correu até Eli: "Aqui estou, você me chamou." Eli respondeu: "Não chamei, volte a deitar." Samuel ainda não conhecia o Senhor, e a palavra do Senhor ainda não tinha sido revelada a ele.')
            : T('Pela terceira vez, Samuel foi até Eli. Então Eli entendeu que era o Senhor que chamava o menino.') });
      }
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: DENTRO(true) + LAMPADA(56, 118, 1.05) + ARCA(260, 134, .8) + g(120, 197, 1, ELI(1.6, 'aponta')) + g(196, 197, 1, SAMUEL(1.15, 'baixo', true)),
        titulo: T('O conselho de Eli'), quem: T('Eli'), fala: T('Volte a deitar. Se ele chamar você de novo, diga: "Fala, Senhor, porque o teu servo ouve."'), ref: '1 Samuel 3:9', botao: T('Voltar a deitar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: NOITE(false) + '<g opacity=".55">' + D.raios(170, 50, '#ffe9a8', .3) + '</g>', sub: T('4ª vez'), pergunta: T('O Senhor veio, ficou ali e chamou como antes: "Samuel, Samuel!" O que Samuel respondeu?'),
        opcoes: OPS(), certa: 1, ref: '1 Samuel 3:10', explica: T('Samuel respondeu: "Fala, porque o teu servo ouve." E o Senhor falou com ele.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: DENTRO(false) + LAMPADA(64, 118, 1.1) + ARCA(260, 134, .8) + E.ajoelhado(158, 194, 1.45, '#4f7fb0', SAMUEL(1, 'ora')),
        sub: T('A resposta de Samuel'), titulo: T('Monte o que Samuel disse'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Fala,'), T('porque o teu servo'), T('ouve.')] : [T('Fala,'), T('porque'), T('o teu servo'), T('ouve.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SILO('sunset') + [0, 1, 2, 3, 4, 5].map((i) => g([22, 62, 102, 222, 262, 302][i], 190 + i % 2 * 6, 1, POVO(i, 1.2, i % 2 ? 'baixo' : 'segura', i > 2))).join('') + g(162, 197, 1, R.veste(D.P(0, 0, { c: '#f2ead6', b: '#c9a24a', k: 1, h: 1, d: true, a: 'abertos', s: 1.65 }), R.LISTRAS + R.barra('#2f5680', '#f2cf5b') + R.xale('#4f7fb0', '#f2cf5b'))),
        titulo: T('Profeta do Senhor'), fala: T('Samuel cresceu, e o Senhor estava com ele. Nenhuma das palavras que Deus lhe dava deixava de se cumprir. Todo o Israel, de Dã até Berseba, ficou sabendo que Samuel era profeta do Senhor.'), ref: '1 Samuel 3:19-20', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('samuel'); Progresso.lugar('Siló'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: DENTRO(false) + LAMPADA(64, 118, 1.1) + ARCA(260, 134, .8) + g(160, 196, 1, SAMUEL(1.5, 'cima')),
        titulo: T('Pronto para ouvir'), texto: T('Samuel era só um menino, mas aprendeu a ouvir Deus. Hoje Deus fala com a gente pela Bíblia. Quando você ler, também pode dizer: fala, Senhor, que eu estou ouvindo.'),
        verso: T('Fala, porque o teu servo ouve.'), ref: '1 Samuel 3:10', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- a casa do Senhor em Siló ---------- */
    function casa() {
      return new Promise((pronto) => {
        const todos = [
          { nome: T('A lâmpada de Deus'), x: 84, y: 108, r: 26, svg: LAMPADA(84, 118, 1.05) },
          { nome: T('A arca de Deus'), x: 260, y: 128, r: 22, svg: ARCA(260, 134, .8) },
          { nome: T('O éfode de linho de Samuel'), x: 28, y: 88, r: 19, svg: EFODE(28, 90, .95) },
          { nome: T('A pequena túnica que a mãe fazia'), x: 290, y: 180, r: 17, svg: TUNICA(290, 180, .95) },
          { nome: T('A cadeira de Eli'), x: 30, y: 168, r: 21, svg: CADEIRA(30, 172, 1) },
          { nome: T('As portas da casa do Senhor'), x: 160, y: 116, r: 24, svg: PORTAS(160, 118, 1) }
        ];
        const alvos = todos.slice(0, [4, 5, 6][nv]);
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Samuel ajudava o sacerdote Eli. Encontre as coisas da casa do Senhor em Siló.')) + ' ' + c.biblia('1 Samuel 2:18-19') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Busca.criar(caixa, {
          titulo: T('A casa do Senhor em Siló'), cena: DENTRO(false),
          alvos, frente: g(112, 197, 1, ELI(1.05, 'baixo')) + g(216, 197, 1, SAMUEL(.9, 'segura')),
          dica: T('Toque em cada coisa da lista quando a encontrar.'), ajuda: nv === 0 ? 10 : 20,
          aoFim: (e) => { erros += Math.min(3, e.erros || 0); setTimeout(pronto, 700); }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
