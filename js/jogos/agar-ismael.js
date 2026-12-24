/* Agar e Ismael, o Deus que me vê (Gênesis 16 e 21). Aventura em etapas:
   1. A fuga (16:1-6). 2. O caminho até a fonte (16:7), com Painel.tocar. 3. O anjo chama Agar pelo nome (16:7-8).
   4. A promessa (16:10-11), com Painel.montar. 5. O Deus que me vê (16:13-16). 6. A partida (21:8-14).
   7. A água acabou (21:15-17). 8. O poço (21:18-19), com Painel.tocar. 9. Ismael cresce (21:20-21).
   10. Para pensar (Salmos 34:18). 11. Nomes que contam a história, com Painel.ligar.
   Época: por volta de 2080 a.C., no Neguebe, ao sul de Canaã, no caminho de Sur, que ia para o Egito. Nas duas idas ao deserto
   os poços são só um anel de pedras. A água ia num odre de couro. Ismael já era um rapaz na segunda história. */
Jogos.registrar('agar-ismael', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const O_AGAR = { c: '#b5533c', b: '#e3b23c', m: 1, v: '#f1ead6', k: 2, h: 0 };
  const AGAR = (s, a, f, mais) => R.veste(D.P(0, 0, Object.assign({}, O_AGAR, { a: a || 'baixo', s, f })), R.barra('#7a2f24', '#f2cf5b') + (mais || ''));
  const ISMAEL = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#6b8a5a', b: '#5a3a1c', k: 2, h: 0, a: a || 'baixo', s, f }), R.barra('#3f5a34', '#e6d3a4') + (mais || ''));
  const ABRAAO = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#8a6a4a', b: '#5a3a24', k: 1, h: 3, d: true, u: '#e8dcc0', a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#5a3a24', '#e8dcc0') + (mais || ''));
  const SARA = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#7f6bb0', m: 1, v: '#e9d8b4', k: 1, h: 3, a: a || 'baixo', s, f }), R.barra('#4f3f86', '#e9d8b4') + (mais || ''));
  const ANJO = (s, a, f) => D.P(0, 0, { c: '#fffaf0', b: '#f2cf5b', k: 1, h: 1, l: 1, w: 1, a: a || 'aponta', s, f });
  const ODRE = (x, y, s, r) => g(x, y, s, '<g transform="rotate(' + (r || 0) + ')"><path d="M-14 4 Q-22 -8 -10 -18 Q-2 -23 3 -29 L9 -25 Q6 -18 13 -10 Q18 4 8 8 Q-4 12 -14 4Z" fill="#8a5a32" ' + K + '/><path d="M2 -27 l7 4" stroke="#e6d3a4" stroke-width="3"/><path d="M-10 -4 q4 -8 12 -10" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/></g>');
  const PAO = '<ellipse cx="0" cy="-24" rx="9" ry="5" fill="#d9a560" ' + F + '/><path d="M-4 -26 q4 -2 8 0" stroke="#a8743c" stroke-width="1.200" fill="none"/>';
  /* giesta do deserto, o arbusto que dá sombra no Neguebe */
  const GIESTA = (x, y, s) => {
    let r = '';
    [[-26, -20], [-18, -34], [-8, -44], [4, -46], [14, -40], [22, -30], [28, -18]].forEach(([a, b], i) => { r += '<path d="M0 0 Q' + (a * .3).toFixed(1) + ' ' + (b * .6).toFixed(1) + ' ' + a + ' ' + b + '" stroke="#5e6b3a" stroke-width="2.400" fill="none"/><path d="M' + a + ' ' + b + ' q-9 2 -10 -6 q3 -9 11 -7 q10 0 9 8 q-2 6 -10 5Z" fill="' + (i % 2 ? '#8fa35a' : '#7a9150') + '" ' + F + '/>'; });
    return g(x, y, s, '<ellipse cx="4" cy="1" rx="36" ry="5" opacity=".16"/><g class="an-vento">' + r + '</g>');
  };
  const POCO = (x, y, s, agua) => {
    let p = '';
    for (let i = 0; i < 7; i++) p += '<path d="M' + (-27 + i * 7.8) + ' ' + (-1 + 5 * Math.sin((i + .5) / 7 * Math.PI)).toFixed(1) + ' v-9 q4 -3 7.600 0 v9 q-4 3 -7.600 0Z" fill="' + ['#cbbd9c', '#b8a884', '#d6caac'][i % 3] + '" ' + F + '/>';
    return g(x, y, s, '<ellipse cy="4" rx="34" ry="8" opacity=".16"/><ellipse cy="-9" rx="28" ry="9" fill="#b8a884" ' + K + '/><ellipse cy="-9" rx="20" ry="6" fill="' + (agua === false ? '#5a4630' : '#4a97cc') + '" ' + F + '/>' + (agua === false ? '' : '<g class="jg-onda"><path d="M-11 -9 q5 -2 10 0 M2 -7 q4 -2 8 0" stroke="#e2f3fc" stroke-width="1.500" fill="none"/></g>') + p);
  };
  const DESERTO = (ceu, sol) => D.ceu(ceu || 'day') + (sol === false ? '' : D.sol(272, 36, 16)) + E.montanhas(122, '#c9a07c') + '<path d="M0 124 Q70 100 150 118 T320 112 V200 H0Z" fill="#dcbd82" ' + K + '/><path d="M0 146 Q90 128 190 142 T320 138 V200 H0Z" fill="#e6cb92" ' + K + '/><path d="M24 164 q24 -6 48 0 M150 158 q26 -6 52 0 M232 178 q26 -5 52 0 M80 190 q24 -5 48 0" stroke="#c9a768" stroke-width="2" fill="none"/>' + D.pedra(300, 152, .5) + D.pedra(14, 158, .45);
  const ACAMPAMENTO = (ceu) => D.ceu(ceu || 'day') + D.morros(112, '#cdbf8a', '#b9ae76') + D.chao(138, '#d6bf86') + R.carvalho(292, 146, .95);
  const PEGADA = (x, y, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><ellipse cx="-4" rx="3" ry="5.400" fill="#a8804a"/><ellipse cx="4" cy="-8" rx="3" ry="5.400" fill="#a8804a"/></g>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: ACAMPAMENTO() + D.sol(40, 34, 14) + E.tenda(88, 156, 1.35) + E.tenda(196, 146, .85, '#7a5a42') + D.ovelha(246, 160, .7) + g(60, 190, 1, SARA(1.35, 'aponta', true)) + g(116, 194, 1, ABRAAO(1.4)) + g(214, 196, 1, AGAR(1.6, 'segura')),
        titulo: T('Agar e Ismael'), fala: T('Agar era egípcia e servia Sarai, a esposa de Abrão. Ela ia ter um bebê, filho de Abrão. As duas começaram a se desentender, e Sarai a tratou tão mal que Agar fugiu sozinha para o deserto.'), ref: 'Gênesis 16:1-6', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      /* o caminho: só o próximo rastro pode ser tocado */
      const CAM = [[30, 186], [78, 168], [120, 184], [164, 166], [204, 182], [236, 166]], NP = [3, 4, 5][nv];
      const PTS = CAM.slice(0, NP).concat([CAM[5]]);
      await Painel.tocar(el, { sub: T('Sozinha no deserto'), ref: 'Gênesis 16:7', titulo: T('Ajude Agar a chegar à água'), total: NP,
        texto: T('O sol estava forte e o caminho era longo. Toque nas pegadas para levar Agar até a fonte.'),
        fim: { titulo: T('Água fresca!'), texto: T('Agar parou junto à fonte que ficava no caminho de Sur, a estrada que ia para o Egito, a terra dela.') },
        desenho: (n) => ({
          fundo: DESERTO() + GIESTA(60, 146, .6) + GIESTA(180, 142, .5) + POCO(284, 176, 1.05) + PTS.slice(1, -1).map((p, i) => i + 1 > n ? PEGADA(p[0], p[1], 70) : '').join('') + g(PTS[n][0], PTS[n][1] + 6, 1, AGAR(1.05, 'baixo')),
          alvos: [PTS[n + 1] || PTS[NP]].map((p) => ({ i: n, nome: n + 1 >= NP ? T('A fonte') : T('Pegadas {n}', { n: n + 1 }), area: n + 1 >= NP ? [232, 136, 84, 58] : [p[0] - 24, p[1] - 26, 48, 48], svg: '<ellipse class="an-pulsa" cx="' + (n + 1 >= NP ? 284 : p[0]) + '" cy="' + (n + 1 >= NP ? 178 : p[1] - 3) + '" rx="' + (n + 1 >= NP ? 38 : 20) + '" ry="' + (n + 1 >= NP ? 16 : 13) + '" fill="#ffd54a" opacity=".55"/>' + (n + 1 >= NP ? POCO(284, 176, 1.05) : PEGADA(p[0], p[1], 70)) })) }) });
      if (!c.vivo()) return;
      const FONTE = (resto) => DESERTO('gold') + GIESTA(40, 150, .8) + POCO(160, 186, 1.2) + resto;
      erros += await Painel.escolha(el, { arte: FONTE(D.raios(244, 90, '#fff', .3) + g(246, 192, 1, ANJO(1.7, 'aponta', true)) + E.sentado(84, 192, 1.6, O_AGAR.c, AGAR(1, 'segura'))),
        sub: T('Alguém a encontrou'), pergunta: T('Agar achava que ninguém sabia onde ela estava. Mas o anjo do Senhor a encontrou. Como ele a chamou?'),
        opcoes: [T('Pelo nome: "Agar"'), T('"Ei, você aí!"'), T('Ele não disse nada')], certa: 0, ref: 'Gênesis 16:7-8',
        explica: T('Deus conhece cada pessoa pelo nome. O anjo perguntou: "De onde você vem, e para onde vai?", e escutou a resposta dela.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: FONTE(D.raios(244, 90, '#fff', .3) + g(246, 192, 1, ANJO(1.7, 'abertos', true)) + g(88, 194, 1, AGAR(1.6, 'ora'))),
        sub: T('Uma promessa'), titulo: T('Monte o que o anjo disse'), texto: T('Ele pediu que Agar voltasse para casa e deu a ela uma promessa. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Você vai ter um filho.'), T('O nome dele será Ismael,'), T('porque o Senhor ouviu você.')] : [T('Você vai ter um filho.'), T('O nome dele será Ismael,'), T('porque o Senhor ouviu'), T('a sua aflição.'), T('A sua família será tão grande que ninguém vai conseguir contar.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: FONTE(E.luz(214, .3) + g(222, 196, 1, AGAR(1.8, 'cima'))),
        titulo: T('O Deus que me vê'), quem: T('Agar'), fala: T('Tu és o Deus que me vê! Aqui eu vi aquele que cuida de mim. O poço ganhou esse nome: Poço do Deus vivo que me vê. Depois eu voltei para casa, e o meu filho nasceu. O nome dele é Ismael.'), ref: 'Gênesis 16:13-16', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: ACAMPAMENTO('dawn') + E.tenda(70, 152, 1.3) + g(40, 184, 1, SARA(1.15, 'segura', false, g(0, 2, .9, R.bebe()))) + g(108, 195, 1, ABRAAO(1.55, 'aponta')) + g(190, 195, 1, AGAR(1.55, 'segura', false, '<path d="M-7 -37 L11 -18" stroke="#22303c" stroke-width="4" stroke-linecap="round"/><path d="M-7 -37 L11 -18" stroke="#d9c08a" stroke-width="2" stroke-linecap="round"/>' + ODRE(13, -5, .5, 0) + PAO)) + g(262, 195, 1, ISMAEL(1.35)),
        titulo: T('Uma despedida difícil'), fala: T('Muitos anos depois, Sara teve Isaque. Na festa do pequeno, Ismael zombou dele, e Sara quis que Agar e o filho fossem embora. Abraão ficou muito triste, mas Deus prometeu cuidar do rapaz também. Bem cedo, Abraão deu a Agar pão e um odre de água.'), ref: 'Gênesis 21:8-14', botao: T('Seguir pelo deserto') });
      if (!c.vivo()) return;
      const SOMBRA = (menino) => GIESTA(72, 178, 1.5) + g(80, 196, 1, menino);
      erros += await Painel.escolha(el, { arte: DESERTO('gold') + SOMBRA(E.sentado(0, 0, 1.25, '#6b8a5a', ISMAEL(1, 'baixo'))) + E.sentado(236, 192, 1.55, O_AGAR.c, AGAR(1, 'ora'), true) + ODRE(178, 190, .8, 84),
        sub: T('A água acabou'), pergunta: T('Eles se perderam no deserto de Berseba, e o odre ficou vazio. Agar deixou o rapaz à sombra de um arbusto, sentou-se longe e chorou. O que Deus fez?'),
        opcoes: [T('Ouviu a voz do rapaz e falou com Agar'), T('Disse que era tarde demais'), T('Esqueceu os dois ali')], certa: 0, ref: 'Gênesis 21:15-17',
        explica: T('O anjo de Deus chamou do céu: "O que você tem, Agar? Não tenha medo, porque Deus ouviu a voz do rapaz."') });
      if (!c.vivo()) return;
      await Painel.tocar(el, { sub: T('Deus abriu os olhos dela'), ref: 'Gênesis 21:18-19', titulo: T('Leve água para Ismael'), total: 3,
        texto: T('Havia um poço bem perto! Toque no que está brilhando: o poço, o odre cheio e Ismael.'),
        fim: { titulo: T('Ele está salvo!'), texto: T('Agar encheu o odre e deu de beber ao filho. Deus cuidou dos dois quando eles não sabiam mais o que fazer.') },
        desenho: (n) => {
          const br = (x, y, rx, ry) => '<ellipse class="an-pulsa" cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="#ffd54a" opacity=".6"/>';
          const moco = E.sentado(80, 196, 1.25, '#6b8a5a', ISMAEL(1, 'baixo')), ax = [200, 200, 176, 134][n];
          return { fundo: DESERTO('gold') + E.luz(n < 1 ? 268 : 160, .22) + (n < 1 ? '' : POCO(268, 184, 1.15)) + GIESTA(72, 178, 1.5) + (n === 2 ? '' : n > 2 ? g(80, 196, 1, ISMAEL(1.3, 'segura', false, ODRE(4, -28, .5, 20))) : moco) + g(ax, 195, 1, AGAR(1.55, n === 0 ? 'cima' : n === 3 ? 'abertos' : 'segura', n > 0, n === 2 ? ODRE(2, -22, .6, 0) : '')),
            alvos: [[{ i: 0, nome: T('O poço'), area: [222, 146, 92, 52], svg: br(268, 180, 44, 20) + POCO(268, 184, 1.15) }], [{ i: 1, nome: T('O odre'), area: [212, 140, 46, 56], svg: br(234, 178, 22, 20) + ODRE(234, 186, 1, 0) }], [{ i: 2, nome: 'Ismael', area: [44, 116, 72, 82], svg: br(80, 174, 40, 28) + moco }], []][n] };
        } });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: DESERTO('dawn') + E.tenda(72, 160, 1.15) + g(118, 194, 1, AGAR(1.45, 'abertos')) + g(204, 195, 1, R.veste(D.P(0, 0, { c: '#6b8a5a', b: '#5a3a1c', k: 2, h: 0, d: true, a: 'aponta', s: 1.65 }), R.barra('#3f5a34', '#e6d3a4') + '<path d="M16 -66 Q36 -50 28 -28" stroke="#22303c" stroke-width="4.600" fill="none" stroke-linecap="round"/><path d="M16 -66 Q36 -50 28 -28" stroke="#a8703c" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M16 -66 L28 -28" stroke="#f4ecd8" stroke-width="1"/><circle cx="22" cy="-48" r="3.600" fill="#8f5a34" stroke="#22303c" stroke-width="1.600"/>')) + GIESTA(284, 170, .8),
        titulo: T('Deus estava com o rapaz'), fala: T('Ismael cresceu no deserto de Parã e se tornou um ótimo atirador de arco. Ele se casou, teve doze filhos, e a família dele virou uma grande nação, como Deus prometeu.'), ref: 'Gênesis 21:20-21', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('night') + D.estrelas(40, 8, 100) + D.lua(270, 36) + '<path d="M0 146 Q90 128 190 142 T320 138 V200 H0Z" fill="#8f8060" ' + K + '/>' + D.fogo(160, 186, .8) + E.sentado(104, 192, 1.45, O_AGAR.c, AGAR(1, 'baixo')) + E.sentado(214, 192, 1.3, '#6b8a5a', ISMAEL(1, 'ora'), true),
        sub: T('Para pensar'), pergunta: T('Você está triste e parece que ninguém percebeu. Do que pode se lembrar?'),
        opcoes: [T('Deus me vê e me ouve, e eu posso pedir ajuda'), T('Ninguém se importa comigo'), T('Tenho que esconder o que sinto')], certa: 0, ref: 'Salmos 34:18',
        explica: T('Conte para Deus o que você sente. E conte também a um adulto de confiança: muitas vezes Deus cuida de nós por meio de outras pessoas.') });
      if (!c.vivo()) return;
      const pares = [
        [T('Ismael'), T('Quer dizer "Deus ouve"'), T('Deus ouviu a mãe antes de ele nascer e ouviu o rapaz no deserto.'), 'Gênesis 16:11'],
        [T('O poço'), T('Lembra o Deus vivo que me vê'), T('Agar deu a Deus um nome: o Deus que me vê.'), 'Gênesis 16:14'],
        [T('Isaque'), T('Quer dizer "riso"'), T('Sara riu de alegria quando ele nasceu.'), 'Gênesis 21:6'],
        [T('Abraão'), T('Quer dizer "pai de muitos"'), T('Os dois filhos dele viraram povos numerosos.'), 'Gênesis 17:5']];
      erros += await Painel.ligar(el, { arte: ACAMPAMENTO('gold') + E.tenda(160, 150, 1.1) + g(46, 194, 1, ISMAEL(1.4)) + g(112, 194, 1, AGAR(1.5, 'segura')) + g(206, 194, 1, ABRAAO(1.5)) + g(270, 194, 1, SARA(1.45, 'segura', false, R.bebe())),
        sub: T('Nomes com história'), titulo: T('O que cada nome lembra?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('agar'); Progresso.personagem('abraao'); Progresso.lugar('Berseba'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: DESERTO('gold', false) + D.raios(160, 80, '#fff', .3) + POCO(160, 190, 1.25) + g(82, 195, 1, AGAR(1.8, 'cima')) + g(240, 195, 1, ISMAEL(1.55, 'cima')) + GIESTA(296, 160, .7),
        titulo: T('Deus vê você!'), texto: T('Agar era estrangeira, serva e estava sozinha, mas Deus sabia o nome dela, viu as lágrimas e mostrou a água. Ele também vê e ouve você, em qualquer lugar.'),
        verso: T('Tu és o Deus que me vê.'), ref: 'Gênesis 16:13', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
