/* Jesus acalma a tempestade (Marcos 4:35-41; Mateus 8:23-27; Lucas 8:22-25). Aventura em etapas:
   1. Ao entardecer: "Vamos para o outro lado" (4:35-36). 2. O vento forte e as ondas enchendo o barco (4:37): tirar a água (Painel.tocar).
   3. Jesus dorme na popa, com a cabeça num travesseiro; os discípulos o acordam (4:38). 4. "Silêncio! Fique quieto!" (4:39), com Painel.montar.
   5. "Por que vocês estão com tanto medo?" (4:40). 6. Ligar cada momento a uma promessa de Deus.
   Época: o barco segue o tipo do "barco da Galileia" do século 1, achado em 1986: madeira, cerca de 8 metros, um mastro, remos e popa coberta. */
Jogos.registrar('acalma-mar', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const JESUS = (s, a, f) => D.J(0, 0, { a: a || 'baixo', s: s || .8, f });
  /* Jesus dormindo, deitado na popa com a cabeça no travesseiro */
  const DORME = '<ellipse cx="254" cy="128" rx="14" ry="7" fill="#c9774a" ' + K + ' stroke-width="1.8"/><g transform="translate(206 132) rotate(84)">' + D.P(0, 0, { c: '#fbfbf5', b: '#d23f2f', d: true, h: 0, k: 1, o: 1, s: .9 }) + '</g>';
  const DISC = (i, s, a, f) => D.P(0, 0, { c: ['#8a6a4a', '#5a7a5a', '#6a6a9a', '#a87a4a'][i % 4], b: '#c9a46a', k: i % 3, h: i % 4, d: i !== 2, a: a || 'baixo', s: s || .8, f });
  const REMO = (x, y, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><path d="M0 -30 V28" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M0 -30 V28" stroke="#b98a52" stroke-width="3" stroke-linecap="round"/><path d="M-5 24 h10 l2 20 q-7 6 -14 0z" fill="#b98a52" ' + K + ' stroke-width="1.8"/></g>';
  /* barco visto de perto: o fundo, quem está dentro e a borda da frente. vela: 'aberta' ou 'recolhida' */
  const BARCO = (dentro, vela) => '<path d="M150 146 V18" stroke="#22303c" stroke-width="8"/><path d="M150 146 V18" stroke="#8a5a33" stroke-width="4"/><path d="M92 30 H208" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M92 30 H208" stroke="#a66a3a" stroke-width="3" stroke-linecap="round"/>' +
    (vela === 'aberta' ? '<path d="M98 32 H202 Q214 62 200 92 Q150 104 100 92 Q88 62 98 32Z" fill="#f4e8cf" ' + K + '/><path d="M124 33 Q118 64 124 96 M176 33 Q184 64 176 96" stroke="#c9b48a" stroke-width="1.8" fill="none"/>' :
      '<path d="M96 32 Q150 46 204 32 Q200 42 150 46 Q100 42 96 32Z" fill="#f4e8cf" ' + K + ' stroke-width="1.8"/>') +
    '<path d="M26 104 Q40 122 70 122 H232 Q272 120 296 96 L286 150 H48Z" fill="#7a4a28" ' + K + '/><path d="M48 142 H284" stroke="#5a3418" stroke-width="2"/>' + dentro +
    '<path d="M26 104 Q34 146 62 146 H262 Q288 142 296 96 Q302 150 268 182 H66 Q30 164 26 104Z" fill="#a66a3a" ' + K + '/><path d="M42 154 Q60 160 80 160 H250 Q274 158 288 142 M54 170 H274" fill="none" stroke="#7a4a24" stroke-width="2"/>';
  const ONDAS = (y, cor, claro, alt) => { let w = 'M-10 ' + y; for (let i = 0; i < 6; i++) w += ' q14 -' + alt + ' 30 -' + (alt * .4) + ' q14 ' + (alt * .7) + ' 30 ' + (alt * .4); return '<path d="' + w + ' V204 H-10Z" fill="' + cor + '" stroke="' + claro + '" stroke-width="3"/>'; };
  const CHUVA = '<g stroke="#cfe4f5" stroke-width="1.5" stroke-linecap="round" opacity=".55">' + [...Array(44)].map((_, i) => '<path d="M' + ((i * 73) % 334) + ' ' + ((i * 47) % 150) + ' l-8 15"/>').join('') + '</g>';
  const TEMPORAL = (dentro, vela) => D.ceu('storm') + D.nuvemEscura(16, 30, 1.1) + D.nuvemEscura(226, 26, 1.2) + ONDAS(122, '#3a6484', '#8fb4c9', 22) + BARCO(dentro, vela) + ONDAS(176, '#2c5270', '#a9cbdc', 20) + CHUVA;
  const CALMO = (ceu, dentro, vela) => D.ceu(ceu) + (ceu === 'night' ? D.estrelas(34, 11, 90) + D.lua(272, 30) : '') + '<path d="M0 122 C50 96 100 104 150 112 S270 92 320 108 V134 H0Z" fill="' + (ceu === 'night' ? '#2a3a5a' : '#a58a8a') + '"/><rect y="126" width="320" height="74" fill="' + (ceu === 'night' ? '#2a527a' : '#5a8ab0') + '"/>' + BARCO(dentro, vela) +
    '<path d="M0 172 Q80 167 160 172 T320 172 V200 H0Z" fill="' + (ceu === 'night' ? '#24476b' : '#4a7aa0') + '"/><path d="M20 184 h44 M120 190 h60 M230 182 h50" stroke="#cfe8f6" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CALMO('dusk', g(82, 148, DISC(0, .86, 'segura')) + g(120, 148, DISC(1, .84, 'baixo')) + g(196, 148, JESUS(.92, 'aponta')) + g(238, 148, DISC(2, .82, 'baixo', true)), 'aberta') + '<g opacity=".85">' + D.barco(296, 136, .3) + D.barco(20, 134, .26) + '</g>',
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
          const gente = g(58, 126, DISC(0, .8, 'segura')) + g(112, 124, DISC(1, .78, n % 2 ? 'cima' : 'segura')) + g(188, 124, DISC(3, .8, n % 2 ? 'segura' : 'cima', true)) + g(246, 124, DISC(2, .78, 'abertos', true));
          return { fundo: TEMPORAL(gente, 'recolhida') + (fim ? POCAS.map(poca).join('') : ''),
            alvos: POCAS.map((p, i) => ({ i, nome: T('Poça {n}', { n: i + 1 }), area: [p[0] - Math.min(23, PASSO / 2), 119, Math.min(46, PASSO), 34], svg: poca(p) })).filter((a) => !feitos.includes(a.i)) };
        } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: TEMPORAL(DORME + g(84, 146, DISC(0, .84, 'cima')) + g(128, 146, DISC(1, .82, 'abertos')) + g(184, 146, DISC(2, .8, 'aponta')), 'recolhida'),
        sub: T('Jesus dormia na popa'), pergunta: T('Jesus estava dormindo na parte de trás do barco, com a cabeça num travesseiro. O que os discípulos disseram quando o acordaram?'),
        opcoes: [T('Mestre, o senhor não se importa que morramos?'), T('Mestre, ensine-nos a pescar'), T('Mestre, já chegamos ao outro lado')], certa: 0, ref: 'Marcos 4:38',
        explica: T('Jesus dormia em paz. Os discípulos tiveram medo e correram para a pessoa certa: Jesus.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: TEMPORAL(g(206, 146, JESUS(1, 'abertos')) + g(72, 146, DISC(0, .8, 'ora')) + g(112, 146, DISC(1, .8, 'baixo')) + g(254, 142, DISC(2, .74, 'baixo', true)), 'recolhida'),
        sub: T('A ordem de Jesus'), titulo: T('Monte o que aconteceu'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Jesus se levantou'), T('e disse ao mar:'), T('"Silêncio! Fique quieto!"')] : [T('Jesus se levantou,'), T('repreendeu o vento'), T('e disse ao mar:'), T('"Silêncio! Fique quieto!"')] });
      if (!c.vivo()) return;
      c.som('brilho');
      const PAZ = CALMO('night', g(206, 146, JESUS(1, 'baixo')) + g(72, 146, DISC(0, .8, 'abertos')) + g(112, 146, DISC(1, .8, 'cima')) + g(254, 142, DISC(2, .74, 'ora', true)), 'recolhida');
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
      erros += await Painel.ligar(el, { arte: CALMO('night', g(206, 146, JESUS(1, 'abertos')), 'recolhida'),
        sub: T('Nas tempestades da vida'), titulo: T('Ligue cada momento a uma promessa'), texto: T('Todos passam por momentos difíceis. Encontre o que a Bíblia diz para cada um.'), pares: pares.slice(0, [3, 4, 5][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('pedro'); Progresso.lugar('Mar da Galileia'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CALMO('dawn', g(196, 146, JESUS(1, 'abertos')) + g(78, 146, DISC(0, .82, 'cima')) + g(118, 146, DISC(1, .82, 'cima')) + g(246, 144, DISC(2, .78, 'cima', true)), 'aberta'),
        titulo: T('Jesus está no barco'), texto: T('Até o vento e o mar obedecem a Jesus, porque ele é o Filho de Deus. Quando vier o medo, fale com ele: ele ouve e está perto.'),
        verso: T('Quem é este, que até o vento e o mar lhe obedecem?'), ref: 'Marcos 4:41', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
