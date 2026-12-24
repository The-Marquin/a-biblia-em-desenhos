/* A jornada de Abraão (Gênesis 12–22). Aventura em etapas:
   1. O chamado em Harã: Abrão tinha 75 anos e partiu com Sarai, Ló e tudo o que tinham (12:1-5).
   2. A viagem pela terra de Canaã (motor mundo), levantando altares ao Senhor: Siquém, junto ao carvalho de Moré (12:6-7),
      entre Betel e Ai (12:8) e Hebrom, junto aos carvalhos de Manre (13:18). No caminho, Abrão e Ló se separam sem briga (13:8-11).
   3. "Conte as estrelas, se puder": assim será a sua descendência; Abrão creu no Senhor (15:5-6).
   4. Os três visitantes em Manre: pão, coalhada, leite e um bezerro; "existe alguma coisa difícil demais para o Senhor?" (18:6-14).
   5. Isaque nasce: o nome quer dizer "ele ri" (21:1-6). 6. O monte Moriá: "Deus mesmo providenciará o cordeiro" (22:8, 13-14).
   Época: pastores seminômades em tendas de pelo de cabra, com ovelhas e jumentos; Harã fica junto ao rio Balique, no norte. */
Jogos.registrar('abraao', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const ABRAO = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#8a6a4a', b: '#5a3a24', k: 1, h: 3, d: true, u: '#e8dcc0', a: a || 'cajado', s: s || .55, f }), R.LISTRAS + R.barra('#5a3a24', '#e8dcc0') + (mais || ''));
  const SARAI = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#7f6bb0', m: 1, v: '#e9d8b4', k: 1, h: 3, a: a || 'baixo', s: s || .55, f }), R.barra('#4f3f86', '#e9d8b4') + (mais || ''));
  const LO = (s, f) => R.veste(D.P(0, 0, { c: '#4f7a9a', b: '#c9a46a', k: 1, h: 1, d: true, u: '#d9c8a0', s: s || .55, f }), R.LISTRAS + R.barra('#2f5470', '#e8dcc0'));
  const ISAQUE = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#e7d2a0', b: '#8a5a32', k: 1, h: 1, a: a || 'baixo', s: s || .45, f }), R.barra('#a8703c', '#fff3d0') + (mais || ''));
  const VISITANTE = (s, a, f) => R.veste(D.P(0, 0, { c: '#f3efe4', b: '#c9a46a', k: 1, h: 1, u: '#fbf6e8', a: a || 'baixo', s, f }), R.barra('#c9a46a', '#fff'));
  /* feixe de lenha nas costas de Isaque e o fogo na mão de Abraão (Gênesis 22:6) */
  const LENHA = '<path d="M-23 -28 L22 -36 M-23 -34 L22 -41 M-21 -39 L20 -46" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M-23 -28 L22 -36 M-23 -34 L22 -41 M-21 -39 L20 -46" stroke="#8a5a32" stroke-width="4.2" stroke-linecap="round"/><path d="M-17 -42 L-16 -26 M16 -47 L17 -32" stroke="#d9c08a" stroke-width="2.6"/>';
  const BRASA = '<path d="M-16 -18 H-4 L-6 -9 H-14Z" fill="#b5653a" stroke="#22303c" stroke-width="1.5"/>' + D.fogo(-10, -17, .3);
  const BANDEJA = '<path d="M-15 -23 H15 Q12 -18 0 -18 Q-12 -18 -15 -23Z" fill="#a8703c" stroke="#22303c" stroke-width="1.5"/><path d="M-11 -23 q4 -6 8 0Z M-3 -23 q4 -6 8 0Z" fill="#d9a560" stroke="#22303c" stroke-width="1.2"/><path d="M6 -23 v-6 h6 v6Z" fill="#c9774a" stroke="#22303c" stroke-width="1.2"/>';
  const CARVALHO = R.carvalho, TENDA = E.tenda;
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    const HARA = D.ceu('day') + D.sol(284, 30, 13) + D.nuvem(120, 34, .8) + D.morros(112, '#c9b98a', '#b3a06e') + D.chao(142, '#d9c08a') + E.vila(8, 150, .95) + D.palmeira(150, 150, .6) + R.eufrates(152) + E.tenda(256, 182, 1.05) + D.ovelha(212, 190, .8) + D.ovelha(296, 192, .75, true);
    (async () => {
      await Painel.conversa(el, { arte: HARA + E.luz(126, .26) + g(126, 195, 1, ABRAO(1.65, 'ora')),
        titulo: T('A jornada de Abraão'), quem: T('Deus'), fala: T('Saia da sua terra e da casa do seu pai e vá para a terra que eu lhe mostrarei. Farei de você uma grande nação, e por meio de você todos os povos da terra serão abençoados.'), ref: 'Gênesis 12:1-3', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: HARA + E.camelo(46, 190, .95) + g(110, 195, 1, ABRAO(1.5)) + g(156, 195, 1, SARAI(1.4)) + g(198, 194, 1, LO(1.4, true)),
        titulo: T('Abrão obedeceu'), fala: T('Abrão tinha setenta e cinco anos quando saiu de Harã. Levou Sarai, a sua mulher, Ló, o seu sobrinho, os rebanhos e todos os que trabalhavam com eles, e partiu para Canaã sem saber para onde ia.'), ref: 'Gênesis 12:4-5', botao: T('Partir') });
      if (!c.vivo()) return;
      erros += await viagem();
      if (!c.vivo()) return;
      /* as estrelas */
      await Painel.conversa(el, { arte: D.ceu('night') + D.estrelas(60, 11, 130) + D.chao(160, '#6b5a3e') + TENDA(252, 178, 1.2, '#463328') + E.luz(116, .1) + g(116, 196, 1, ABRAO(1.5, 'cima')),
        titulo: T('Olhe para o céu'), quem: T('Deus'), fala: T('Olhe para o céu e conte as estrelas, se é que pode contá-las. Assim será a sua descendência.'), ref: 'Gênesis 15:5', botao: T('Contar as estrelas') });
      if (!c.vivo()) return;
      erros += await estrelas();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('night') + D.estrelas(90, 3, 150) + D.chao(160, '#6b5a3e') + TENDA(262, 180, 1, '#463328') + E.ajoelhado(150, 195, 1.55, '#8a6a4a', ABRAO(1, 'cima')),
        titulo: T('Abrão creu'), fala: T('Ninguém consegue contar todas as estrelas! Abrão ainda não tinha filhos, mas creu no Senhor, e o Senhor considerou isso como justiça.'), ref: 'Gênesis 15:6', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* os visitantes em Manre */
      const MANRE = D.ceu('day') + D.chao(140, '#d9c08a') + D.morros(128, '#c9c08a', '#a9b46e') + D.chao(148, '#d9c08a') + CARVALHO(288, 152, .8) + CARVALHO(64, 160, 1.45) + TENDA(208, 162, 1.25);
      const ops = [T('Pão fresco, coalhada, leite e um bezerro'), T('Peixe assado e mel'), T('Só um copo de água')];
      erros += await Painel.escolha(el, { arte: MANRE + [0, 1, 2].map((i) => g(34 + i * 37, 194, 1, VISITANTE(1.25))).join('') + g(166, 195, 1, ABRAO(1.4, 'segura', true, BANDEJA)),
        sub: T('Três visitantes em Manre'), pergunta: T('No calor do dia, três homens chegaram à tenda de Abraão. O que ele serviu a eles, debaixo da árvore?'),
        opcoes: nv === 0 ? ops.slice(0, 2) : ops, certa: 0, ref: 'Gênesis 18:6-8', explica: T('Abraão correu para recebê-los. Sara fez pães, e ele serviu coalhada, leite e um bezerro bem preparado. Era o Senhor que o visitava.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: MANRE + g(208, 164, 1, SARAI(.92, 'baixo', true)) + g(104, 195, 1, VISITANTE(1.5, 'aponta')) + g(44, 194, 1, ABRAO(1.4, 'baixo')),
        titulo: T('Sara riu'), quem: T('O Senhor'), fala: T('Daqui a um ano Sara terá um filho. Existe alguma coisa difícil demais para o Senhor?'), ref: 'Gênesis 18:10, 14', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: MANRE + g(118, 195, 1, ABRAO(1.55, 'abertos')) + g(178, 195, 1, SARAI(1.5, 'segura', false, R.bebe())) + D.ovelha(268, 190, .9, true),
        titulo: T('Nasce Isaque'), fala: T('Deus cumpriu a promessa: Sara teve um filho na velhice de Abraão, e ele o chamou Isaque, que quer dizer "ele ri". Sara disse: Deus me deu motivo para rir de alegria!'), ref: 'Gênesis 21:2-6', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* o monte Moriá */
      const MORIA = D.ceu('dawn') + E.montanhas(141, '#c79c88') + '<path d="M0 158 Q70 132 160 134 T320 150 V200 H0Z" fill="#b9a26c" ' + K + '/><path d="M20 176 q30 -6 60 0 M190 186 q34 -6 66 0 M120 160 q20 -4 40 0" stroke="#9a8452" stroke-width="2" fill="none"/>' + D.pedra(24, 188, 11, '#a89a7c') + D.pedra(40, 193, 7, '#b8ab8e') + D.pedra(304, 192, 9, '#a89a7c');
      const MOITA = (y) => D.arbusto(262, y, 1.9, '#6a8f3e');
      await Painel.conversa(el, { arte: MORIA + MOITA(156) + g(118, 193, 1, ABRAO(1.5, 'cajado', false, BRASA)) + g(178, 194, 1.3, LENHA) + g(178, 194, 1, ISAQUE(1.3, 'baixo', true)),
        titulo: T('O monte Moriá'), quem: T('Isaque'), fala: T('Pai, aqui estão o fogo e a lenha, mas onde está o cordeiro?'), ref: 'Gênesis 22:7', botao: T('Ouvir a resposta') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: MORIA + MOITA(156) + g(118, 193, 1, ABRAO(1.55, 'cima')) + g(174, 194, 1, ISAQUE(1.3, 'baixo', true)), sub: T('O monte Moriá'), titulo: T('Monte a resposta de Abraão'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Deus mesmo'), T('providenciará'), T('o cordeiro.')] : [T('Deus mesmo'), T('providenciará'), T('o cordeiro'), T('para o holocausto,'), T('meu filho.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: MORIA + E.luz(146, .28) + MOITA(166) + R.carneiro(248, 178, 1.35) + D.arbusto(276, 180, 1, '#7fa34a') + g(112, 193, 1, ABRAO(1.5, 'abertos')) + g(168, 194, 1, ISAQUE(1.3, 'abertos')),
        titulo: T('Deus providenciou'), fala: T('O anjo do Senhor chamou do céu, e Isaque foi poupado. Abraão viu um carneiro preso pelos chifres num arbusto e o ofereceu no lugar do filho. Ele chamou aquele lugar de "o Senhor providenciará".'), ref: 'Gênesis 22:11-14', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('abraao'); Progresso.lugar('Harã'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: D.ceu('night') + D.estrelas(80, 9, 140) + D.chao(160, '#6b5a3e') + TENDA(66, 180, 1.05, '#463328') + D.ovelha(262, 190, .95, true) + D.ovelha(228, 184, .8) + g(160, 196, 1, ABRAO(1.6, 'cima')),
        titulo: T('Abraão, amigo de Deus'), texto: T('Abraão confiou em Deus sem ver o caminho todo, e Deus cumpriu cada promessa. Muitos anos depois, Deus deu o seu próprio Filho, Jesus, o Cordeiro de Deus.'),
        verso: T('Abraão creu em Deus, e isso lhe foi creditado como justiça, e ele foi chamado amigo de Deus.'), ref: 'Tiago 2:23', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- a viagem: de Harã até Hebrom, levantando altares ---------- */
    function viagem() {
      return new Promise((pronto) => {
        const W = 960, H = 600, r = rnd(31);
        let detalhes = '';
        for (let i = 0; i < 40; i++) detalhes += '<circle cx="' + (r() * W).toFixed(0) + '" cy="' + (r() * H).toFixed(0) + '" r="' + (1.5 + r() * 2.5).toFixed(1) + '" fill="#bfa877"/>';
        for (let i = 0; i < 9; i++) detalhes += D.arbusto((60 + r() * 840).toFixed(0), (60 + r() * 500).toFixed(0), .8, '#8aa65a');
        const fundo = '<rect width="' + W + '" height="' + H + '" fill="#e2cf9c"/>' + detalhes +
          '<path d="M960 300 Q820 260 760 340 T620 520 L600 600" stroke="#6fa8d8" stroke-width="18" fill="none" opacity=".85"/>' +
          '<path d="M0 0 H200 Q150 160 60 220 Q20 260 0 300Z" fill="#cfe0a0" opacity=".8"/>' +
          '<path d="M-10 420 Q60 360 120 380 Q180 420 150 600 H-10Z" fill="#cfe0a0" opacity=".8"/>' +
          '<text x="880" y="40" font-size="22" font-weight="800" fill="#7a5a32" text-anchor="middle">' + c.esc(T('Harã')) + '</text>' +
          E.vila(796, 118, 1.05) + D.palmeira(780, 124, .8) + D.palmeira(936, 128, .7) + [[90, 90], [150, 150], [40, 190], [60, 470], [30, 560]].map((p) => CARVALHO(p[0], p[1], .55)).join('') +
          [[700, 420], [668, 520], [830, 300], [760, 300]].map((p, i) => D.palmeira(p[0] + (i > 1 ? 0 : 34), p[1], .7)).join('') + [[470, 330], [520, 100], [430, 520], [840, 460], [600, 60]].map((p) => '<path d="M' + (p[0] - 46) + ' ' + p[1] + ' Q' + (p[0] - 16) + ' ' + (p[1] - 38) + ' ' + p[0] + ' ' + (p[1] - 26) + ' Q' + (p[0] + 26) + ' ' + (p[1] - 40) + ' ' + (p[0] + 52) + ' ' + p[1] + 'Z" fill="#cdb077" stroke="#a88d54" stroke-width="2"/>').join('') +
          '<path d="M860 140 Q600 160 420 200 Q300 240 290 300 Q300 380 340 400 Q260 470 170 520" stroke="#c9a46a" stroke-width="8" stroke-dasharray="4 14" stroke-linecap="round" fill="none" opacity=".7"/>';
        const LUGARES = [
          { id: 'siquem', x: 290, y: 280, nome: T('Siquém'), arv: CARVALHO(-62, 12, .85), fala: T('Junto ao carvalho de Moré, em Siquém, o Senhor apareceu a Abrão e disse: "À sua descendência darei esta terra". Ali Abrão construiu um altar ao Senhor.'), ref: 'Gênesis 12:6-7' },
          { id: 'betel', x: 340, y: 410, nome: T('Betel'), arv: TENDA(-64, 8, .62), fala: T('Nos montes entre Betel e Ai, Abrão armou a sua tenda, construiu um altar ao Senhor e invocou o nome do Senhor.'), ref: 'Gênesis 12:8' },
          { id: 'hebrom', x: 160, y: 520, nome: T('Hebrom'), arv: CARVALHO(-66, 10, .95) + CARVALHO(66, 4, .8), fala: T('Abrão foi morar junto aos carvalhos de Manre, em Hebrom, e ali também construiu um altar ao Senhor.'), ref: 'Gênesis 13:18' }
        ];
        let prox = 0, errosV = 0;
        const objs = LUGARES.map((l) => ({ id: l.id, x: l.x, y: l.y, raio: 34, svg: l.arv + '<text x="0" y="-50" font-size="15" font-weight="800" fill="#5a3a1a" stroke="#f4e6bf" stroke-width="3.5" paint-order="stroke" text-anchor="middle">' + c.esc(l.nome) + '</text><circle r="22" fill="#fff" opacity=".25" stroke="#c9a46a" stroke-width="2" stroke-dasharray="5 5"/>' }));
        const hud = document.createElement('div'); hud.className = 'contador mu-hud';
        const atualizar = () => { hud.innerHTML = '<span>🪨 ' + c.esc(T('Altares')) + ' <b>' + prox + '/' + LUGARES.length + '</b></span>'; };
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Leve a caravana de Harã até a terra de Canaã. Em cada lugar que a seta mostrar, Abrão vai levantar um altar ao Senhor.')) + ' ' + c.biblia('Gênesis 12:5-8') + '</p>';
        el.appendChild(hud); atualizar();
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Mundo.criar(caixa, {
          largura: W, altura: H, fundo, rotulo: T('O caminho de Harã até Canaã'),
          jogador: { x: 850, y: 170, svg: ABRAO(.75) },
          objetos: objs,
          alvo: () => LUGARES[prox] || null,
          perto: (ob) => {
            const l = LUGARES[prox]; if (!l || ob.id !== l.id) return;
            prox++; atualizar(); c.som('pessoa');
            atual.tirar(l.id); atual.por({ id: l.id + '-a', x: l.x, y: l.y, raio: -1, svg: l.arv + '<text x="0" y="-50" font-size="15" font-weight="800" fill="#5a3a1a" stroke="#f4e6bf" stroke-width="3.5" paint-order="stroke" text-anchor="middle">' + c.esc(l.nome) + '</text>' + R.altar(0, 6, .8, true) });
            let p = atual.painel((cx) => Painel.conversa(cx, { titulo: l.nome, fala: l.fala, ref: l.ref, botao: T('Continuar') }));
            if (l.id === 'betel') {
              const ops = [T('Escolha você primeiro: se for para a esquerda, eu vou para a direita'), T('Eu sou o mais velho, então fico com a melhor terra'), T('Vamos brigar até alguém desistir')];
              p = p.then(() => atual.painel((cx) => Painel.conversa(cx, { titulo: T('Abrão e Ló'), fala: T('Os rebanhos de Abrão e de Ló ficaram tão grandes que os pastores começaram a brigar.'), ref: 'Gênesis 13:6-7', botao: T('O que Abrão fez?') })))
                .then(() => atual.painel((cx) => Painel.escolha(cx, { pergunta: T('O que Abrão disse a Ló para não haver briga?'), opcoes: nv === 0 ? ops.slice(0, 2) : ops, certa: 0, ref: 'Gênesis 13:8-9',
                  explica: T('Abrão deixou Ló escolher primeiro. Ló escolheu a planície do Jordão, e Abrão ficou em Canaã. Deus prometeu a Abrão toda aquela terra.') }).then((e) => { errosV += e; })));
            }
            p.then(() => { if (prox >= LUGARES.length) { atual.parar(); pronto(errosV); } });
          }
        });
        atual.seguir(SARAI(.7, 'baixo')); atual.seguir(LO(.7)); atual.seguir(D.ovelha(0, 0, .6)); atual.seguir(E.camelo(0, 0, .55));
      });
    }

    /* ---------- contar as estrelas: tocar em cada estrela que aparece ---------- */
    function estrelas() {
      return new Promise((pronto) => {
        const META = [8, 12, 16][nv], r = rnd(53);
        let n = 0, vivo = true, tm = 0;
        el.innerHTML = '<div class="ab"><p class="jg-sub">' + c.esc(T('Toque nas estrelas que brilham mais forte para contá-las.')) + ' ' + c.biblia('Gênesis 15:5') + '</p>' +
          '<div class="contador"><span>⭐ ' + c.esc(T('Estrelas contadas')) + ' <b class="ab-n">0/' + META + '</b></span></div>' +
          '<div class="ab-palco"><svg class="ab-svg" viewBox="0 0 320 200" role="img" aria-label="' + c.esc(T('O céu estrelado')) + '">' + D.ceu('night') + D.estrelas(70, 21, 140) +
          D.chao(166, '#4a3e2e') + TENDA(262, 184, .85, '#463328') + g(54, 196, 1, ABRAO(.95, 'cima')) + '<g class="ab-alvos"></g></svg></div></div>';
        const ceu = el.querySelector('.ab-alvos');
        function nova() {
          if (!vivo || !c.vivo()) return;
          const x = 20 + r() * 280, y = 14 + r() * 120;
          ceu.insertAdjacentHTML('beforeend', '<g class="ab-estrela" tabindex="0" role="button" aria-label="' + c.esc(T('Estrela')) + '" transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ')"><circle r="14" fill="#fff" opacity="0"/>' +
            D.estrela(0, 0, 7, '#fff4b0') + '</g>');
        }
        function contar(s) {
          if (!s || s.classList.contains('ok')) return;
          s.classList.add('ok'); n++; c.som('brilho');
          el.querySelector('.ab-n').textContent = n + '/' + META;
          setTimeout(() => s.remove(), 350);
          if (n >= META) { vivo = false; clearTimeout(tm); setTimeout(() => { if (c.vivo()) pronto(0); }, 600); return; }
          if (!ceu.querySelector('.ab-estrela:not(.ok)')) nova();
        }
        ceu.addEventListener('click', (e) => contar(e.target.closest('.ab-estrela')));
        ceu.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); contar(e.target.closest('.ab-estrela')); } });
        nova(); nova();
        const mais = () => { if (!vivo) return; if (ceu.querySelectorAll('.ab-estrela:not(.ok)').length < 3) nova(); tm = setTimeout(mais, 1400); };
        tm = setTimeout(mais, 1400);
        atual = { parar() { vivo = false; clearTimeout(tm); } };
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
