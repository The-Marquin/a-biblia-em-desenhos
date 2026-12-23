/* Paulo e Silas na prisão (Atos 16:12-40). Aventura em etapas:
   1. Lídia, junto ao rio (16:12-15). 2. A moça escrava e os donos irritados (16:16-21). 3. A cela de dentro, com os pés no tronco (16:22-24).
   4. O louvor à meia-noite (16:25), com Painel.tocar. 5. O terremoto (16:26), com Painel.tocar. 6. "Todos nós estamos aqui!" (16:27-28; o
   desespero do carcereiro é contado sem mostrar a espada). 7. "Creia no Senhor Jesus" (16:29-32), com Painel.montar.
   8. A mesma hora da noite (16:33-34). 9. Quem fez o quê, com Painel.ligar.
   Época: Filipos, colônia romana na Macedônia, por volta do ano 50. O tronco era uma prancha de madeira que prendia os pés. */
Jogos.registrar('filipos', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const PAULO = (s, a, f) => D.P(0, 0, { c: '#4f7f8f', b: '#d9b97a', k: 1, h: 1, d: true, a: a || 'baixo', s: s || 1, f });
  const SILAS = (s, a, f) => D.P(0, 0, { c: '#b07a3f', b: '#5a3a1c', k: 2, h: 0, d: true, a: a || 'baixo', s: s || 1, f });
  const LIDIA = (s, a, f) => D.P(0, 0, { c: '#7d2f7a', b: '#ffc83a', m: 1, v: '#c79ad0', k: 1, h: 1, a: a || 'baixo', s: s || 1, f });
  const MOCA = (s, a, f) => D.P(0, 0, { c: '#a8a27a', b: '#6b5a3a', m: 1, k: 1, h: 1, a: a || 'baixo', s: s || 1, f });
  const DONO = (i, s, a, f) => D.P(0, 0, { c: ['#e9e2d2', '#d8cdb4'][i], b: ['#a8322a', '#7a4a9a'][i], k: i, h: 2, a: a || 'baixo', s: s || 1, f });
  const CARCEREIRO = (s, a, f) => D.P(0, 0, { c: '#a8322a', b: '#5a3a22', k: 1, h: 1, a: a || 'baixo', s: s || 1, f });
  const GENTE = (i, s, a, f) => D.P(0, 0, { c: ['#c06a7a', '#5a8a7a', '#d9a441'][i], k: i, h: i, m: 1, v: ['#f0d9c0', '#e0ecd8', 0][i], a: a || 'baixo', s: s || .9, f });
  const TOCHA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><circle cy="-20" r="26" fill="#ffd77a" opacity=".28"/><path d="M0 8 V-12" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M0 8 V-12" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/>' + D.fogo(0, -10, .5) + '</g>';
  /* parede de pedra da prisão */
  const PAREDE = (c1, c2, chao) => { let s = '<rect width="320" height="200" fill="' + c1 + '"/>'; for (let l = 0; l < 7; l++) for (let i = 0; i < 8; i++) s += '<rect x="' + (i * 46 - (l % 2) * 23) + '" y="' + (l * 24 + 1) + '" width="43" height="21" rx="4" fill="' + c2 + '"/>'; return s + '<rect y="158" width="320" height="42" fill="' + chao + '"/><path d="M0 158 H320" ' + K + '/><path d="M26 176 h30 M120 192 h34 M250 178 h40" stroke="#22303c" stroke-width="2" opacity=".25" stroke-linecap="round"/>'; };
  const ESCURA = () => PAREDE('#38334a', '#454059', '#4a4038');
  const CLARA = () => PAREDE('#6d6072', '#857689', '#8a7254');
  /* o tronco: prancha com dois pares de furos; aberto, a prancha de cima se levanta */
  const TRONCO = (x, y, s, aberto) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + (aberto ?
    '<g transform="translate(0 6)"><rect x="-27" y="-3" width="54" height="9" rx="2" fill="#8a5f38" ' + K + ' stroke-width="2"/></g><g transform="translate(34 2) rotate(24)"><rect x="-22" y="-4" width="44" height="8" rx="2" fill="#a8743f" ' + K + ' stroke-width="2"/></g>' :
    '<rect x="-29" y="-13" width="58" height="22" rx="3" fill="#8a5f38" ' + K + ' stroke-width="2"/><path d="M-29 -2 H29" stroke="#22303c" stroke-width="2"/><path d="M-24 -8 h12 M4 5 h16" stroke="#6b4526" stroke-width="1.6" stroke-linecap="round"/>' + [-10, 10].map((a) => '<ellipse cx="' + a + '" cy="-1" rx="6.5" ry="7.5" fill="#c98d62" ' + K + ' stroke-width="1.8"/><path d="M' + (a - 3) + ' -6 v3 M' + a + ' -7 v3 M' + (a + 3) + ' -6 v3" stroke="#22303c" stroke-width="1" opacity=".6"/>').join('') + '<rect x="24" y="-6" width="9" height="9" rx="2" fill="#9aa4ac" stroke="#22303c" stroke-width="1.8"/>') + '</g>';
  /* sentado no chão, com os pés no tronco */
  const PRESO = (x, y, p, solto, sozinho) => g(x, y, p) + (sozinho ? '' : TRONCO(x, y - 6, 1, solto));
  const NOTA = (x, y, s, c) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-3 4 V-13 L9 -16 V1" fill="none" stroke="#22303c" stroke-width="5" stroke-linejoin="round"/><path d="M-3 4 V-13 L9 -16 V1" fill="none" stroke="' + (c || '#ffd54a') + '" stroke-width="2.4"/><ellipse cx="-6" cy="5" rx="4.6" ry="3.4" fill="' + (c || '#ffd54a') + '" stroke="#22303c" stroke-width="1.5"/><ellipse cx="6" cy="2" rx="4.6" ry="3.4" fill="' + (c || '#ffd54a') + '" stroke="#22303c" stroke-width="1.5"/></g>';
  /* janela com grade para a cela de outro preso */
  const JANELA = (x, i, ouve) => { const p = ['#e8b48a', '#a06b45', '#c98d62'][i % 3], h = ['#4a2c17', '#2a1a10', '#b9b9b9', '#7a4a24', '#2a1a10'][i]; return '<rect x="' + (x - 25) + '" y="18" width="50" height="54" rx="4" fill="' + (ouve ? '#c98f45' : '#1c1828') + '" ' + K + '/>' +
    '<g opacity="' + (ouve ? 1 : .62) + '"><path d="M' + (x - 17) + ' 71 Q' + (x - 15) + ' 57 ' + x + ' 56 Q' + (x + 15) + ' 57 ' + (x + 17) + ' 71Z" fill="' + ['#8a6a4a', '#5a7a6a', '#7a5a8a', '#a8683a', '#4f6f8f'][i] + '" ' + K + ' stroke-width="1.8"/><circle cx="' + x + '" cy="46" r="11.5" fill="' + p + '" ' + K + ' stroke-width="1.8"/><path d="M' + (x - 11.5) + ' 45 Q' + (x - 10) + ' 33 ' + x + ' 33.5 Q' + (x + 10) + ' 33 ' + (x + 11.5) + ' 45 Q' + (x + 6) + ' 39 ' + x + ' 39 Q' + (x - 6) + ' 39 ' + (x - 11.5) + ' 45Z" fill="' + h + '"/>' +
    (ouve ? '<circle cx="' + (x - 4) + '" cy="46" r="1.7" fill="#22303c"/><circle cx="' + (x + 4) + '" cy="46" r="1.7" fill="#22303c"/><path d="M' + (x - 4) + ' 51 q4 4 8 0" stroke="#22303c" stroke-width="1.6" fill="none" stroke-linecap="round"/>' : '<path d="M' + (x - 6.5) + ' 46 q2.5 2 5 0 M' + (x + 1.5) + ' 46 q2.5 2 5 0 M' + (x - 3) + ' 53 q3 -2.5 6 0" stroke="#22303c" stroke-width="1.5" fill="none" stroke-linecap="round"/>') + '</g>' +
    [-15, 0, 15].map((a) => '<path d="M' + (x + a) + ' 20 V70" stroke="#22303c" stroke-width="4.6"/><path d="M' + (x + a) + ' 20 V70" stroke="#8c96a0" stroke-width="2.2"/>').join(''); };
  /* porta de grade da cela, fechada ou aberta */
  const PORTA = (x, aberta) => '<rect x="' + (x - 30) + '" y="24" width="60" height="100" fill="' + (aberta ? '#6a5a48' : '#1c1828') + '" ' + K + '/>' + (aberta ? '<path d="M' + (x - 28) + ' 26 H' + (x + 28) + ' V122 H' + (x - 28) + 'Z" fill="#ffe2a0" opacity=".35"/><path d="M' + (x - 30) + ' 24 L' + (x - 44) + ' 34 V136 L' + (x - 30) + ' 124Z" fill="#7a5230" ' + K + '/><path d="M' + (x - 37) + ' 42 V120" stroke="#8c96a0" stroke-width="2.5"/>' :
    [-20, -7, 7, 20].map((a) => '<path d="M' + (x + a) + ' 26 V122" stroke="#22303c" stroke-width="6"/><path d="M' + (x + a) + ' 26 V122" stroke="#8c96a0" stroke-width="3"/>').join('') + '<path d="M' + (x - 28) + ' 50 H' + (x + 28) + ' M' + (x - 28) + ' 98 H' + (x + 28) + '" stroke="#22303c" stroke-width="6"/><path d="M' + (x - 28) + ' 50 H' + (x + 28) + ' M' + (x - 28) + ' 98 H' + (x + 28) + '" stroke="#8c96a0" stroke-width="3"/><rect x="' + (x + 14) + '" y="68" width="14" height="13" rx="2" fill="#c9a24a" ' + K + ' stroke-width="1.8"/>');
  const COLUNA = (x) => '<rect x="' + (x - 9) + '" y="52" width="18" height="96" fill="#f1e8d6" ' + K + '/><path d="M' + (x - 3) + ' 58 V144 M' + (x + 3) + ' 58 V144" stroke="#cfc3a8" stroke-width="1.8"/><rect x="' + (x - 13) + '" y="44" width="26" height="9" fill="#e3d6ba" ' + K + ' stroke-width="2"/><rect x="' + (x - 13) + '" y="146" width="26" height="8" fill="#e3d6ba" ' + K + ' stroke-width="2"/>';
  const PRACA = () => D.ceu('day') + D.morros(120, '#c9d0a8', '#aebf84') + '<path d="M20 34 L160 8 L300 34Z" fill="#e8dcc0" ' + K + '/><rect x="16" y="33" width="288" height="12" fill="#f1e8d6" ' + K + '/><rect x="34" y="52" width="252" height="98" fill="#b9a888"/>' + [40, 88, 136, 184, 232, 280].map(COLUNA).join('') + '<rect y="152" width="320" height="48" fill="#d9ccb0"/><path d="M0 152 H320" ' + K + '/><path d="M0 172 H320 M60 152 L44 200 M130 152 L124 200 M196 152 L202 200 M264 152 L282 200" stroke="#bdae8d" stroke-width="2"/>';
  const RIO = () => D.ceu('dawn') + D.morros(104, '#b9cba0', '#9dba7c') + D.chao(116, '#a9c47c') + '<path d="M0 122 Q90 112 170 126 T320 122 V148 Q240 158 160 148 T0 150Z" fill="#58aeda" ' + K + '/><path d="M30 134 q12 -5 24 0 M130 138 q12 -5 24 0 M230 138 q12 -5 24 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>' + D.arvore(26, 120, 1.2) + D.arvore(296, 120, 1.1);
  const SALA = () => '<rect width="320" height="200" fill="#d8b98a"/><rect y="152" width="320" height="48" fill="#9a7348"/><path d="M0 152 H320" ' + K + '/><rect y="0" width="320" height="14" fill="#a8432f"/><path d="M0 14 H320" ' + K + '/><path d="M0 124 H320" stroke="#a8432f" stroke-width="4"/><rect x="244" y="36" width="42" height="36" fill="#27305a" ' + K + '/><circle cx="256" cy="48" r="1.5" fill="#fff"/><circle cx="274" cy="58" r="1.3" fill="#fff"/><path d="M265 36 V72" stroke="#6b4a2c" stroke-width="3"/>' + TOCHA(38, 74, .9);
  const BACIA = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-22 -10 Q-18 6 0 6 Q18 6 22 -10Z" fill="#c9774a" ' + K + '/><ellipse cy="-10" rx="22" ry="6" fill="#6fc0e4" ' + K + ' stroke-width="2"/></g>';
  const MESA = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-66 4 V22 M66 4 V22" stroke="#22303c" stroke-width="8"/><path d="M-66 4 V21 M66 4 V21" stroke="#7a4f2a" stroke-width="4.4"/><path d="M-76 -8 H76 L84 6 H-84Z" fill="#a8743c" ' + K + '/><ellipse cx="-44" cy="-9" rx="15" ry="5.5" fill="#e3a857" ' + K + ' stroke-width="1.8"/><ellipse cx="-4" cy="-9" rx="13" ry="5" fill="#efbd74" ' + K + ' stroke-width="1.8"/><path d="M26 -8 Q38 2 50 -8Z" fill="#c9774a" ' + K + ' stroke-width="1.8"/><circle cx="33" cy="-10" r="3.4" fill="#6b8a3a" stroke="#22303c" stroke-width="1.2"/><circle cx="41" cy="-10" r="3.4" fill="#4a3a5a" stroke="#22303c" stroke-width="1.2"/></g>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: RIO() + g(70, 194, SILAS(1.2, 'baixo')) + g(118, 196, PAULO(1.28, 'aponta')) + g(196, 194, LIDIA(1.2, 'ora', true)) + g(240, 192, GENTE(0, 1.06, 'baixo', true)) + g(280, 194, GENTE(1, 1.06, 'baixo', true)),
        titulo: T('Junto ao rio, em Filipos'), fala: T('Paulo e Silas chegaram a Filipos, uma cidade romana. Num sábado, falaram de Jesus a umas mulheres que oravam junto ao rio. Lídia, que vendia tecidos de púrpura, ouviu e creu. Ela foi batizada com toda a sua casa.'), ref: 'Atos 16:12-15', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PRACA() + g(86, 194, PAULO(1.26, 'aponta')) + g(42, 192, SILAS(1.16, 'baixo')) + g(152, 194, MOCA(1.12, 'cima', true)) + g(232, 194, DONO(0, 1.24, 'aponta', true)) + g(282, 194, DONO(1, 1.2, 'cima', true)),
        sub: T('Uma moça livre'), pergunta: T('Uma moça escrava era atormentada por um espírito mau. Em nome de Jesus, Paulo a libertou. Por que os donos dela ficaram furiosos?'),
        opcoes: [T('Porque ganhavam dinheiro com ela'), T('Porque Paulo falava baixo'), T('Porque queriam conhecer Jesus')], certa: 0, ref: 'Atos 16:16-21',
        explica: T('Eles só pensavam no lucro, e não na moça. Então agarraram Paulo e Silas e os acusaram diante das autoridades.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: ESCURA() + '<rect x="136" y="18" width="48" height="34" rx="3" fill="#141a38" ' + K + '/>' + D.lua(160, 34) + '<path d="M148 18 V52 M160 18 V52 M172 18 V52" stroke="#22303c" stroke-width="4"/>' + PRESO(112, 184, PAULO(1.5, 'baixo')) + PRESO(206, 184, SILAS(1.46, 'baixo', true)),
        titulo: T('Na cela mais funda'), fala: T('Paulo e Silas não tinham feito nada de errado. Mesmo assim, foram castigados e jogados na prisão. O carcereiro os pôs na cela de dentro e prendeu os pés deles no tronco, uma prancha de madeira.'), ref: 'Atos 16:22-24' });
      if (!c.vivo()) return;
      const NJ = [3, 4, 5][nv], XJ = (i) => 320 / NJ * (i + .5);
      await Painel.tocar(el, { sub: T('Meia-noite'), ref: 'Atos 16:25', titulo: T('Leve o louvor às outras celas'), total: NJ,
        texto: T('Com dor e no escuro, Paulo e Silas oravam e cantavam hinos a Deus. Toque em cada janela para o canto chegar aos outros presos.'),
        fim: { titulo: T('Todos estavam ouvindo'), texto: T('Eles não cantaram porque tudo estava bem. Cantaram porque Deus estava com eles.') },
        desenho: (n, feitos) => ({
          fundo: ESCURA() + '<circle cx="160" cy="150" r="' + (40 + 70 * n / NJ) + '" fill="#ffd77a" opacity=".16"/>' + PRESO(114, 188, PAULO(1.34, 'cima')) + PRESO(206, 188, SILAS(1.3, 'cima')) + NOTA(160, 112, 1.1) + feitos.map((i) => JANELA(XJ(i), i, true)).join('') + feitos.map((i, q) => NOTA(XJ(i) + (XJ(i) > 160 ? -6 : 6), 88 + (q % 2) * 5, .85, ['#ffd54a', '#8fd4f0', '#f4a3b8', '#a8e08a', '#ffd54a'][q])).join(''),
          alvos: Array.from({ length: NJ }, (_, i) => ({ i, nome: T('Janela {n}', { n: i + 1 }), area: [XJ(i) - 28, 14, 56, 62], svg: JANELA(XJ(i), i, false) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const NT = [3, 4, 5][nv], XP = [54, 160, 266], XT = [110, 214];
      await Painel.tocar(el, { sub: T('De repente...'), ref: 'Atos 16:26', titulo: T('Um grande terremoto!'), total: NT,
        texto: nv === 0 ? T('O chão tremeu até os alicerces! Toque em cada porta para ver o que aconteceu.') : T('O chão tremeu até os alicerces! Toque em cada porta e em cada tronco para ver o que aconteceu.'),
        fim: { titulo: T('Tudo aberto!'), texto: T('Todas as portas se abriram, e as correntes de todos se soltaram. Foi Deus quem fez isso.') },
        desenho: (n, feitos) => {
          const sol = (i) => n >= NT || feitos.includes(i);
          const RACHA = ['M106 20 l-6 14 l8 12 l-5 14', 'M212 22 l7 13 l-7 11 l6 15', 'M10 60 l8 10 l-6 12', 'M310 58 l-8 11 l6 12', 'M104 90 l6 10 l-5 12'];
          return {
            fundo: D.an('an-treme', '<g transform="translate(-9 -6) scale(1.056)">' + CLARA() + '</g>' + RACHA.slice(0, n + 1).map((p) => '<path d="' + p + '" stroke="#22303c" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round"/>').join('')) + XP.map((x, i) => sol(i) ? PORTA(x, true) : '').join('') + g(XT[0], 194, PAULO(1.16, n >= NT ? 'abertos' : 'baixo')) + g(XT[1], 194, SILAS(1.14, n >= NT ? 'abertos' : 'baixo')) + XT.map((x, i) => sol(3 + i) || NT < 4 + i ? TRONCO(x, 189, .92, sol(3 + i)) : '').join('') + [[84, 168], [160, 176], [246, 170], [30, 186], [294, 190]].slice(0, n).map(([x, y]) => D.pedra(x, y, 6, '#9a8a90')).join(''),
            alvos: XP.map((x, i) => ({ i, nome: T('Porta {n}', { n: i + 1 }), area: [x - 32, 22, 64, 104], svg: PORTA(x, false) })).concat(XT.slice(0, NT - 3).map((x, i) => ({ i: 3 + i, nome: i ? T('O tronco de Silas') : T('O tronco de Paulo'), area: [x - 32, 168, 64, 32], svg: TRONCO(x, 189, .92, false) }))).filter((a) => !feitos.includes(a.i)) }; } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CLARA() + PORTA(266, true) + PORTA(54, true) + g(120, 194, PAULO(1.34, 'cima')) + g(76, 192, SILAS(1.24, 'abertos')) + g(214, 194, CARCEREIRO(1.3, 'cima', true)) + TOCHA(234, 118, .9),
        sub: T('O carcereiro acorda'), pergunta: T('O carcereiro viu as portas abertas e se desesperou, pensando que todos tinham fugido. O que Paulo gritou?'),
        opcoes: [T('"Não se machuque! Todos nós estamos aqui!"'), T('"Vamos fugir depressa!"'), T('"Bem feito para você!"')], certa: 0, ref: 'Atos 16:27-28',
        explica: T('Paulo podia ter fugido, mas se preocupou com o homem que o tinha prendido. Isso é amar até quem nos fez mal.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: CLARA() + PORTA(54, true) + g(108, 194, SILAS(1.24, 'baixo')) + g(156, 194, PAULO(1.34, 'aponta')) + g(232, 194, CARCEREIRO(1.24, 'ora', true)) + TOCHA(286, 120, 1),
        sub: T('A pergunta mais importante'), titulo: nv === 0 ? T('Monte a resposta de Paulo e Silas') : T('Monte a pergunta e a resposta'), texto: T('Tremendo, o carcereiro caiu diante deles e perguntou como podia ser salvo. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Creia no Senhor Jesus,'), T('e você será salvo,'), T('você e a sua casa.')] : [T('"O que devo fazer'), T('para ser salvo?"'), T('"Creia no Senhor Jesus,'), T('e você será salvo,'), T('você e a sua casa."')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA() + g(70, 194, SILAS(1.24, 'baixo')) + g(124, 194, PAULO(1.3, 'baixo')) + g(212, 194, CARCEREIRO(1.24, 'segura', true)) + BACIA(168, 188) + g(262, 192, GENTE(0, 1.08, 'segura', true)) + g(298, 194, GENTE(2, .82, 'cima', true)),
        sub: T('Naquela mesma hora'), pergunta: T('O carcereiro ouviu a palavra do Senhor com toda a família. O que ele fez logo depois, ainda de noite?'),
        opcoes: [T('Lavou as feridas deles e foi batizado'), T('Prendeu os dois outra vez'), T('Mandou os dois embora com fome')], certa: 0, ref: 'Atos 16:32-34',
        explica: T('Quem tinha prendido os pés deles agora cuidava das feridas! Depois ele os levou para casa e pôs comida na mesa, e a família toda ficou cheia de alegria.') });
      if (!c.vivo()) return;
      const pares = [
        [T('Lídia'), T('Creu em Jesus e abriu a sua casa'), T('Os irmãos se reuniam na casa dela, e foi para lá que Paulo e Silas foram depois da prisão.'), 'Atos 16:14-15'],
        [T('Paulo e Silas'), T('Cantaram a Deus na prisão'), T('Podemos louvar a Deus nos dias bons e nos dias difíceis.'), 'Atos 16:25'],
        [T('O carcereiro'), T('Perguntou como ser salvo'), T('A resposta continua a mesma: crer no Senhor Jesus.'), 'Atos 16:30-31'],
        [T('As autoridades'), T('Pediram desculpas de manhã'), T('Paulo e Silas eram cidadãos romanos e tinham sido castigados sem julgamento. As autoridades foram pessoalmente tirá-los da prisão.'), 'Atos 16:35-39']];
      erros += await Painel.ligar(el, { arte: PRACA() + g(56, 194, LIDIA(1.2, 'baixo')) + g(116, 194, PAULO(1.24, 'cima')) + g(162, 194, SILAS(1.2, 'cima')) + g(222, 194, CARCEREIRO(1.2, 'ora', true)) + g(276, 194, DONO(1, 1.2, 'baixo', true)),
        sub: T('Em Filipos'), titulo: T('Ligue cada um ao que fez'), pares: pares.slice(0, nv === 0 ? 3 : 4) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('silas'); Progresso.lugar('Filipos'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: SALA() + g(64, 184, SILAS(1.26, 'cima')) + g(118, 184, PAULO(1.32, 'cima')) + g(190, 184, CARCEREIRO(1.3, 'cima')) + g(240, 184, GENTE(0, 1.14, 'cima')) + g(284, 188, GENTE(2, .88, 'cima')) + MESA(150, 176),
        titulo: T('Louvor no escuro'), texto: T('Uma noite que começou com dor terminou com uma família inteira conhecendo Jesus. Quando o dia estiver difícil, você também pode orar e cantar. Deus ouve.'),
        verso: T('Crê no Senhor Jesus Cristo, e serás salvo, tu e a tua casa.'), ref: 'Atos 16:31', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
