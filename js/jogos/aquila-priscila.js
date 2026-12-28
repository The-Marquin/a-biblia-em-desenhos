/* Áquila, Priscila e Apolo (Atos 18:1-4, 18-28; Romanos 16:3-5; 1 Coríntios 16:19). Aventura em etapas:
   1. Uma casa nova em Corinto (18:1-2). 2. O mesmo trabalho (18:3). 3. Costurar a tenda, com Painel.tocar. 4. O sábado (18:4).
   5. De barco para Éfeso (18:18-19), com Painel.tocar. 6. Apolo fala bem (18:24-25). 7. Como eles ajudaram (18:26).
   8. Conte a história, com Painel.montar. 9. A carta de Apolo (18:27), com Painel.tocar. 10. Apolo ajudou (18:27). 11. A igreja na casa (Rm 16:5).
   12. Para pensar. 13. Quem foi quem, com Painel.ligar.
   A expulsão de Roma pelo imperador Cláudio é contada em uma frase, sem culpar povo nenhum. O caminho do barco é imaginado.
   Época: por volta dos anos 50 a 54. Tendas eram feitas de pelo de cabra ou de couro, costuradas em tiras com agulha grossa e furador.
   Corinto e Éfeso tinham ruas de colunas, telhas e oficinas abertas para a rua. */
