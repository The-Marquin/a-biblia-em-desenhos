/* O filho pródigo (Lucas 15:11-32). Aventura em etapas:
   1. Jesus conta a parábola aos que reclamavam de ele receber pecadores (15:1-3,11).
   2. O filho mais novo pede a sua parte; o pai reparte os bens (15:12). 3. A terra distante: ele gasta tudo e vem a fome (15:13-14).
   4. Entre os porcos, ele cai em si (15:15-17) e prepara o que vai dizer (15:18-19), com Painel.montar.
   5. O pai o vê de longe e corre (15:20), com Painel.tocar. 6. A melhor roupa, o anel e as sandálias (15:22), com Painel.tocar.
   7. O irmão mais velho (15:25-32) e o que a parábola ensina sobre Deus (15:7).
   Época: a vida no campo da Judeia e da Galileia no século 1. Cuidar de porcos, animal impuro na Lei (Levítico 11:7), era o fundo do poço para um judeu. */
Jogos.registrar('filho-prodigo', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const CINTO = (c) => '<path d="M-3 -21 L-4 -9 M1 -22 L2 -10" stroke="' + c + '" stroke-width="2.6" stroke-linecap="round"/>';

  const PAI = (s, a, f) => R.veste(D.P(0, 0, { c: '#3a6a8a', b: '#d9b13b', k: 1, h: 3, d: true, u: '#efe3c8', a: a || 'baixo', s: s || 1.5, f }), R.LISTRAS + R.barra('#22455c', '#f2cf5b') + CINTO('#d9b13b'));
  /* o filho: "rico" sai de casa, "pobre" volta em trapos, "novo" recebe a melhor roupa */
  const TRAPOS = '<path d="M-10 -14 h5 v5 h-6Z M4 -19 h4.500 l.6 5 h-5Z" fill="#8a7a58" stroke="#5f523a" stroke-width="1" stroke-dasharray="1.600 1.200"/><path d="M-13 0 l2.600 -5 2.600 5 2.600 -5 2.600 5 2.600 -5 2.600 5 2.600 -5 2.600 5 2.600 -5 2 5" fill="none" stroke="#5f523a" stroke-width="1.500"/><path d="M-9.500 .2 q0 -3.200 4.200 -3 q2.400 .2 2.400 3Z M2.900 .2 q0 -3.200 4.200 -3 q2.600 .2 2.600 3Z" fill="#c98d62" ' + F + ' stroke-width="1"/>';
  const FILHO = (tipo, s, a, f, mais) => R.veste(D.P(0, 0, Object.assign({ k: 1, h: 0, a: a || 'baixo', s: s || 1.45, f }, { rico: { c: '#c9774a', b: '#d9b13b', g: '#8a5a32' }, pobre: { c: '#a89a7a', b: '#6b5a3a' }, novo: { c: '#7a2f5a', b: '#ffc83a' } }[tipo])), { rico: R.barra('#7a3f1c', '#f2cf5b'), pobre: TRAPOS, novo: R.LISTRAS + R.barra('#4a1836', '#ffd54a') + CINTO('#ffc83a') }[tipo] + (mais || ''));
  /* o anel no dedo, na ponta da mão */
  const NODEDO = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="2.600" fill="none" stroke="#22303c" stroke-width="2.600"/><circle cx="' + x + '" cy="' + y + '" r="2.600" fill="none" stroke="#ffd54a" stroke-width="1.500"/><circle cx="' + x + '" cy="' + (y - 3) + '" r="1.500" fill="#c0392b" stroke="#22303c" stroke-width=".7"/>';
  const IRMAO = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#6b8a5a', b: '#8a5a32', k: 1, h: 1, d: true, a: a || 'baixo', s: s || 1.45, f }), R.barra('#3f5535', '#eadbb0') + (mais || ''));
  /* a enxada de quem vem do campo (15:25) */
  const ENXADA = '<path d="M14 0 V-62" stroke="#22303c" stroke-width="5" stroke-linecap="round"/><path d="M14 0 V-62" stroke="#a8743c" stroke-width="2.600" stroke-linecap="round"/><path d="M12 -62 h12 l2 11 h-5 l-2 -5 h-7Z" fill="#9aa4ad" ' + F + '/>' + R.braco('M6 -33 L12 -29 L14 -25', '#6b8a5a');
  const SERVO = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#b08a5a', '#8a7a9a'][i % 2], b: '#5a3a24', k: 2, h: i, a: a || 'baixo', s: s || 1.3, f }), R.barra(['#6e5230', '#54486a'][i % 2], '#eadbb0'));
  const CONVIDADO = (i, s, a, f) => R.galileu(i, s, a, f);
  const PORCO = (x, y, s, f) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')"><g class="an-resp"><path d="M-13 0 V-8 M-6 0 V-7 M7 0 V-7 M13 0 V-8" stroke="#22303c" stroke-width="5.600" stroke-linecap="round"/><path d="M-13 -1 V-8 M-6 -1 V-7 M7 -1 V-7 M13 -1 V-8" stroke="#a86f66" stroke-width="2.800" stroke-linecap="round"/><path d="M-20 -17 q-7 0 -6 -5 q3 -3 5 1 q-1 3 -4 1" stroke="#22303c" stroke-width="1.800" fill="none"/>' +
    '<path d="M-20 -14 Q-21 -26 -6 -27 Q6 -28 14 -25 Q22 -26 25 -18 L31 -14 Q32 -8 27 -8 L21 -8 Q14 -4 0 -4 Q-19 -4 -20 -14Z" fill="#cf938a" ' + K + '/><path d="M27 -16 L31 -14 Q32 -8 27 -8 Q25 -12 27 -16Z" fill="#e6b2aa" ' + F + '/><path d="M12 -25 Q12 -33 19 -30 Q19 -24 16 -21Z" fill="#b87a72" ' + F + '/><circle cx="21" cy="-18" r="1.300" fill="#22303c"/><path d="M-14 -24 l2 -3 M-8 -26 l2 -3 M-2 -26 l2 -3 M4 -26 l2 -3" stroke="#8a5a52" stroke-width="1.400"/><path d="M-16 -8 q5 3 10 1 M-2 -7 q4 2 8 0" stroke="#7a5c3a" stroke-width="2.400" fill="none"/></g></g>';
  /* o sítio da família: casa de terraço, celeiro, plantação e um carvalho */
  const SITIO = (ceu) => D.ceu(ceu || 'day') + D.morros(114, '#c9d49a', '#a8bf74') + '<path d="M20 138 Q60 130 104 136 M10 130 Q56 121 112 128" stroke="#8aa354" stroke-width="3" fill="none" stroke-dasharray="7 5"/>' + R.carvalho(180, 146, .62) + E.casa(272, 148, 52, 42, '#d9bd88') + E.casa(206, 148, 70, 60, '#e9d5a8', '#a8483a') + '<rect y="146" width="320" height="54" fill="#c9b27a"/><path d="M0 146 H320" stroke="#8f9a56" stroke-width="2"/><path d="M18 166 q9 -3 18 0 M136 160 q8 -3 16 0 M176 188 q9 -3 18 0" stroke="#a8915a" stroke-width="2" fill="none"/>';
  const ESTRADA = '<path d="M0 176 Q120 162 240 172 T320 166 V188 Q240 194 120 188 T0 200Z" fill="#e2d0a4" opacity=".95"/><path d="M30 186 q8 -3 16 0 M150 180 q8 -3 16 0 M260 182 q8 -3 16 0" stroke="#b8a06a" stroke-width="2" fill="none"/>';
  /* a roupa comprida de festa, o anel e as sandálias, em cima de um pano de linho */
  const ROUPA = (x, y) => g(x, y, '<path d="M-6 -32 L-17 -11 L-11.500 -7 L-8 -16 L-13 13 H13 L8 -16 L11.500 -7 L17 -11 L6 -32 Q0 -26 -6 -32Z" fill="#7a2f5a" ' + K + ' stroke-width="2"/><path d="M-12 6 H12 L13 12 H-13Z" fill="#4a1836" ' + F + '/><path d="M-11 10 l2.700 -3 2.700 3 2.700 -3 2.700 3 2.700 -3 2.700 3 2.700 -3 2.700 3" stroke="#ffd54a" stroke-width="1.400" fill="none"/><path d="M-9 -9 H9" stroke="#ffc83a" stroke-width="3.600"/><path d="M-2 -7 L-3 4 M2 -7 L3 4" stroke="#ffc83a" stroke-width="2"/>');
  const ANEL = (x, y) => g(x, y, '<circle cx="0" cy="-3" r="9" fill="none" stroke="#22303c" stroke-width="7"/><circle cx="0" cy="-3" r="9" fill="none" stroke="#ffc83a" stroke-width="3.6"/><path d="M-5 -14 h10 l3 -5 l-8 -6 l-8 6z" fill="#c0392b" ' + K + ' stroke-width="1.8"/>');
  const SANDALIAS = (x, y) => g(x, y, [-9, 9].map((dx) => '<ellipse cx="' + dx + '" cy="-4" rx="6.5" ry="12" fill="#a8743c" ' + K + ' stroke-width="2"/><path d="M' + (dx - 5) + ' -6 L' + dx + ' -13 L' + (dx + 5) + ' -6 M' + (dx - 6) + ' 1 H' + (dx + 6) + '" fill="none" stroke="#5a3a1c" stroke-width="2.4"/>').join(''));
  /* o abraço: o filho à esquerda, o pai à direita */
  const ABRACO = (x, y, s, tipo) => R.abraco(x, y, s, FILHO(tipo, 1), PAI(1), tipo === 'novo' ? '#7a2f5a' : '#a89a7a', '#3a6a8a');
  /* a cidade distante: colunas e frontão à moda grega, tochas acesas */
  const CIDADE_L = D.ceu('dusk') + D.estrelas(16, 7, 60) + E.casa(2, 150, 44, 56, '#b98f6a') + E.casa(276, 150, 46, 60, '#b98f6a') + '<path d="M58 72 L104 46 L150 72Z M176 78 L220 54 L264 78Z" fill="#e6d3b4" ' + K + '/><path d="M62 72 H146 V80 H62Z M180 78 H260 V86 H180Z" fill="#f0e2c6" ' + K + '/><path d="M66 80 H142 V150 H66Z M184 86 H256 V150 H184Z" fill="#6a4a5a"/>' + [70, 92, 116, 138].map((x) => '<path d="M' + (x - 5) + ' 150 V82 h10 V150Z" fill="#f6ead2" ' + F + '/>').join('') + [188, 210, 232, 252].map((x) => '<path d="M' + (x - 4.500) + ' 150 V88 h9 V150Z" fill="#f6ead2" ' + F + '/>').join('') + '<rect y="148" width="320" height="52" fill="#a8845e"/><path d="M0 148 H320" ' + K + '/><path d="M0 166 H320 M0 184 H320 M50 148 L40 166 M160 148 V166 M270 148 L280 166 M104 166 L96 184 M214 166 L222 184" stroke="#86663f" stroke-width="1.500"/>' + [54, 164, 268].map((x) => '<path d="M' + x + ' 148 V112" stroke="#22303c" stroke-width="5"/><path d="M' + x + ' 148 V112" stroke="#6b4a2c" stroke-width="2.600"/>' + D.fogo(x, 112, .5)).join('');
  /* cocho de madeira com as vagens de alfarroba que os porcos comiam (15:16) */
  const COCHO = '<path d="M176 178 H262 L254 194 H184Z" fill="#8a5a32" ' + K + '/><path d="M182 186 H256" stroke="#6b4424" stroke-width="1.600"/><path d="M184 178 q5 -9 12 -3 M196 178 q6 -10 13 -3 M210 178 q5 -9 12 -3 M222 178 q6 -10 13 -3 M236 178 q5 -9 14 -2" stroke="#22303c" stroke-width="5.500" fill="none" stroke-linecap="round"/><path d="M184 178 q5 -9 12 -3 M196 178 q6 -10 13 -3 M210 178 q5 -9 12 -3 M222 178 q6 -10 13 -3 M236 178 q5 -9 14 -2" stroke="#7a3f22" stroke-width="3" fill="none" stroke-linecap="round"/>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.nuvem(200, 34, .8) + D.morros(114, '#c9d49a', '#a8bf74') + E.vila(188, 126, .6) + '<rect y="146" width="320" height="54" fill="#c9b27a"/><path d="M0 146 H320" stroke="#8f9a56" stroke-width="2"/>' + R.carvalho(26, 152, .85) + D.J(82, 194, { a: 'abertos', s: 1.65 }) + E.sentado(152, 186, 1.35, '#8a6a9a', CONVIDADO(1, 1, 'ora'), true) + E.sentado(202, 192, 1.4, '#6b8a5a', CONVIDADO(0, 1, 'segura'), true) + g(250, 190, CONVIDADO(4, 1.35, 'baixo', true)) + g(292, 194, CONVIDADO(6, 1.4, 'aponta', true)),
        titulo: T('O filho pródigo'), quem: T('Jesus'), fala: T('Algumas pessoas reclamavam porque Jesus recebia pecadores e comia com eles. Então ele contou esta parábola: "Um homem tinha dois filhos..."'), ref: 'Lucas 15:1-3,11', botao: T('Ouvir a parábola') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SITIO() + g(62, 194, FILHO('rico', 1.5, 'aponta')) + g(134, 194, PAI(1.6, 'segura', true)) + g(212, 192, IRMAO(1.45, 'baixo', true)),
        sub: T('O pedido do filho'), pergunta: T('O filho mais novo disse: "Pai, quero a minha parte da herança." O que o pai fez?'),
        opcoes: [T('Repartiu os seus bens entre os dois filhos'), T('Mandou o filho trabalhar mais'), T('Deu tudo ao filho mais velho')], certa: 0, ref: 'Lucas 15:12',
        explica: T('Pedir a herança com o pai ainda vivo era uma grande falta de respeito. Mesmo assim, o pai deixou o filho escolher.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CIDADE_L + g(56, 194, D.P(0, 0, { c: '#a8322a', b: '#f2cf5b', k: 1, h: 0, a: 'cima', s: 1.35 })) + g(136, 195, FILHO('rico', 1.6, 'cima')) + g(212, 194, D.P(0, 0, { c: '#3a7a8a', b: '#f2cf5b', m: 1, k: 1, h: 1, a: 'abertos', s: 1.35, f: true })) + g(272, 194, D.P(0, 0, { c: '#8a6a2a', b: '#fff0c8', k: 2, h: 2, a: 'cima', s: 1.35, f: true })) +
          [[96, 186], [104, 192], [172, 190], [180, 186], [168, 196]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="3.600" fill="#ffd54a" ' + F + '/>').join(''),
        titulo: T('Uma terra distante'), fala: T('Poucos dias depois, ele juntou tudo o que tinha e viajou para uma terra distante. Lá viveu sem juízo e gastou todo o dinheiro. Então veio uma grande fome naquele lugar, e ele começou a passar necessidade.'), ref: 'Lucas 15:13-14', botao: T('Continuar') });
      if (!c.vivo()) return;
      const CHIQUEIRO = D.ceu('desert') + D.deserto(130) + R.muro(-4, 156, 328, 22, '#b59a6c') + '<rect y="156" width="320" height="44" fill="#9a7a52"/><path d="M0 156 H320" ' + K + '/><path d="M120 190 Q150 176 210 180 Q290 172 318 186 Q316 198 230 197 Q140 200 120 190Z" fill="#7a5c3a" opacity=".75"/>' + PORCO(196, 172, 1.05) + PORCO(284, 184, 1.25, true) + COCHO + PORCO(146, 196, 1.2);
      erros += await Painel.escolha(el, { arte: CHIQUEIRO + E.sentado(72, 194, 1.6, '#a89a7a', FILHO('pobre', 1, 'ora')),
        sub: T('Entre os porcos'), pergunta: T('Ele foi cuidar de porcos e tinha tanta fome que queria comer a comida deles, mas ninguém lhe dava nada. O que ele pensou quando caiu em si?'),
        opcoes: [T('Na casa do meu pai, até os empregados têm comida de sobra'), T('Vou procurar outra cidade para morar'), T('A culpa é toda do meu irmão')], certa: 0, ref: 'Lucas 15:15-17',
        explica: T('Ele percebeu o seu erro. Voltar para casa começou no coração.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: D.ceu('dawn') + D.sol(262, 60, 16) + D.morros(120, '#d8cf98', '#c4b87c') + E.vila(238, 128, .42) + '<rect y="146" width="320" height="54" fill="#d2ba82"/><path d="M0 146 H320" stroke="#a8925c" stroke-width="2"/>' + ESTRADA + D.pedra(40, 164, 8) + D.arbusto(300, 160, .8, '#8a9a4a') + g(140, 194, R.anda(FILHO('pobre', 1.65, 'cajado'), 1)),
        sub: T('O caminho de volta'), titulo: T('Monte o que o filho resolveu dizer'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Pai, pequei'), T('contra o céu'), T('e contra o senhor.')] : [T('Pai, pequei'), T('contra o céu'), T('e contra o senhor.'), T('Não mereço mais'), T('ser chamado seu filho.')] });
      if (!c.vivo()) return;
      /* o pai corre ao encontro do filho */
      const P = [3, 4, 5][nv], xPai = (n) => 236 - n * (112 / P);
      await Painel.tocar(el, { sub: T('O pai corre'), ref: 'Lucas 15:20', titulo: T('Ele ainda estava longe'), total: P,
        texto: T('O filho ainda vinha longe quando o pai o viu e teve muita compaixão. Toque no pai para ele correr ao encontro do filho.'),
        fim: { titulo: T('Um abraço apertado'), texto: T('O pai correu, abraçou o filho e o beijou, antes mesmo de ele terminar de falar.') },
        desenho: (n) => {
          const fim = n >= P, x = xPai(n);
          const mexe = n ? '<animateTransform attributeName="transform" type="translate" from="' + xPai(n - 1) + ' 192" to="' + x + ' 192" dur=".35s"/>' : '';
          const pai = '<g transform="translate(' + x + ' 192)">' + mexe + R.anda(PAI(1.55, 'abertos', true), 1) + '</g>';
          return { fundo: SITIO('gold') + ESTRADA + (fim ? ABRACO(84, 193, 1.6, 'pobre') : g(56, 193, FILHO('pobre', 1.5, 'baixo'))),
            alvos: [{ i: n, nome: T('O pai'), area: [x - 30, 96, 60, 100], svg: pai }] };
        } });
      if (!c.vivo()) return;
      /* a melhor roupa, o anel e as sandálias */
      const PRESENTES = [[T('A melhor roupa'), 211, 176, ROUPA], [T('O anel'), 254, 178, ANEL], [T('As sandálias'), 297, 176, SANDALIAS]];
      await Painel.tocar(el, { sub: T('De volta como filho'), ref: 'Lucas 15:22', titulo: T('Depressa!'), total: 3,
        texto: T('O pai disse aos servos: "Depressa! Tragam a melhor roupa e vistam nele. Ponham um anel no seu dedo e sandálias nos seus pés." Toque em cada presente.'),
        fim: { titulo: T('Filho outra vez'), texto: T('Os servos costumavam andar descalços, mas o filho recebeu roupa, anel e sandálias. O pai não o recebeu como servo: recebeu como filho.') },
        desenho: (n, feitos) => ({
          fundo: SITIO() + (n >= 3 ? '' : '<path d="M198 142 H316 L324 198 H188Z" fill="#f4ead2" ' + K + '/><path d="M202 148 H312 M194 191 H318" stroke="#c9774a" stroke-width="2.400"/>') +
            g(38, 194, PAI(1.5, 'segura')) + g(108, 194, FILHO(feitos.includes(0) ? 'novo' : 'pobre', 1.65, n >= 3 ? 'cima' : 'abertos', false,
              (feitos.includes(1) ? (n >= 3 ? NODEDO(15.5, -57) : NODEDO(24.5, -37)) : '') + (feitos.includes(2) ? '<path d="M-10 .6 q0 -4.500 4.600 -4.300 q3 .3 3 4.300Z M2.400 .6 q0 -4.500 4.600 -4.300 q3 .3 3 4.300Z" fill="#c98f4e" ' + F + '/><path d="M-8 -2 l4 2 M4.500 -2 l4 2" stroke="#5a3a1c" stroke-width="1.300"/>' : ''))) + (n >= 3 ? g(180, 194, SERVO(0, 1.35, 'cima', true)) : g(166, 188, SERVO(0, 1.2, 'segura', true))),
          alvos: PRESENTES.map(([nome, x, y, svg], i) => ({ i, nome, area: [x - 22, 144, 44, 50], svg: svg(x, y) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      /* a festa: tapete, pão, carne assada e música, com lamparinas (15:23-25) */
      const FESTA = SITIO('dusk') + '<g class="an-pulsa"><ellipse cx="96" cy="166" rx="104" ry="52" fill="#ffd98a" opacity=".2"/></g>' + '<path d="M20 170 H168 L182 194 H6Z" fill="#a8432f" ' + K + '/><path d="M26 174 H163 M11 189 H177" stroke="#f4c66a" stroke-width="2.400"/>';
      const COMIDA = D.cesto(76, 188, .62, true) + '<ellipse cx="106" cy="184" rx="15" ry="5" fill="#c9774a" ' + F + '/><path d="M95 182 Q97 172 106 172 Q116 172 117 182 Q106 186 95 182Z" fill="#a8602f" ' + F + '/><path d="M99 178 q6 -4 13 -2" stroke="#e0a062" stroke-width="1.600" fill="none"/>' + E.jarro(136, 189, .6) + R.lampada(50, 184, .8);
      const PANDEIRO = '<circle cx="19" cy="-60" r="8" fill="#a8683a" ' + F + '/><circle cx="19" cy="-60" r="5.600" fill="#efe0bc" ' + F + ' stroke-width="1"/><circle cx="14.500" cy="-55" r="3.400" fill="#c98d62" ' + F + '/>';
      erros += await Painel.escolha(el, { arte: FESTA + g(148, 172, R.veste(SERVO(1, 1.2, 'cima', true), PANDEIRO)) + E.sentado(92, 176, 1.4, '#7a2f5a', FILHO('novo', 1, 'segura')) + E.sentado(38, 178, 1.3, '#c9974a', CONVIDADO(2, 1, 'segura')) + COMIDA + g(222, 195, PAI(1.6, 'abertos')) + g(290, 195, IRMAO(1.5, 'baixo', true, ENXADA)),
        sub: T('O irmão mais velho'), pergunta: T('Houve música e festa, mas o irmão mais velho ficou com raiva e não quis entrar. O que o pai fez?'),
        opcoes: [T('Saiu e insistiu com ele para entrar'), T('Mandou acabar com a festa'), T('Fechou a porta da casa')], certa: 0, ref: 'Lucas 15:25-32',
        explica: T('O pai disse: "Filho, você está sempre comigo, e tudo o que é meu é seu." Ele amava os dois filhos e saiu para buscar os dois.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SITIO('gold') + D.raios(130, 110, '#fff', .25) + ABRACO(130, 195, 1.85, 'novo'),
        sub: T('O que Jesus ensinou'), pergunta: T('Nesta parábola, com quem o pai se parece?'),
        opcoes: [T('Com Deus, que se alegra quando alguém se arrepende e volta'), T('Com um rei que castiga os seus servos'), T('Com um patrão que só quer trabalho')], certa: 0, ref: 'Lucas 15:7',
        explica: T('Jesus disse que há alegria no céu por um pecador que se arrepende. Deus espera por nós e nos recebe com amor.') });
      if (!c.vivo()) return;
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: FESTA + g(30, 176, CONVIDADO(1, 1.3, 'cima')) + g(148, 172, R.veste(SERVO(1, 1.2, 'cima', true), PANDEIRO)) + COMIDA + g(208, 195, FILHO('novo', 1.6, 'cima')) + g(274, 195, PAI(1.65, 'cima', true)),
        titulo: T('Perdido e encontrado'), texto: T('O filho achava que não merecia voltar, mas o pai o recebeu com alegria. Quando nos arrependemos, Deus nos perdoa e nos recebe como filhos.'),
        verso: T('Este meu filho estava morto e voltou à vida; estava perdido e foi encontrado.'), ref: 'Lucas 15:24', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
