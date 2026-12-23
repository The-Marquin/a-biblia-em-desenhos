/* O reino se divide (1 Reis 11–12; 2 Crônicas 7:14). Aventura em etapas:
   1. Roboão em Siquém (12:1). 2. O pedido do povo (12:3-4), com Painel.tocar. 3. Quem disse o quê (12:4-11), com Painel.ligar.
   4. O conselho bom (12:7). 5. A capa rasgada de Aías (11:29-32), com Painel.tocar. 6. O mapa dos dois reinos, com Painel.tocar.
   7. "Não lutem contra os seus irmãos" (12:21-24). 8. A promessa para quem volta (2 Crônicas 7:14), com Painel.montar.
   Época: uns 930 anos antes de Jesus. Siquém fica no vale entre os montes Gerizim e Ebal.
   O castigo com açoites (12:11, 14) é contado só como dureza. */
Jogos.registrar('dois-reinos', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const ROBOAO = (s, a, f) => D.P(0, 0, { c: '#3a5aa8', b: '#f4c66a', d: true, h: 1, k: 1, r: 1, a: a || 'baixo', s: s || 1, f });
  const JEROBOAO = (s, a, f, r) => D.P(0, 0, { c: '#a83a3a', b: '#d9b13b', d: true, h: 0, k: 2, r: r ? 1 : 0, a: a || 'baixo', s: s || 1, f });
  const ANCIAO = (i, s, a, f) => D.P(0, 0, { c: ['#8a7a5a', '#6a7a6a', '#8a6a7a'][i % 3], b: '#d9c9a0', d: true, h: 3, k: i % 3, u: i % 2 ? '#efe6d0' : 0, a: a || 'baixo', s: s || 1, f });
  const JOVEM = (i, s, a, f) => D.P(0, 0, { c: ['#c94f7a', '#3a8a7a', '#d98a2a'][i % 3], b: '#f4c66a', h: i % 3, k: (i + 1) % 3, a: a || 'baixo', s: s || 1, f });
  const POVO = (i, s, a, f) => D.P(0, 0, { c: ['#7a8a6a', '#a8683a', '#5a7a8a', '#8a5a7a', '#9a8a4a'][i % 5], b: '#5a3a1c', m: i % 2, v: i % 2 ? '#e9d8b4' : 0, k: (i + 1) % 3, h: i % 3, d: i % 2 === 0, a: a || 'baixo', s: s || .9, f });
  const PROFETA = (s, a, f) => D.P(0, 0, { c: '#8a6a4a', b: '#4a3422', d: true, h: 3, k: 1, a: a || 'baixo', s: s || 1, f });
  /* o que pesa sobre o povo: pedras de construção, feixe de lenha, saco de grãos e jarro */
  const CARGA = [
    '<path d="M-15 -60 L-13 -78 H12 L15 -60Z" fill="#cfc0a0" ' + K + '/><path d="M-14 -69 H13" stroke="#a3926e" stroke-width="1.6"/>',
    '<g ' + K + ' stroke-width="1.8" fill="#9a6a3a"><rect x="-22" y="-67" width="44" height="6" rx="3"/><rect x="-20" y="-73" width="41" height="6" rx="3"/><rect x="-16" y="-79" width="34" height="6" rx="3"/></g><path d="M-9 -79 V-61 M10 -79 V-61" stroke="#e3c894" stroke-width="2.4"/>',
    '<path d="M-14 -60 Q-20 -76 -8 -80 L-4 -86 H5 L8 -80 Q20 -76 14 -60Z" fill="#d9b97a" ' + K + '/><path d="M-8 -80 H8" stroke="#7a5a32" stroke-width="2.4"/>',
    '<path d="M-7 -61 Q-16 -70 -6 -80 V-86 H6 V-80 Q16 -70 7 -61Z" fill="#b5703f" ' + K + '/><ellipse cy="-86" rx="7" ry="2.4" fill="#7a4524" ' + K + ' stroke-width="1.6"/>',
    '<path d="M-15 -60 L-13 -76 H12 L15 -60Z" fill="#c9b48a" ' + K + '/><path d="M-14 -68 H13 M-1 -76 V-68" stroke="#a3926e" stroke-width="1.6"/>'];
  /* Siquém, no vale entre o Gerizim e o Ebal */
  const SIQUEM = (ceu) => D.ceu(ceu || 'day') + D.nuvem(140, 26, .8) + '<path d="M-10 146 L30 70 Q58 40 92 72 L146 146Z" fill="#a8b070" ' + K + '/><path d="M176 146 L226 66 Q258 34 290 68 L334 146Z" fill="#b9a878" ' + K + '/><path d="M40 92 q14 -8 26 2 M66 116 q16 -8 30 2 M240 88 q14 -8 26 2 M226 118 q18 -8 32 2" stroke="#22303c" stroke-width="1.6" opacity=".35" fill="none"/>' + D.casa(118, 146, 26, 24, '#ead3a2') + D.casa(144, 146, 24, 34, '#f1dcae') + D.casa(168, 146, 28, 26, '#e3c894') + D.muralha(104, 150, 104, 13, '#d3b67c') + D.chao(148, '#cfb67e');
  /* sala do rei: colunas de madeira, parede de cedro e um pano pendurado */
  const SALA = '<rect width="320" height="200" fill="#c79f68"/><path d="M0 26 H320 M0 52 H320 M0 78 H320 M0 104 H320 M0 130 H320" stroke="#a87f4a" stroke-width="1.6"/>' + [16, 104, 216, 304].map((x) => '<rect x="' + (x - 8) + '" y="12" width="16" height="142" fill="#e3c894" ' + K + '/><path d="M' + (x - 14) + ' 12 Q' + x + ' 24 ' + (x + 14) + ' 12 V2 H' + (x - 14) + 'Z" fill="#8f5a32" ' + K + '/><rect x="' + (x - 11) + '" y="148" width="22" height="8" fill="#8f5a32" ' + K + '/>').join('') + '<path d="M122 6 H198 V96 Q160 108 122 96Z" fill="#7a3a5a" ' + K + '/><path d="M122 20 H198 M122 84 Q160 96 198 84" stroke="#f4c66a" stroke-width="3" fill="none"/><rect y="154" width="320" height="46" fill="#a9845a"/><path d="M0 154 H320" ' + K + '/><path d="M96 200 L122 160 H198 L224 200Z" fill="#8a3a3a" ' + K + '/><path d="M108 194 L130 164 H190 L212 194" fill="none" stroke="#f4c66a" stroke-width="2"/>';
  const TRONO = '<path d="M-24 0 V-70 Q0 -86 24 -70 V0Z" fill="#c98a3a" ' + K + '/><path d="M-18 -8 V-64 Q0 -76 18 -64 V-8Z" fill="#8a3a4a" ' + K + ' stroke-width="1.8"/><path d="M-30 0 V-30 H-20 V0Z M20 0 V-30 H30 V0Z" fill="#d9a54a" ' + K + '/>';
  const CAMPO = D.ceu('gold') + D.sol(44, 52, 15) + D.morros(124, '#d9d09a', '#b5b26c') + D.arvore(18, 150, .8) + D.arvore(302, 152, .85) + D.chao(150, '#cdb67c');
  /* a capa nova de Aías, rasgada em doze pedaços */
  const PEDACO = (i, x, y, s) => { const j = (n) => ((i * 7 + n * 5) % 5) - 2; return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M' + (-11 + j(1)) + ' ' + (-9 + j(2)) + ' L-4 -8 L3 ' + (-10 + j(3)) + ' L11 ' + (-8 + j(4)) + ' L' + (10 + j(5) * .6) + ' 1 L12 9 L2 ' + (8 + j(6) * .5) + ' L-6 10 L-12 ' + (8 + j(7) * .5) + ' L-10 0Z" fill="#3a6a9a" ' + K + ' stroke-width="1.8"/><path d="M-9 -3 H9 M-9 4 H9" stroke="#e9d29a" stroke-width="1.8"/></g>'; };
  const lugarP = (i) => [122 + (i % 4) * 27, 122 + Math.floor(i / 4) * 25];
  /* mapa: longitude e latitude de verdade, simplificadas */
  const xy = (lon, lat) => [160 + (lon - 35.25) * 69, 9 + (33.33 - lat) * 81.5];
  const linha = (ps) => ps.map((p, i) => (i ? 'L' : 'M') + xy(p[0], p[1]).map((n) => Math.round(n * 10) / 10).join(' ')).join(' ');
  const COSTA = [[35.17, 33.45], [35.1, 33.1], [35.07, 32.9], [34.96, 32.82], [34.9, 32.5], [34.76, 32.06], [34.56, 31.68], [34.3, 31.32], [34, 31.1], [33.8, 30.9]];
  const NORTE = [[35.3, 33.34], [35.7, 33.34], [35.95, 32.9], [36, 32.3], [35.95, 31.7], [35.75, 31.5], [35.55, 31.56], [35.5, 31.85], [35.2, 31.88], [34.95, 31.88], [34.78, 32.02], [34.9, 32.5], [34.96, 32.82], [35.12, 32.98], [35.25, 33.1]];
  const SUL = [[34.95, 31.86], [35.2, 31.86], [35.5, 31.83], [35.48, 31.72], [35.38, 31.4], [35.3, 31.06], [34.85, 30.98], [34.55, 31.16], [34.66, 31.5], [34.8, 31.72]];
  const MAPA = (n) => '<rect width="320" height="200" fill="#efdcaa"/><path d="' + linha(COSTA) + ' L-10 210 L-10 -10 L' + xy(35.17, 33.45)[0] + ' -10Z" fill="#8fc8e8" stroke="#4f86a8" stroke-width="2"/>' +
    '<path d="M30 60 q8 -6 16 0 t16 0 M22 120 q8 -6 16 0 t16 0 M60 30 q6 -5 12 0 t12 0" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>' +
    (n >= 5 ? '<path d="' + linha(NORTE) + 'Z" fill="#d9705a" opacity=".62"/><path d="' + linha(SUL) + 'Z" fill="#4a78c0" opacity=".62"/><path d="' + linha(NORTE) + 'Z M' + linha(SUL).slice(1) + 'Z" fill="none" stroke="#22303c" stroke-width="1.8" stroke-dasharray="5 3"/>' : '') +
    '<path d="' + linha([[35.63, 33.2], [35.6, 32.95], [35.58, 32.7], [35.55, 32.3], [35.55, 31.95], [35.53, 31.76]]) + '" fill="none" stroke="#4f9ac8" stroke-width="3.4"/><path d="' + linha([[35.55, 32.9], [35.65, 32.86], [35.62, 32.72], [35.55, 32.72], [35.51, 32.82]]) + 'Z" fill="#8fc8e8" stroke="#4f86a8" stroke-width="1.8" stroke-linejoin="round"/><path d="' + linha([[35.53, 31.77], [35.6, 31.6], [35.57, 31.3], [35.47, 31.08], [35.4, 31.2], [35.44, 31.5]]) + 'Z" fill="#8fc8e8" stroke="#4f86a8" stroke-width="1.8" stroke-linejoin="round"/>';
  const CIDADES = [['Dã', 35.65, 33.25, 0, 'o'], ['Megido', 35.18, 32.58, 0, 'o'], ['Siquém', 35.28, 32.21, 0, 'l'], ['Jerusalém', 35.23, 31.76, 1, 'o'], ['Berseba', 34.79, 31.22, 1, 'l']];
  const ROTULO = (c, i, nome, cor) => { const [x, y] = xy(CIDADES[i][1], CIDADES[i][2]), l = CIDADES[i][4]; return '<circle cx="' + x + '" cy="' + y + '" r="6.5" fill="' + cor + '" ' + K + ' stroke-width="2"/><text x="' + (l === 'l' ? x + 11 : x - 11) + '" y="' + (y + 4.4) + '" text-anchor="' + (l === 'l' ? 'start' : 'end') + '" font-family="Nunito,sans-serif" font-size="13" font-weight="800" fill="#22303c" stroke="#fff8e4" stroke-width="3.4" paint-order="stroke" stroke-linejoin="round">' + c.esc(nome) + '</text>'; };
  const NOME = (c, x, y, t) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="\'Baloo 2\',Nunito,sans-serif" font-size="17" font-weight="800" fill="#fff" stroke="#22303c" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + c.esc(t) + '</text>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    const BALAO = (x, y, t) => { const w = t.length * 6.5 + 18; const cx = Math.max(w / 2 + 4, Math.min(316 - w / 2, x)); return '<path d="M' + (x - 5) + ' ' + (y + 9) + ' L' + x + ' ' + (y + 19) + ' L' + (x + 6) + ' ' + (y + 9) + 'Z" fill="#fff" ' + K + '/><rect x="' + (cx - w / 2) + '" y="' + (y - 11) + '" width="' + w + '" height="22" rx="9" fill="#fff" ' + K + '/><path d="M' + (x - 3) + ' ' + (y + 10.4) + ' h7" stroke="#fff" stroke-width="3"/><text x="' + cx + '" y="' + (y + 4.6) + '" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12.5" font-weight="800" fill="#22303c">' + c.esc(t) + '</text>'; };
    (async () => {
      await Painel.conversa(el, { arte: SIQUEM() + g(160, 194, ROBOAO(1.55)) + g(66, 192, POVO(0, 1.15)) + g(28, 194, POVO(1, 1.1)) + g(252, 192, POVO(2, 1.15, 'baixo', true)) + g(292, 194, POVO(3, 1.1, 'baixo', true)),
        titulo: T('Um rei novo'), fala: T('O rei Salomão morreu, e o filho dele, Roboão, foi à cidade de Siquém para ser coroado. As doze tribos de Israel estavam lá, e o povo tinha um pedido para fazer.'), ref: '1 Reis 12:1-3', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const FALAS = [T('Que peso!'), T('Muito trabalho!'), T('Alivie a carga!'), T('Ajude-nos!'), T('Seja bom!')], NC = [3, 4, 5][nv], cx = (i) => 320 * (i + .5) / NC;
      await Painel.tocar(el, { sub: T('O pedido do povo'), ref: '1 Reis 12:4', titulo: T('Ouça o povo'), total: NC,
        texto: T('No tempo de Salomão, o povo trabalhou demais nas grandes construções. Toque em cada pessoa para ouvir o que ela pede.'),
        fim: { titulo: T('Um pedido justo'), texto: T('"Alivie o nosso trabalho pesado, e nós serviremos ao senhor." Roboão respondeu: "Voltem daqui a três dias."') },
        desenho: (n, feitos) => ({
          fundo: SIQUEM('gold') + feitos.map((i) => g(cx(i), 196, POVO(i, 1.18, 'cima') + '<g transform="scale(1.18)">' + CARGA[i] + '</g>')).join('') + feitos.map((i) => BALAO(cx(i), i % 2 ? 44 : 72, FALAS[i])).join(''),
          alvos: Array.from({ length: NC }, (_, i) => ({ i, nome: T('Pessoa {n}', { n: i + 1 }), area: [cx(i) - 27, 92, 54, 106], svg: g(cx(i), 196, POVO(i, 1.18, 'cima') + '<g transform="scale(1.18)">' + CARGA[i] + '</g>') })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const pares = [
        [T('O povo'), T('"Alivie o nosso trabalho"'), T('O povo estava cansado e queria um rei que o ouvisse.'), '1 Reis 12:4'],
        [T('Os conselheiros mais velhos'), T('"Sirva o povo e fale com bondade"'), T('Eles tinham trabalhado com Salomão e sabiam que o bom rei também serve.'), '1 Reis 12:7'],
        [T('Os amigos jovens do rei'), T('"Seja mais duro que o seu pai"'), T('Eles cresceram no palácio com Roboão e só disseram o que parecia forte.'), '1 Reis 12:10-11'],
        [T('O rei Roboão'), T('"Voltem daqui a três dias"'), T('Ele pediu um tempo para pensar e ouviu dois conselhos bem diferentes.'), '1 Reis 12:5']];
      erros += await Painel.ligar(el, { arte: SALA + g(160, 164, TRONO) + g(160, 176, ROBOAO(1.4)) + g(48, 192, ANCIAO(0, 1.32, 'aponta')) + g(84, 196, ANCIAO(1, 1.28)) + g(272, 192, JOVEM(0, 1.32, 'aponta', true)) + g(236, 196, JOVEM(1, 1.28, 'baixo', true)),
        sub: T('Dois conselhos'), titulo: T('Ligue cada um ao que disse'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA + g(160, 164, TRONO) + g(160, 178, ROBOAO(1.5, 'abertos')) + g(56, 194, ANCIAO(0, 1.45, 'aponta')) + g(264, 194, JOVEM(2, 1.45, 'aponta', true)),
        sub: T('A hora de decidir'), pergunta: T('Qual conselho ajudaria o povo a viver em paz?'),
        opcoes: [T('O dos mais velhos: servir e falar com bondade'), T('O dos jovens: ser ainda mais duro'), T('Fugir e não responder nada')], certa: 0, ref: '1 Reis 12:7',
        explica: T('Este era o bom conselho, mas Roboão não quis ouvir. Ele falou com dureza, e o povo foi embora magoado. Uma palavra dura pode separar quem vivia junto.') });
      if (!c.vivo()) return;
      await Painel.tocar(el, { sub: T('A capa rasgada'), ref: '1 Reis 11:29-32', titulo: T('Entregue os dez pedaços'), total: 5,
        texto: T('Deus já tinha avisado que isso ia acontecer. Tempos antes, o profeta Aías rasgou a sua capa nova em doze pedaços, um para cada tribo, e deu dez a Jeroboão. Toque nos pedaços para entregá-los de dois em dois.'),
        fim: { titulo: T('Dez de um lado, dois do outro'), texto: T('Dez tribos ficariam com Jeroboão. A família de Davi continuaria em Jerusalém, porque Deus cumpre o que promete.') },
        desenho: (n, feitos) => ({
          fundo: CAMPO + g(54, 192, PROFETA(1.5, n ? 'aponta' : 'abertos')) + g(276, 192, JEROBOAO(1.5, 'segura', true)) + [10, 11].map((i) => PEDACO(i, lugarP(i)[0], lugarP(i)[1])).join(''),
          alvos: [0, 1, 2, 3, 4].map((i) => { const a = lugarP(i * 2), b = lugarP(i * 2 + 1); return { i, nome: T('Pedaços {a} e {b}', { a: i * 2 + 1, b: i * 2 + 2 }), area: [a[0] - 13, a[1] - 12, 54, 24], svg: PEDACO(i * 2, a[0], a[1]) + PEDACO(i * 2 + 1, b[0], b[1]) }; }).filter((a) => !feitos.includes(a.i)),
          frente: feitos.map((k, o) => PEDACO(k * 2, 268, 167 - o * 3.4, .92) + PEDACO(k * 2 + 1, 285, 165 - o * 3.4, .92)).join('') + (n ? '<circle cx="262" cy="156" r="5" fill="#a06b45" ' + K + '/><circle cx="291" cy="156" r="5" fill="#a06b45" ' + K + '/>' : '') }) });
      if (!c.vivo()) return;
      await Painel.tocar(el, { sub: T('O mapa dos dois reinos'), ref: '1 Reis 12:19-20', titulo: T('Descubra os dois reinos'), total: 5,
        texto: T('O povo que era um só se separou. Toque em cada cidade para ver de que lado ela ficou: vermelho para o norte, azul para o sul.'),
        fim: { titulo: T('Israel ao norte, Judá ao sul'), texto: T('Jeroboão foi rei de Israel, com dez tribos. Roboão ficou com Judá e Benjamim, em Jerusalém.') },
        desenho: (n, feitos) => ({
          fundo: MAPA(n) + feitos.map((i) => ROTULO(c, i, T(CIDADES[i][0]), CIDADES[i][3] ? '#4a78c0' : '#d9523a')).join('') + (n >= 5 ? g(284, 92, JEROBOAO(1.1, 'aponta', true, true)) + g(284, 192, ROBOAO(1.1, 'aponta', true)) + NOME(c, 236, 76, T('Israel')) + NOME(c, 236, 158, T('Judá')) : ''),
          alvos: CIDADES.map((k, i) => { const p = xy(k[1], k[2]); return { i, nome: T(k[0]), area: [p[0] - (k[4] === 'l' ? 14 : 66), p[1] - 14, 80, 28], svg: ROTULO(c, i, T(k[0]), '#fffaf0') }; }).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.nuvem(200, 30, .8) + D.morros(120, '#d6cf9c', '#b9b878') + D.casa(4, 148, 44, 40, '#ead3a2') + D.casa(46, 148, 34, 52, '#f1dcae') + D.muralha(-6, 152, 96, 20, '#d3b67c') + D.chao(150, '#cfb67e') + g(94, 194, ROBOAO(1.45)) + g(170, 194, PROFETA(1.5, 'aponta', true)) + [226, 262, 298].map((x, i) => g(x, 192, D.P(0, 0, { c: '#7a6a5a', b: '#8a3a2a', k: i, h: i, d: i !== 1, u: '#a08a5a', a: 'baixo', s: 1.2, f: true }) + '<g transform="scale(1.2)"><ellipse cx="-14" cy="-24" rx="8" ry="12" fill="#a0702c" ' + K + ' stroke-width="1.8"/><circle cx="-14" cy="-24" r="2.6" fill="#d9b13b"/></g>')).join(''),
        sub: T('Irmãos não são inimigos'), pergunta: T('Roboão juntou um exército para lutar contra as outras tribos. Mas Deus mandou o profeta Semaías com um recado. O que ele disse?'),
        opcoes: [T('"Não lutem contra os seus irmãos. Voltem para casa."'), T('"Ataquem bem cedo, antes do sol."'), T('"Construam um muro no meio do país."')], certa: 0, ref: '1 Reis 12:22-24',
        explica: T('Desta vez eles ouviram a palavra do Senhor, e a guerra não aconteceu naquele dia. Ouvir a Deus sempre é o melhor caminho.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: D.ceu('dawn') + D.raios(160, 60, '#fff', .3) + D.morros(128, '#d6cf9c', '#b9b878') + D.templo(160, 142, 1.1) + D.chao(146, '#d8c28c') + g(56, 192, POVO(0, 1.25, 'ora')) + g(104, 196, POVO(1, 1.2, 'ora')) + g(160, 194, PROFETA(1.35, 'cima')) + g(216, 196, POVO(2, 1.2, 'ora', true)) + g(264, 192, POVO(3, 1.25, 'ora', true)),
        sub: T('Deus não desistiu'), titulo: T('Monte a promessa'), texto: T('Muitos reis dos dois reinos se esqueceram de Deus. Mesmo assim, ele mandou profetas para chamar o povo de volta. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Se o meu povo orar'), T('e deixar os maus caminhos,'), T('eu ouvirei dos céus.')] : [T('Se o meu povo se humilhar,'), T('orar e me buscar'), T('e deixar os maus caminhos,'), T('eu ouvirei dos céus'), T('e perdoarei os seus pecados.')] });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.lugar('Jerusalém'); Progresso.lugar('Siquém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: SIQUEM('gold') + D.raios(160, 60, '#fff', .25) + g(116, 194, JOVEM(1, 1.5, 'abertos')) + g(204, 194, ANCIAO(0, 1.5, 'abertos', true)) + g(44, 194, POVO(1, 1.2, 'cima')) + g(278, 194, POVO(2, 1.2, 'cima', true)),
        titulo: T('Quem lidera, serve'), texto: T('Roboão ouviu só quem falava o que ele queria, e o povo se dividiu. Jesus, o Rei da família de Davi, fez o contrário: veio para servir e para juntar todos num só povo.'),
        verso: T('A resposta branda desvia a raiva, mas a palavra dura aumenta a ira.'), ref: 'Provérbios 15:1', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
