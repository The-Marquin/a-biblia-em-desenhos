/* O filho pródigo (Lucas 15:11-32). Aventura em etapas:
   1. Jesus conta a parábola aos que reclamavam de ele receber pecadores (15:1-3,11).
   2. O filho mais novo pede a sua parte; o pai reparte os bens (15:12). 3. A terra distante: ele gasta tudo e vem a fome (15:13-14).
   4. Entre os porcos, ele cai em si (15:15-17) e prepara o que vai dizer (15:18-19), com Painel.montar.
   5. O pai o vê de longe e corre (15:20), com Painel.tocar. 6. A melhor roupa, o anel e as sandálias (15:22), com Painel.tocar.
   7. O irmão mais velho (15:25-32) e o que a parábola ensina sobre Deus (15:7).
   Época: a vida no campo da Judeia e da Galileia no século 1. Cuidar de porcos, animal impuro na Lei (Levítico 11:7), era o fundo do poço para um judeu. */
Jogos.registrar('filho-prodigo', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const PAI = (s, a, f) => D.P(0, 0, { c: '#3a6a8a', b: '#d9b13b', k: 1, h: 3, d: true, u: '#efe3c8', a: a || 'baixo', s: s || .76, f });
  /* o filho: "rico" sai de casa, "pobre" volta em trapos, "novo" recebe a melhor roupa */
  const FILHO = (tipo, s, a, f) => D.P(0, 0, Object.assign({ k: 1, h: 0, a: a || 'baixo', s: s || .7, f }, { rico: { c: '#c9774a', b: '#d9b13b', g: '#8a5a32' }, pobre: { c: '#a89a7a', b: '#6b5a3a' }, novo: { c: '#7a2f5a', b: '#ffc83a' } }[tipo]));
  const IRMAO = (s, a, f) => D.P(0, 0, { c: '#6b8a5a', b: '#8a5a32', k: 1, h: 1, d: true, a: a || 'baixo', s: s || .72, f });
  const SERVO = (i, s, a, f) => D.P(0, 0, { c: ['#b08a5a', '#8a7a9a'][i % 2], k: 2, h: i, a: a || 'baixo', s: s || .64, f });
  const PORCO = (x, y, s, f) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')"><path d="M-12 0 V-8 M-4 0 V-8 M6 0 V-8 M12 0 V-8" stroke="#22303c" stroke-width="3"/><ellipse cx="0" cy="-14" rx="18" ry="11" fill="#d99a90" ' + K + '/>' +
    '<ellipse cx="19" cy="-14" rx="5" ry="4.5" fill="#e9b2aa" ' + K + ' stroke-width="1.6"/><path d="M8 -24 l4 -6 2 7Z" fill="#d99a90" ' + K + ' stroke-width="1.6"/><circle cx="12" cy="-18" r="1.3" fill="#22303c"/><path d="M-18 -16 q-6 -2 -4 -7" stroke="#22303c" stroke-width="1.6" fill="none"/></g>';
  const SITIO = (ceu) => D.ceu(ceu || 'day') + D.morros(118, '#c9d49a', '#a8bf74') + D.chao(150, '#c9b27a') + D.casa(226, 152, 66, 52, '#e9d5a8') + D.casa(196, 152, 32, 36, '#dcc490') + D.arvore(306, 158, .8);
  const ESTRADA = '<path d="M0 176 Q120 162 240 172 T320 166 V186 Q240 190 120 184 T0 198Z" fill="#dcc79a" opacity=".9"/>';
  const ROUPA = (x, y) => g(x, y, '<path d="M-9 -26 L-20 -14 L-13 -9 L-9 -13 L-11 8 H11 L9 -13 L13 -9 L20 -14 L9 -26 Q0 -20 -9 -26Z" fill="#7a2f5a" ' + K + '/><path d="M-10 -3 H10" stroke="#ffc83a" stroke-width="4"/>');
  const ANEL = (x, y) => g(x, y, '<circle cx="0" cy="-3" r="9" fill="none" stroke="#22303c" stroke-width="7"/><circle cx="0" cy="-3" r="9" fill="none" stroke="#ffc83a" stroke-width="3.6"/><path d="M-5 -14 h10 l3 -5 l-8 -6 l-8 6z" fill="#c0392b" ' + K + ' stroke-width="1.8"/>');
  const SANDALIAS = (x, y) => g(x, y, [-9, 9].map((dx) => '<ellipse cx="' + dx + '" cy="-4" rx="6.5" ry="12" fill="#a8743c" ' + K + ' stroke-width="2"/><path d="M' + (dx - 5) + ' -6 L' + dx + ' -13 L' + (dx + 5) + ' -6 M' + (dx - 6) + ' 1 H' + (dx + 6) + '" fill="none" stroke="#5a3a1c" stroke-width="2.4"/>').join(''));

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.morros(122) + D.chao(152, '#c9b27a') + D.J(92, 192, { a: 'abertos', s: .92 }) +
          [[164, .72, 1, '#8a6a9a'], [198, .74, 0, '#6b8a5a'], [234, .72, 1, '#b9774a'], [272, .76, 0, '#5a6a7a']].map(([x, s, m, cor], i) => D.P(x, 192, { c: cor, m, v: m ? '#e9d8b4' : 0, k: i % 3, h: i, d: !m, s, f: true })).join(''),
        titulo: T('O filho pródigo'), quem: T('Jesus'), fala: T('Algumas pessoas reclamavam porque Jesus recebia pecadores e comia com eles. Então ele contou esta parábola: "Um homem tinha dois filhos..."'), ref: 'Lucas 15:1-3,11', botao: T('Ouvir a parábola') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SITIO() + g(130, 192, PAI(.82, 'segura')) + g(82, 192, FILHO('rico', .74, 'aponta')) + g(196, 186, IRMAO(.68)),
        sub: T('O pedido do filho'), pergunta: T('O filho mais novo disse: "Pai, quero a minha parte da herança." O que o pai fez?'),
        opcoes: [T('Repartiu os seus bens entre os dois filhos'), T('Mandou o filho trabalhar mais'), T('Deu tudo ao filho mais velho')], certa: 0, ref: 'Lucas 15:12',
        explica: T('Pedir a herança com o pai ainda vivo era uma grande falta de respeito. Mesmo assim, o pai deixou o filho escolher.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('dusk') + D.cidade(152, '#d9b98a') + D.chao(152, '#b99a6a') + g(150, 194, FILHO('rico', .82, 'cima')) + [[92, 0], [206, 1], [246, 2]].map(([x, i]) => D.P(x, 194, { c: ['#a8322a', '#3a7a8a', '#8a6a2a'][i], k: i, h: i, a: 'cima', s: .72, f: i > 0 })).join('') +
          [[176, 188], [184, 191], [120, 190]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="3" fill="#ffd54a" stroke="#22303c" stroke-width="1.2"/>').join(''),
        titulo: T('Uma terra distante'), fala: T('Poucos dias depois, ele juntou tudo o que tinha e viajou para uma terra distante. Lá viveu sem juízo e gastou todo o dinheiro. Então veio uma grande fome naquele lugar, e ele começou a passar necessidade.'), ref: 'Lucas 15:13-14', botao: T('Continuar') });
      if (!c.vivo()) return;
      const CHIQUEIRO = D.ceu('desert') + D.deserto(136) + '<rect y="156" width="320" height="44" fill="#9a7a52"/><ellipse cx="216" cy="188" rx="66" ry="9" fill="#7a5c3a" opacity=".7"/>' +
        '<path d="M0 150 H320 M0 162 H320 ' + [20, 80, 140, 200, 260, 306].map((x) => 'M' + x + ' 142 V172').join(' ') + '" stroke="#6b4a2c" stroke-width="5" stroke-linecap="round"/>' + PORCO(188, 190, .95) + PORCO(242, 186, .8, true) + PORCO(286, 194, .9, true);
      erros += await Painel.escolha(el, { arte: CHIQUEIRO + g(104, 194, FILHO('pobre', .9, 'ora')),
        sub: T('Entre os porcos'), pergunta: T('Ele foi cuidar de porcos e tinha tanta fome que queria comer a comida deles, mas ninguém lhe dava nada. O que ele pensou quando caiu em si?'),
        opcoes: [T('Na casa do meu pai, até os empregados têm comida de sobra'), T('Vou procurar outra cidade para morar'), T('A culpa é toda do meu irmão')], certa: 0, ref: 'Lucas 15:15-17',
        explica: T('Ele percebeu o seu erro. Voltar para casa começou no coração.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: D.ceu('dawn') + D.deserto(140) + ESTRADA + g(150, 188, FILHO('pobre', .9, 'cajado')),
        sub: T('O caminho de volta'), titulo: T('Monte o que o filho resolveu dizer'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Pai, pequei'), T('contra o céu'), T('e contra o senhor.')] : [T('Pai, pequei'), T('contra o céu'), T('e contra o senhor.'), T('Não mereço mais'), T('ser chamado seu filho.')] });
      if (!c.vivo()) return;
      /* o pai corre ao encontro do filho */
      const P = [3, 4, 5][nv], xPai = (n) => 214 - n * (112 / P);
      await Painel.tocar(el, { sub: T('O pai corre'), ref: 'Lucas 15:20', titulo: T('Ele ainda estava longe'), total: P,
        texto: T('O filho ainda vinha longe quando o pai o viu e teve muita compaixão. Toque no pai para ele correr ao encontro do filho.'),
        fim: { titulo: T('Um abraço apertado'), texto: T('O pai correu, abraçou o filho e o beijou, antes mesmo de ele terminar de falar.') },
        desenho: (n) => {
          const fim = n >= P, x = xPai(n);
          const mexe = n ? '<animateTransform attributeName="transform" type="translate" from="' + xPai(n - 1) + ' 192" to="' + x + ' 192" dur=".35s"/>' : '';
          const pai = '<g transform="translate(' + x + ' 192)">' + mexe + PAI(.95, 'abertos', true) + '</g>';
          return { fundo: SITIO('gold') + ESTRADA + g(76, 192, FILHO('pobre', .88, fim ? 'abertos' : 'baixo')) + (fim ? pai : ''),
            alvos: [{ i: n, nome: T('O pai'), area: [x - 28, 126, 56, 72], svg: pai }] };
        } });
      if (!c.vivo()) return;
      /* a melhor roupa, o anel e as sandálias */
      const PRESENTES = [[T('A melhor roupa'), 223, 176, ROUPA], [T('O anel'), 262, 178, ANEL], [T('As sandálias'), 298, 176, SANDALIAS]];
      await Painel.tocar(el, { sub: T('De volta como filho'), ref: 'Lucas 15:22', titulo: T('Depressa!'), total: 3,
        texto: T('O pai disse aos servos: "Depressa! Tragam a melhor roupa e vistam nele. Ponham um anel no seu dedo e sandálias nos seus pés." Toque em cada presente.'),
        fim: { titulo: T('Filho outra vez'), texto: T('Os servos costumavam andar descalços, mas o filho recebeu roupa, anel e sandálias. O pai não o recebeu como servo: recebeu como filho.') },
        desenho: (n, feitos) => ({
          fundo: SITIO() + (n >= 3 ? '' : '<rect x="194" y="136" width="124" height="62" rx="6" fill="#a8743c" ' + K + '/><rect x="200" y="142" width="112" height="50" rx="4" fill="#efe3c8"/>') +
            g(52, 194, PAI(.95, 'segura')) + g(118, 194, FILHO(feitos.includes(0) ? 'novo' : 'pobre', 1.15, n >= 3 ? 'cima' : 'abertos') +
              (feitos.includes(1) && n < 3 ? '<circle cx="25" cy="-41" r="4.4" fill="none" stroke="#ffc83a" stroke-width="2.6"/>' : '') + (feitos.includes(1) && n >= 3 ? '<circle cx="17" cy="-63" r="4.4" fill="none" stroke="#ffc83a" stroke-width="2.6"/>' : '') +
              (feitos.includes(2) ? '<path d="M-11 0 q0 -5 5 -5 q4 0 4 5z M3 0 q0 -5 5 -5 q4 0 4 5z" fill="#c98f4e" stroke="#22303c" stroke-width="1.6"/>' : '')) + g(174, 190, SERVO(0, .72, 'segura', true)),
          alvos: PRESENTES.map(([nome, x, y, svg], i) => ({ i, nome, area: [x - 18, 144, 36, 48], svg: svg(x, y) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const FESTA = SITIO('dusk') + '<rect x="100" y="164" width="92" height="7" rx="2" fill="#a8743c" ' + K + '/><path d="M110 171 V190 M182 171 V190" stroke="#6b4a2c" stroke-width="5"/>' + D.cesto(126, 164, .6, true) + '<path d="M156 164 q-6 -12 6 -14 q12 2 6 14z" fill="#c98a52" ' + K + ' stroke-width="1.8"/>';
      erros += await Painel.escolha(el, { arte: FESTA + g(224, 194, PAI(.86, 'abertos')) + g(278, 194, IRMAO(.84, 'baixo', true)) + g(74, 194, FILHO('novo', .8, 'cima')),
        sub: T('O irmão mais velho'), pergunta: T('Houve música e festa, mas o irmão mais velho ficou com raiva e não quis entrar. O que o pai fez?'),
        opcoes: [T('Saiu e insistiu com ele para entrar'), T('Mandou acabar com a festa'), T('Fechou a porta da casa')], certa: 0, ref: 'Lucas 15:25-32',
        explica: T('O pai disse: "Filho, você está sempre comigo, e tudo o que é meu é seu." Ele amava os dois filhos e saiu para buscar os dois.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SITIO('gold') + g(146, 192, PAI(1, 'abertos')) + g(182, 192, FILHO('novo', .92, 'abertos', true)),
        sub: T('O que Jesus ensinou'), pergunta: T('Nesta parábola, com quem o pai se parece?'),
        opcoes: [T('Com Deus, que se alegra quando alguém se arrepende e volta'), T('Com um rei que castiga os seus servos'), T('Com um patrão que só quer trabalho')], certa: 0, ref: 'Lucas 15:7',
        explica: T('Jesus disse que há alegria no céu por um pecador que se arrepende. Deus espera por nós e nos recebe com amor.') });
      if (!c.vivo()) return;
      if (window.Progresso) Progresso.personagem('filho-prodigo');
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: FESTA + g(224, 194, PAI(.86, 'cima')) + g(74, 194, FILHO('novo', .84, 'cima')) + g(272, 194, SERVO(1, .7, 'cima', true)),
        titulo: T('Perdido e encontrado'), texto: T('O filho achava que não merecia voltar, mas o pai o recebeu com alegria. Quando nos arrependemos, Deus nos perdoa e nos recebe como filhos.'),
        verso: T('Este meu filho estava morto e voltou à vida; estava perdido e foi encontrado.'), ref: 'Lucas 15:24', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
