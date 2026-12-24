/* Sansão (Juízes 13–16). Aventura em etapas:
   1. O anjo e a mulher de Manoá (13:2-3). 2. O recado do anjo (13:4-5), com Painel.montar. 3. O leão nas vinhas de Timna (14:5-6).
   4. Dalila e as cordas (16:4-12), com Painel.tocar. 5. O segredo (16:15-17). 6. O cabelo cortado (16:18-21).
   7. No moinho da prisão (16:21-22), com Painel.tocar. 8. A oração (16:28), com Painel.montar. 9. As duas colunas (16:29-30), com Painel.tocar.
   A cegueira e a morte de Sansão são contadas sem mostrar a cena.
   Época: tempo dos juízes. Os filisteus usavam um cocar de penas ou tiras; o moinho era de sela (uma pedra que vai e vem sobre outra);
   nos templos filisteus achados em escavações, o teto se apoiava em duas colunas de madeira sobre bases de pedra, bem perto uma da outra. */
Jogos.registrar('sansao', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  /* as sete tranças de Sansão; t: tamanho do cabelo (0 a 1) */
  const TRANCAS = (s, t) => { if (!t) return ''; const f = [[-10, 7], [-7, 5], [-4, 3], [0, 0], [4, -3], [7, -5], [10, -7]]; const d = f.map(([x]) => 'M' + x * .8 + ' -52 Q' + x * 1.5 + ' ' + (-46 + 8 * t) + ' ' + x * 1.35 + ' ' + (-46 + 26 * t)).join(' '); return '<g transform="scale(' + s + ')"><path d="' + d + '" stroke="#22303c" stroke-width="6.4" stroke-linecap="round" fill="none"/><path d="' + d + '" stroke="#3a2416" stroke-width="3.8" stroke-linecap="round" fill="none"/><path d="' + d + '" stroke="#8a5a34" stroke-width="1.6" stroke-dasharray="1.6 3" fill="none"/></g>'; };
  /* duas tranças caem na frente dos ombros; as outras, atrás */
  const FRENTE = (t) => { if (t < .3) return ''; const y = -40 + 20 * t, d = 'M-8.500 -45 Q-11 -36 -9 ' + y + ' M8.500 -45 Q11 -36 9 ' + y; return '<path d="' + d + '" stroke="#22303c" stroke-width="5.600" stroke-linecap="round" fill="none"/><path d="' + d + '" stroke="#3a2416" stroke-width="3.200" stroke-linecap="round" fill="none"/><path d="' + d + '" stroke="#8a5a34" stroke-width="1.500" stroke-dasharray="1.600 3" fill="none"/>'; };
  const SANSAO = (s, a, o) => { o = o || {}; const e = s || 1, t = o.t === undefined ? 1 : o.t; return TRANCAS(e, t) + R.veste(D.P(0, 0, { c: o.c || '#b5652f', b: '#5a3a1c', k: 1, h: 1, d: true, a: a || 'baixo', s: e, o: o.cego, f: o.f }), (o.cego ? '<path d="M-7 -12 l3 4 M4 -9 l4 3" stroke="#5f523e" stroke-width="1.500"/>' : R.LISTRAS + R.barra('#6b3216', '#f0c878')) + FRENTE(t)); };
  const DALILA = (s, a, f) => R.veste(D.P(0, 0, { c: '#a8325a', b: '#d9b13b', m: 1, k: 1, h: 1, a: a || 'baixo', s: s || 1, f }), R.barra('#6b1f3c', '#f2cf5b') + '<path d="M-6 -37 Q0 -31 6 -37" stroke="#22303c" stroke-width="3.600" fill="none"/><path d="M-6 -37 Q0 -31 6 -37" stroke="#f2cf5b" stroke-width="2" fill="none"/><circle cy="-32.500" r="1.700" fill="#3aa6dd" stroke="#22303c" stroke-width=".8"/><path d="M-9 -54 Q0 -59 9 -54" stroke="#f2cf5b" stroke-width="2" fill="none"/>');
  const MAE = (s, a, f) => R.veste(D.P(0, 0, { c: '#5a7a8a', b: '#8a5a32', m: 1, v: '#efe0bc', k: 1, h: 0, a: a || 'baixo', s: s || 1, f }), R.barra('#34505e', '#f0d9a4'));
  const MANOA = (s, a, f) => R.veste(D.P(0, 0, { c: '#6b8a5a', b: '#8a5a32', k: 1, h: 0, d: true, u: '#efe3c8', a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#3f5a34', '#eadbb0'));
  /* o anjo do Senhor: parecia um homem de Deus, com aspecto impressionante (13:6); aqui, luz e roupa branca */
  const ANJO = (s, a, f) => R.veste(D.P(0, 0, { c: '#fdfbf0', b: '#ffd54a', l: 1, k: 1, h: 1, d: true, a: a || 'abertos', s, f }), R.barra('#f2e2a8', '#d9a72a'));
  const COCAR = (s) => '<g transform="scale(' + s + ')"><path d="M-10 -52 L-13 -66 L-8 -64 L-6 -69 L-2 -65 L1 -70 L4 -65 L8 -69 L9 -64 L13 -66 L10 -52Z" fill="#d9c08a" ' + K + ' stroke-width="1.8"/><path d="M-10.5 -52 Q0 -56 10.5 -52" stroke="#22303c" stroke-width="5" fill="none"/><path d="M-10.5 -52 Q0 -56 10.5 -52" stroke="#a8632f" stroke-width="2.6" fill="none"/></g>';
  /* filisteu: cocar de penas, couraça listrada e saiote com barra, como nos relevos do Egito */
  const COURACA = '<path d="M-8 -36 Q0 -30 8 -36 L10 -24 H-10Z" fill="#c9a46a" ' + F + '/><path d="M-8.500 -32 Q0 -26 8.500 -32 M-9.300 -28 Q0 -22.500 9.300 -28" stroke="#7a4a24" stroke-width="1.700" fill="none"/>';
  const FILISTEU = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#6b5a8a', '#8a4a3a', '#4a6a7a'][i % 3], b: '#d9b13b', k: i % 2 ? 1 : 2, h: 1, a: a || 'baixo', s: s || .9, f }), COURACA + R.LISTRAS + R.barra(['#3f3260', '#5a2a1e', '#2a4452'][i % 3], '#f2cf5b')) + COCAR(s || .9);
  const VINHA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M0 0 q-4 -14 2 -26 M-24 -26 H26" stroke="#22303c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M0 0 q-4 -14 2 -26 M-24 -26 H26" stroke="#7a5230" stroke-width="3.2" fill="none" stroke-linecap="round"/>' + [[-19, -29], [-6, -33], [9, -31], [22, -28]].map(([a, b]) => '<path d="M' + (a - 8) + ' ' + b + ' q3 -10 8 -8 q6 -3 8 7 q-7 8 -16 1Z" fill="#5f9a48" ' + K + ' stroke-width="1.8"/>').join('') + [[-13, -19], [13, -18]].map(([a, b]) => [[0, 0], [5, 0], [2.5, 4.5], [-2, 4], [2, 9]].map(([p, q]) => '<circle cx="' + (a + p) + '" cy="' + (b + q) + '" r="3.1" fill="#6b3a7a" stroke="#22303c" stroke-width="1.1"/>').join('')).join('') + '</g>';
  const CAMPO = (ceu) => D.ceu(ceu || 'day') + (ceu ? '' : D.nuvem(36, 34, .7) + D.nuvem(228, 26, .55)) + D.morros(112, '#c9d49a', '#a8bf74') + D.chao(148, '#cfbd80');
  /* casa de Dalila, no vale de Soreque: parede de barro, janela, tear de pesos encostado na parede */
  const CASA = (noite) => '<rect width="320" height="200" fill="' + (noite ? '#8a7258' : '#d9bd8c') + '"/><rect y="150" width="320" height="50" fill="' + (noite ? '#6b5440' : '#b8935e') + '"/><path d="M0 150 H320" ' + K + '/><path d="M0 26 H320 M60 0 V26 M160 0 V26 M260 0 V26" stroke="#7a5230" stroke-width="7"/><path d="M36 58 H78 V100 H36Z" fill="' + (noite ? '#22304e' : '#a9d5ea') + '" ' + K + '/>' + (noite ? '<circle cx="60" cy="74" r="7" fill="#fff4c2"/>' : '') +
    '<path d="M250 148 V56 M306 148 V56 M244 60 H312" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M250 148 V56 M306 148 V56 M244 60 H312" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/><rect x="256" y="64" width="44" height="30" fill="#c8553d" ' + K + ' stroke-width="1.8"/><path d="M256 72 H300 M256 82 H300" stroke="#efe0bc" stroke-width="3"/><path d="' + [259, 266, 273, 280, 287, 294].map((x) => 'M' + x + ' 94 V130').join(' ') + '" stroke="#efe0bc" stroke-width="1.8"/>' + [259, 273, 287].map((x) => '<circle cx="' + (x + 2) + '" cy="133" r="4.6" fill="#a0703f" ' + K + ' stroke-width="1.6"/>').join('') + '<path d="M96 178 H226 L238 196 H84Z" fill="' + (noite ? '#5a2f3a' : '#9a4250') + '" ' + K + '/><path d="M94 183 H229 M88 191 H235" stroke="#e3b23c" stroke-width="1.800" stroke-dasharray="7 4"/><path d="M100 74 h54" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M100 74 h54" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/>' + E.jarro(112, 71, .62, '#d9b98a') + E.jarro(128, 71, .5, '#b5673a') + E.jarro(144, 71, .62, '#c9774a') + E.jarro(24, 160, 1.1) + (noite ? R.lampada(104, 150, .8) : '');
  const CORDA = (y, w, r) => '<g transform="rotate(' + r + ' 160 ' + y + ')"><path d="M' + (160 - w) + ' ' + y + ' Q160 ' + (y + 9) + ' ' + (160 + w) + ' ' + y + '" stroke="#22303c" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M' + (160 - w) + ' ' + y + ' Q160 ' + (y + 9) + ' ' + (160 + w) + ' ' + y + '" stroke="#e0c48a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M' + (160 - w) + ' ' + y + ' Q160 ' + (y + 9) + ' ' + (160 + w) + ' ' + y + '" stroke="#8a6a3a" stroke-width="7" stroke-dasharray="2 6" fill="none"/></g>';
  const PEDACO = (x, y, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><path d="M-13 0 q7 -8 14 0 t13 0" stroke="#22303c" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-13 0 q7 -8 14 0 t13 0" stroke="#e0c48a" stroke-width="4.8" fill="none" stroke-linecap="round"/></g>';
  /* prisão em Gaza: pedra, janela alta com grade */
  const PRISAO = '<rect width="320" height="200" fill="#7d7468"/><path d="' + Array.from({ length: 6 }, (_, r) => 'M0 ' + (r * 25 + 4) + ' H320 ' + Array.from({ length: 7 }, (_, i) => 'M' + (i * 50 + (r % 2 ? 25 : 0)) + ' ' + (r * 25 + 4) + ' v25').join(' ')).join(' ') + '" stroke="#5a5248" stroke-width="2" opacity=".7"/><path d="M214 24 H266 V62 H214Z" fill="#bfe0ee" ' + K + '/><path d="M227 24 V62 M240 24 V62 M253 24 V62" stroke="#3a3430" stroke-width="4"/><path d="M214 62 L120 154 H226 L266 62Z" fill="#fff3b0" opacity=".2"/><rect y="154" width="320" height="46" fill="#5f564a"/><path d="M0 154 H320" ' + K + '/>';
  /* moinho de sela: a pedra de baixo (o leito) e, por cima, a que vai e vem */
  const LEITO = (x, y) => g(x, y, '<path d="M-58 0 L-52 -26 H52 L58 0Z" fill="#8f8678" ' + K + '/><path d="M-56 -26 Q0 -14 56 -30 L54 -20 Q0 -6 -54 -17Z" fill="#b3a998" ' + K + '/>');
  const FARINHA = (x, y, t) => '<path d="M' + (x - 8 - 18 * t) + ' ' + y + ' Q' + x + ' ' + (y - 4 - 24 * t) + ' ' + (x + 8 + 18 * t) + ' ' + y + 'Z" fill="#f6ecd2" ' + K + ' stroke-width="1.8"/>';
  const MO = (x, y) => g(x, y, '<path d="M-24 0 Q-26 -13 0 -14 Q26 -13 24 0 Q0 6 -24 0Z" fill="#c9bfae" ' + K + '/><path d="M-13 -8 q8 -3 15 -2" stroke="#fff" stroke-width="2" opacity=".5" fill="none"/>');
  /* templo filisteu: teto de vigas sobre duas colunas de madeira com base de pedra; r: quanto já cederam (0 a 1) */
  const SALAO = '<rect width="320" height="200" fill="#d3ac74"/><path d="M0 92 H320 M0 124 H320" stroke="#a87f4c" stroke-width="1.600" opacity=".6"/><rect y="52" width="320" height="24" fill="#efdcae"/><path d="M0 52 H320 M0 76 H320" stroke="#7a2f2a" stroke-width="3"/>' + [18, 50, 82, 146, 178, 242, 274, 306].map((x) => '<circle cx="' + x + '" cy="64" r="7" fill="none" stroke="#7a2f2a" stroke-width="2"/><path d="M' + (x - 3) + ' 64 q3 -5 6 0 q-1 4 -4 2" stroke="#7a2f2a" stroke-width="1.700" fill="none"/>').join('') + '<rect y="154" width="320" height="46" fill="#a5814f"/><path d="M0 154 H320" ' + K + '/><path d="M0 170 H320 M0 186 H320 M40 154 L26 200 M100 154 L92 200 M160 154 V200 M220 154 L228 200 M280 154 L294 200" stroke="#86653a" stroke-width="1.500"/>';
  const COLUNA = (x, r, lado) => { const a = r * 13 * lado; return '<g transform="rotate(' + a + ' ' + x + ' 178)"><rect x="' + (x - 13) + '" y="34" width="26" height="142" fill="#8a5a32" ' + K + '/><path d="M' + (x - 6) + ' 40 V172 M' + (x + 4) + ' 40 V172" stroke="#5a3a1c" stroke-width="1.8" opacity=".6"/><rect x="' + (x - 18) + '" y="30" width="36" height="10" fill="#a8743f" ' + K + '/>' + (r > .2 ? '<path d="M' + (x - 9) + ' 96 l7 9 l-5 8 l9 10" stroke="#22303c" stroke-width="2.4" fill="none"/>' : '') + (r > .6 ? '<path d="M' + (x + 9) + ' 58 l-8 9 l6 8 l-9 8" stroke="#22303c" stroke-width="2.4" fill="none"/>' : '') + '</g><ellipse cx="' + x + '" cy="180" rx="24" ry="8" fill="#b8ad9a" ' + K + '/>'; };
  const TETO = (r) => '<g transform="translate(0 ' + r * 8 + ') rotate(' + r * 2.4 + ' 160 20)"><rect x="-10" y="-6" width="340" height="38" fill="#a8743f" ' + K + '/><path d="' + Array.from({ length: 9 }, (_, i) => 'M' + (10 + i * 38) + ' 12 v18').join(' ') + '" stroke="#5a3a1c" stroke-width="7"/><path d="M-10 11 H330" stroke="#22303c" stroke-width="2"/>' + (r > .4 ? '<path d="M150 -6 l8 14 l-9 10 l8 14" stroke="#22303c" stroke-width="2.6" fill="none"/>' : '') + '</g>';
  const POEIRA = (r) => !r ? '' : '<g fill="#e9d3a6" opacity="' + (.35 + r * .4) + '">' + [[40, 190, 22], [98, 196, 18], [226, 194, 20], [286, 188, 24]].map(([x, y, q]) => '<circle cx="' + x + '" cy="' + y + '" r="' + q * (.4 + r * .8) + '"/>').join('') + '</g>' + [[84, 60], [130, 46], [196, 52], [246, 64], [60, 88], [268, 96]].slice(0, Math.round(r * 6)).map(([x, y], i) => '<path d="M' + x + ' ' + y + ' l9 3 l-2 8 l-10 -2Z" fill="#c9a06a" ' + K + ' stroke-width="1.6" transform="rotate(' + i * 40 + ' ' + x + ' ' + y + ')"/>').join('');
  /* depois da queda: ruínas ao entardecer, sem pessoas */
  const RUINAS = D.ceu('sunset') + D.morros(126, '#c9a583', '#a88a62') + D.chao(150, '#c4a06a') + '<path d="M48 176 L70 142 L108 134 L136 150 L176 128 L214 146 L250 138 L276 176Z" fill="#dcbd88" ' + K + '/><path d="M92 170 L150 108 L166 118 L112 178Z" fill="#8a5a32" ' + K + '/><path d="M238 174 L196 112 L180 122 L218 180Z" fill="#8a5a32" ' + K + '/>' + [[60, 178], [128, 182], [180, 178], [264, 180], [226, 186]].map(([x, y]) => '<rect x="' + (x - 13) + '" y="' + (y - 12) + '" width="26" height="14" fill="#f0dcae" ' + K + ' transform="rotate(' + (x % 17 - 8) + ' ' + x + ' ' + y + ')"/>').join('') + '<g fill="#f0dcb4" opacity=".55"><circle cx="70" cy="140" r="18"/><circle cx="104" cy="124" r="14"/><circle cx="246" cy="130" r="18"/><circle cx="212" cy="118" r="12"/></g>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CAMPO('dawn') + D.raios(228, 100, '#fff3b0', .3) + E.vila(150, 142, .55) + R.carvalho(36, 156, 1) + g(104, 195, MAE(1.55, 'ora')) + g(226, 194, ANJO(1.65, 'abertos', true)),
        titulo: T('Uma notícia do céu'), fala: T('Os filisteus maltratavam Israel havia muitos anos. Na cidade de Zorá morava um casal que não podia ter filhos: Manoá e a sua mulher. Um dia, o anjo do Senhor apareceu a ela com uma boa notícia.'), ref: 'Juízes 13:1-3', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: CAMPO() + E.casa(206, 154, 96, 62, '#e6cd9c', '#a8483a') + D.palmeira(306, 156, .9) + D.ovelha(30, 172, .8) + g(92, 196, MAE(1.55, 'abertos')) + g(174, 196, MANOA(1.6, 'baixo', true)),
        sub: T('O recado do anjo'), titulo: T('Monte o que o anjo disse'), texto: T('Ela correu para contar tudo ao marido. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Você terá um filho.'), T('Ninguém cortará o cabelo dele,'), T('porque ele será separado para Deus.')] : [T('Você terá um filho.'), T('Ninguém cortará o cabelo dele,'), T('porque ele será separado para Deus'), T('desde antes de nascer'), T('e começará a libertar Israel.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAMPO() + VINHA(40, 164, 1.25) + VINHA(130, 154, 1) + VINHA(196, 152, .9) + VINHA(290, 162, 1.2) + g(84, 196, SANSAO(1.6, 'abertos')) + R.leao(228, 194, 1.3, true),
        sub: T('Nas vinhas de Timna'), pergunta: T('Sansão cresceu, e Deus o abençoou. Um dia, um leão veio rugindo contra ele, e Sansão o venceu sem nada nas mãos. De onde vinha tanta força?'),
        opcoes: [T('Do Espírito do Senhor'), T('De uma comida especial'), T('De muito treino')], certa: 0, ref: 'Juízes 14:5-6',
        explica: T('A força era um presente de Deus. O cabelo comprido era só o sinal de que Sansão pertencia a ele.') });
      if (!c.vivo()) return;
      const NC = [3, 4, 5][nv];
      const YC = (i) => 124 + i * (54 / (NC - 1)), WC = (y) => 21 + (y - 98) * .2;
      await Painel.tocar(el, { sub: T('Dalila quer o segredo'), ref: 'Juízes 16:4-12', titulo: T('Arrebente as cordas'), total: NC,
        texto: T('Os chefes filisteus prometeram prata a Dalila para ela descobrir o segredo da força de Sansão. Ele inventou: "Se me amarrarem com cordas novas, fico fraco." Toque em cada corda.'),
        fim: { titulo: T('Como se fossem um fio!'), texto: T('Sansão arrebentou tudo. Três vezes ele enganou Dalila. Mas ficou ali, brincando com o perigo, em vez de ir embora.') },
        desenho: (n, feitos) => ({
          fundo: CASA() + g(52, 195, DALILA(1.4, n >= NC ? 'cima' : 'baixo')) + g(160, 192, SANSAO(1.9, n >= NC ? 'cima' : 'baixo')) + feitos.map((i, k) => PEDACO([108, 214, 96, 226, 118][k], [186, 188, 172, 174, 196][k], k * 37 % 50 - 20)).join(''),
          alvos: Array.from({ length: NC }, (_, i) => ({ i, nome: T('Corda {n}', { n: i + 1 }), area: [118, YC(i) - 9, 84, Math.max(17, 54 / (NC - 1))], svg: CORDA(YC(i), WC(YC(i)), i % 2 ? 4 : -4) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CASA() + g(112, 196, SANSAO(1.65, 'abertos')) + g(204, 196, DALILA(1.55, 'ora', true)),
        sub: T('O segredo contado'), pergunta: T('Dalila insistiu todos os dias, até que Sansão se cansou e contou a verdade. O que ele disse?'),
        opcoes: [T('Meu cabelo nunca foi cortado, porque sou separado para Deus'), T('Tenho medo de leões'), T('Preciso dormir muito')], certa: 0, ref: 'Juízes 16:15-17',
        explica: T('Era a promessa feita a Deus antes de ele nascer. Contar tudo a quem queria o mal dele foi uma escolha ruim.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CASA(true) + g(60, 195, DALILA(1.45, 'baixo')) + '<path d="M112 180 q8 -9 14 0 t14 1 M150 188 q8 -9 14 0 t14 1 M124 192 q8 -7 13 0 t12 0" stroke="#22303c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M112 180 q8 -9 14 0 t14 1 M150 188 q8 -9 14 0 t14 1 M124 192 q8 -7 13 0 t12 0" stroke="#5a3a24" stroke-width="4" fill="none" stroke-linecap="round"/>' + g(204, 195, FILISTEU(0, 1.4, 'baixo', true)) + g(250, 192, FILISTEU(1, 1.35, 'baixo', true)) + g(292, 195, FILISTEU(2, 1.4, 'baixo', true)),
        titulo: T('A força foi embora'), fala: T('Enquanto Sansão dormia, cortaram as suas sete tranças. Ele acordou pensando que ia escapar como antes, mas não sabia que o Senhor já não estava com ele. Os filisteus o prenderam, e ele ficou cego.'), ref: 'Juízes 16:18-21', botao: T('Continuar') });
      if (!c.vivo()) return;
      const NM = [4, 5, 6][nv];
      await Painel.tocar(el, { sub: T('Na prisão, em Gaza'), ref: 'Juízes 16:21-22', titulo: T('Mova a pedra do moinho'), total: NM,
        texto: T('Sansão tinha de moer trigo na prisão. Toque na pedra para ela ir e vir. E repare no cabelo dele!'),
        fim: { titulo: T('O cabelo voltou a crescer'), texto: T('Os dias passaram, e o cabelo de Sansão começou a crescer de novo. Deus não tinha se esquecido dele.') },
        desenho: (n) => { const x = 150 + (n % 2 ? 26 : -26), t = n / NM; return {
          fundo: PRISAO + g(150 + (n % 2 ? 8 : -8), 178, SANSAO(1.62, 'segura', { t: t * .75, cego: true, c: '#8a7a62' })) + LEITO(150, 192) + FARINHA(252, 194, t) + (n >= NM ? MO(x, 168) : ''),
          alvos: [{ i: n, nome: T('A pedra do moinho'), area: [x - 34, 142, 68, 40], svg: MO(x, 168) }] }; } });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: SALAO + COLUNA(108, 0, 1) + COLUNA(212, 0, 1) + TETO(0) + g(38, 194, FILISTEU(0, 1.3)) + g(284, 194, FILISTEU(1, 1.3, 'aponta')) + g(160, 196, SANSAO(1.65, 'ora', { t: .75, cego: true, c: '#8a7a62' })),
        sub: T('A oração de Sansão'), titulo: T('Monte a oração de Sansão'), texto: T('Os filisteus fizeram uma festa para o ídolo Dagom e levaram Sansão para rir dele. Entre as colunas do templo, ele orou. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Senhor Deus,'), T('lembra-te de mim'), T('e dá-me força.')] : [T('Senhor Deus,'), T('lembra-te de mim'), T('e dá-me força'), T('só mais esta vez.')] });
      if (!c.vivo()) return;
      const NP = [4, 6, 6][nv];
      await Painel.tocar(el, { sub: T('As duas colunas'), ref: 'Juízes 16:29-30', titulo: T('Empurre as colunas'), total: NP,
        texto: T('Sansão pôs uma mão em cada coluna que segurava o templo. Toque nas colunas, uma de cada vez, para ele empurrar.'),
        fim: { titulo: T('O templo caiu'), texto: T('Deus ouviu a oração e devolveu a força a Sansão. O templo do ídolo caiu sobre os inimigos, e Sansão também morreu ali. Assim Deus começou a libertar Israel dos filisteus.') },
        desenho: (n) => { if (n >= NP) return { fundo: RUINAS, alvos: [] }; const e = Math.ceil(n / 2) / (NP / 2), d = Math.floor(n / 2) / (NP / 2), r = n / NP, q = n % 2 ? 1 : 0; const COL = [COLUNA(118, e, -1), COLUNA(202, d, 1)]; return {
          fundo: SALAO + COL[1 - q] + TETO(r), frente: POEIRA(r) + g(160, 194, SANSAO(1.5, 'abertos', { t: .75, cego: true, c: '#8a7a62' })),
          alvos: [{ i: n, nome: q ? T('Coluna da direita') : T('Coluna da esquerda'), area: q ? [180, 34, 70, 156] : [70, 34, 70, 156], svg: COL[q] }] }; } });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('sansao'); Progresso.lugar('Gaza'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CAMPO('gold') + D.raios(160, 60, '#fff', .3) + VINHA(48, 168, 1.3) + VINHA(272, 168, 1.3) + g(160, 196, SANSAO(1.8, 'cima')),
        titulo: T('A força vem de Deus'), texto: T('Sansão era forte por fora, mas fez escolhas ruins. Mesmo assim, quando ele clamou, Deus ouviu. Deus também nos ouve quando erramos e voltamos para ele.'),
        verso: T('Senhor DEUS, lembra-te agora de mim, e esforça-me, te rogo, somente esta vez.'), ref: 'Juízes 16:28', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
