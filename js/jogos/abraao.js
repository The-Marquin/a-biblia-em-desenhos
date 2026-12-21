/* A jornada de Abraão (Gênesis 12–22). Aventura em etapas:
   1. O chamado em Harã: Abrão tinha 75 anos e partiu com Sarai, Ló e tudo o que tinham (12:1-5).
   2. A viagem pela terra de Canaã (motor mundo), levantando altares ao Senhor: Siquém, junto ao carvalho de Moré (12:6-7),
      entre Betel e Ai (12:8) e Hebrom, junto aos carvalhos de Manre (13:18). No caminho, Abrão e Ló se separam sem briga (13:8-11).
   3. "Conte as estrelas, se puder": assim será a sua descendência; Abrão creu no Senhor (15:5-6).
   4. Os três visitantes em Manre: pão, coalhada, leite e um bezerro; "existe alguma coisa difícil demais para o Senhor?" (18:6-14).
   5. Isaque nasce: o nome quer dizer "ele ri" (21:1-6). 6. O monte Moriá: "Deus mesmo providenciará o cordeiro" (22:8, 13-14).
   Época: pastores seminômades em tendas de pelo de cabra, com ovelhas e jumentos; Harã fica junto ao rio Balique, no norte. */
Jogos.registrar('abraao', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const ABRAO = (s, a, f) => D.P(0, 0, { c: '#8a6a4a', b: '#c9a46a', k: 1, h: 3, d: true, u: '#e8dcc0', a: a || 'cajado', s: s || .55, f });
  const SARAI = (s, a, f) => D.P(0, 0, { c: '#7f6bb0', m: 1, v: '#e9d8b4', k: 1, h: 3, a: a || 'baixo', s: s || .55, f });
  const LO = (s, f) => D.P(0, 0, { c: '#4f7a9a', b: '#c9a46a', k: 1, h: 1, d: true, s: s || .55, f });
  const ISAQUE = (s, a) => D.P(0, 0, { c: '#e7d2a0', b: '#8a5a32', k: 1, h: 1, a: a || 'baixo', s: s || .45 });
  /* tenda de pelo de cabra, escura e comprida, com estacas e cordas */
  const TENDA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-40 0 L-34 -26 Q-14 -32 0 -26 Q14 -32 34 -26 L40 0Z" fill="#4a3a30" ' + K + '/>' +
    '<path d="M-14 0 V-22 H8 V0Z" fill="#2a2018"/><path d="M-34 -26 L-48 2 M34 -26 L48 2" stroke="#8a6a4a" stroke-width="1.5"/><path d="M-36 -12 H36" stroke="#5e4a3c" stroke-width="2" opacity=".7"/></g>';
  /* altar de pedras brutas (Êxodo 20:25), com fogo */
  const ALTAR = (fogo) => '<g>' + [[-12, -6], [0, -6], [12, -6], [-6, -16], [6, -16], [0, -25]].map(([x, y]) => '<ellipse cx="' + x + '" cy="' + y + '" rx="7" ry="5.5" fill="#a39a8a" ' + K + ' stroke-width="2"/>').join('') +
    (fogo ? D.fogo(0, -28, .55) : '') + '</g>';
  const CARVALHO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-5 0 Q-4 -20 -8 -34 H8 Q4 -20 5 0Z" fill="#7a5230" ' + K + ' stroke-width="2"/>' +
    '<path d="M-34 -36 a16 16 0 0 1 14 -24 a20 20 0 0 1 36 -4 a16 16 0 0 1 20 22 a12 12 0 0 1 -10 14 H-26 a10 10 0 0 1 -8 -8Z" fill="#5f8f3e" ' + K + ' stroke-width="2"/></g>';
  const CARNEIRO = (x, y, s) => D.ovelha(x, y, s) + '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M10 -22 q-8 -6 -2 -12 q6 4 4 10 M20 -22 q8 -6 2 -12 q-6 4 -4 10" stroke="#8a6a4a" stroke-width="3" fill="none"/></g>';
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    const HARA = D.ceu('day') + D.morros(110, '#c9b98a', '#b3a06e') + D.chao(140, '#d9c08a') + D.casa(20, 150, 40, 30, '#d9b87a') + D.casa(64, 146, 34, 36, '#e7d2a0') +
      '<path d="M0 172 Q160 160 320 176" stroke="#6fa8d8" stroke-width="7" fill="none"/>' + TENDA(250, 160, .8) + D.ovelha(200, 186, .5) + D.ovelha(226, 190, .45, true);
    (async () => {
      await Painel.conversa(el, { arte: HARA + '<g transform="translate(150 194)">' + ABRAO(1, 'ora') + '</g>',
        titulo: T('A jornada de Abraão'), quem: T('Deus'), fala: T('Saia da sua terra e da casa do seu pai e vá para a terra que eu lhe mostrarei. Farei de você uma grande nação, e por meio de você todos os povos da terra serão abençoados.'), ref: 'Gênesis 12:1-3', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: HARA + '<g transform="translate(130 194)">' + ABRAO(.9) + '</g><g transform="translate(160 194)">' + SARAI(.85) + '</g><g transform="translate(188 194)">' + LO(.85, true) + '</g>',
        titulo: T('Abrão obedeceu'), fala: T('Abrão tinha setenta e cinco anos quando saiu de Harã. Levou Sarai, a sua mulher, Ló, o seu sobrinho, os rebanhos e todos os que trabalhavam com eles, e partiu para Canaã sem saber para onde ia.'), ref: 'Gênesis 12:4-5', botao: T('Partir') });
      if (!c.vivo()) return;
      erros += await viagem();
      if (!c.vivo()) return;
      /* as estrelas */
      await Painel.conversa(el, { arte: D.ceu('night') + D.estrelas(60, 11, 130) + D.chao(160, '#6b5a3e') + TENDA(250, 170, .7) + '<g transform="translate(140 196)">' + ABRAO(.85, 'cima') + '</g>',
        titulo: T('Olhe para o céu'), quem: T('Deus'), fala: T('Olhe para o céu e conte as estrelas, se é que pode contá-las. Assim será a sua descendência.'), ref: 'Gênesis 15:5', botao: T('Contar as estrelas') });
      if (!c.vivo()) return;
      erros += await estrelas();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('night') + D.estrelas(90, 3, 150) + D.chao(160, '#6b5a3e') + '<g transform="translate(160 196)">' + ABRAO(.85, 'ora') + '</g>',
        titulo: T('Abrão creu'), fala: T('Ninguém consegue contar todas as estrelas! Abrão ainda não tinha filhos, mas creu no Senhor, e o Senhor considerou isso como justiça.'), ref: 'Gênesis 15:6', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* os visitantes em Manre */
      const MANRE = D.ceu('day') + D.chao(140, '#d9c08a') + CARVALHO(70, 160, 1.2) + CARVALHO(260, 150, .9) + TENDA(190, 160, .8);
      const ops = [T('Pão fresco, coalhada, leite e um bezerro'), T('Peixe assado e mel'), T('Só um copo de água')];
      erros += await Painel.escolha(el, { arte: MANRE + [0, 1, 2].map((i) => '<g transform="translate(' + (56 + i * 26) + ' 194)">' + D.P(0, 0, { c: '#f3efe4', b: '#c9a46a', k: 1, s: .55 }) + '</g>').join('') + '<g transform="translate(150 194)">' + ABRAO(.6, 'segura') + '</g>',
        sub: T('Três visitantes em Manre'), pergunta: T('No calor do dia, três homens chegaram à tenda de Abraão. O que ele serviu a eles, debaixo da árvore?'),
        opcoes: nv === 0 ? ops.slice(0, 2) : ops, certa: 0, ref: 'Gênesis 18:6-8', explica: T('Abraão correu para recebê-los. Sara fez pães, e ele serviu coalhada, leite e um bezerro bem preparado. Era o Senhor que o visitava.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: MANRE + '<g transform="translate(206 192)">' + SARAI(.55, 'baixo', true) + '</g><g transform="translate(110 194)">' + D.P(0, 0, { c: '#f3efe4', b: '#c9a46a', k: 1, s: .6, a: 'aponta' }) + '</g>',
        titulo: T('Sara riu'), quem: T('O Senhor'), fala: T('Daqui a um ano Sara terá um filho. Existe alguma coisa difícil demais para o Senhor?'), ref: 'Gênesis 18:10, 14', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: MANRE + '<g transform="translate(130 194)">' + ABRAO(.8, 'abertos') + '</g><g transform="translate(166 194)">' + SARAI(.8, 'segura') + '</g>' +
          '<g transform="translate(168 150)"><ellipse cx="0" cy="0" rx="9" ry="6" fill="#f3efe4" stroke="#22303c" stroke-width="1.6"/><circle cx="7" cy="-3" r="4" fill="#e0b48a" stroke="#22303c" stroke-width="1.4"/></g>',
        titulo: T('Nasce Isaque'), fala: T('Deus cumpriu a promessa: Sara teve um filho na velhice de Abraão, e ele o chamou Isaque, que quer dizer "ele ri". Sara disse: Deus me deu motivo para rir de alegria!'), ref: 'Gênesis 21:2-6', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* o monte Moriá */
      const MORIA = D.ceu('dawn') + '<path d="M0 200 L0 150 Q90 80 170 96 Q250 110 320 150 V200Z" fill="#b3a06e" ' + K + '/>' + D.arbusto(236, 132, 1.1, '#6a8f3e');
      await Painel.conversa(el, { arte: MORIA + '<g transform="translate(130 120)">' + ABRAO(.6) + '</g><g transform="translate(156 122)">' + ISAQUE(.5) + '</g>' +
          '<path d="M150 108 l12 -6 M152 104 l12 -6" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/>',
        titulo: T('O monte Moriá'), quem: T('Isaque'), fala: T('Pai, aqui estão o fogo e a lenha, mas onde está o cordeiro?'), ref: 'Gênesis 22:7', botao: T('Ouvir a resposta') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: MORIA + '<g transform="translate(140 120)">' + ABRAO(.6, 'aponta') + '</g>', sub: T('O monte Moriá'), titulo: T('Monte a resposta de Abraão'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Deus mesmo'), T('providenciará'), T('o cordeiro.')] : [T('Deus mesmo'), T('providenciará'), T('o cordeiro'), T('para o holocausto,'), T('meu filho.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: MORIA + CARNEIRO(240, 132, .8) + '<g transform="translate(130 120)">' + ABRAO(.6, 'abertos') + '</g><g transform="translate(160 122)">' + ISAQUE(.5, 'abertos') + '</g>',
        titulo: T('Deus providenciou'), fala: T('O anjo do Senhor chamou do céu, e Isaque foi poupado. Abraão viu um carneiro preso pelos chifres num arbusto e o ofereceu no lugar do filho. Ele chamou aquele lugar de "o Senhor providenciará".'), ref: 'Gênesis 22:11-14', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('abraao'); Progresso.lugar('Harã'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: D.ceu('night') + D.estrelas(80, 9, 140) + D.chao(160, '#6b5a3e') + TENDA(80, 170, .6) + '<g transform="translate(170 196)">' + ABRAO(.8, 'cima') + '</g>',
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
          D.casa(820, 120, 50, 36, '#d9b87a') + D.casa(874, 112, 40, 44, '#e7d2a0') +
          '<path d="M860 140 Q600 160 420 200 Q300 240 290 300 Q300 380 340 400 Q260 470 170 520" stroke="#c9a46a" stroke-width="8" stroke-dasharray="4 14" stroke-linecap="round" fill="none" opacity=".7"/>';
        const LUGARES = [
          { id: 'siquem', x: 290, y: 280, nome: T('Siquém'), arv: CARVALHO(-40, 10, .9), fala: T('Junto ao carvalho de Moré, em Siquém, o Senhor apareceu a Abrão e disse: "À sua descendência darei esta terra". Ali Abrão construiu um altar ao Senhor.'), ref: 'Gênesis 12:6-7' },
          { id: 'betel', x: 340, y: 410, nome: T('Betel'), arv: '', fala: T('Nos montes entre Betel e Ai, Abrão armou a sua tenda, construiu um altar ao Senhor e invocou o nome do Senhor.'), ref: 'Gênesis 12:8' },
          { id: 'hebrom', x: 160, y: 520, nome: T('Hebrom'), arv: CARVALHO(-44, 6, 1) + CARVALHO(44, 0, .8), fala: T('Abrão foi morar junto aos carvalhos de Manre, em Hebrom, e ali também construiu um altar ao Senhor.'), ref: 'Gênesis 13:18' }
        ];
        let prox = 0, errosV = 0;
        const objs = LUGARES.map((l) => ({ id: l.id, x: l.x, y: l.y, raio: 34, svg: l.arv + '<text x="0" y="-46" font-size="15" font-weight="800" fill="#7a5a32" text-anchor="middle">' + c.esc(l.nome) + '</text><circle r="22" fill="#fff" opacity=".25" stroke="#c9a46a" stroke-width="2" stroke-dasharray="5 5"/>' }));
        const hud = document.createElement('div'); hud.className = 'contador mu-hud';
        const atualizar = () => { hud.innerHTML = '<span>🪨 ' + c.esc(T('Altares')) + ' <b>' + prox + '/' + LUGARES.length + '</b></span>'; };
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Leve a caravana de Harã até a terra de Canaã. Em cada lugar que a seta mostrar, Abrão vai levantar um altar ao Senhor.')) + ' ' + c.biblia('Gênesis 12:5-8') + '</p>';
        el.appendChild(hud); atualizar();
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Mundo.criar(caixa, {
          largura: W, altura: H, fundo, rotulo: T('O caminho de Harã até Canaã'),
          jogador: { x: 850, y: 170, svg: ABRAO() },
          objetos: objs,
          alvo: () => LUGARES[prox] || null,
          perto: (ob) => {
            const l = LUGARES[prox]; if (!l || ob.id !== l.id) return;
            prox++; atualizar(); c.som('pessoa');
            atual.tirar(l.id); atual.por({ id: l.id + '-a', x: l.x, y: l.y, raio: -1, svg: l.arv + '<text x="0" y="-46" font-size="15" font-weight="800" fill="#7a5a32" text-anchor="middle">' + c.esc(l.nome) + '</text>' + ALTAR(true) });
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
        atual.seguir(SARAI(.5, 'baixo')); atual.seguir(LO(.5)); atual.seguir(D.ovelha(0, 0, .5)); atual.seguir(D.jumento(0, 0, .45));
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
          D.chao(166, '#4a3e2e') + TENDA(262, 176, .6) + '<g transform="translate(70 196)">' + ABRAO(.55, 'cima') + '</g><g class="ab-alvos"></g></svg></div></div>';
        const g = el.querySelector('.ab-alvos');
        function nova() {
          if (!vivo || !c.vivo()) return;
          const x = 20 + r() * 280, y = 14 + r() * 120;
          g.insertAdjacentHTML('beforeend', '<g class="ab-estrela" tabindex="0" role="button" aria-label="' + c.esc(T('Estrela')) + '" transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ')"><circle r="14" fill="#fff" opacity="0"/>' +
            D.estrela(0, 0, 7, '#fff4b0') + '</g>');
        }
        function contar(s) {
          if (!s || s.classList.contains('ok')) return;
          s.classList.add('ok'); n++; c.som('brilho');
          el.querySelector('.ab-n').textContent = n + '/' + META;
          setTimeout(() => s.remove(), 350);
          if (n >= META) { vivo = false; clearTimeout(tm); setTimeout(() => { if (c.vivo()) pronto(0); }, 600); return; }
          if (!g.querySelector('.ab-estrela:not(.ok)')) nova();
        }
        g.addEventListener('click', (e) => contar(e.target.closest('.ab-estrela')));
        g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); contar(e.target.closest('.ab-estrela')); } });
        nova(); nova();
        const mais = () => { if (!vivo) return; if (g.querySelectorAll('.ab-estrela:not(.ok)').length < 3) nova(); tm = setTimeout(mais, 1400); };
        tm = setTimeout(mais, 1400);
        atual = { parar() { vivo = false; clearTimeout(tm); } };
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
