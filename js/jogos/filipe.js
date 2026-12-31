/* Filipe e o etíope (Atos 8:26-40). Aventura em etapas:
   1. Um anjo manda Filipe para a estrada deserta de Jerusalém a Gaza (8:26). 2. Quem vinha na carruagem (8:27-28).
   3. Encontrar na estrada (motor cena-busca) a carruagem, os cavalos, o rolo, a água e a bolsa de viagem.
   4. "O senhor entende o que está lendo?" (8:30-31). 5. Montar Isaías 53:7, o texto que ele lia (8:32).
   6. Ligar Isaías 53 ao que aconteceu com Jesus (8:35). 7. O batismo e a alegria (8:36-39).
   Época: século 1. "Etiópia" era o reino de Cuxe (Meroé), ao sul do Egito; "Candace" era o título das suas rainhas. Este Filipe é um dos sete de Atos 6:5, não o apóstolo. */
Jogos.registrar('filipe', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const FILIPE = (s, a, f) => R.veste(D.P(0, 0, { c: '#3a7a8a', b: '#c9a46a', g: '#8a5a32', k: 1, h: 0, d: true, a: a || 'baixo', s: s || 1.2, f }), R.barra('#1f4f5c', '#efe0bc'));
  /* o tesoureiro da rainha de Cuxe: linho branco de barra dourada, manto, colar largo, brincos e faixa de ouro na cabeça */
  const ETIOPE = (s, a, f) => R.veste(D.P(0, 0, { c: '#f7f0de', b: '#d9a62b', k: '#6f4528', h: '#1c1410', a: a || 'baixo', s: s || 1.2, f }), R.barra('#c0532b', '#ffd54a') + '<path d="M-8 -36.500 Q-2 -30 9 -23 L10 -17 Q-4 -24 -10 -32Z" fill="#c0532b" ' + F + '/><path d="M-9 -33.500 Q-2 -26 9.500 -19.500" stroke="#ffd54a" stroke-width="1.400" fill="none"/>' + E.COLAR + '<path d="M-9.300 -52.500 Q0 -56.500 9.300 -52.500" stroke="#22303c" stroke-width="4.600" fill="none"/><path d="M-9.300 -52.500 Q0 -56.500 9.300 -52.500" stroke="#f2cf5b" stroke-width="2.600" fill="none"/><circle cx="-9.600" cy="-42.500" r="2" fill="#f2cf5b" ' + F + ' stroke-width="1"/><circle cx="9.600" cy="-42.500" r="2" fill="#f2cf5b" ' + F + ' stroke-width="1"/>');
  /* rolo aberto, com as varas de madeira e as colunas de texto */
  const ROLO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || .5) + ')"><path d="M-22 -11 Q0 -7 22 -11 V11 Q0 15 -22 11Z" fill="#f8edcf" ' + K + '/><path d="M-15 -5 h8 M-15 -1 h8 M-15 3 h8 M-15 7 h6 M-3 -4 h8 M-3 0 h8 M-3 4 h8 M-3 8 h6 M9 -5 h7 M9 -1 h7 M9 3 h7 M9 7 h5" stroke="#9a8458" stroke-width="1.500"/>' + [-24, 24].map((v) => '<path d="M' + v + ' -19 V19" stroke="#22303c" stroke-width="8" stroke-linecap="round"/><path d="M' + v + ' -19 V19" stroke="#a66a3a" stroke-width="4" stroke-linecap="round"/><path d="M' + (v - 4) + ' -12 h8 v23 h-8Z" fill="#efe0b8" ' + F + '/>').join('') + '</g>';
  const CAVALO = (x, y, s, cor) => R.cavalo(x, y, s, cor) + '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M42 -44 Q26 -34 10 -36 H-26" stroke="#22303c" stroke-width="3.600" fill="none"/><path d="M42 -44 Q26 -34 10 -36 H-26" stroke="#c0532b" stroke-width="1.800" fill="none"/><path d="M10 -42 L13 -19" stroke="#22303c" stroke-width="5"/><path d="M10 -42 L13 -19" stroke="#c0532b" stroke-width="2.800"/><circle cx="11" cy="-36" r="2.600" fill="#f2cf5b" ' + F + ' stroke-width="1"/><path d="M28 -66 q-3 -9 2 -13 q5 5 2 13Z" fill="#c0532b" ' + F + '/></g>';
  const RODA = (x, y, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#22303c" stroke-width="7"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#a9733f" stroke-width="3.600"/>' + [0, 45, 90, 135].map((a) => '<path d="M' + (x - r + 2) + ' ' + y + ' H' + (x + r - 2) + '" stroke="#22303c" stroke-width="3.600" transform="rotate(' + a + ' ' + x + ' ' + y + ')"/><path d="M' + (x - r + 2) + ' ' + y + ' H' + (x + r - 2) + '" stroke="#c08a50" stroke-width="1.800" transform="rotate(' + a + ' ' + x + ' ' + y + ')"/>').join('') + '<circle cx="' + x + '" cy="' + y + '" r="4.400" fill="#f2cf5b" ' + F + '/>';
  /* carruagem de viagem com toldo de franjas, cortina e caixa pintada; largura de -46 a 46, chão em 0 */
  const CARRUAGEM = (x, y, dentro) => g(x, y, '<ellipse cx="2" cy="1" rx="50" ry="5" opacity=".16"/><path d="M-34 -76 V-40 H-20 Q-26 -58 -18 -76Z" fill="#c0532b" ' + F + '/><path d="M-30 -74 Q-33 -58 -29 -42" stroke="#8a3a1c" stroke-width="1.500" fill="none"/>' + '<path d="M-34 -78 V-40 M34 -78 V-40" stroke="#22303c" stroke-width="5.600"/><path d="M-34 -78 V-40 M34 -78 V-40" stroke="#f2cf5b" stroke-width="2.800"/>' + (dentro || '') +
    '<path d="M-44 -80 Q0 -104 44 -80 L40 -72 H-40Z" fill="#c0532b" ' + K + '/><path d="M-20 -89.500 L-16 -73 M20 -89.500 L16 -73 M0 -92 V-73" stroke="#8a3a1c" stroke-width="1.600"/><path d="M-40 -72 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6" fill="#f2cf5b" stroke="#22303c" stroke-width="1.200" stroke-linejoin="round"/>' +
    '<path d="M-44 -42 H44 L39 -13 H-39Z" fill="#8a4a2a" ' + K + '/><path d="M-42 -36 H42 M-39.500 -18 H39.500" stroke="#f2cf5b" stroke-width="2.400"/><path d="M-32 -27 l6 -6 l6 6 l-6 6Z M-6 -27 l6 -6 l6 6 l-6 6Z M20 -27 l6 -6 l6 6 l-6 6Z" fill="#3f8a8a" ' + F + ' stroke-width="1.200"/><path d="M42 -20 H70" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M42 -20 H70" stroke="#a9733f" stroke-width="3" stroke-linecap="round"/>' + RODA(-22, -14, 14) + RODA(22, -14, 14));
  const PASSAGEIRO = (a) => g(-2, -14, ETIOPE(.9, a || 'segura')) + ROLO(-2, -44, .62);
  /* a estrada deserta que desce dos montes de Judá até Gaza */
  const ESTRADA = (ceu) => D.ceu(ceu || 'day') + D.sol(38, 32, 13) + '<path d="M0 112 L30 92 Q54 82 80 90 L112 74 Q136 66 160 82 L196 94 Q226 76 256 82 L320 102 V140 H0Z" fill="#dcb98a" ' + K + '/><path d="M112 74 Q124 90 114 108 M58 86 Q66 98 58 112 M256 82 Q248 98 260 112 M160 82 Q172 96 170 110" stroke="#b8925f" stroke-width="2" fill="none"/><path d="M0 130 Q100 112 200 126 T320 122 V200 H0Z" fill="#e9c98e" ' + K + '/>' + D.arbusto(22, 138, .55, '#9aa65e') + D.arbusto(206, 134, .45, '#9aa65e') + D.arbusto(300, 136, .6, '#9aa65e') +
    '<path d="M0 156 Q90 144 170 152 T320 148 V190 Q200 184 100 193 T0 195Z" fill="#dcc08a" stroke="#b9965a" stroke-width="1.800"/><path d="M0 168 Q90 156 170 164 T320 161 M0 182 Q90 172 180 177 T320 175" stroke="#b9965a" stroke-width="1.800" fill="none" opacity=".75"/><path d="M20 146 q12 -4 24 0 M240 142 q12 -4 24 0 M134 197 q12 -4 24 0" stroke="#c9a262" stroke-width="2" fill="none"/>';
  const AGUA = (x, y, s) => g(x, y, '<g transform="scale(' + (s || 1) + ')"><path d="M-42 0 Q-36 -11 -8 -11 Q30 -13 42 -1 Q36 11 4 10 Q-34 12 -42 0Z" fill="#5a9ac8" ' + K + '/><path d="M-24 -2 q6 -4 12 0 t12 0 M4 4 q6 -3 12 0" stroke="#dff1fa" stroke-width="2" fill="none"/><path d="M-39 -4 q-4 -11 -7 -15 M-36 -6 q0 -12 1 -17 M-33 -7 q3 -8 6 -11 M36 -5 q3 -11 7 -14 M33 -7 q0 -8 -1 -13" stroke="#22303c" stroke-width="4.600" fill="none" stroke-linecap="round"/><path d="M-39 -4 q-4 -11 -7 -15 M-36 -6 q0 -12 1 -17 M-33 -7 q3 -8 6 -11 M36 -5 q3 -11 7 -14 M33 -7 q0 -8 -1 -13" stroke="#6f9a45" stroke-width="2.400" fill="none" stroke-linecap="round"/></g>');
  const BOLSA = (x, y) => g(x, y, '<path d="M-10 -11 Q0 -28 10 -11" fill="none" stroke="#22303c" stroke-width="4.600"/><path d="M-10 -11 Q0 -28 10 -11" fill="none" stroke="#c08a50" stroke-width="2"/><path d="M-13 -13 H13 L15 3 Q0 9 -15 3Z" fill="#a8743c" ' + K + '/><path d="M-13.500 -12 H13.500 Q11 -1 0 -1 Q-11 -1 -13.500 -12Z" fill="#8a5a2c" ' + F + '/><circle cy="-2" r="2.200" fill="#f2cf5b" ' + F + ' stroke-width="1"/>');
  /* de dentro da carruagem: o toldo, as cortinas e a estrada passando lá fora */
  const DENTRO = D.ceu('day') + '<path d="M0 104 L40 84 Q70 76 100 86 L140 72 Q170 64 200 80 L250 72 Q290 74 320 90 V140 H0Z" fill="#dcb98a" ' + F + '/><path d="M0 122 Q100 106 200 118 T320 114 V200 H0Z" fill="#e9c98e" ' + F + '/>' + D.palmeira(158, 126, .55) + '<path d="M0 0 H320 V30 Q160 58 0 30Z" fill="#c0532b" ' + K + '/><path d="M60 0 Q64 30 58 41 M160 0 V44 M260 0 Q256 30 262 41" stroke="#8a3a1c" stroke-width="2" fill="none"/>' + [...Array(16)].map((_, i) => { const x = i * 20 + 10, y = 44 - Math.pow((x - 160) / 160, 2) * 13; return '<path d="M' + (x - 9) + ' ' + (y - 2).toFixed(1) + ' h18 l-9 13Z" fill="#f2cf5b" ' + F + '/>'; }).join('') +
    '<path d="M0 32 Q34 44 30 90 Q28 130 44 170 H0Z M320 32 Q286 44 290 90 Q292 130 276 170 H320Z" fill="#a8432a" ' + K + '/><path d="M12 40 Q18 100 16 168 M308 40 Q302 100 304 168" stroke="#7a2a18" stroke-width="2" fill="none"/><path d="M0 100 Q16 106 31 100 M320 100 Q304 106 289 100" stroke="#22303c" stroke-width="6" fill="none"/><path d="M0 100 Q16 106 31 100 M320 100 Q304 106 289 100" stroke="#f2cf5b" stroke-width="3" fill="none"/>';
  const BORDA = '<path d="M0 170 H320 V200 H0Z" fill="#8a4a2a" ' + K + '/><path d="M0 176 H320 M0 196 H320" stroke="#f2cf5b" stroke-width="3"/>' + [30, 82, 134, 186, 238, 290].map((x) => '<path d="M' + (x - 9) + ' 186 l9 -7 l9 7 l-9 7Z" fill="#3f8a8a" ' + F + ' stroke-width="1.200"/>').join('');
  const LAGO = D.ceu('day') + D.sol(40, 34, 13) + '<path d="M0 104 L40 84 Q70 76 100 86 L140 72 Q170 64 200 80 L250 72 Q290 74 320 90 V150 H0Z" fill="#dcb98a" ' + K + '/><path d="M140 72 Q150 88 142 104 M70 80 Q78 94 70 106 M250 72 Q244 90 254 104" stroke="#b8925f" stroke-width="2" fill="none"/><path d="M0 126 Q100 112 200 122 T320 118 V160 H0Z" fill="#c5c07a" ' + K + '/>' + D.palmeira(284, 136, 1.050) + D.palmeira(306, 132, .75) + D.arbusto(24, 140, .9, '#7fa552') + '<path d="M0 144 Q80 132 160 140 T320 136 V200 H0Z" fill="#5a9ac8" ' + K + '/><path d="M26 154 h26 M236 150 h30 M60 164 h18 M270 164 h22" stroke="#cfe8f6" stroke-width="2.200" stroke-linecap="round"/>';
  const NAAGUA = '<path d="M0 170 Q80 163 160 169 T320 167 V200 H0Z" fill="#4f8fc0" opacity=".9"/><path d="M0 170 Q80 163 160 169 T320 167" stroke="#dff1fa" stroke-width="2.600" fill="none"/><path d="M92 178 q34 -7 70 0 M176 181 q30 -6 62 0 M30 190 h30 M250 192 h34" stroke="#dff1fa" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M8 178 q-3 -20 -5 -26 M16 180 q0 -22 3 -30 M24 180 q5 -16 9 -22 M300 180 q-3 -20 -5 -26 M308 182 q2 -20 6 -27" stroke="#22303c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M8 178 q-3 -20 -5 -26 M16 180 q0 -22 3 -30 M24 180 q5 -16 9 -22 M300 180 q-3 -20 -5 -26 M308 182 q2 -20 6 -27" stroke="#7aa84f" stroke-width="2.600" fill="none" stroke-linecap="round"/>';
  let atual = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('dawn') + '<path d="M0 118 Q80 80 170 100 T320 92 V200 H0Z" fill="#cfcb94" ' + K + '/>' + R.oliveira(150, 116, .6) + R.oliveira(292, 110, .55) + E.casa(-8, 142, 50, 44, '#e6cd9c', '#a8584a') + E.casa(46, 138, 38, 32, '#dcc08c') + '<path d="M0 142 Q160 130 320 142 V200 H0Z" fill="#d8c18a" ' + K + '/><path d="M250 142 Q230 168 176 200 H262 Q276 164 268 142Z" fill="#ecdcae" stroke="#b39a66" stroke-width="1.800"/>' + D.raios(222, 96, '#fff6c8', .24) + g(222, 172, R.anjo(1.36, 'aponta')) + g(104, 196, FILIPE(1.36, 'abertos')),
        titulo: T('Filipe e o etíope'), quem: T('O anjo'), fala: T('Filipe anunciava Jesus na Samaria quando um anjo do Senhor lhe disse: "Vá para o sul, para a estrada deserta que desce de Jerusalém a Gaza." Filipe se levantou e foi.'), ref: 'Atos 8:26-27', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: ESTRADA() + CAVALO(236, 178, 1.16, '#8a5a3a') + '<g transform="translate(100 190) scale(1.36)">' + CARRUAGEM(0, 0, PASSAGEIRO()) + '</g>' + CAVALO(252, 192, 1.2, '#b98a5a'),
        sub: T('Na estrada de Gaza'), pergunta: T('Numa carruagem vinha um homem importante da Etiópia, que tinha ido a Jerusalém para adorar a Deus. Qual era o trabalho dele?'),
        opcoes: [T('Cuidar de todo o tesouro da rainha'), T('Vender camelos na feira'), T('Comandar soldados romanos')], certa: 0, ref: 'Atos 8:27-28',
        explica: T('Ele servia a Candace, título das rainhas da Etiópia. Veio de muito longe para adorar a Deus e, na volta, lia o livro do profeta Isaías.') });
      if (!c.vivo()) return;
      await estrada();
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: ESTRADA() + CAVALO(258, 178, .98, '#8a5a3a') + '<g transform="translate(148 186) scale(1.18)">' + CARRUAGEM(0, 0, PASSAGEIRO('segura')) + '</g>' + CAVALO(270, 190, 1, '#b98a5a') + g(50, 196, FILIPE(1.3, 'aponta')),
        sub: T('Filipe corre até a carruagem'), pergunta: T('O Espírito disse a Filipe que chegasse perto da carruagem. Ele correu, ouviu o homem lendo Isaías e perguntou: "O senhor entende o que está lendo?" O que o homem respondeu?'),
        opcoes: [T('Como vou entender, se ninguém me explicar?'), T('Entendo tudo, pode ir embora'), T('Este livro não me interessa')], certa: 0, ref: 'Atos 8:29-31',
        explica: T('Ele foi humilde e pediu ajuda. Convidou Filipe para subir e sentar ao seu lado.') });
      if (!c.vivo()) return;
      const LEITURA = DENTRO + g(108, 210, ETIOPE(2.1, 'segura')) + g(214, 210, FILIPE(2.05, 'baixo', true)) + BORDA + ROLO(150, 158, 1.45);
      erros += await Painel.montar(el, { arte: LEITURA, sub: T('O rolo de Isaías'), titulo: T('Monte o texto que ele estava lendo'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Ele foi levado como ovelha'), T('para o matadouro'), T('e não abriu a boca.')] : [T('Ele foi levado como ovelha'), T('para o matadouro;'), T('como cordeiro calado,'), T('não abriu a boca.')] });
      if (!c.vivo()) return;
      const pares = [
        [T('Não abriu a boca'), T('Jesus ficou calado diante de Pilatos.'), T('Acusado sem culpa, Jesus não se defendeu.'), 'Mateus 27:12-14'],
        [T('Foi ferido por causa dos nossos pecados'), T('Jesus morreu na cruz por nós.'), T('Isaías 53:5 fala de alguém que sofre no lugar dos outros. Jesus levou os nossos pecados na cruz.'), '1 Pedro 2:24'],
        [T('Foi sepultado com um homem rico'), T('José de Arimateia pôs Jesus no seu túmulo novo.'), T('José era rico e deu a Jesus o próprio túmulo, como em Isaías 53:9.'), 'Mateus 27:57-60'],
        [T('Foi desprezado e rejeitado'), T('Muitos não quiseram receber Jesus.'), T('Isaías 53:3 já dizia que ele seria rejeitado.'), 'João 1:11'],
        [T('Depois de sofrer, verá a luz'), T('Jesus ressuscitou no terceiro dia.'), T('Isaías 53:11 anuncia a vitória depois do sofrimento.'), '1 Coríntios 15:3-4']];
      erros += await Painel.ligar(el, { arte: LEITURA, sub: T('Isaías falava de Jesus'), titulo: T('Ligue a profecia ao que aconteceu'),
        texto: T('O homem perguntou: "De quem o profeta está falando?" Filipe começou por esse texto e lhe anunciou Jesus. Isaías escreveu centenas de anos antes!'), pares: pares.slice(0, [3, 4, 5][nv]) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: ESTRADA() + '<g transform="translate(50 166) scale(.9)">' + CAVALO(94, -8, .86, '#8a5a3a') + CARRUAGEM(0, 0, '') + CAVALO(104, 2, .9, '#b98a5a') + '</g>' + AGUA(276, 182, 1.05) + g(158, 196, FILIPE(1.26, 'baixo')) + g(208, 196, ETIOPE(1.3, 'aponta')),
        sub: T('Água no caminho'), pergunta: T('Eles chegaram a um lugar onde havia água. O que o homem disse?'),
        opcoes: [T('Olhe, aqui há água! Por que não posso ser batizado?'), T('Vamos dar água aos cavalos e voltar'), T('Vou pensar nisso outro dia')], certa: 0, ref: 'Atos 8:36',
        explica: T('Ele creu em Jesus e não quis esperar. Mandou parar a carruagem ali mesmo.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: LAGO + g(130, 200, ETIOPE(1.6, 'ora')) + g(206, 200, FILIPE(1.6, 'aponta', true)) + NAAGUA,
        titulo: T('O batismo'), fala: T('Os dois desceram até a água, e Filipe o batizou. Quando saíram da água, o Espírito do Senhor levou Filipe para outro lugar. O homem não o viu mais, mas seguiu o seu caminho cheio de alegria.'), ref: 'Atos 8:38-39', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('filipe'); Progresso.lugar('Gaza'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: ESTRADA('gold') + CAVALO(236, 178, 1.16, '#8a5a3a') + '<g transform="translate(100 190) scale(1.36)">' + CARRUAGEM(0, 0, g(-2, -20, ETIOPE(.86, 'abertos'))) + '</g>' + CAVALO(252, 192, 1.2, '#b98a5a'),
        titulo: T('Cheio de alegria'), texto: T('Deus mandou Filipe a uma estrada deserta por causa de uma só pessoa. Ele ama gente de todos os povos, e nós também podemos falar de Jesus a alguém.'),
        verso: T('Então Filipe, começando por essa passagem da Escritura, anunciou-lhe as boas-novas de Jesus.'), ref: 'Atos 8:35', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- a estrada de Jerusalém a Gaza ---------- */
    function estrada() {
      return new Promise((pronto) => {
        const alvos = [
          { nome: T('O rolo de Isaías'), x: 150, y: 114, r: 13, svg: '' },
          { nome: T('Os cavalos'), x: 252, y: 128, r: 24, svg: CAVALO(242, 150, .84, '#8a5a3a') + CAVALO(256, 158, .86, '#b98a5a') },
          { nome: T('A água'), x: 60, y: 184, r: 22, svg: AGUA(60, 186, .85) },
          { nome: T('Filipe'), x: 34, y: 134, r: 20, svg: g(34, 166, FILIPE(1.04, 'abertos')) },
          { nome: T('As rodas da carruagem'), x: 152, y: 144, r: 15, svg: '' },
          { nome: T('A bolsa de viagem'), x: 288, y: 184, r: 14, svg: BOLSA(288, 190) }
        ].slice(0, [4, 5, 6][nv]);
        el.innerHTML = '<p class="jg-sub">' + esc(T('A estrada passava pelo deserto, e quase ninguém andava por ali. Encontre as coisas da cena.')) + ' ' + c.biblia('Atos 8:26-30') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Busca.criar(caixa, {
          titulo: T('A estrada de Gaza'), cena: ESTRADA() + D.palmeira(90, 144, .85) + '<path d="M182 194 l5 -13 l12 -5 l13 4 l7 14Z" fill="#b0a48e" ' + K + '/><path d="M192 182 l8 -3 M198 189 l10 -2" stroke="#857a66" stroke-width="1.800"/>' + CARRUAGEM(152, 158, PASSAGEIRO()) + alvos.map((a) => a.svg).join(''), alvos,
          dica: T('Toque em cada coisa da lista quando a encontrar.'), ajuda: nv === 0 ? 10 : 20,
          aoFim: (e) => { erros += Math.min(3, e.erros || 0); setTimeout(() => pronto(0), 700); }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