Jogos.registrar('aquila-priscila', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const AQUILA = (s, a, f) => R.veste(D.P(0, 0, { c: '#5f8a5a', b: '#e0c48a', k: 1, h: 0, d: true, a: a || 'baixo', s, f }), '<path d="M-7 -28 H7 L9.500 -7 H-9.500Z" fill="#a8703c" ' + F + '/><path d="M-4 -19 h8 v6 h-8Z" fill="#8a5628" ' + F + ' stroke-width="1"/>' + R.barra('#37563a', '#efe3b8'));
  const PRISCILA = (s, a, f) => R.veste(D.P(0, 0, { c: '#b0527a', b: '#f0dca8', k: 1, h: 0, m: 1, v: '#f3e6c8', a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#6e2c4a', '#f0dca8'));
  const PAULO = (s, a, f) => R.veste(D.P(0, 0, { c: '#4f7f8f', b: '#d9b97a', k: 1, h: 1, d: true, a: a || 'baixo', s, f }), R.barra('#2f5562', '#e8d8b0'));
  const APOLO = (s, a, f) => R.veste(D.P(0, 0, { c: '#f1e8d2', b: '#c98a2f', k: 2, h: 0, d: true, a: a || 'baixo', s, f }), '<path d="M-7.500 -37 Q0 -34 6 -37.500 L-1 -18 Q8 -12 12 -3 L-12 -3 L-10 -22Z" fill="#d9943a" ' + F + '/><path d="M-4 -33 Q-6 -18 -8 -6 M0 -28 Q-2 -16 1 -6" stroke="#22303c" stroke-width="1" opacity=".4" fill="none"/>');
  const POVO = (i, s, a, f) => R.galileu(i, s, a, f);
  const TELHADO = (x, y, w) => '<path d="M' + (x - 6) + ' ' + y + ' L' + (x + 6) + ' ' + (y - 20) + ' H' + (x + w - 6) + ' L' + (x + w + 6) + ' ' + y + 'Z" fill="#c8693f" ' + K + '/><path d="M' + [.2, .4, .6, .8].map((q) => (x + w * q) + ' ' + (y - 19) + ' V' + (y - 1)).join(' M') + '" stroke="#8f4426" stroke-width="1.800"/>';
  /* Corinto: a rocha do Acrocorinto e um templo de colunas ao longe */
  const FUNDO_C = (ceu) => D.ceu(ceu || 'day') + '<path d="M70 104 L104 52 Q132 34 164 42 L190 56 L232 104Z" fill="#b8ad8c" ' + K + '/><path d="M112 58 L104 78 L122 72 M160 46 L154 66 L172 62" stroke="#8c8262" stroke-width="2" fill="none"/><path d="M0 104 H320 V150 H0Z" fill="#b4c48a"/><path d="M0 104 H320" ' + K + '/>';
  const PISO = '<path d="M0 146 H320 V200 H0Z" fill="#dcc9a0"/><path d="M0 146 H320" ' + K + '/><path d="M0 164 H320 M0 184 H320 M60 146 L46 164 M130 146 L124 164 M196 146 L202 164 M262 146 L276 164 M90 164 L76 184 M160 164 V184 M232 164 L246 184" stroke="#bda878" stroke-width="1.500"/>';
  const ROLO_PANO = (x, y, c) => '<path d="M' + (x - 20) + ' ' + (y - 6) + ' H' + (x + 16) + ' V' + (y + 6) + ' H' + (x - 20) + 'Z" fill="' + c + '" ' + F + '/><ellipse cx="' + (x + 16) + '" cy="' + y + '" rx="4" ry="6" fill="#e8d8b0" ' + F + '/>';
  /* a oficina, aberta para a rua, com tiras de pano, rolos e ferramentas */
  const OFICINA = (ceu) => FUNDO_C(ceu) + '<path d="M-4 40 H92 V146 H-4Z M228 40 H324 V146 H228Z" fill="#f1dfb8" ' + K + '/><path d="M-4 110 H92 V146 H-4Z M228 110 H324 V146 H228Z" fill="#b5583f"/><path d="M-4 110 H92 M228 110 H324" stroke="#e8c060" stroke-width="2.400"/><path d="M-10 40 V22 H330 V40Z" fill="#c8693f" ' + K + '/><path d="M10 22 V40 M40 22 V40 M70 22 V40 M100 22 V40 M130 22 V40 M160 22 V40 M190 22 V40 M220 22 V40 M250 22 V40 M280 22 V40 M310 22 V40" stroke="#8f4426" stroke-width="1.800"/><path d="M8 78 H82 V84 H8Z M238 78 H312 V84 H238Z" fill="#8a5a32" ' + F + '/>' + ROLO_PANO(30, 71, '#8a7a62') + ROLO_PANO(62, 71, '#a8703c') + ROLO_PANO(46, 59, '#6d5a4a') + ROLO_PANO(262, 71, '#a8703c') + E.jarro(298, 78, .7) + '<path d="M250 94 v14 M264 94 v10 M278 94 v14" stroke="#22303c" stroke-width="4.500" stroke-linecap="round"/><path d="M250 94 v14 M264 94 v10 M278 94 v14" stroke="#b9c2ca" stroke-width="2" stroke-linecap="round"/><path d="M250 92 v5 M264 92 v5 M278 92 v5" stroke="#8a5a32" stroke-width="5" stroke-linecap="round"/>' + PISO;
  /* banco de trabalho com a lona esticada */
  const BANCADA = (x, y, s) => g(x, y, s, '<path d="M-40 -20 V0 M40 -20 V0" stroke="#22303c" stroke-width="8" stroke-linecap="round"/><path d="M-40 -20 V0 M40 -20 V0" stroke="#8a5230" stroke-width="4.400" stroke-linecap="round"/><path d="M-50 -28 H50 V-19 H-50Z" fill="#a8683c" ' + K + '/><path d="M-44 -34 H38 Q46 -30 42 -14 Q34 -10 28 -16 L24 -28 H-44Z" fill="#8a7a62" ' + K + '/><path d="M-38 -31 H30" stroke="#f3e6c8" stroke-width="1.800" stroke-dasharray="4 3"/>');
  /* tenda pronta */
  const TENDA = (x, y, s) => g(x, y, s, '<ellipse cy="1" rx="54" ry="5" opacity=".16"/><path d="M-50 0 L-34 -44 L0 -58 L34 -44 L50 0Z" fill="#8a7a62" ' + K + '/><path d="M-12 0 L0 -56 L12 0Z" fill="#4a3a2c" ' + F + '/><path d="M-34 -44 L-24 0 M34 -44 L24 0" stroke="#f3e6c8" stroke-width="1.800" stroke-dasharray="4 3"/><path d="M0 -58 V-66 M-34 -44 L-62 -4 M34 -44 L62 -4" stroke="#22303c" stroke-width="2.400"/>');
  /* Éfeso: rua de colunas, casas de telha e o grande teatro na encosta */
  const EFESO = (ceu) => D.ceu(ceu || 'day') + '<path d="M-4 110 L60 60 Q110 34 164 46 Q230 52 324 104 V150 H-4Z" fill="#a9b98a" ' + K + '/><path d="M112 104 Q114 62 160 60 Q206 62 208 104Z" fill="#e6dcc4" ' + K + '/><path d="M124 104 Q126 74 160 72 Q194 74 196 104 M138 104 Q140 86 160 84 Q180 86 182 104" stroke="#a89a78" stroke-width="2.200" fill="none"/>' + '<path d="M-8 78 H64 V148 H-8Z M256 78 H328 V148 H256Z" fill="#f6ead0" ' + K + '/><path d="M-8 122 H64 V148 H-8Z M256 122 H328 V148 H256Z" fill="#4f7a8a"/>' + TELHADO(-8, 78, 72) + TELHADO(256, 78, 72) + '<path d="M22 148 V108 a9 9 0 0 1 18 0 V148Z M280 148 V108 a9 9 0 0 1 18 0 V148Z" fill="#5b3f2c" ' + F + '/>' + [82, 238].map((x) => R.colunata(x, 58, 148, 6)).join('') + PISO;
  /* sala da casa de Áquila e Priscila, com lâmpadas e bancos */
  const SALA = (noite) => '<rect width="320" height="200" fill="' + (noite ? '#d2b27c' : '#f1e0b8') + '"/><path d="M0 102 H320 V146 H0Z" fill="' + (noite ? '#8f4634' : '#b5583f') + '"/><path d="M0 102 H320 M0 108 H320" stroke="#e8c060" stroke-width="2"/><path d="M0 10 H320" stroke="#22303c" stroke-width="17"/><path d="M0 10 H320" stroke="#8a5f38" stroke-width="12"/>' + R.janela(40, 40, 32, 42, noite ? '#2f3a66' : '#a9dcf2') + R.janela(240, 40, 32, 42, noite ? '#2f3a66' : '#a9dcf2') + '<path d="M118 66 H202 V72 H118Z" fill="#8a5a32" ' + F + '/>' + R.lampada(138, 60, .9) + R.lampada(180, 60, .9) + E.jarro(160, 66, .6) + '<path d="M0 146 H320 V200 H0Z" fill="#c9ad7c"/><path d="M0 146 H320" ' + K + '/><path d="M0 166 H320 M0 186 H320 M70 146 L56 166 M160 146 V166 M250 146 L264 166" stroke="#a68a5a" stroke-width="1.500"/>';
  /* sinagoga: arca com os rolos ao fundo e bancos de pedra */
  const SINAGOGA = '<rect width="320" height="200" fill="#ecdcb4"/><path d="M0 12 H320" stroke="#22303c" stroke-width="16"/><path d="M0 12 H320" stroke="#c9a66a" stroke-width="11"/><path d="M134 128 V58 Q160 36 186 58 V128Z" fill="#a8683c" ' + K + '/><path d="M142 126 V64 Q160 48 178 64 V126Z" fill="#7a3f5a" ' + F + '/><path d="M160 54 V126" stroke="#e8c060" stroke-width="2.400"/>' + [30, 100, 220, 290].map((x) => R.colunata(x, 22, 146, 7)).join('') + '<path d="M44 124 H88 V146 H44Z M232 124 H276 V146 H232Z" fill="#d9c79a" ' + F + '/><path d="M0 146 H320 V200 H0Z" fill="#d3bd8c"/><path d="M0 146 H320" ' + K + '/><path d="M0 168 H320 M80 146 L66 168 M240 146 L254 168" stroke="#b09a66" stroke-width="1.500"/>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: OFICINA() + g(100, 196, 1, AQUILA(1.8, 'abertos')) + g(172, 196, 1, PRISCILA(1.75, 'segura')) + TENDA(256, 192, .8),
        titulo: T('Áquila, Priscila e Apolo'), fala: T('Áquila e Priscila eram casados e amavam a Deus. O imperador mandou os judeus saírem de Roma, e eles precisaram começar tudo de novo na cidade de Corinto. Lá, fizeram um amigo muito especial: Paulo!'), ref: 'Atos 18:1-2', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: OFICINA() + BANCADA(160, 194, 1.05) + g(66, 195, 1, AQUILA(1.65, 'segura')) + g(114, 160, 1, PRISCILA(1.35, 'segura')) + BANCADA(160, 194, 1.05) + g(256, 195, 1, PAULO(1.7, 'abertos', true)),
        sub: T('O mesmo trabalho'), pergunta: T('Paulo foi morar com eles, porque os três trabalhavam na mesma coisa. O que eles faziam?'),
        opcoes: [T('Tendas'), T('Barcos'), T('Coroas de ouro')], certa: 0, ref: 'Atos 18:3',
        explica: T('Paulo ensinava sobre Jesus e também trabalhava com as próprias mãos.') });
      if (!c.vivo()) return;
      const NP = [4, 5, 6][nv], PX = (i) => 160 + (i - (NP - 1) / 2) * (NP === 6 ? 47 : 54);
      await Painel.tocar(el, { sub: T('Fazer tendas'), ref: 'Atos 18:3', titulo: T('Ajude a costurar a tenda'), total: NP,
        texto: T('As tendas eram feitas de tiras fortes de pano ou de couro, costuradas uma na outra. Toque no próximo ponto para passar a agulha.'),
        fim: { titulo: T('Costura bem firme!'), texto: T('Agora nem o vento nem a chuva entram. Trabalho bem feito também é um jeito de amar as pessoas.') },
        desenho: (n) => ({ fundo: '<rect width="320" height="200" fill="#a8683c"/><path d="M0 20 H320 M0 182 H320" stroke="#7f4a26" stroke-width="2"/><path d="M10 28 H310 V104 H10Z" fill="#8a7a62" ' + K + '/><path d="M10 100 H310 V174 H10Z" fill="#a08c6c" ' + K + '/><path d="M22 44 H298 M22 60 H298 M22 76 H298 M22 128 H298 M22 144 H298 M22 160 H298" stroke="#5f5140" stroke-width="1.400" opacity=".5"/>' + Array.from({ length: NP }, (_, i) => '<circle cx="' + PX(i) + '" cy="88" r="3" fill="#3a2e22"/><circle cx="' + PX(i) + '" cy="116" r="3" fill="#3a2e22"/>').join('') +
            Array.from({ length: n }, (_, i) => '<path d="M' + PX(i) + ' 88 V116' + (i < NP - 1 && i < n - 1 ? ' L' + PX(i + 1) + ' 88' : '') + '" fill="none" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M' + PX(i) + ' 88 V116' + (i < NP - 1 && i < n - 1 ? ' L' + PX(i + 1) + ' 88' : '') + '" fill="none" stroke="#f3e6c8" stroke-width="4" stroke-linecap="round"/>').join('') + (n >= NP ? TENDA(160, 178, 2.100) : ''),
          alvos: n >= NP ? [] : [{ i: n, nome: T('Ponto {n}', { n: n + 1 }), area: [PX(n) - 26, 68, 52, 68], svg: '<circle class="an-pulsa" cx="' + PX(n) + '" cy="102" r="24" fill="#ffd54a" opacity=".85"/><path d="M' + (PX(n) - 11) + ' 118 L' + (PX(n) + 13) + ' 82" stroke="#22303c" stroke-width="6.500" stroke-linecap="round"/><path d="M' + (PX(n) - 11) + ' 118 L' + (PX(n) + 13) + ' 82" stroke="#dfe5ea" stroke-width="3" stroke-linecap="round"/><circle cx="' + (PX(n) + 11) + '" cy="85" r="1.400" fill="#22303c"/>' }] }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SINAGOGA + g(66, 192, 1, POVO(0, 1.4, 'segura')) + g(24, 190, 1, POVO(1, 1.35, 'segura')) + g(160, 194, 1, PAULO(1.8, 'abertos')) + g(250, 192, 1, AQUILA(1.45, 'segura', true)) + g(294, 191, 1, PRISCILA(1.4, 'segura', true)),
        sub: T('No sábado'), pergunta: T('Durante a semana, eles costuravam. E, no sábado, o que Paulo fazia?'),
        opcoes: [T('Ia à sinagoga falar de Jesus'), T('Vendia tendas mais caras'), T('Dormia o dia todo')], certa: 0, ref: 'Atos 18:4',
        explica: T('A sinagoga era o lugar onde as pessoas ouviam as Escrituras e oravam a Deus.') });
      if (!c.vivo()) return;
      /* mar Egeu: Corinto (oeste) e Éfeso (leste) */
      const NV = [3, 4, 5][nv], ROTA = [[118, 138], [144, 139], [168, 131], [196, 142], [226, 116]], IDX = [[0, 2, 4], [0, 1, 3, 4], [0, 1, 2, 3, 4]][nv];
      const ILHA = (x, y, w) => '<path d="M' + (x - w) + ' ' + y + ' Q' + (x - w * .4) + ' ' + (y - 9) + ' ' + x + ' ' + (y - 6) + ' Q' + (x + w * .8) + ' ' + (y - 7) + ' ' + (x + w) + ' ' + (y + 2) + ' Q' + x + ' ' + (y + 8) + ' ' + (x - w) + ' ' + y + 'Z" fill="#e3d3a0" ' + F + '/>';
      const MAPA = '<rect width="320" height="200" fill="#7dbbd6"/><path d="M-4 -4 H92 L88 20 L106 34 L98 52 L112 78 L96 84 L74 82 L70 96 L88 104 L80 118 L88 138 L70 134 L66 160 L52 146 L44 166 L30 142 L-4 136Z" fill="#e3d3a0" ' + K + '/><path d="M206 -4 H324 V204 H262 L252 184 L268 172 L246 162 L256 148 L236 138 L246 120 L228 108 L242 92 L220 84 L230 64 L208 52 L218 30Z" fill="#e3d3a0" ' + K + '/>' + ILHA(148, 60, 15) + ILHA(172, 92, 11) + ILHA(136, 104, 9) + ILHA(150, 172, 13) + ILHA(200, 170, 12) + ILHA(116, 182, 10) + '<g class="jg-onda"><path d="M124 30 q8 -4 16 0 t16 0 M176 48 q8 -4 16 0 M98 160 q8 -4 16 0 M216 192 q8 -4 16 0" stroke="#d8eefa" stroke-width="2.200" fill="none"/></g><path d="M16 60 L32 36 L48 60Z M284 60 L298 36 L312 60Z M288 176 L300 156 L312 176Z" fill="#c4ae78" ' + F + '/>' + E.casa(40, 122, 17, 16, '#f1dcae') + E.casa(58, 120, 15, 22, '#e6cd9c') + E.casa(262, 124, 17, 24, '#f1dcae') + E.casa(281, 126, 16, 16, '#e6cd9c') + '<path d="M80 112 Q90 110 96 116 Q108 138 126 142 Q148 140 162 128 Q178 134 194 142 Q214 136 226 116 L240 112" fill="none" stroke="#8a4a2c" stroke-width="3.400" stroke-dasharray="3 8" stroke-linecap="round"/>';
      const BARCO = (x, y) => g(x, y, .8, '<path d="M0 -6 V-46" stroke="#7a4a24" stroke-width="3.600"/><path d="M-18 -42 H18 Q24 -25 16 -14 H-16 Q-9 -27 -18 -42Z" fill="#fbf3dc" ' + K + '/><path d="M-32 -8 Q-28 9 0 9 Q28 9 36 -15 Q17 -4 -32 -8Z" fill="#a8683c" ' + K + '/><path d="M-24 0 Q0 5 26 -2" stroke="#6f4120" stroke-width="1.800" fill="none"/>');
      await Painel.tocar(el, { sub: T('De barco para Éfeso'), ref: 'Atos 18:18-19', titulo: T('Atravesse o mar com os três amigos'), total: NV,
        texto: T('Quando Paulo viajou, Áquila e Priscila foram junto. Eles chegaram à cidade de Éfeso, do outro lado do mar. Toque em cada ponto do caminho.'),
        fim: { titulo: T('Chegaram a Éfeso!'), texto: T('Paulo seguiu viagem, e o casal ficou para cuidar das pessoas daquela cidade.') },
        desenho: (n) => { const p = n ? ROTA[IDX[n - 1]] : [84, 116], q = ROTA[IDX[n]]; return { fundo: MAPA, frente: n >= NV ? g(262, 162, 1, AQUILA(.85, 'cima')) + g(292, 162, 1, PRISCILA(.85, 'cima', true)) + BARCO(p[0] - 14, p[1] + 14) : BARCO(p[0] - (n ? 16 : 0), p[1] + 4),
          alvos: n >= NV ? [] : [{ i: n, nome: T('Parada {n}', { n: n + 1 }), area: [q[0] - 25, q[1] - 25, 50, 50], svg: '<circle class="an-pulsa" cx="' + q[0] + '" cy="' + q[1] + '" r="20" fill="#ffd54a" opacity=".85"/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="11" fill="#b5463a" ' + K + '/><text x="' + q[0] + '" y="' + (q[1] + 5) + '" text-anchor="middle" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="14" fill="#fff">' + (n + 1) + '</text>' }] }; } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SINAGOGA + g(64, 192, 1, AQUILA(1.5, 'segura')) + g(24, 191, 1, PRISCILA(1.45, 'segura')) + g(160, 195, 1, APOLO(1.85, 'abertos')) + g(250, 192, 1, POVO(3, 1.4, 'baixo', true)) + g(294, 191, 1, POVO(4, 1.35, 'segura', true)),
        sub: T('Apolo chega a Éfeso'), pergunta: T('Apolo falava muito bem e conhecia as Escrituras. Mas faltava uma parte, porque ele só conhecia o batismo de João. O que ele ainda precisava?'),
        opcoes: [T('Conhecer melhor a história toda de Jesus'), T('Falar mais alto'), T('Comprar uma roupa nova')], certa: 0, ref: 'Atos 18:24-25',
        explica: T('O que Apolo ensinava estava certo, só não estava completo. Todo mundo ainda tem o que aprender!') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA() + g(66, 196, 1, AQUILA(1.75, 'abertos')) + g(142, 196, 1, PRISCILA(1.75, 'aponta')) + g(246, 196, 1, APOLO(1.8, 'segura', true)),
        sub: T('Um jeito gentil'), pergunta: T('Áquila e Priscila ouviram Apolo falar. Como eles o ajudaram?'),
        opcoes: [T('Chamaram-no para perto e explicaram com carinho'), T('Riram dele na frente de todos'), T('Mandaram-no parar de falar')], certa: 0, ref: 'Atos 18:26',
        explica: T('Eles não o envergonharam. E Apolo, que já sabia tanto, quis ouvir e aprender.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: SALA(true) + g(54, 193, 1, E.sentado(0, 0, 1.65, '#5f8a5a', AQUILA(1, 'segura'))) + g(150, 194, 1, E.sentado(0, 0, 1.65, '#b0527a', PRISCILA(1, 'abertos'))) + g(256, 193, 1, E.sentado(0, 0, 1.65, '#d9943a', APOLO(1, 'segura'), true)),
        sub: T('Ensinar com amor'), titulo: T('Monte o que eles fizeram'), texto: T('A Bíblia conta como Áquila e Priscila ajudaram o amigo. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Ouviram Apolo,'), T('chamaram-no para perto'), T('e explicaram melhor.')] : [T('Ouviram Apolo,'), T('chamaram-no para perto'), T('e explicaram melhor'), T('o caminho de Deus.')] });
      if (!c.vivo()) return;
      /* a carta dos irmãos: aberta, escrita, enrolada e amarrada */
      const FOLHA = (tx) => '<path d="M96 60 Q90 56 96 50 H222 Q230 56 224 62 V150 Q230 156 224 162 H96 Q90 156 96 150Z" fill="#f7ebc6" ' + K + '/>' + (tx ? '<path d="M110 76 H208 M110 90 H198 M110 104 H210 M110 118 H190 M110 132 H204" stroke="#6a5a3a" stroke-width="3" stroke-linecap="round" stroke-dasharray="14 5 8 5"/>' : '');
      const ROLO = (l) => '<path d="M84 88 H234 V122 H84Z" fill="#f3e3b4" ' + K + '/><ellipse cx="84" cy="105" rx="8" ry="17" fill="#d9c48a" ' + K + '/><ellipse cx="234" cy="105" rx="8" ry="17" fill="#e8d8a0" ' + K + '/><path d="M96 97 H222" stroke="#d9c48a" stroke-width="2"/>' + (l ? '<path d="M159 87 V123" stroke="#22303c" stroke-width="9"/><path d="M159 87 V123" stroke="#c8402f" stroke-width="5"/><path d="M159 105 q-16 -14 -20 -2 q4 10 20 2 q16 -14 20 -2 q-4 10 -20 2 M159 105 l-9 22 M159 105 l9 22" stroke="#22303c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M159 105 q-16 -14 -20 -2 q4 10 20 2 q16 -14 20 -2 q-4 10 -20 2 M159 105 l-9 22 M159 105 l9 22" stroke="#c8402f" stroke-width="3" fill="none" stroke-linecap="round"/>' : '');
      const MESA_C = '<rect width="320" height="200" fill="#a8683c"/><path d="M0 34 H320 M0 84 H320 M0 134 H320 M0 180 H320" stroke="#7f4a26" stroke-width="2"/>' + g(282, 190, 1.1, E.jarro(0, 0, 1)) + R.lampada(38, 34, 1.4);
      const PASSO = [
        { i: 0, nome: T('A pena de junco'), area: [236, 40, 70, 74], svg: '<circle class="an-pulsa" cx="271" cy="77" r="32" fill="#ffd54a" opacity=".85"/><path d="M256 100 L288 52" stroke="#22303c" stroke-width="9" stroke-linecap="round"/><path d="M256 100 L288 52" stroke="#c9a64a" stroke-width="5" stroke-linecap="round"/><path d="M251 107 L254 96 L261 101Z" fill="#6a4a20" ' + F + '/>' },
        { i: 1, nome: T('A folha escrita'), area: [92, 46, 136, 120], svg: '<path class="an-pulsa" d="M88 160 H232 V174 H88Z" fill="#ffd54a" opacity=".9"/><path d="M144 167 h26 m-8 -7 l9 7 l-9 7" stroke="#22303c" stroke-width="3" fill="none"/>' },
        { i: 2, nome: T('O cordão vermelho'), area: [122, 136, 74, 56], svg: '<ellipse class="an-pulsa" cx="159" cy="164" rx="36" ry="24" fill="#ffd54a" opacity=".85"/><path d="M136 166 Q138 148 159 150 Q182 152 180 166 Q176 178 159 176 Q144 174 148 164 Q154 158 164 162" fill="none" stroke="#22303c" stroke-width="7.500" stroke-linecap="round"/><path d="M136 166 Q138 148 159 150 Q182 152 180 166 Q176 178 159 176 Q144 174 148 164 Q154 158 164 162" fill="none" stroke="#c8402f" stroke-width="4" stroke-linecap="round"/>' }];
      await Painel.tocar(el, { sub: T('Uma carta de amigos'), ref: 'Atos 18:27', titulo: T('Ajude a preparar a carta'), total: 3,
        texto: T('Apolo queria ensinar em outra região, chamada Acaia. Os irmãos escreveram uma carta para que ele fosse bem recebido. Toque no que brilha: escrever, enrolar e amarrar.'),
        fim: { titulo: T('Carta pronta!'), texto: T('A carta dizia para os discípulos de lá receberem Apolo como amigo.') },
        desenho: (n) => ({ fundo: MESA_C + (n < 2 ? FOLHA(n > 0) : ROLO(n >= 3)) + (n >= 3 ? D.raios(160, 105, '#fff', .16) : ''), alvos: n >= 3 ? [] : [PASSO[n]] }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: FUNDO_C('gold') + TELHADO(-8, 86, 70) + '<path d="M-8 86 H62 V148 H-8Z" fill="#f6ead0" ' + K + '/><path d="M20 148 V114 a9 9 0 0 1 18 0 V148Z" fill="#5b3f2c" ' + F + '/>' + PISO + g(118, 197, 1, APOLO(1.9, 'cima')) + g(200, 195, 1, POVO(1, 1.5, 'cima', true)) + g(246, 194, 1, POVO(0, 1.45, 'abertos', true)) + g(290, 193, 1, POVO(5, 1.4, 'cima', true)),
        sub: T('Apolo na Acaia'), pergunta: T('Apolo chegou à Acaia, a região de Corinto. O que aconteceu lá?'),
        opcoes: [T('Ele ajudou muito quem cria em Jesus'), T('Ele se esqueceu de tudo'), T('Ele ficou sem coragem de falar')], certa: 0, ref: 'Atos 18:27-28',
        explica: T('A ajuda de Áquila e Priscila foi longe: ela chegou a muita gente que eles nem conheciam!') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA(true) + g(36, 192, 1, POVO(1, 1.35, 'cima')) + g(80, 193, 1, POVO(0, 1.4, 'segura')) + g(136, 196, 1, AQUILA(1.7, 'abertos')) + g(198, 196, 1, PRISCILA(1.65, 'cima', true)) + g(248, 193, 1, POVO(6, 1.4, 'cima', true)) + g(290, 192, 1, POVO(3, 1.35, 'segura', true)),
        sub: T('Porta aberta'), pergunta: T('Áquila e Priscila faziam uma coisa muito especial em casa. O que era?'),
        opcoes: [T('Recebiam a igreja para adorar a Deus'), T('Guardavam tesouros escondidos'), T('Não deixavam ninguém entrar')], certa: 0, ref: 'Romanos 16:3-5',
        explica: T('Paulo chamou os dois de "meus cooperadores" e contou que eles arriscaram a própria vida por ele.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.sol(286, 32, 13) + D.morros(114, '#c9d8a0', '#a8c47c') + D.arvore(30, 152, 1.15) + '<path d="M0 164 Q160 154 320 164 V200 H0Z" fill="#a9c96c" ' + F + '/>' + g(110, 196, 1, D.P(0, 0, { c: '#e0a03a', b: '#8a5a1a', k: 2, h: 0, m: 1, a: 'abertos', s: 1.65 })) + g(200, 196, 1, D.P(0, 0, { c: '#5a86ad', b: '#38526c', k: 0, h: 1, a: 'segura', s: 1.65, f: true })) + '<path d="M184 150 L200 154 L216 150 V168 L200 172 L184 168Z" fill="#fffaf0" ' + K + '/><path d="M200 154 V172 M188 156 l8 2 M188 161 l8 2 M204 158 l8 -2 M204 163 l8 -2" stroke="#6a7a8a" stroke-width="1.500"/>',
        sub: T('Para pensar'), pergunta: T('Um amigo contou uma história da Bíblia e errou uma parte. O que combina com Áquila e Priscila?'),
        opcoes: [T('Conversar com ele em particular, com carinho'), T('Gritar que ele não sabe nada'), T('Contar para a turma toda rir')], certa: 0, ref: 'Atos 18:26',
        explica: T('Quem corrige com amor ajuda o outro a crescer. E, quando alguém corrige você, também dá para dizer "obrigado"!') });
      if (!c.vivo()) return;
      const pares = [
        [T('Áquila e Priscila'), T('Ensinaram com carinho'), T('Na Bíblia, os dois aparecem sempre juntos.'), 'Atos 18:26'],
        [T('Apolo'), T('Falava bem e quis aprender mais'), T('Ele nasceu em Alexandria, no Egito.'), 'Atos 18:24'],
        [T('Paulo'), T('Fazia tendas com os amigos'), T('Ele morou com o casal em Corinto.'), 'Atos 18:3'],
        [T('Os irmãos de Éfeso'), T('Escreveram a carta'), T('Eles pediram que Apolo fosse bem recebido.'), 'Atos 18:27']];
      erros += await Painel.ligar(el, { arte: EFESO() + g(50, 196, 1, AQUILA(1.65, 'baixo')) + g(114, 196, 1, PRISCILA(1.65, 'abertos')) + g(198, 196, 1, APOLO(1.75, 'segura', true)) + g(272, 196, 1, PAULO(1.65, 'baixo', true)),
        sub: T('Cada um na história'), titulo: T('Quem é quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('aquila-priscila'); Progresso.personagem('paulo'); Progresso.lugar('Éfeso'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: EFESO('gold') + D.raios(160, 80, '#fff', .25) + g(36, 193, 1, POVO(5, 1.4, 'cima')) + g(94, 196, 1, AQUILA(1.75, 'cima')) + g(160, 197, 1, APOLO(1.85, 'cima')) + g(226, 196, 1, PRISCILA(1.75, 'cima', true)) + g(284, 193, 1, POVO(0, 1.4, 'cima', true)),
        titulo: T('Amigos ajudam a crescer'), texto: T('Áquila e Priscila ensinaram com carinho, e Apolo teve humildade para aprender. Com quem você aprende? E a quem você pode ensinar?'),
        verso: T('O ferro afia o ferro, e um amigo ajuda o outro a ser melhor.'), ref: 'Provérbios 27:17', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
