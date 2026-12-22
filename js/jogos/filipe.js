/* Filipe e o etíope (Atos 8:26-40). Aventura em etapas:
   1. Um anjo manda Filipe para a estrada deserta de Jerusalém a Gaza (8:26). 2. Quem vinha na carruagem (8:27-28).
   3. Encontrar na estrada (motor cena-busca) a carruagem, os cavalos, o rolo, a água e a bolsa de viagem.
   4. "O senhor entende o que está lendo?" (8:30-31). 5. Montar Isaías 53:7, o texto que ele lia (8:32).
   6. Ligar Isaías 53 ao que aconteceu com Jesus (8:35). 7. O batismo e a alegria (8:36-39).
   Época: século 1. "Etiópia" era o reino de Cuxe (Meroé), ao sul do Egito; "Candace" era o título das suas rainhas. Este Filipe é um dos sete de Atos 6:5, não o apóstolo. */
Jogos.registrar('filipe', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const FILIPE = (s, a, f) => D.P(0, 0, { c: '#3a7a8a', b: '#c9a46a', k: 1, h: 0, d: true, a: a || 'baixo', s: s || .86, f });
  const ETIOPE = (s, a, f) => D.P(0, 0, { c: '#f2ead6', b: '#d9a62b', k: '#6f4528', h: '#1c1410', u: '#c0532b', a: a || 'baixo', s: s || .86, f });
  const ROLO = (x, y, s) => D.rolo(x, y, s || .5);
  const CAVALO = (x, y, s, cor) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-20 -22 L-22 0 M-13 -20 L-12 0 M12 -20 L11 0 M19 -22 L22 0" stroke="#22303c" stroke-width="7.5" stroke-linecap="round"/><path d="M-20 -22 L-22 -1 M-13 -20 L-12 -1 M12 -20 L11 -1 M19 -22 L22 -1" stroke="' + cor + '" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M-25 -34 Q-38 -30 -34 -10" fill="none" stroke="#2f2018" stroke-width="5" stroke-linecap="round"/><path d="M-26 -30 Q-26 -42 -10 -41 H8 Q16 -44 22 -58 L28 -66 L31 -60 Q44 -52 46 -46 Q44 -40 36 -42 Q32 -44 30 -40 Q28 -20 18 -18 H-16 Q-26 -20 -26 -30Z" fill="' + cor + '" ' + K + '/>' +
    '<path d="M27 -65 Q14 -58 10 -42 Q20 -46 24 -56Z" fill="#2f2018"/><circle cx="34" cy="-54" r="1.7" fill="#22303c"/><path d="M41 -42 L38 -56 M36 -42 L30 -36" stroke="#a8322a" stroke-width="2.4"/></g>';
  const RODA = (x, y, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#d9b98a" ' + K + ' stroke-width="4"/>' + [0, 45, 90, 135].map((a) => '<path d="M' + (x - r) + ' ' + y + ' H' + (x + r) + '" stroke="#6b4a2c" stroke-width="2.6" transform="rotate(' + a + ' ' + x + ' ' + y + ')"/>').join('') + '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#d9a62b" ' + K + ' stroke-width="1.8"/>';
  /* carruagem coberta, com quem está dentro; largura de -46 a 46, chão em 0 */
  const CARRUAGEM = (x, y, dentro) => g(x, y, '<path d="M-40 -78 Q0 -94 40 -78 L36 -72 H-36Z" fill="#a8322a" ' + K + '/><path d="M-34 -72 V-40 M34 -72 V-40" stroke="#22303c" stroke-width="5"/><path d="M-34 -72 V-40 M34 -72 V-40" stroke="#d9a62b" stroke-width="2.4"/>' + (dentro || '') +
    '<path d="M-42 -42 H42 L36 -14 H-36Z" fill="#8a4a2a" ' + K + '/><path d="M-38 -34 H38" stroke="#d9a62b" stroke-width="3"/><path d="M42 -20 H64" stroke="#6b4a2c" stroke-width="4"/>' + RODA(-20, -14, 14) + RODA(22, -14, 14));
  const PASSAGEIRO = (a) => g(-2, -20, ETIOPE(.78, a || 'segura')) + ROLO(-2, -49, .5);
  const ESTRADA = (ceu) => D.ceu(ceu || 'day') + D.deserto(128) + '<path d="M0 158 Q90 146 170 154 T320 150 V188 Q200 180 100 190 T0 192Z" fill="#dcc08a"/><path d="M0 170 Q90 158 170 166 T320 163" stroke="#b9965a" stroke-width="2" fill="none" opacity=".7"/>';
  const AGUA = (x, y, s) => g(x, y, '<g transform="scale(' + (s || 1) + ')"><ellipse rx="40" ry="10" fill="#5a9ac8" ' + K + '/><path d="M-22 -1 q6 -4 12 0 t12 0 M2 4 q5 -3 10 0" stroke="#dff1fa" stroke-width="2" fill="none"/><path d="M-38 -4 q-3 -10 -6 -13 M-34 -6 q0 -10 1 -15 M36 -4 q3 -10 6 -13" stroke="#5a8a3a" stroke-width="3" fill="none" stroke-linecap="round"/></g>');
  const BOLSA = (x, y) => g(x, y, '<path d="M-10 -10 Q0 -26 10 -10" fill="none" stroke="#22303c" stroke-width="3.4"/><path d="M-12 -12 H12 L14 3 Q0 8 -14 3Z" fill="#a8743c" ' + K + '/><path d="M-12 -6 Q0 0 12 -6" stroke="#5a3a1c" stroke-width="2" fill="none"/>');
  const DENTRO = '<rect width="320" height="200" fill="#efdcb4"/><path d="M0 0 H320 V26 Q160 54 0 26Z" fill="#a8322a" ' + K + '/><path d="M0 34 Q160 62 320 34" fill="none" stroke="#d9a62b" stroke-width="3"/><rect y="52" width="320" height="74" fill="url(#g-day)" opacity=".7"/><path d="M0 126 V96 Q90 76 180 92 T320 86 V126Z" fill="#e7bd72"/><path d="M36 28 V128 M284 28 V128" stroke="#22303c" stroke-width="9"/><path d="M36 28 V128 M284 28 V128" stroke="#d9a62b" stroke-width="5"/>';
  const BORDA = '<path d="M0 168 H320 V200 H0Z" fill="#8a4a2a" ' + K + '/><path d="M0 178 H320" stroke="#d9a62b" stroke-width="4"/>';
  const LAGO = D.ceu('day') + D.deserto(112) + '<path d="M0 142 Q80 130 160 138 T320 134 V200 H0Z" fill="#5a9ac8"/><path d="M0 142 Q80 130 160 138 T320 134" stroke="#cfe8f6" stroke-width="3" fill="none"/>' + D.palmeira(286, 136, .8) + D.arbusto(26, 142, .8);
  const NAAGUA = '<path d="M0 172 Q80 164 160 170 T320 168 V200 H0Z" fill="#5a9ac8" opacity=".86"/><path d="M0 172 Q80 164 160 170 T320 168" stroke="#dff1fa" stroke-width="2.6" fill="none"/>';
  let atual = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('dawn') + D.deserto(140) + '<g opacity=".9">' + D.casa(8, 146, 30, 26) + D.casa(36, 146, 24, 36, '#f1dcae') + '</g>' + D.raios(214, 70, '#fff6c8', .18) + g(204, 150, D.P(0, 0, { c: '#fffaf0', k: 0, l: 1, w: 1, a: 'aponta', s: .95 })) + g(118, 192, FILIPE(.96, 'abertos')),
        titulo: T('Filipe e o etíope'), quem: T('O anjo'), fala: T('Filipe anunciava Jesus na Samaria quando um anjo do Senhor lhe disse: "Vá para o sul, para a estrada deserta que desce de Jerusalém a Gaza." Filipe se levantou e foi.'), ref: 'Atos 8:26-27', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: ESTRADA() + CARRUAGEM(120, 188, PASSAGEIRO()) + CAVALO(218, 188, .95, '#8a5a3a') + CAVALO(240, 192, .95, '#b98a5a'),
        sub: T('Na estrada de Gaza'), pergunta: T('Numa carruagem vinha um homem importante da Etiópia, que tinha ido a Jerusalém para adorar a Deus. Qual era o trabalho dele?'),
        opcoes: [T('Cuidar de todo o tesouro da rainha'), T('Vender camelos na feira'), T('Comandar soldados romanos')], certa: 0, ref: 'Atos 8:27-28',
        explica: T('Ele servia a Candace, título das rainhas da Etiópia. Veio de muito longe para adorar a Deus e, na volta, lia o livro do profeta Isaías.') });
      if (!c.vivo()) return;
      await estrada();
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: ESTRADA() + CARRUAGEM(152, 186, PASSAGEIRO('segura')) + CAVALO(250, 186, .95, '#8a5a3a') + CAVALO(272, 190, .95, '#b98a5a') + g(58, 194, FILIPE(.98, 'aponta')),
        sub: T('Filipe corre até a carruagem'), pergunta: T('O Espírito disse a Filipe que chegasse perto da carruagem. Ele correu, ouviu o homem lendo Isaías e perguntou: "O senhor entende o que está lendo?" O que o homem respondeu?'),
        opcoes: [T('Como vou entender, se ninguém me explicar?'), T('Entendo tudo, pode ir embora'), T('Este livro não me interessa')], certa: 0, ref: 'Atos 8:29-31',
        explica: T('Ele foi humilde e pediu ajuda. Convidou Filipe para subir e sentar ao seu lado.') });
      if (!c.vivo()) return;
      const LEITURA = DENTRO + g(108, 196, ETIOPE(1.5, 'segura')) + g(214, 196, FILIPE(1.5, 'baixo', true)) + ROLO(150, 154, 1.35) + BORDA;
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
      erros += await Painel.escolha(el, { arte: ESTRADA() + AGUA(276, 176, 1.05) + '<g transform="translate(48 164) scale(.78)">' + CARRUAGEM(0, 0, '') + CAVALO(98, 0, .95, '#8a5a3a') + CAVALO(116, 4, .95, '#b98a5a') + '</g>' + g(206, 196, ETIOPE(.96, 'aponta')) + g(170, 196, FILIPE(.94, 'baixo')),
        sub: T('Água no caminho'), pergunta: T('Eles chegaram a um lugar onde havia água. O que o homem disse?'),
        opcoes: [T('Olhe, aqui há água! Por que não posso ser batizado?'), T('Vamos dar água aos cavalos e voltar'), T('Vou pensar nisso outro dia')], certa: 0, ref: 'Atos 8:36',
        explica: T('Ele creu em Jesus e não quis esperar. Mandou parar a carruagem ali mesmo.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: LAGO + g(140, 194, ETIOPE(1.02, 'ora')) + g(184, 194, FILIPE(1.02, 'segura', true)) + NAAGUA,
        titulo: T('O batismo'), fala: T('Os dois desceram até a água, e Filipe o batizou. Quando saíram da água, o Espírito do Senhor levou Filipe para outro lugar. O homem não o viu mais, mas seguiu o seu caminho cheio de alegria.'), ref: 'Atos 8:38-39', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('filipe'); Progresso.lugar('Gaza'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: ESTRADA('gold') + CARRUAGEM(120, 188, g(-2, -20, ETIOPE(.8, 'cima'))) + CAVALO(218, 188, .95, '#8a5a3a') + CAVALO(240, 192, .95, '#b98a5a'),
        titulo: T('Cheio de alegria'), texto: T('Deus mandou Filipe a uma estrada deserta por causa de uma só pessoa. Ele ama gente de todos os povos, e nós também podemos falar de Jesus a alguém.'),
        verso: T('Então Filipe, começando por essa passagem da Escritura, anunciou-lhe as boas-novas de Jesus.'), ref: 'Atos 8:35', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- a estrada de Jerusalém a Gaza ---------- */
    function estrada() {
      return new Promise((pronto) => {
        const alvos = [
          { nome: T('O rolo de Isaías'), x: 150, y: 108, r: 13, svg: '' },
          { nome: T('Os cavalos'), x: 252, y: 128, r: 24, svg: CAVALO(238, 152, .8, '#8a5a3a') + CAVALO(258, 156, .8, '#b98a5a') },
          { nome: T('A água'), x: 60, y: 184, r: 22, svg: AGUA(60, 186, .85) },
          { nome: T('Filipe'), x: 34, y: 136, r: 18, svg: g(34, 162, FILIPE(.8, 'abertos')) },
          { nome: T('As rodas da carruagem'), x: 152, y: 144, r: 15, svg: '' },
          { nome: T('A bolsa de viagem'), x: 288, y: 184, r: 14, svg: BOLSA(288, 190) }
        ].slice(0, [4, 5, 6][nv]);
        el.innerHTML = '<p class="jg-sub">' + esc(T('A estrada passava pelo deserto, e quase ninguém andava por ali. Encontre as coisas da cena.')) + ' ' + c.biblia('Atos 8:26-30') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Busca.criar(caixa, {
          titulo: T('A estrada de Gaza'), cena: ESTRADA() + D.palmeira(100, 146, .7) + D.pedra(196, 188, 12) + CARRUAGEM(152, 158, PASSAGEIRO()) + alvos.map((a) => a.svg).join(''), alvos,
          dica: T('Toque em cada coisa da lista quando a encontrar.'), ajuda: nv === 0 ? 10 : 20,
          aoFim: (e) => { erros += Math.min(3, e.erros || 0); setTimeout(() => pronto(0), 700); }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
