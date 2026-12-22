/* Elias e o fogo do céu (1 Reis 17–19; 2 Reis 2). Aventura em etapas:
   1. No tempo do rei Acabe, o povo seguia o falso deus Baal. Elias anuncia que não vai chover (1 Rs 16:30-33; 17:1).
   2. O ribeiro de Querite (motor arcade): os corvos trazem pão e carne de manhã e à tarde, e Elias bebe do ribeiro (17:3-6).
   3. Sarepta: a farinha da panela e o azeite da botija da viúva não acabam (17:12-16).
   4. O monte Carmelo (motor construir): o altar de doze pedras, a valeta, a lenha, o novilho e a água, três vezes;
      o fogo do Senhor cai e consome tudo, e o povo diz: "O Senhor é Deus!" (18:30-39).
   5. A chuva: o servo vai olhar o mar sete vezes, até ver uma nuvem pequena como a mão de um homem (18:42-45).
   6. O monte Horebe: o vento, o terremoto, o fogo e, depois, um murmúrio suave (19:11-12).
   7. O carro de fogo: Elias é levado ao céu num redemoinho, e Eliseu pega a capa dele (2 Rs 2:11-13).
   Época: Israel do reino do norte, por volta de 870 a.C.; Elias usava roupa de pelos e um cinto de couro (2 Rs 1:8). */
