/* Jó, confiar na tristeza (Jó 1–2, 13, 19, 38–42). Aventura em etapas:
   1. A casa de Jó (1:1-5), com Painel.tocar. 2. O dia triste (1:13-22; 2:7-10), só contado, sem cenas de violência ou de doença.
   3. O que Jó disse (1:21). 4. Os três amigos (2:11-13), com Painel.tocar. 5. A culpa era dele? (42:7; João 9:3).
   6. "O meu Redentor vive" (19:25), com Painel.montar. 7. Deus fala do meio do redemoinho (38–39), com Painel.tocar.
   8. O que Jó entendeu (42:1-6). 9. Jó ora pelos amigos e é consolado (42:7-13).
   Cuidado com as crianças: não dizer que toda perda tem um motivo que se vê, nem que a tristeza é falta de fé.
   Época: a terra de Uz, a leste de Canaã; riqueza contada em rebanhos. Chorar rasgando a roupa e sentar na cinza eram costumes de luto. */
Jogos.registrar('jo', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const JO = (s, a, f, o) => D.P(0, 0, { c: '#4a6a9a', b: '#d9b13b', d: '#d5d0c6', h: 3, k: 1, a: a || 'baixo', s: s || 1, f, o });
  /* de luto: roupa simples de pano grosso */
  const LUTO = (s, a, f, o) => D.P(0, 0, { c: '#8a7f70', d: '#d5d0c6', h: 3, k: 1, a: a || 'baixo', s: s || 1, f, o });
  const AMIGO = (i, s, a, f, o) => D.P(0, 0, { c: ['#7a5a8a', '#5a7a5a', '#a8683a'][i], b: '#e0c48a', d: ['#bdb6aa', true, true][i], h: [3, 1, 0][i], k: [1, 2, 1][i], u: ['#e9dcc0', '#c9b48a', '#efe6d0'][i], a: a || 'baixo', s: s || 1, f, o });
  /* sentado no chão, de pernas cruzadas (2:8, 2:13) */
  const SENTADO = (fig, cor, s) => '<clipPath id="jo-sent"><rect x="-60" y="-120" width="120" height="103"/></clipPath><g transform="scale(' + s + ')"><ellipse cy="1" rx="25" ry="4" opacity=".2"/><g transform="translate(0 7)"><g clip-path="url(#jo-sent)">' + fig + '</g></g><path d="M-23 -1 Q-25 -11 -11 -13 H11 Q25 -11 23 -1 Q0 5 -23 -1Z" fill="' + cor + '" ' + K + '/><path d="M-13 -5 Q0 -11 13 -5" fill="none" stroke="#22303c" stroke-width="1.6" opacity=".5"/></g>';
  const JOSENTA = (s, a, o) => SENTADO(LUTO(1, a, false, o), '#8a7f70', s);
  const COR = ['#7a5a8a', '#5a7a5a', '#a8683a'];
  const ESPOSA = (s, a, f) => D.P(0, 0, { c: '#a8586a', b: '#e0c48a', m: 1, v: '#f0e2c8', k: 1, h: 0, a: a || 'baixo', s: s || 1, f });
  const FILHO = (i, s, a, f) => D.P(0, 0, { c: ['#c98a3a', '#5a8a9a', '#7a9a4a', '#b5586a', '#8a6aa8'][i % 5], b: '#5a3a1c', m: i % 2, v: 0, k: 1 + i % 2, h: i % 3, a: a || 'baixo', s: s || .8, f });
  const BOI = (x, y, s, cor, f) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')"><path d="M-20 0 V-16 M-12 0 V-14 M12 0 V-14 M19 0 V-16" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M-20 -1 V-16 M-12 -1 V-14 M12 -1 V-14 M19 -1 V-16" stroke="' + cor + '" stroke-width="3.6" stroke-linecap="round"/><path d="M-25 -28 Q-34 -20 -31 -6" fill="none" stroke="#22303c" stroke-width="2.6"/><path d="M-26 -30 Q-24 -36 -8 -34 Q6 -41 18 -36 Q26 -34 25 -18 Q22 -10 8 -12 H-16 Q-28 -14 -26 -30Z" fill="' + cor + '" ' + K + '/><path d="M22 -40 Q22 -47 32 -46 Q41 -46 41 -38 L45 -28 Q43 -22 36 -23 Q24 -24 22 -40Z" fill="' + cor + '" ' + K + '/><path d="M26 -46 Q22 -56 30 -58 M37 -46 Q42 -55 36 -59" fill="none" stroke="#22303c" stroke-width="5" stroke-linecap="round"/><path d="M26 -46 Q22 -56 30 -58 M37 -46 Q42 -55 36 -59" fill="none" stroke="#efe3c8" stroke-width="2.4" stroke-linecap="round"/><circle cx="33" cy="-37" r="1.7" fill="#22303c"/><path d="M38 -28 h4" stroke="#22303c" stroke-width="1.8"/></g>';
  const CASA_JO = '<g transform="translate(4 146)"><rect y="-62" width="98" height="62" fill="#e9cf9e" ' + K + '/><rect x="62" y="-62" width="36" height="62" opacity=".1"/><rect x="-4" y="-69" width="106" height="9" fill="#c9a66a" ' + K + '/><path d="M36 0 V-30 Q46 -42 56 -30 V0Z" fill="#6b4a2c" ' + K + '/><rect x="12" y="-46" width="15" height="13" fill="#4a3826" ' + K + '/><rect x="70" y="-46" width="15" height="13" fill="#4a3826" ' + K + '/></g>';
  const TERRA = (ceu) => D.ceu(ceu || 'day') + D.nuvem(190, 30, .9) + D.morros(112, '#cfd69a', '#a9bd70') + CASA_JO + '<rect y="146" width="320" height="54" fill="#c6bd7a"/><path d="M0 146 H320" stroke="#8f9a56" stroke-width="2"/>' + D.arvore(120, 146, .8, '#e8503a');
  /* a parte vazia da mesma terra, no dia triste */
  const VAZIO = (ceu) => D.ceu(ceu || 'dusk') + D.nuvemEscura(30, 34, .9) + D.nuvemEscura(210, 26, 1.1) + D.morros(116, '#8f8f86', '#7d8068') + '<rect y="146" width="320" height="54" fill="#928b72"/><path d="M0 146 H320" stroke="#6b6650" stroke-width="2"/><path d="M280 146 L278 104 M279 122 L262 104 M279 116 L298 98 M278 106 L270 88 M278 106 L290 84" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M280 146 L278 104 M279 122 L262 104 M279 116 L298 98 M278 106 L270 88 M278 106 L290 84" stroke="#6b5540" stroke-width="3" stroke-linecap="round"/>';
  const CINZA = (x, y, w) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="11" fill="#b9b4aa" ' + K + ' stroke-width="1.8"/><path d="M' + (x - w * .5) + ' ' + (y - 2) + ' q8 -5 16 0 M' + (x + w * .1) + ' ' + (y + 3) + ' q8 -4 16 0" stroke="#8d887e" stroke-width="2" fill="none"/>';
  const TESOURO = [
    ['Sete mil ovelhas', (x, y) => D.ovelha(x - 12, y - 12, .86) + D.ovelha(x + 14, y - 8, .9, true) + D.ovelha(x - 2, y + 3, 1.05)],
    ['Três mil camelos', (x, y) => D.camelo(x - 8, y - 6, 1) + D.camelo(x + 10, y + 3, 1.14)],
    ['Mil bois', (x, y) => BOI(x - 5, y - 5, .84, '#b98a5a') + BOI(x + 4, y + 3, .92, '#8a5a3a')],
    ['Quinhentas jumentas', (x, y) => D.jumento(x - 8, y - 5, .98) + D.jumento(x + 5, y + 3, 1.08)],
    ['Sete filhos e três filhas', (x, y) => g(x - 24, y, FILHO(0, .92)) + g(x + 24, y, FILHO(2, .9)) + g(x - 8, y + 2, FILHO(1, .84, 'cima')) + g(x + 9, y + 2, FILHO(3, .78, 'cima'))]];
  /* as maravilhas que Deus mostra (Jó 38–39): janelas redondas dentro do redemoinho */
  const cj = (i, n) => n === 3 ? [62, 160, 258][i] : n === 4 ? [44, 121, 199, 276][i] : [34, 97, 160, 223, 286][i];
  const JANELA = (x, y, r, dentro, id) => '<clipPath id="jo-j' + id + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/></clipPath><g clip-path="url(#jo-j' + id + ')">' + dentro + '</g><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#22303c" stroke-width="6"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#ffe08a" stroke-width="3"/>';
  const cx5 = (x, y, cor) => '<rect x="' + (x - 40) + '" y="' + (y - 40) + '" width="80" height="80" fill="' + cor + '"/>';
  const MARAVILHA = [
    ['As estrelas do Órion', (x, y) => cx5(x, y, '#1f2a4a') + '<path d="M-12 -18 L-4 -1 L-13 18 M12 -17 L4 1 L13 17 M-4 -1 L4 1" transform="translate(' + x + ' ' + y + ')" stroke="#8fa8d8" stroke-width="1.4" fill="none"/>' + [[-12, -18, 3], [12, -17, 2.4], [-4, -1, 2.2], [0, 0, 2.2], [4, 1, 2.2], [-13, 18, 2.4], [13, 17, 3]].map(([a, b, r]) => '<circle cx="' + (x + a) + '" cy="' + (y + b) + '" r="' + r + '" fill="#fff8d8"/>').join('')],
    ['O mar e o seu limite', (x, y) => cx5(x, y, '#aee0f5') + '<path d="M' + (x - 40) + ' ' + (y + 2) + ' q10 -14 20 0 t20 0 t20 0 t20 0 V' + (y + 40) + ' h-80Z" fill="#2f86c6" ' + K + '/><path d="M' + (x - 40) + ' ' + (y + 20) + ' q30 -10 80 -2 V' + (y + 40) + ' h-80Z" fill="#ecd59a" ' + K + ' stroke-width="1.8"/><path d="M' + (x - 24) + ' ' + (y + 9) + ' q6 -4 12 0 M' + (x + 4) + ' ' + (y + 8) + ' q6 -4 12 0" stroke="#dff1fa" stroke-width="2" fill="none"/>'],
    ['O leão e os filhotes', (x, y) => cx5(x, y, '#f2d49a') + '<rect x="' + (x - 40) + '" y="' + (y + 12) + '" width="80" height="30" fill="#c9a45a"/>' + D.leao(x - 4, y + 20, .72) + D.leao(x + 16, y + 25, .34, true)],
    ['O corvo e o seu ninho', (x, y) => cx5(x, y, '#cfe8f6') + '<path d="M' + (x - 40) + ' ' + (y + 18) + ' H' + (x + 40) + '" stroke="#7a5233" stroke-width="7"/><path d="M' + (x - 2) + ' ' + (y + 6) + ' h30 q-3 13 -15 13 q-12 0 -15 -13Z" fill="#9a7440" ' + K + '/><path d="M' + (x + 5) + ' ' + (y + 6) + ' v-6 l-4 -4 M' + (x + 14) + ' ' + (y + 6) + ' v-8 l-4 -4 M' + (x + 22) + ' ' + (y + 6) + ' v-6 l-4 -4" stroke="#22303c" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M' + (x - 30) + ' ' + (y + 2) + ' Q' + (x - 26) + ' ' + (y - 14) + ' ' + (x - 12) + ' ' + (y - 14) + ' Q' + (x - 6) + ' ' + (y - 18) + ' ' + (x - 2) + ' ' + (y - 12) + ' L' + (x + 8) + ' ' + (y - 7) + ' L' + (x - 3) + ' ' + (y - 5) + ' Q' + (x - 6) + ' ' + (y + 8) + ' ' + (x - 20) + ' ' + (y + 7) + ' L' + (x - 34) + ' ' + (y + 12) + 'Z" fill="#2c3340" stroke="#22303c" stroke-width="1.6"/><circle cx="' + (x - 5) + '" cy="' + (y - 11) + '" r="1.6" fill="#fff"/>'],
    ['O nascer do dia', (x, y) => cx5(x, y, '#ffcf8a') + '<circle cx="' + x + '" cy="' + (y + 6) + '" r="26" fill="#fff0b8" opacity=".6"/><circle cx="' + x + '" cy="' + (y + 6) + '" r="13" fill="#ffd54a" ' + K + '/><path d="M' + (x - 40) + ' ' + (y + 12) + ' q20 -12 40 -3 t40 -2 V' + (y + 40) + ' h-80Z" fill="#7fae5a" ' + K + '/>']];
  const REDEMOINHO = D.ceu('storm') + D.nuvemEscura(10, 24, 1.2) + D.nuvemEscura(118, 14, 1.3) + D.nuvemEscura(232, 24, 1.3) + '<circle cx="160" cy="66" r="150" fill="#ffe9a8" opacity=".12"/>' + D.an('an-pulsa', [0, 1, 2, 3, 4].map((i) => '<path d="M' + (14 + i * 22) + ' ' + (38 + i * 22) + ' Q160 ' + (16 + i * 23) + ' ' + (306 - i * 22) + ' ' + (40 + i * 22) + ' Q160 ' + (66 + i * 22) + ' ' + (26 + i * 24) + ' ' + (48 + i * 22) + '" fill="none" stroke="#dfe8f0" stroke-width="' + (8 - i) + '" opacity=".3" stroke-linecap="round"/>').join('')) + '<rect y="152" width="320" height="48" fill="#6f6c60"/><path d="M0 152 H320" stroke="#4a4a44" stroke-width="2"/>';
  const PAO = (x, y) => '<ellipse cx="' + x + '" cy="' + y + '" rx="11" ry="6" fill="#d9a560" ' + K + ' stroke-width="1.8"/><path d="M' + (x - 5) + ' ' + (y - 2) + ' q2 -2 4 0 M' + (x + 2) + ' ' + (y - 2) + ' q2 -2 4 0" stroke="#9a6a34" stroke-width="1.3" fill="none"/>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      const ORDEM = nv === 0 ? [0, 1, 4] : nv === 1 ? [0, 1, 2, 4] : [0, 1, 2, 3, 4], NT = ORDEM.length;
      const tx = (i) => NT === 5 ? [110, 164, 228, 286, 176][i] : NT === 4 ? [150, 222, 284, 160][i] : [160, 252, 200][i], ty = (i) => i === NT - 1 ? 194 : NT === 5 ? 156 : 158;
      await Painel.tocar(el, { sub: T('A casa de Jó'), ref: 'Jó 1:1-5', titulo: T('Conheça a família de Jó'), total: NT,
        texto: T('Na terra de Uz morava Jó, um homem honesto que amava a Deus e fugia do mal. Ele tinha uma família grande e muitos rebanhos. Toque para ver.'),
        fim: { titulo: T('Uma vida cheia de bênçãos'), texto: T('Jó era conhecido em todo o oriente. E o mais bonito: ele orava pelos filhos, um por um.') },
        desenho: (n, feitos) => ({
          fundo: TERRA() + feitos.slice().sort((a, b) => a - b).map((i) => TESOURO[ORDEM[i]][1](tx(i), ty(i))).join('') + g(34, 194, JO(1.4, n >= NT ? 'baixo' : 'abertos')) + (n >= NT ? g(76, 195, ESPOSA(1.24, 'baixo')) : ''),
          alvos: ORDEM.map((k, i) => ({ i, nome: T(TESOURO[k][0]), area: [tx(i) - 32, ty(i) - 40, 64, 44], svg: '<ellipse cx="' + tx(i) + '" cy="' + (ty(i) - 16) + '" rx="31" ry="21" fill="#fff8e4" opacity=".85" stroke="#22303c" stroke-width="2" stroke-dasharray="5 4"/><text x="' + tx(i) + '" y="' + (ty(i) - 9) + '" text-anchor="middle" font-size="21" font-weight="800" fill="#22303c">?</text>' })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: VAZIO() + CINZA(150, 190, 64) + g(150, 190, JOSENTA(1.75, 'ora', 1)),
        titulo: T('O dia mais triste'), fala: T('Num só dia, Jó recebeu notícias muito tristes. Ele perdeu os rebanhos e, o mais difícil de tudo, os seus filhos. Depois ficou muito doente. Jó não sabia por que aquilo tinha acontecido. Ele chorou muito. A Bíblia diz que, em tudo isso, Jó não pecou: chorar não é falta de fé.'), ref: 'Jó 1:20-22' });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: VAZIO() + D.raios(150, 60, '#fff3b0', .12) + CINZA(150, 190, 64) + g(150, 190, JOSENTA(1.75, 'cima')),
        sub: T('No meio da dor'), pergunta: T('Mesmo sem entender, Jó falou com Deus. O que ele disse?'),
        opcoes: [T('"O Senhor deu, o Senhor tomou; bendito seja o nome do Senhor"'), T('"Nunca mais vou falar com Deus"'), T('"Isso não me deixou triste"')], certa: 0, ref: 'Jó 1:21',
        explica: T('Jó não fingiu que estava tudo bem. Ele estava muito triste e, assim mesmo, continuou perto de Deus.') });
      if (!c.vivo()) return;
      const ax = [54, 224, 284];
      await Painel.tocar(el, { sub: T('Amigos de verdade chegam perto'), ref: 'Jó 2:11-13', titulo: T('Traga os amigos'), total: 3,
        texto: T('Elifaz, Bildade e Zofar souberam da tristeza de Jó e vieram de longe para consolá-lo. Toque em cada amigo para ele se sentar com Jó.'),
        fim: { titulo: T('Sete dias juntos'), texto: T('Eles se sentaram no chão com Jó por sete dias e sete noites, sem dizer nada. Às vezes, o melhor carinho é só ficar perto.') },
        desenho: (n, feitos) => ({
          fundo: VAZIO(n >= 3 ? 'night' : 'dusk') + (n >= 3 ? D.estrelas(26, 5, 90) : '') + CINZA(148, 192, 58) + g(148, 191, JOSENTA(1.5, 'ora', 1)) + feitos.map((i) => g(ax[i], 193, SENTADO(AMIGO(i, 1, 'ora', i > 0, 1), COR[i], 1.4))).join(''),
          alvos: [0, 1, 2].map((i) => ({ i, nome: T('Amigo {n}', { n: i + 1 }), area: [ax[i] - 24, 82, 48, 72], svg: g(ax[i], 150, AMIGO(i, .98, 'baixo', i > 0)) + '<path d="M' + ax[i] + ' 82 v-10 m-5 5 l5 6 l5 -6" fill="none" stroke="#ffc83a" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>' })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: VAZIO('dawn') + CINZA(96, 192, 52) + g(96, 191, JOSENTA(1.6, 'abertos')) + g(188, 194, AMIGO(0, 1.45, 'aponta', true)) + g(236, 194, AMIGO(1, 1.4, 'aponta', true)) + g(284, 194, AMIGO(2, 1.36, 'baixo', true)),
        sub: T('Quando os amigos erraram'), pergunta: T('Depois, os amigos começaram a dizer: "Se você está sofrendo, é porque fez alguma coisa errada." Eles tinham razão?'),
        opcoes: [T('Não. Deus disse que eles estavam errados'), T('Sim. Toda pessoa triste está de castigo'), T('Sim. Jó tinha escondido uma maldade')], certa: 0, ref: 'Jó 42:7',
        explica: T('Coisas tristes também acontecem com quem ama a Deus. Quando alguém estiver sofrendo, não procure culpa: ouça, abrace e ore.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: D.ceu('dawn') + D.sol(236, 86, 18) + D.raios(236, 86, '#fff', .3) + D.morros(124, '#c9c58c', '#a5ab6c') + '<rect y="150" width="320" height="50" fill="#a89c74"/>' + CINZA(104, 193, 54) + g(104, 193, LUTO(1.65, 'cima')),
        sub: T('Uma luz no escuro'), titulo: T('Monte o que Jó disse'), texto: T('No meio de tanta dor, Jó falou uma das frases mais bonitas da Bíblia. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Eu sei'), T('que o meu Redentor vive'), T('e no fim se levantará sobre a terra.')] : [T('Eu sei'), T('que o meu Redentor vive'), T('e no fim se levantará sobre a terra.'), T('Eu mesmo'), T('verei a Deus.')] });
      if (!c.vivo()) return;
      const NM = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('Deus responde'), ref: 'Jó 38:1-12', titulo: T('Veja o que Deus fez'), total: NM,
        texto: T('Do meio do redemoinho, Deus falou com Jó: "Onde você estava quando eu fiz a terra?" E mostrou as suas obras. Toque em cada círculo para ver.'),
        fim: { titulo: T('Grande e cuidadoso'), texto: T('Quem põe limite no mar e dá comida aos filhotes do corvo também cuidava de Jó. Deus nunca tinha saído de perto dele.') },
        desenho: (n, feitos) => {
          const r = NM === 3 ? 42 : NM === 4 ? 35 : 29, y = (i) => i % 2 ? 78 : 66;
          return { fundo: REDEMOINHO + CINZA(160, 194, 46) + g(160, 194, LUTO(1.12, n >= NM ? 'cima' : 'ora', false)) + feitos.map((i) => JANELA(cj(i, NM), y(i), r, MARAVILHA[i][1](cj(i, NM), y(i)), i)).join(''),
            alvos: Array.from({ length: NM }, (_, i) => ({ i, nome: T(MARAVILHA[i][0]), area: [cj(i, NM) - r, y(i) - r, r * 2, r * 2], svg: '<circle cx="' + cj(i, NM) + '" cy="' + y(i) + '" r="' + r + '" fill="#4f5d70" stroke="#ffe08a" stroke-width="3" stroke-dasharray="7 5"/><text x="' + cj(i, NM) + '" y="' + (y(i) + 11) + '" text-anchor="middle" font-size="32" font-weight="800" fill="#ffe08a">?</text>' })).filter((a) => !feitos.includes(a.i)) };
        } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('dawn') + D.raios(160, 20, '#fff', .35) + D.nuvem(40, 40, .9) + D.nuvem(230, 50, .8) + D.morros(122, '#c9c58c', '#a5ab6c') + '<rect y="150" width="320" height="50" fill="#a89c74"/>' + g(160, 194, LUTO(1.8, 'cima')),
        sub: T('Agora eu vejo'), pergunta: T('Deus não explicou a Jó o motivo da dor. Mas falou com ele de perto. O que Jó entendeu?'),
        opcoes: [T('Que Deus é grande e que dá para confiar nele, mesmo sem entender tudo'), T('Que Deus não se importava com ele'), T('Que ele sabia mais do que Deus')], certa: 0, ref: 'Jó 42:1-5',
        explica: T('Jó disse: "Eu tinha ouvido falar de ti, mas agora os meus olhos te veem." Estar perto de Deus valeu mais do que ter todas as respostas.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: TERRA('gold') + '<path d="M70 172 H254 L268 190 H56Z" fill="#a8432f" ' + K + '/><path d="M78 178 H248" stroke="#f4c66a" stroke-width="2"/>' + g(48, 192, AMIGO(1, 1.3, 'segura')) + g(96, 176, AMIGO(0, 1.2, 'segura')) + g(136, 175, ESPOSA(1.2, 'segura')) + g(180, 176, JO(1.36, 'abertos')) + g(230, 176, AMIGO(2, 1.2, 'segura', true)) + g(284, 192, D.P(0, 0, { c: '#6b8a5a', b: '#5a3a1c', m: 1, v: '#efe3c8', k: 2, h: 1, a: 'segura', s: 1.3, f: true })) + PAO(124, 184) + PAO(160, 187) + PAO(200, 184),
        titulo: T('Jó ora pelos amigos'), fala: T('Jó perdoou e orou pelos amigos que tinham errado com ele. Os irmãos, as irmãs e os conhecidos vieram comer em sua casa e o consolaram. Deus abençoou o fim da vida de Jó mais do que o começo: deu-lhe rebanhos em dobro e, com o tempo, mais sete filhos e três filhas.'), ref: 'Jó 42:10-13' });
      if (!c.vivo()) return;
      if (window.Progresso) Progresso.personagem('jo');
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: TERRA('dawn') + D.raios(200, 60, '#fff', .3) + D.ovelha(284, 176, 1) + D.ovelha(250, 164, .8, true) + g(150, 194, JO(1.8, 'cima')) + g(212, 194, FILHO(3, 1.05, 'cima')),
        titulo: T('Deus fica por perto'), texto: T('Quando estiver triste, você pode chorar e contar tudo a Deus. Conte também a alguém que cuida de você. Deus não fica longe de quem sofre.'),
        verso: T('Eu sei que o meu Redentor vive.'), ref: 'Jó 19:25', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
