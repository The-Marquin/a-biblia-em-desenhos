/* Jesus anda sobre as águas (Mateus 14:22-33; Marcos 6:45-52; João 6:15-21). Aventura em etapas:
   1. Jesus sobe ao monte para orar (Mt 14:22-23). 2. Remar contra o vento (Mt 14:24; Mc 6:48), com Painel.tocar.
   3. Alguém vem pelo mar (Mt 14:25-26). 4. "Coragem! Sou eu" (14:27), com Painel.montar. 5. "Vem" (14:28-29).
   6. Os passos de Pedro (14:29-30), com Painel.tocar. 7. "Senhor, salva-me!" (14:30-31). 8. "Tu és o Filho de Deus" (14:32-33).
   9. Ligar o que aconteceu ao que aprendemos.
   Época: o barco segue o tipo do "barco da Galileia" do século 1. A quarta vigília vai das três às seis da manhã, mais ou menos. */
Jogos.registrar('sobre-aguas', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const LUZ = (x, y, r, cor, op) => { const id = 'sa-' + Math.round(x) + '-' + Math.round(y) + '-' + Math.round(r); return '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + cor + '" stop-opacity="' + op + '"/><stop offset=".55" stop-color="' + cor + '" stop-opacity="' + op * .45 + '"/><stop offset="1" stop-color="' + cor + '" stop-opacity="0"/></radialGradient><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + id + ')"/>'; };
  const DISC = (i, s, a, f) => D.P(0, 0, { c: ['#5a7a5a', '#6a6a9a', '#a87a4a', '#7a5a7a'][i % 4], b: '#c9a46a', k: i % 3, h: i % 4, d: i !== 2, a: a || 'baixo', s: s || .8, f });
  const PEDRO = (s, a, f) => D.P(0, 0, { c: '#4f7a9a', b: '#c9a46a', k: 1, h: 2, d: true, a: a || 'baixo', s, f });
  const BARCO = (dentro) => '<path d="M150 146 V18" stroke="#22303c" stroke-width="8"/><path d="M150 146 V18" stroke="#8a5a33" stroke-width="4"/><path d="M92 30 H208" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M92 30 H208" stroke="#a66a3a" stroke-width="3" stroke-linecap="round"/><path d="M96 32 Q150 46 204 32 Q200 42 150 46 Q100 42 96 32Z" fill="#f4e8cf" ' + K + ' stroke-width="1.8"/>' +
    '<path d="M26 104 Q40 122 70 122 H232 Q272 120 296 96 L286 150 H48Z" fill="#7a4a28" ' + K + '/>' + dentro +
    '<path d="M26 104 Q34 146 62 146 H262 Q288 142 296 96 Q302 150 268 182 H66 Q30 164 26 104Z" fill="#a66a3a" ' + K + '/><path d="M42 154 Q60 160 80 160 H250 Q274 158 288 142 M54 170 H274" fill="none" stroke="#7a4a24" stroke-width="2"/>';
  const ONDA = (y, cor, claro, alt) => { let w = 'M-10 ' + y; for (let i = 0; i < 6; i++) w += ' q14 -' + alt + ' 30 -' + (alt * .4) + ' q14 ' + (alt * .7) + ' 30 ' + (alt * .4); return '<path d="' + w + ' V204 H-10Z" fill="' + cor + '" stroke="' + claro + '" stroke-width="2.4"/>'; };
  const VENTO = '<g class="an-nuvem"><path d="M18 54 h52 q12 0 12 -9 q0 -7 -8 -7 M120 74 h64 q13 0 13 -9 q0 -8 -9 -8 M222 34 h46 q11 0 11 -8 q0 -7 -8 -7 M30 92 h34" fill="none" stroke="#dbe7f2" stroke-width="2.4" stroke-linecap="round" opacity=".6"/></g>';
  const CEU = (manha) => D.ceu(manha ? 'dawn' : 'night') + (manha ? '' : D.estrelas(26, 9, 76) + D.lua(288, 30)) + '<path d="M0 112 C44 88 92 96 140 104 S262 84 320 100 V126 H0Z" fill="' + (manha ? '#8d86a6' : '#1f2d4a') + '"/>';
  /* mar aberto à noite, com o barco a uma certa distância (à direita) e as ondas da frente */
  const NOITE = (dentro, vento) => CEU() + (vento ? D.nuvemEscura(110, 26, 1) + VENTO : '') + ONDA(118, '#2a4f78', '#7fa6c4', vento ? 12 : 5) + g(134, 42, '<g transform="scale(.6)">' + BARCO(dentro) + '</g>') + ONDA(148, '#214468', '#8fb4d0', vento ? 11 : 4);
  const TURMA = (a, b, d) => g(76, 148, DISC(0, .95, a)) + g(118, 148, DISC(1, .92, b)) + g(192, 148, DISC(2, .92, d, true)) + g(238, 146, DISC(3, .9, a, true));
  /* círculos na água, debaixo dos pés */
  const PEGADA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><ellipse rx="27" ry="6.5" fill="#3d6d98" stroke="#cfe6f6" stroke-width="2"/><ellipse rx="15" ry="3.4" fill="none" stroke="#cfe6f6" stroke-width="1.6"/></g>';
  const JESUS = (x, y, s, a, f) => LUZ(x, y - 34 * s, 62 * s, '#fff3c4', .75) + PEGADA(x, y, s) + D.J(x, y, { s, a, f });
  /* alguém com água até o peito: corta o desenho na linha da água */
  const FUNDO = (id, x, y, linha, s, svg) => '<clipPath id="' + id + '"><rect x="0" y="0" width="320" height="' + linha + '"/></clipPath><g clip-path="url(#' + id + ')">' + g(x, y, svg) + '</g><ellipse cx="' + x + '" cy="' + linha + '" rx="' + 25 * s + '" ry="' + 5.5 * s + '" fill="#2a5580" stroke="#dff0fb" stroke-width="2.2"/><path d="M' + (x - 21 * s) + ' ' + (linha - 4) + ' q-5 -9 -12 -8 M' + (x + 21 * s) + ' ' + (linha - 4) + ' q5 -9 12 -8" stroke="#dff0fb" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  const REMO = (x, y, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><path d="M0 -30 V28" stroke="#22303c" stroke-width="6.4" stroke-linecap="round"/><path d="M0 -30 V28" stroke="#d3a468" stroke-width="3.4" stroke-linecap="round"/><path d="M-5 24 h10 l2 18 q-7 6 -14 0z" fill="#d3a468" ' + K + ' stroke-width="1.8"/></g>';
  /* a margem ao entardecer: Jesus no monte, o barco lá embaixo */
  const MONTE = D.ceu('dusk') + D.nuvem(206, 26, .8) + '<path d="M120 104 Q190 84 250 96 T330 92 V120 H120Z" fill="#8d86a6"/><rect x="100" y="112" width="220" height="90" fill="#5480a6"/><path d="M190 136 h34 M250 158 h44 M206 178 h48 M280 124 h26" stroke="#bcd8ea" stroke-width="2" stroke-linecap="round"/>' + D.barco(262, 142, .62) +
    '<path d="M-6 206 V84 Q40 62 88 76 Q150 96 178 142 Q196 176 226 206Z" fill="#7f9a5c" ' + K + '/><path d="M20 128 q4 -8 8 0 M104 168 q4 -8 8 0 M134 138 q4 -8 8 0 M46 176 q4 -8 8 0" stroke="#5f7a40" stroke-width="2" fill="none"/>' + D.arbusto(20, 100, .8, '#66874a') + D.pedra(150, 184, 11, '#a39a8a');

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: MONTE + g(76, 146, D.J(0, 0, { s: 1.35, a: 'ora' })),
        titulo: T('Um tempo a sós com o Pai'), fala: T('Jesus tinha acabado de alimentar uma multidão. Então mandou os discípulos irem de barco para o outro lado do mar, despediu o povo e subiu sozinho ao monte para orar. Anoiteceu, e ele continuava lá.'), ref: 'Mateus 14:22-23', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const NR = [4, 5, 6][nv], PASSO = 190 / (NR - 1);
      await Painel.tocar(el, { sub: T('No meio do mar'), ref: 'Marcos 6:47-48', titulo: T('Reme contra o vento!'), total: NR,
        texto: T('O vento soprava contra o barco, e as ondas eram fortes. Toque em cada remo para ajudar os discípulos.'),
        fim: { titulo: T('Que noite cansativa!'), texto: T('Eles remaram muitas horas, e o barco quase não avançava. Mas Jesus, lá da terra, viu que eles estavam cansados.') },
        desenho: (n, feitos) => {
          const X = (i) => 66 + i * PASSO;
          return { fundo: CEU() + D.nuvemEscura(20, 28, 1.05) + D.nuvemEscura(226, 40, .9) + VENTO + ONDA(124, '#2a4f78', '#7fa6c4', 16) + BARCO(g(70, 146, PEDRO(.86, 'segura')) + g(112, 146, DISC(0, .84, 'segura')) + g(188, 146, DISC(1, .84, 'segura', true)) + g(236, 146, DISC(3, .82, 'segura', true))) + ONDA(178, '#214468', '#8fb4d0', 14) + feitos.map((i) => REMO(X(i), 156, -24) + '<path d="M' + (X(i) + 6) + ' 190 q-4 -10 -10 -10 M' + (X(i) + 22) + ' 188 q6 -8 12 -7" stroke="#e6f4fc" stroke-width="2.4" fill="none" stroke-linecap="round"/>').join(''),
            alvos: [...Array(NR)].map((_, i) => ({ i, nome: T('Remo {n}', { n: i + 1 }), area: [X(i) - PASSO / 2, 122, PASSO, 76], svg: REMO(X(i), 152, 18) + D.an('an-pulsa', '<circle cx="' + (X(i) + 8) + '" cy="128" r="7" fill="#ffc83a" ' + K + ' stroke-width="2"/>') })).filter((a) => !feitos.includes(a.i)) };
        } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: NOITE(TURMA('abertos', 'cima', 'aponta'), true) + JESUS(62, 172, 1.05, 'baixo'),
        sub: T('De madrugada'), pergunta: T('Ainda estava escuro quando os discípulos viram alguém andando sobre o mar. O que eles pensaram?'),
        opcoes: [T('Que era um fantasma, e gritaram de medo'), T('Que era outro pescador nadando'), T('Que já tinham chegado à praia')], certa: 0, ref: 'Mateus 14:25-26',
        explica: T('Eles se enganaram por causa do medo. Não era um fantasma: era Jesus, que vinha até eles.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: NOITE(TURMA('baixo', 'ora', 'baixo'), true) + JESUS(72, 178, 1.5, 'abertos'),
        sub: T('A voz de Jesus'), titulo: T('Monte o que Jesus disse'), texto: T('Jesus falou com eles na mesma hora. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Coragem!'), T('Sou eu.'), T('Não tenham medo.')] : [T('Jesus logo lhes disse:'), T('Coragem!'), T('Sou eu.'), T('Não tenham medo.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: NOITE(g(66, 146, PEDRO(1.05, 'cima')) + g(118, 148, DISC(0, .92, 'baixo')) + g(192, 148, DISC(2, .92, 'baixo', true)) + g(238, 146, DISC(3, .9, 'baixo', true)), true) + JESUS(66, 178, 1.45, 'abertos'),
        sub: T('O pedido de Pedro'), pergunta: T('Pedro disse: "Senhor, se é o senhor mesmo, mande-me ir até aí sobre as águas." O que Jesus respondeu?'),
        opcoes: [T('Venha!'), T('Fique no barco!'), T('Espere o vento parar!')], certa: 0, ref: 'Mateus 14:28-29',
        explica: T('Pedro só saiu do barco porque Jesus o chamou. Foi um milagre, e só Jesus pode fazer isso: na água de verdade, entre sempre com um adulto por perto.') });
      if (!c.vivo()) return;
      const NP = [3, 4, 5][nv], PX = (n) => 206 - n * (92 / NP);
      await Painel.tocar(el, { sub: T('Sobre as águas'), ref: 'Mateus 14:29-30', titulo: T('Ajude Pedro a ir até Jesus'), total: NP,
        texto: T('Pedro desceu do barco e andou sobre a água! Toque no círculo dourado para ele dar mais um passo, olhando para Jesus.'),
        fim: { titulo: T('Pedro reparou no vento'), texto: T('Quando sentiu a força do vento, Pedro ficou com medo e começou a afundar. E agora?') },
        desenho: (n) => ({
          fundo: NOITE(g(118, 148, DISC(0, .92, 'aponta', true)) + g(192, 148, DISC(1, .92, 'baixo', true)) + g(238, 146, DISC(3, .9, 'baixo', true)), true) + JESUS(56, 180, 1.4, 'abertos') +
            (n >= NP ? FUNDO('sa-corta-1', 118, 212, 182, 1, PEDRO(1.2, 'cima', true)) : PEGADA(PX(n), 180, .95) + g(PX(n), 180, PEDRO(1.2, 'abertos', true))),
          alvos: n >= NP ? [] : [{ i: n, nome: T('Passo {n}', { n: n + 1 }), area: [PX(n) - 40, 126, 64, 70], svg: D.an('an-pulsa', '<ellipse cx="' + (PX(n) - 26) + '" cy="184" rx="13" ry="6" fill="#ffc83a" ' + K + ' stroke-width="2"/>') }] }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: NOITE(g(118, 148, DISC(0, .92, 'cima')) + g(192, 148, DISC(1, .92, 'ora', true)) + g(238, 146, DISC(3, .9, 'baixo', true)), true) + JESUS(72, 172, 1.55, 'abertos') + FUNDO('sa-corta-2', 128, 194, 174, 1.1, PEDRO(1.32, 'cima')),
        sub: T('Uma oração bem curta'), pergunta: T('Pedro estava afundando. O que ele gritou?'),
        opcoes: [T('Senhor, salva-me!'), T('Vou voltar nadando!'), T('A culpa é do vento!')], certa: 0, ref: 'Mateus 14:30-31',
        explica: T('Jesus estendeu a mão na mesma hora e segurou Pedro. Depois perguntou: "Por que você duvidou?" Você também pode chamar Jesus com poucas palavras.') });
      if (!c.vivo()) return;
      const CALMA = CEU(true) + '<rect y="120" width="320" height="82" fill="#6f9cc0"/><path d="M20 134 h34 M268 136 h34" stroke="#dcecf6" stroke-width="2" stroke-linecap="round"/>' + g(32, 8, '<g transform="scale(.82)">' + BARCO(g(206, 146, D.J(0, 0, { s: 1.08, a: 'abertos' })) + g(66, 146, PEDRO(.92, 'ora')) + g(110, 146, DISC(0, .88, 'ora')) + g(256, 142, DISC(2, .84, 'ora', true))) + '</g>') + '<path d="M0 154 Q80 149 160 154 T320 154 V200 H0Z" fill="#5887ae"/><path d="M26 168 h44 M126 176 h60 M236 166 h50 M70 188 h40 M214 188 h46" stroke="#dcecf6" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>';
      erros += await Painel.escolha(el, { arte: CALMA, sub: T('O vento parou'), pergunta: T('Jesus e Pedro subiram no barco, e o vento parou. O que os discípulos fizeram?'),
        opcoes: [T('Adoraram Jesus e disseram: "De verdade, tu és o Filho de Deus"'), T('Pediram para Pedro andar de novo'), T('Voltaram para buscar a multidão')], certa: 0, ref: 'Mateus 14:32-33',
        explica: T('Naquela noite eles entenderam melhor quem Jesus é. Ele manda no vento e no mar, porque é o Filho de Deus.') });
      if (!c.vivo()) return;
      const pares = [
        [T('Jesus subiu ao monte sozinho'), T('Separar um tempo para orar'), T('Até Jesus, com tanta coisa para fazer, parava para falar com o Pai.'), 'Mateus 14:23'],
        [T('Jesus viu os discípulos cansados'), T('Ele sabe o que eu estou passando'), T('Era noite, e o barco estava longe da terra. Mesmo assim Jesus os viu.'), 'Marcos 6:48'],
        [T('Pedro gritou por socorro'), T('Posso pedir ajuda a Jesus'), T('Pedro não escondeu o medo. Ele pediu ajuda, e Jesus o segurou.'), 'Mateus 14:30-31'],
        [T('Pedro reparou no vento'), T('Confiar em Jesus, e não no medo'), T('O vento já soprava antes. O que mudou foi para onde Pedro olhou.'), 'Mateus 14:30'],
        [T('Os discípulos adoraram Jesus'), T('Agradecer e louvar a Deus'), T('Depois do susto veio o louvor. Lembre-se de agradecer também!'), 'Mateus 14:33']];
      erros += await Painel.ligar(el, { arte: MONTE + g(76, 146, D.J(0, 0, { s: 1.35, a: 'ora' })), sub: T('O que aprendemos'), titulo: T('Ligue cada momento à lição'), pares: pares.slice(0, [3, 4, 5][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('jesus'); Progresso.personagem('pedro'); Progresso.lugar('Mar da Galileia'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CALMA,
        titulo: T('Uma mão que não solta'), texto: T('Os discípulos chegaram ao outro lado com uma certeza: Jesus vem ao nosso encontro, mesmo na noite mais difícil. Quando ficar com medo, chame por ele!'),
        verso: T('Tende bom ânimo! Sou eu, não tenhais medo.'), ref: 'Mateus 14:27', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