Jogos.registrar('elias', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const ELIAS = (s, a, f) => D.P(0, 0, { c: '#7a5a3a', b: '#4a3020', k: 1, h: 2, d: true, a: a || 'baixo', s: s || .6, f });
  const ELISEU = (s, a) => D.P(0, 0, { c: '#6c8fb3', b: '#a0703f', k: 2, h: 0, a: a || 'baixo', s: s || .55 });
  const POVO = (i, s, a) => D.P(0, 0, { c: ['#9a8a70', '#b5562a', '#6b8a5a', '#8a6a9a'][i % 4], k: i % 3, h: i % 4, m: i % 2 === 1, v: i % 2 ? '#d9c7a0' : 0, s: s || .42, a: a || 'baixo' });
  const CORVO = (x, y, s, f) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')"><path d="M-14 0 Q-4 -10 8 -4 L16 -6 L12 0 L16 4 L8 3 Q-4 8 -14 0Z" fill="#2a2a33" ' + K + ' stroke-width="1.8"/>' +
    '<path d="M-4 -3 Q2 -16 12 -14 Q6 -8 4 -2Z" fill="#3a3a46" ' + K + ' stroke-width="1.6"/><circle cx="10" cy="-3" r="1.2" fill="#fff"/></g>';
  const PAO = '<ellipse cx="0" cy="0" rx="11" ry="7" fill="#d9a45a" ' + K + ' stroke-width="1.8"/><path d="M-5 -4 q3 3 0 6 M1 -5 q3 3 0 7" stroke="#a8743a" stroke-width="1.4" fill="none"/>';
  const CARNE = '<path d="M-10 -4 Q-6 -10 4 -8 Q12 -4 8 4 Q2 10 -6 6 Q-12 2 -10 -4Z" fill="#b5503a" ' + K + ' stroke-width="1.8"/><path d="M-4 -2 q4 -2 8 0" stroke="#f0d0b0" stroke-width="2" fill="none"/>';
  /* o monte Carmelo, perto do mar */
  const CARMELO = (ceu) => D.ceu(ceu || 'day') + D.mar(150, '#3a8ac0') + '<path d="M0 150 L70 60 L130 96 L200 70 L320 150Z" fill="#7a8a5a" ' + K + '/><path d="M0 200 V150 H320 V200Z" fill="#a39a7a"/>';
  /* o altar, peça por peça (1 Reis 18:31-35) */
  const PEDRAS12 = (() => { let s = ''; for (let f = 0; f < 3; f++) for (let i = 0; i < 4; i++) s += '<rect x="' + (128 + i * 16 + (f % 2) * 4) + '" y="' + (154 - f * 11) + '" width="16" height="11" rx="2" fill="#b0a690" ' + K + ' stroke-width="1.6"/>'; return s; })();
  const PECAS = [
    { id: 'pedras', nome: 'As doze pedras do altar', x: 162, y: 148, r: 20, svg: PEDRAS12 },
    { id: 'valeta', nome: 'A valeta em volta do altar', x: 108, y: 172, r: 14, svg: '<path d="M100 170 Q160 186 224 170" stroke="#22303c" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M100 170 Q160 186 224 170" stroke="#6a5a42" stroke-width="5" fill="none" stroke-linecap="round"/>' },
    { id: 'lenha', nome: 'A lenha arrumada', x: 162, y: 126, r: 16, svg: '<rect x="134" y="124" width="56" height="6" rx="3" fill="#8a5a32" ' + K + ' stroke-width="1.6"/><rect x="138" y="118" width="48" height="6" rx="3" fill="#a0703f" ' + K + ' stroke-width="1.6"/>' },
    { id: 'novilho', nome: 'O novilho em pedaços sobre a lenha', x: 162, y: 110, r: 14, svg: '<path d="M144 116 Q146 104 158 106 Q166 100 176 106 Q184 110 180 116Z" fill="#b5503a" ' + K + ' stroke-width="1.8"/><path d="M152 110 q4 -3 8 0 M166 108 q4 -2 8 1" stroke="#f0d0b0" stroke-width="1.6" fill="none"/>' },
    { id: 'agua', nome: 'Doze cântaros de água, em três vezes', x: 262, y: 150, r: 18, svg: [0, 1, 2, 3].map((i) => '<g transform="translate(' + (244 + (i % 2) * 22) + ' ' + (140 + Math.floor(i / 2) * 22) + ')"><path d="M-6 -10 h12 v3 q6 4 6 10 q0 8 -12 8 q-12 0 -12 -8 q0 -6 6 -10Z" fill="#c98a52" ' + K + ' stroke-width="1.6"/></g>').join('') +
      '<path d="M108 172 Q160 188 220 172" stroke="#6fb8e8" stroke-width="4" fill="none" stroke-linecap="round"/>' }
  ];
  let atual = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.chao(150, '#c9b27a') + D.cidade(150, '#d9c7a0') + '<g transform="translate(250 150)"><rect x="-14" y="-40" width="28" height="40" fill="#8a7a5a" ' + K + '/><path d="M-18 -40 L0 -56 L18 -40Z" fill="#6a5a42" ' + K + '/></g>' +
          '<g transform="translate(110 196)">' + D.P(0, 0, { c: '#8b2a5a', b: '#d9b13b', k: 1, h: 1, d: true, r: 1, s: .6 }) + '</g><g transform="translate(176 196)">' + ELIAS(.75, 'aponta', true) + '</g>',
        titulo: T('Elias e o fogo do céu'), fala: T('O rei Acabe e a rainha Jezabel levaram o povo de Israel a adorar o falso deus Baal. Então o profeta Elias disse a Acabe: pela vida do Senhor, nos próximos anos não vai cair orvalho nem chuva, a não ser pela minha palavra.'), ref: '1 Reis 17:1', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('desert') + D.deserto(150) + '<path d="M60 200 Q120 170 160 180 T320 160" stroke="#4aa3d8" stroke-width="10" fill="none"/>' + CORVO(90, 50, 1) + CORVO(210, 70, .9, true) + '<g transform="translate(150 192)">' + ELIAS(.75, 'cima') + '</g>',
        titulo: T('O ribeiro de Querite'), quem: T('Deus'), fala: T('Esconda-se junto ao ribeiro de Querite. Você vai beber do ribeiro, e eu ordenei aos corvos que lhe tragam comida.'), ref: '1 Reis 17:3-4', botao: T('Ir para o ribeiro') });
      if (!c.vivo()) return;
      await corvos();
      if (!c.vivo()) return;
      /* Sarepta */
      const opsS = [T('Não acabaram até Deus mandar chuva de novo'), T('Acabaram no outro dia'), T('Deram só para uma refeição')];
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.chao(150, '#c9b27a') + D.casa(210, 150, 80, 56, '#e7d2a0') + '<g transform="translate(100 196)">' + ELIAS(.7, 'aponta') + '</g><g transform="translate(150 196)">' + POVO(1, .62, 'segura') + '</g>' +
          '<g transform="translate(176 172)"><path d="M-10 -12 h20 v4 q4 4 4 10 q0 10 -14 10 q-14 0 -14 -10 q0 -6 4 -10Z" fill="#c98a52" ' + K + ' stroke-width="1.8"/></g>',
        sub: T('Sarepta'), pergunta: T('O ribeiro secou, e Deus mandou Elias para a casa de uma viúva em Sarepta. Ela só tinha um punhado de farinha e um pouco de azeite. O que aconteceu com a farinha e o azeite?'),
        opcoes: opsS, certa: 0, ref: '1 Reis 17:14-16', explica: T('Elias disse: a farinha da panela não vai acabar, e o azeite da botija não vai faltar, até o dia em que o Senhor mandar chuva. E foi assim: ela, a família e Elias comeram por muitos dias.') });
      if (!c.vivo()) return;
      /* o monte Carmelo */
      await Painel.conversa(el, { arte: CARMELO() + [0, 1, 2, 3, 4, 5].map((i) => '<g transform="translate(' + (24 + i * 20) + ' 194)">' + POVO(i, .4) + '</g>').join('') + '<g transform="translate(240 194)">' + ELIAS(.8, 'abertos') + '</g>',
        titulo: T('O desafio no monte Carmelo'), quem: T('Elias'), fala: T('Até quando vocês vão ficar indecisos? Se o Senhor é Deus, sigam-no; se Baal é deus, sigam-no. O deus que responder com fogo, esse é o Deus verdadeiro.'), ref: '1 Reis 18:21, 24', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CARMELO('dusk') + '<g transform="translate(-40 0)">' + PEDRAS12 + PECAS[3].svg + '</g>' +
          [0, 1, 2, 3, 4].map((i) => '<g transform="translate(' + (60 + i * 26) + ' 194)">' + D.P(0, 0, { c: '#a0522d', k: i % 3, h: i % 4, s: .45, a: 'cima' }) + '</g>').join(''),
        titulo: T('Os profetas de Baal'), fala: T('Os profetas de Baal clamaram desde a manhã até o meio-dia: "Baal, responda-nos!" Mas não houve voz nem resposta.'), ref: '1 Reis 18:26', botao: T('Agora é a vez de Elias') });
      if (!c.vivo()) return;
      await altar();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CARMELO('dusk') + PECAS.slice(0, 4).map((p) => p.svg).join('') + D.raios(162, 60, '#ffd54a', .25) + D.fogo(162, 112, 1.6) + '<g transform="translate(60 194)">' + ELIAS(.75, 'cima') + '</g>' +
          [0, 1, 2, 3].map((i) => '<g transform="translate(' + (236 + i * 20) + ' 196)">' + POVO(i, .4, 'ora') + '</g>').join(''),
        titulo: T('O fogo do Senhor caiu'), quem: T('Elias'), fala: T('Responde-me, Senhor, para que este povo saiba que tu és Deus! Então o fogo do Senhor caiu e queimou o sacrifício, a lenha, as pedras e a terra, e secou a água da valeta. O povo se prostrou e disse: "O Senhor é Deus! O Senhor é Deus!"'), ref: '1 Reis 18:37-39', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (nv > 0) {
        const opsP = [T('Uma para cada tribo dos filhos de Jacó'), T('Porque era o número de profetas'), T('Porque foram doze anos sem chuva')];
        erros += await Painel.escolha(el, { arte: CARMELO() + PEDRAS12, sub: T('O altar'), pergunta: T('Por que Elias usou doze pedras para fazer o altar?'),
          opcoes: opsP, certa: 0, ref: '1 Reis 18:31', explica: T('Elias pegou doze pedras, uma para cada tribo dos filhos de Jacó. Era um sinal de que todo o povo pertencia ao Senhor.') });
        if (!c.vivo()) return;
      }
      await chuva();
      if (!c.vivo()) return;
      /* o monte Horebe */
      await Painel.conversa(el, { arte: D.ceu('night') + D.estrelas(30, 6, 90) + '<path d="M40 200 L150 50 L270 200Z" fill="#6a5a4a" ' + K + '/><path d="M136 200 V150 a14 14 0 0 1 28 0 V200Z" fill="#2a2026" ' + K + '/><g transform="translate(150 196)">' + ELIAS(.6, 'baixo') + '</g>',
        titulo: T('No monte Horebe'), fala: T('A rainha Jezabel ameaçou Elias, e ele fugiu com medo para o deserto, até o monte Horebe. Lá, numa caverna, Deus mandou que ele saísse e ficasse no monte, porque o Senhor ia passar.'), ref: '1 Reis 19:2-3, 8-11', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: D.ceu('storm') + D.nuvemEscura(90, 40, 1) + '<path d="M40 200 L150 60 L270 200Z" fill="#6a5a4a" ' + K + '/><g transform="translate(150 196)">' + ELIAS(.6, 'ora') + '</g>',
        sub: T('O Senhor passou'), titulo: T('Ponha na ordem o que passou diante de Elias'), texto: T('Toque nas partes na ordem certa.'),
        partes: [T('Um vento forte que partia as pedras,'), T('depois um terremoto,'), T('depois um fogo'), T('e, por fim, um murmúrio suave.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('dawn') + '<path d="M40 200 L150 60 L270 200Z" fill="#6a5a4a" ' + K + '/><g transform="translate(150 196)">' + ELIAS(.6, 'ora') + '</g>',
        titulo: T('Um murmúrio suave'), fala: T('O Senhor não estava no vento, nem no terremoto, nem no fogo. Quando veio o murmúrio suave, Elias cobriu o rosto com a capa e ouviu Deus falar. Deus mostrou que ele não estava sozinho e deu a ele um companheiro: Eliseu.'), ref: '1 Reis 19:11-13, 18-19', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* o carro de fogo */
      await Painel.conversa(el, { arte: D.ceu('sunset') + D.chao(160, '#c9b27a') + '<path d="M0 170 Q160 150 320 172" stroke="#4aa3d8" stroke-width="10" fill="none"/>' + carro(200, 70) + '<g transform="translate(90 196)">' + ELISEU(.75, 'cima') + '</g>',
        titulo: T('O carro de fogo'), fala: T('Elias e Eliseu atravessaram o rio Jordão. Enquanto andavam e conversavam, apareceu um carro de fogo com cavalos de fogo e separou os dois. E Elias subiu ao céu num redemoinho. Eliseu pegou a capa que tinha caído de Elias e continuou a obra de Deus.'), ref: '2 Reis 2:11-13', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('elias'); Progresso.lugar('Monte Carmelo'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CARMELO('sunset') + PECAS.slice(0, 4).map((p) => p.svg).join('') + D.fogo(162, 112, 1.2) + '<g transform="translate(240 194)">' + ELIAS(.8, 'cima') + '</g>',
        titulo: T('O Senhor é Deus!'), texto: T('Elias confiou em Deus diante do rei, no monte Carmelo e também quando teve medo. Deus cuidou dele com os corvos e com a viúva, respondeu com fogo e falou com ele num murmúrio suave.'),
        verso: T('O Senhor é Deus! O Senhor é Deus!'), ref: '1 Reis 18:39', deNovo: () => iniciar(el, c) });
    })();

    /* o carro e os cavalos de fogo, subindo num redemoinho */
    function carro(x, y) {
      return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-70 60 Q-20 40 -30 0 Q-40 -30 10 -40" stroke="#fff3b0" stroke-width="4" fill="none" opacity=".7"/>' +
        D.fogo(-20, 20, .9) + D.fogo(30, 10, 1) + '<path d="M-10 0 H40 V18 H-10Z" fill="#ff8a2a" ' + K + '/><circle cx="2" cy="22" r="9" fill="#ffd54a" ' + K + '/>' +
        '<path d="M40 4 Q60 -10 74 -2 L80 -12 L84 0 Q80 10 66 10 L60 24 M52 10 L46 24" stroke="#22303c" stroke-width="2.4" fill="#ffb040"/>' +
        '<g transform="translate(14 0)">' + ELIAS(.45, 'cima') + '</g></g>';
    }

    /* ---------- os corvos trazem pão e carne ---------- */
    function corvos() {
      return new Promise((pronto) => {
        const META = [6, 10, 14][nv];
        el.innerHTML = '<p class="jg-sub">' + esc(T('Pegue o pão e a carne que os corvos trazem de manhã e à tarde.')) + ' ' + c.biblia('1 Reis 17:6') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        let vez = 0;
        atual = Arcade.criar(caixa, {
          rotulo: T('O ribeiro de Querite'),
          fundo: D.ceu('desert') + D.deserto(150) + '<path d="M0 186 Q80 176 160 186 T320 182 V200 H0Z" fill="#4aa3d8"/>' + D.palmeira(30, 176, .6) + D.palmeira(290, 172, .55),
          jogador: { svg: '<g transform="translate(160 184)">' + ELIAS(.5, 'cima') + '</g>', y: 160, larg: 30, alt: 26 },
          tempo: nv === 0 ? 0 : 50, vidas: 0,
          acabou: (e) => e.pegos >= META,
          dica: T('Mova Elias para os lados (setas, A e D, toque ou botões).'),
          intervalo: (t) => Math.max(.7, 1.3 - t / 80),
          nasce: () => {
            vez++;
            const x = 30 + Math.random() * 260;
            return { svg: (vez % 2 ? PAO : CARNE) + CORVO(0, -22, .7, Math.random() < .5), x, y: -20, vy: 40 + Math.random() * 25 + nv * 8, r: 12, pontos: 1 };
          },
          aoFim: () => setTimeout(pronto, 300)
        });
      });
    }

    /* ---------- o altar no monte Carmelo ---------- */
    function altar() {
      return new Promise((pronto) => {
        el.innerHTML = '<p class="jg-sub">' + esc(T('Elias consertou o altar do Senhor. Monte o altar na ordem em que ele fez.')) + ' ' + c.biblia('1 Reis 18:31-35') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Construir.criar(caixa, {
          titulo: T('O altar do Senhor'), emOrdem: true, pecas: PECAS.map((p) => Object.assign({}, p, { nome: T(p.nome) })),
          cena: CARMELO('dusk'),
          pedido: (i) => T('Agora: {p}', { p: T(PECAS[i].nome) }),
          aoFim: (e) => { erros += Math.min(3, e.erros); setTimeout(pronto, 500); }
        });
      });
    }

    /* ---------- o servo olha o mar sete vezes ---------- */
    function chuva() {
      return new Promise((pronto) => {
        let vezes = 0;
        const cena = (n) => CARMELO(n >= 7 ? 'storm' : 'day') + (n >= 7 ? D.nuvem(270, 110, .35) : '') + '<g transform="translate(110 150)">' + ELIAS(.55, 'ora') + '</g>' +
          '<g transform="translate(' + (n % 2 ? 260 : 200) + ' 196)">' + D.P(0, 0, { c: '#d9c7a0', k: 2, h: 1, s: .5, a: n % 2 ? 'aponta' : 'baixo', f: !(n % 2) }) + '</g>';
        const desenhar = () => {
          const fim = vezes >= 7;
          el.innerHTML = '<div class="painel-jogo jg-conversa"><div class="jg-arte">' + D.cena(cena(vezes), esc(T('O servo olha para o mar'))) + '</div><div class="corpo">' +
            '<p class="jg-sub">' + esc(T('A chuva')) + '</p><h3>' + esc(T(fim ? 'Uma nuvem pequena!' : 'Elias orou no alto do monte')) + '</h3>' +
            '<p class="jg-fala">' + esc(fim ? T('Na sétima vez, o servo disse: "Vem subindo do mar uma nuvem pequena, como a mão de um homem." Logo o céu escureceu com nuvens e vento, e caiu uma grande chuva.') :
              vezes === 0 ? T('Elias se curvou até o chão e disse ao servo: "Vá e olhe para o lado do mar."') : T('O servo voltou e disse: "Não há nada." Elias mandou de novo. Já foram {n} vezes.', { n: vezes })) + '</p>' +
            '<p class="jg-ref">' + c.biblia(fim ? '1 Reis 18:44-45' : '1 Reis 18:42-43') + '</p>' +
            '<div class="btns"><button class="btn sol" type="button" data-ok>' + esc(T(fim ? 'Continuar' : 'Mandar o servo olhar o mar')) + '</button></div></div></div>';
          const b = el.querySelector('[data-ok]'); b.focus({ preventScroll: true });
          b.onclick = () => { if (!c.vivo()) return; if (fim) { pronto(0); return; } vezes++; c.som(vezes >= 7 ? 'acerto' : 'toque'); desenhar(); };
        };
        desenhar();
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
