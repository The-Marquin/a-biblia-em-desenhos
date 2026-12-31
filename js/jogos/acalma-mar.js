/* Jesus acalma a tempestade (Marcos 4:35-41; Mateus 8:23-27; Lucas 8:22-25). Aventura em etapas:
   1. Ao entardecer: "Vamos para o outro lado" (4:35-36). 2. O vento forte e as ondas enchendo o barco (4:37): tirar a água (Painel.tocar).
   3. Jesus dorme na popa, com a cabeça num travesseiro; os discípulos o acordam (4:38). 4. "Silêncio! Fique quieto!" (4:39), com Painel.montar.
   5. "Por que vocês estão com tanto medo?" (4:40). 6. Ligar cada momento a uma promessa de Deus.
   Época: o barco segue o tipo do "barco da Galileia" do século 1, achado em 1986: madeira, cerca de 8 metros, um mastro, remos e popa coberta. */
Jogos.registrar('acalma-mar', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const JESUS = (s, a, f) => D.J(0, 0, { a: a || 'baixo', s: s || 1.2, f });
  /* Jesus dormindo na popa, com a cabeça no travesseiro (Marcos 4:38) */
  const DORME = '<path d="M206 124 H276 L272 146 H212Z" fill="#8a5a33" ' + F + '/><path d="M210 131 H274 M211 138 H273" stroke="#6b4222" stroke-width="1.500"/>' + '<g transform="translate(238 124) scale(-1 1)">' + R.dorme(0, 0, .74, { cor: '#fbfbf5', lista: '#d23f2f', barba: '#4a2c17', cab: '#4a2c17', apoio: 'esteira' }) + '</g>';
  /* discípulos: homens da Galileia, com roupa de trabalho */
  const DISC = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#8a6a4a', '#5a7a5a', '#6a6a9a', '#a87a4a'][i % 4], b: '#c9a46a', k: i % 3, h: i % 4, d: i !== 2, u: i === 3 ? '#efe3c8' : 0, a: a || 'baixo', s: s || 1.1, f }), R.barra(['#54402a', '#38503a', '#40406a', '#6e4c26'][i % 4], '#efe0bc'));
  /* barco como o achado no lago em 1986: tábuas de cedro encaixadas, proa e popa altas, mastro e vela quadrada. vela: 'aberta' ou 'recolhida' */
  const BARCO = (dentro, vela, calmo) => '<g class="' + (calmo ? 'an-balanca' : 'mar-bravo') + '">' + '<path d="M150 22 L34 106 M150 22 L288 98" stroke="#6b5638" stroke-width="1.800"/><path d="M150 146 V14" stroke="#22303c" stroke-width="9" stroke-linecap="round"/><path d="M150 146 V14" stroke="#8a5a33" stroke-width="4.800" stroke-linecap="round"/><path d="M88 30 H212" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M88 30 H212" stroke="#a66a3a" stroke-width="3.600" stroke-linecap="round"/>' +
    (vela === 'aberta' ? '<path d="M94 32 H206 Q220 62 204 92 Q150 106 96 92 Q80 62 94 32Z" fill="#f4e8cf" ' + K + '/><path d="M122 33 Q114 64 122 97 M150 33 V101 M178 33 Q187 64 178 97 M88 62 Q150 72 213 62" stroke="#cdb98e" stroke-width="1.800" fill="none"/><path d="M96 92 L60 128 M204 92 L250 126" stroke="#6b5638" stroke-width="1.600"/>' :
      '<path d="M92 32 Q104 46 120 40 Q136 50 150 42 Q166 50 180 40 Q196 46 208 32Z" fill="#f4e8cf" ' + K + ' stroke-width="1.800"/><path d="M106 31 V43 M134 31 V46 M166 31 V46 M194 31 V43" stroke="#8a6a3a" stroke-width="2.400"/>') +
    '<path d="M24 98 Q40 122 70 122 H232 Q274 120 300 88 L286 150 H48Z" fill="#6b4022" ' + K + '/><path d="M46 134 H286 M50 144 H284" stroke="#4e2c14" stroke-width="1.800"/><path d="M70 122 V148 M110 122 V148 M200 122 V148 M236 122 V148" stroke="#4e2c14" stroke-width="3"/>' + dentro +
    '<path d="M24 98 Q34 146 62 146 H262 Q290 142 300 88 Q308 150 270 184 H66 Q26 164 24 98Z" fill="#a66a3a" ' + K + '/><path d="M29 122 Q38 152 64 153 H262 Q290 148 301 114" stroke="#d09a62" stroke-width="3" fill="none"/><path d="M36 146 Q52 164 78 164 H258 Q282 160 295 136 M52 175 H278" fill="none" stroke="#7a4a24" stroke-width="2"/><path d="M92 153 V164 M138 164 V175 M176 153 V164 M222 164 V175 M252 153 V163 M106 175 V184 M196 175 V184" stroke="#7a4a24" stroke-width="1.600"/>' +
    [78, 124, 170, 216, 256].map((x) => '<circle cx="' + x + '" cy="158" r="1.500" fill="#5a3418"/>').join('') + REMO(84, 158, 24) + REMO(222, 158, 24) + '</g>';
  function REMO(x, y, r) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><path d="M0 -26 V30" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M0 -26 V30" stroke="#c99a62" stroke-width="3" stroke-linecap="round"/><path d="M-5 26 H5 L7 46 Q0 52 -7 46Z" fill="#c99a62" ' + F + '/></g>'; }
  /* ondas altas com crista de espuma */
  const ONDAS = (y, cor, claro, alt) => { let d = 'M-20 ' + y, e = ''; for (let i = 0; i < 6; i++) { const x = -20 + i * 76; d += ' C' + (x + 20) + ' ' + (y - alt * .2) + ' ' + (x + 34) + ' ' + (y - alt * 1.200) + ' ' + (x + 54) + ' ' + (y - alt) + ' C' + (x + 48) + ' ' + (y - alt * .4) + ' ' + (x + 60) + ' ' + y + ' ' + (x + 76) + ' ' + y;
    e += '<path d="M' + (x + 24) + ' ' + (y - alt * .55).toFixed(1) + ' Q' + (x + 38) + ' ' + (y - alt * 1.150).toFixed(1) + ' ' + (x + 55) + ' ' + (y - alt).toFixed(1) + ' q-6 1 -5 6 q-6 -2 -8 4 q-7 -2 -18 ' + (alt * .3).toFixed(1) + 'Z" fill="#f2fafd" opacity=".92"/><path d="M' + (x + 12) + ' ' + (y + 8) + ' q14 -6 26 -2" stroke="' + claro + '" stroke-width="2.200" fill="none" stroke-linecap="round"/>'; }
    return '<g class="jg-onda"><path d="' + d + ' V206 H-20Z" fill="' + cor + '" ' + K + '/>' + e + '</g>'; };
  const CHUVA = '<g stroke="#dbeaf6" stroke-width="1.500" stroke-linecap="round" opacity=".6">' + [...Array(54)].map((_, i) => '<path d="M' + ((i * 73) % 334) + ' ' + ((i * 47) % 160) + ' l-9 17"/>').join('') + '</g>';
  const RAIO = '<path d="M304 40 l-14 20 h10 l-12 24" stroke="#22303c" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M304 40 l-14 20 h10 l-12 24" stroke="#ffe98a" stroke-width="3" fill="none" stroke-linejoin="round"/>';
  const TEMPORAL = (dentro, vela) => D.ceu('storm') + RAIO + D.nuvemEscura(-10, 34, 1.7) + D.nuvemEscura(74, 20, 1.4) + D.nuvemEscura(228, 30, 1.8) + '<g transform="translate(-34 0)">' + ONDAS(124, '#3a6484', '#8fb4c9', 26) + '</g><g transform="rotate(-3 160 150)">' + BARCO(dentro, vela) + '</g>' + ONDAS(186, '#2c5270', '#a9cbdc', 24) + CHUVA;
  const CALMO = (ceu, dentro, vela) => { const n = ceu === 'night'; return D.ceu(ceu) + (n ? D.estrelas(36, 11, 84) + '<circle cx="276" cy="34" r="15" fill="#fff4c2" ' + F + '/><path d="M269 30 q4 -4 8 -1 M278 40 q4 1 6 -3" stroke="#e0cf94" stroke-width="1.800" fill="none"/>' : '') +
    '<path d="M0 118 L26 102 Q50 92 76 98 L108 88 Q134 86 160 98 L204 92 Q236 78 268 88 L320 100 V134 H0Z" fill="' + (n ? '#33456a' : '#b39a8a') + '" ' + F + '/>' + (n ? '<circle cx="54" cy="116" r="1.800" fill="#ffd98a"/><circle cx="62" cy="118" r="1.500" fill="#ffd98a"/><circle cx="70" cy="116" r="1.600" fill="#ffd98a"/>' : '') +
    '<rect y="124" width="320" height="76" fill="' + (n ? '#2a527a' : '#6a9cc0') + '"/><path d="M0 124 H320" ' + F + '/>' + (n ? '<path d="M258 130 h38 M264 138 h30 M254 146 h26" stroke="#fff4c2" stroke-width="2.400" stroke-linecap="round" opacity=".6"/>' : '<path d="M14 134 h26 M282 136 h28 M30 146 h16" stroke="#e6f2f9" stroke-width="2" stroke-linecap="round" opacity=".7"/>') + BARCO(dentro, vela, true) +
    '<path d="M0 176 Q80 171 160 176 T320 176 V200 H0Z" fill="' + (n ? '#24476b' : '#4f86ae') + '"/><path d="M0 176 Q80 171 160 176 T320 176" stroke="#dff1fa" stroke-width="2" fill="none" opacity=".7"/><path d="M20 187 h44 M120 192 h60 M230 185 h50" stroke="#dff1fa" stroke-width="2.200" stroke-linecap="round" opacity=".6"/>'; };

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CALMO('dusk', g(82, 148, DISC(0, 1.12, 'segura')) + g(120, 148, DISC(1, 1.1, 'baixo')) + g(196, 148, JESUS(1.26, 'aponta')) + g(238, 148, DISC(2, 1.08, 'baixo', true)), 'aberta') + '<g opacity=".9">' + D.barco(302, 132, .32) + D.barco(14, 130, .28) + '</g>',
        titulo: T('Jesus acalma a tempestade'), quem: T('Jesus'), fala: T('Jesus passou o dia ensinando à beira do mar da Galileia. Ao entardecer, disse aos discípulos: "Vamos para o outro lado." Eles foram no barco, e outros barcos os acompanharam.'), ref: 'Marcos 4:35-36', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* tirar a água do barco */
      const NP = [4, 5, 7][nv], PASSO = 192 / (NP - 1);
      const POCAS = [...Array(NP)].map((_, i) => [62 + i * PASSO, i % 2 ? 139 : 131]);
      await Painel.tocar(el, { sub: T('No meio do mar'), ref: 'Marcos 4:37', titulo: T('O barco está se enchendo!'), total: POCAS.length,
        texto: T('Veio um vento muito forte, e as ondas batiam no barco, que já se enchia de água. Toque nas poças para ajudar os discípulos a tirar a água.'),
        fim: { titulo: T('A água não para de entrar'), texto: T('Vários discípulos eram pescadores e conheciam aquele mar, mas a tempestade era mais forte do que eles. Onde estava Jesus?') },
        desenho: (n, feitos) => {
          const poca = ([x, y]) => '<ellipse cx="' + x + '" cy="' + y + '" rx="14" ry="5" fill="#6fb2d6" stroke="#dff1fa" stroke-width="2"/><path d="M' + (x - 8) + ' ' + y + ' q4 -3 8 0 t8 0" stroke="#fff" stroke-width="1.6" fill="none"/>';
          const fim = n >= POCAS.length;
          const gente = g(58, 126, DISC(0, 1.06, 'segura')) + g(112, 124, DISC(1, 1.04, n % 2 ? 'cima' : 'segura')) + g(188, 124, DISC(3, 1.06, n % 2 ? 'segura' : 'cima', true)) + g(246, 124, DISC(2, 1.04, 'abertos', true));
          return { fundo: TEMPORAL(gente, 'recolhida') + (fim ? POCAS.map(poca).join('') : ''),
            alvos: POCAS.map((p, i) => ({ i, nome: T('Poça {n}', { n: i + 1 }), area: [p[0] - Math.min(23, PASSO / 2), 119, Math.min(46, PASSO), 34], svg: poca(p) })).filter((a) => !feitos.includes(a.i)) };
        } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: TEMPORAL(DORME + g(84, 146, DISC(0, 1.1, 'cima')) + g(128, 146, DISC(1, 1.08, 'abertos')) + g(184, 146, DISC(2, 1.06, 'aponta')), 'recolhida'),
        sub: T('Jesus dormia na popa'), pergunta: T('Jesus estava dormindo na parte de trás do barco, com a cabeça num travesseiro. O que os discípulos disseram quando o acordaram?'),
        opcoes: [T('Mestre, o senhor não se importa que morramos?'), T('Mestre, ensine-nos a pescar'), T('Mestre, já chegamos ao outro lado')], certa: 0, ref: 'Marcos 4:38',
        explica: T('Jesus dormia em paz. Os discípulos tiveram medo e correram para a pessoa certa: Jesus.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: TEMPORAL(g(206, 146, JESUS(1.26, 'abertos')) + g(72, 146, DISC(0, 1.06, 'ora')) + g(112, 146, DISC(1, 1.06, 'baixo')) + g(254, 142, DISC(2, 1, 'baixo', true)), 'recolhida'),
        sub: T('A ordem de Jesus'), titulo: T('Monte o que aconteceu'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Jesus se levantou'), T('e disse ao mar:'), T('"Silêncio! Fique quieto!"')] : [T('Jesus se levantou,'), T('repreendeu o vento'), T('e disse ao mar:'), T('"Silêncio! Fique quieto!"')] });
      if (!c.vivo()) return;
      c.som('brilho');
      const PAZ = CALMO('night', g(206, 146, JESUS(1.26, 'baixo')) + g(72, 146, DISC(0, 1.06, 'abertos')) + g(112, 146, DISC(1, 1.06, 'cima')) + g(254, 142, DISC(2, 1, 'ora', true)), 'recolhida');
      await Painel.conversa(el, { arte: PAZ, titulo: T('Uma grande calmaria'),
        fala: T('O vento parou, e o mar ficou completamente calmo. Bastou uma palavra de Jesus.'), ref: 'Marcos 4:39', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PAZ, sub: T('A pergunta de Jesus'), pergunta: T('Depois que tudo ficou calmo, o que Jesus perguntou aos discípulos?'),
        opcoes: [T('Por que vocês estão com tanto medo? Ainda não têm fé?'), T('Por que vocês me acordaram?'), T('Quem quer voltar para casa?')], certa: 0, ref: 'Marcos 4:40',
        explica: T('Jesus estava no barco com eles o tempo todo. Ter fé é confiar nele mesmo quando o vento ainda está forte.') });
      if (!c.vivo()) return;
      const pares = [
        [T('Quando eu tiver medo'), T('Eu confio em Deus.'), T('"Quando eu ficar com medo, confiarei em ti."'), 'Salmos 56:3'],
        [T('Quando eu me sentir sozinho'), T('Jesus está comigo todos os dias.'), T('Jesus prometeu: "Estou com vocês todos os dias, até o fim dos tempos."'), 'Mateus 28:20'],
        [T('Quando eu estiver preocupado'), T('Eu entrego a preocupação a Deus.'), T('Podemos entregar a Deus toda a ansiedade, porque ele cuida de nós.'), '1 Pedro 5:7'],
        [T('Quando eu precisar de paz'), T('Jesus me dá a sua paz.'), T('Jesus disse: "Deixo com vocês a paz; a minha paz lhes dou."'), 'João 14:27'],
        [T('Quando eu me sentir fraco'), T('Deus me dá força.'), T('Deus dá força ao cansado e renova quem espera nele.'), 'Isaías 40:29-31']];
      erros += await Painel.ligar(el, { arte: CALMO('night', g(206, 146, JESUS(1.26, 'abertos')), 'recolhida'),
        sub: T('Nas tempestades da vida'), titulo: T('Ligue cada momento a uma promessa'), texto: T('Todos passam por momentos difíceis. Encontre o que a Bíblia diz para cada um.'), pares: pares.slice(0, [3, 4, 5][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('pedro'); Progresso.lugar('Mar da Galileia'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CALMO('dawn', g(196, 146, JESUS(1.26, 'abertos')) + g(78, 146, DISC(0, 1.08, 'cima')) + g(118, 146, DISC(1, 1.08, 'cima')) + g(246, 144, DISC(2, 1.04, 'cima', true)), 'aberta'),
        titulo: T('Jesus está no barco'), texto: T('Até o vento e o mar obedecem a Jesus, porque ele é o Filho de Deus. Quando vier o medo, fale com ele: ele ouve e está perto.'),
        verso: T('Quem é este, que até o vento e o mar lhe obedecem?'), ref: 'Marcos 4:41', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
