/* Gideão e os trezentos (Juízes 6–7). Aventura em etapas:
   1. Os midianitas invadiam Israel e destruíam as colheitas; Gideão malhava o trigo escondido no lagar.
      O anjo do Senhor diz: "O Senhor está com você, homem valente" (6:1-6, 11-12).
   2. O sinal da lã: na primeira noite, orvalho só na lã e o chão seco; na segunda, a lã seca e o chão molhado (6:36-40).
   3. No ribeiro (escolha própria em SVG): Deus separa os que levam a água à boca com a mão; foram trezentos (7:2-7).
   4. As armas: uma trombeta e um jarro vazio com uma tocha dentro, para cada homem (7:16).
   5. A noite (toques próprios em SVG): três grupos em volta do acampamento quebram os jarros, erguem as tochas, tocam as
      trombetas e gritam: "Pela espada do Senhor e de Gideão!" (7:19-22).
   Época: o tempo dos juízes, antes dos reis; o vale de Jezreel e o ribeiro junto à fonte de Harode (7:1). */
Jogos.registrar('gideao', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const GIDEAO = (s, a, f) => D.P(0, 0, { c: '#8a6a3a', b: '#c94f4f', k: 1, h: 3, d: true, a: a || 'baixo', s: s || .6, f });
  const ANJO = (s) => D.P(0, 0, { c: '#fffaf0', k: 0, l: 1, w: 1, s: s || .65 });
  const SOLDADO = (i, s, a, f) => D.P(0, 0, { c: ['#9a7a4a', '#6b8a5a', '#8a5a3a', '#5a7a8a'][i % 4], b: '#4a3020', k: i % 3, h: i % 4, d: i % 2 === 0, s: s || .42, a: a || 'baixo', f });
  const VALE = (ceu) => D.ceu(ceu || 'day') + D.morros(120, '#b5c98a', '#9fb876') + D.chao(150, '#c9b27a');
  /* tendas dos midianitas no vale, com camelos (Juízes 6:5; 7:12) */
  const ACAMPAMENTO = (y, s) => [40, 110, 190, 260].map((x, i) => D.tenda(x, y + (i % 2) * 6, s || .55, ['#6a4a3a', '#8a5a3a', '#5a4030', '#7a5a42'][i])).join('') + D.camelo(150, y + 14, .45) + D.camelo(232, y + 18, .4, true);
  /* o lagar: um buraco na pedra, onde se pisavam as uvas (Gideão malhava o trigo ali, escondido) */
  const LAGAR = '<path d="M90 200 V168 Q160 150 230 168 V200Z" fill="#a39a8a" ' + K + '/><path d="M110 200 V176 Q160 164 210 176 V200Z" fill="#6a5a4a" ' + K + '/>';
  const JARRO = (x, y, s, aceso) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + (aceso ? D.fogo(0, -8, .5) + '<rect x="-2" y="-8" width="4" height="16" fill="#8a5a32" stroke="#22303c" stroke-width="1.4"/>' :
    '<path d="M-7 -12 h14 v3 q7 5 7 12 q0 9 -14 9 q-14 0 -14 -9 q0 -7 7 -12Z" fill="#c98a52" ' + K + ' stroke-width="1.8"/><path d="M-3 -14 q3 -6 6 0" fill="#ffb040" stroke="#22303c" stroke-width="1.2"/>') + '</g>';
  const TROMBETA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-14 2 Q-2 -2 8 -10 Q14 -12 16 -6 Q12 2 -14 6Z" fill="#e8d6b0" ' + K + ' stroke-width="1.8"/></g>';
  /* palco com partes para tocar (sem role=img, para o leitor de tela achar os botões) */
  const PALCO = (conteudo, rotulo) => '<svg class="cena gd-palco" viewBox="0 0 320 200" aria-label="' + rotulo + '">' + conteudo + '</svg>';
  let atual = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: VALE() + ACAMPAMENTO(150) + '<path d="M0 200 V176 H320 V200Z" fill="#b5a06a"/>' + [20, 70, 280].map((x) => '<path d="M' + x + ' 196 l6 -14 l6 14" stroke="#c9a23a" stroke-width="3" fill="none"/>').join(''),
        titulo: T('Gideão e os trezentos'), fala: T('Os israelitas fizeram o que era mau aos olhos do Senhor. Durante sete anos, os midianitas invadiram a terra com os seus camelos, como uma nuvem de gafanhotos, e destruíam as colheitas. O povo clamou ao Senhor.'), ref: 'Juízes 6:1-6', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: VALE() + LAGAR + '<g transform="translate(160 186)">' + GIDEAO(.65, 'segura') + '</g>' + D.arvore(260, 168, .8) + '<g transform="translate(262 170)">' + ANJO(.6) + '</g>',
        titulo: T('Escondido no lagar'), quem: T('O anjo do Senhor'), fala: T('Gideão estava malhando o trigo no lagar, escondido dos midianitas. O anjo do Senhor apareceu e disse: "O Senhor está com você, homem valente. Vá com a força que você tem e livre Israel."'), ref: 'Juízes 6:11-14', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* o sinal da lã (6:36-40) */
      const LA = (molhada, chaoMolhado) => D.ceu('dawn') + '<rect y="140" width="320" height="60" fill="' + (chaoMolhado ? '#8a9a7a' : '#d9c48a') + '"/>' + (chaoMolhado ? [30, 80, 230, 290, 120, 200].map((x, i) => '<circle cx="' + x + '" cy="' + (160 + (i % 3) * 12) + '" r="2.5" fill="#bfe6fa"/>').join('') : '') +
        '<path d="M120 170 Q160 150 200 170 Q190 186 160 184 Q130 186 120 170Z" fill="' + (molhada ? '#d6e2ea' : '#f4efe2') + '" ' + K + '/>' + (molhada ? '<path d="M150 186 v8 M168 186 v10" stroke="#6fb8e8" stroke-width="3" stroke-linecap="round"/>' : '') +
        '<g transform="translate(60 196)">' + GIDEAO(.7, 'ora') + '</g>';
      const ops1 = [T('A lã molhada e o chão seco'), T('A lã seca e o chão molhado'), T('Tudo seco')];
      erros += await Painel.escolha(el, { arte: LA(true, false), sub: T('O sinal da lã'), pergunta: T('Gideão pôs uma lã de ovelha no chão e pediu um sinal a Deus. Como estava tudo na primeira manhã?'),
        opcoes: ops1, certa: 0, ref: 'Juízes 6:37-38', explica: T('A lã estava tão molhada de orvalho que Gideão torceu e encheu uma tigela de água, e o chão em volta estava seco.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: LA(false, true), sub: T('O sinal da lã'), pergunta: T('Gideão pediu mais um sinal, ao contrário. Como estava tudo na segunda manhã?'),
        opcoes: [T('A lã seca e o chão molhado'), T('A lã molhada e o chão seco'), T('Tudo molhado')], certa: 0, ref: 'Juízes 6:39-40', explica: T('Naquela noite, Deus fez assim: só a lã ficou seca, e o chão em volta estava todo molhado de orvalho.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: VALE() + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => '<g transform="translate(' + (30 + i * 36) + ' ' + (180 + (i % 2) * 10) + ')">' + SOLDADO(i, .4) + '</g>').join(''),
        titulo: T('Gente demais'), quem: T('O Senhor'), fala: T('Você tem gente demais. Se eu entregar os midianitas a vocês, Israel vai se gabar e dizer que venceu pela própria força. Leve o povo até a água, e lá eu vou separá-los.'), ref: 'Juízes 7:2, 4', botao: T('Ir até a água') });
      if (!c.vivo()) return;
      erros += await ribeiro();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: VALE('dusk') + [0, 1, 2].map((i) => '<g transform="translate(' + (110 + i * 50) + ' 194)">' + SOLDADO(i, .5) + '</g>').join(''),
        titulo: T('Só trezentos'), quem: T('O Senhor'), fala: T('Com os trezentos homens que levaram a água à boca com a mão eu vou livrar vocês. Todos os outros podem voltar para casa.'), ref: 'Juízes 7:7', botao: T('Continuar') });
      if (!c.vivo()) return;
      const opsA = [{ t: T('Uma trombeta e um jarro vazio com uma tocha dentro'), svg: TROMBETA(-14, 4, 1) + JARRO(14, 6, .9) }, { t: T('Uma espada e um escudo'), svg: '<path d="M-14 10 L6 -12 M2 -12 h6 v6" stroke="#6b7680" stroke-width="4"/><circle cx="12" cy="6" r="9" fill="#a0703f" ' + K + ' stroke-width="1.8"/>' }, { t: T('Um arco e flechas'), svg: '<path d="M-10 -14 Q8 0 -10 14" stroke="#8a5a32" stroke-width="3" fill="none"/><path d="M-10 0 H16" stroke="#22303c" stroke-width="2"/>' }];
      erros += await Painel.escolha(el, { arte: VALE('night') + D.estrelas(30, 9, 100) + '<g transform="translate(160 196)">' + GIDEAO(.75, 'segura') + '</g>' + TROMBETA(120, 160, 1.2) + JARRO(206, 164, 1.1), sub: T('As armas de Gideão'),
        pergunta: T('Gideão dividiu os trezentos em três grupos. O que ele pôs nas mãos de cada um?'), opcoes: opsA, certa: 0, ref: 'Juízes 7:16',
        explica: T('Cada homem recebeu uma trombeta e um jarro vazio, com uma tocha acesa escondida dentro. Não era um exército forte: a vitória viria de Deus.') });
      if (!c.vivo()) return;
      erros += await noite();
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: VALE('night') + ACAMPAMENTO(150, .5) + [0, 1, 2, 3, 4].map((i) => JARRO(30 + i * 64, 120, .9, true)).join(''),
        sub: T('O grito'), titulo: T('Monte o que os trezentos gritaram'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Pela espada'), T('do Senhor'), T('e de Gideão!')] : [T('Pela espada'), T('do Senhor'), T('e'), T('de Gideão!')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: VALE('dawn') + '<g transform="translate(160 194)">' + GIDEAO(.8, 'cima') + '</g>' + [0, 1, 2, 3].map((i) => '<g transform="translate(' + (60 + i * 66) + ' 196)">' + SOLDADO(i, .45, 'cima') + '</g>').join(''),
        titulo: T('A vitória era do Senhor'), fala: T('Cada um ficou no seu lugar em volta do acampamento. O Senhor fez os midianitas se atacarem uns aos outros, e todo o exército fugiu. Israel teve paz durante quarenta anos, enquanto Gideão viveu.'), ref: 'Juízes 7:21-22; 8:28', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('gideao'); Progresso.lugar('Fonte de Harode'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: VALE('sunset') + '<g transform="translate(160 194)">' + GIDEAO(.85, 'cima') + '</g>' + TROMBETA(110, 150, 1.3) + JARRO(212, 156, 1.2, true),
        titulo: T('Com a força de Deus'), texto: T('Gideão se achava o menor da sua família, mas Deus estava com ele. Com trezentos homens, trombetas e jarros, Deus mostrou que a vitória vem dele, e não do tamanho do exército.'),
        verso: T('O Senhor está com você, homem valente.'), ref: 'Juízes 6:12', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- no ribeiro: tocar nos que levam a água à boca com a mão ---------- */
    function ribeiro() {
      return new Promise((pronto) => {
        const N = [6, 8, 10][nv], ALVOS = [2, 3, 4][nv];
        const quem = c.embaralhar([...Array(N)].map((_, i) => i < ALVOS));
        let achados = 0, errosR = 0;
        const W = 320 / N;
        /* de pé, curvado, levando a mão com água à boca; ou de joelhos, com o rosto na água */
        const homem = (i, mao) => {
          const x = W * i + W / 2, sc = N > 8 ? .6 : .72;
          return '<g class="gd-h" data-i="' + i + '" tabindex="0" role="button" aria-label="' + esc(T('Homem {n}', { n: i + 1 })) + '">' + '<rect x="' + (x - W / 2 + 1) + '" y="80" width="' + (W - 2) + '" height="110" fill="transparent"/>' +
            (mao ? '<g transform="translate(' + x + ' 166)">' + SOLDADO(i, sc, 'segura') + '</g><path d="M' + (x + 4) + ' ' + (166 - 66 * sc) + ' q5 -7 10 0 q-5 8 -10 0Z" fill="#6fb8e8" stroke="#22303c" stroke-width="1.2"/>'
              : '<g transform="translate(' + (x - 6) + ' 180) rotate(50)">' + SOLDADO(i, sc, 'baixo') + '</g>') + '</g>';
        };
        el.innerHTML = '<div class="painel-jogo"><p class="jg-sub">' + esc(T('No ribeiro')) + ' ' + c.biblia('Juízes 7:5-6') + '</p>' +
          '<p class="jg-fala">' + esc(T('Deus disse a Gideão: separe os que levam a água à boca com a mão. Toque nesses homens: são {n}.', { n: ALVOS })) + '</p>' +
          '<div class="jg-arte gd-ribeiro">' + PALCO(VALE() + '<path d="M0 168 Q80 160 160 170 T320 166 V200 H0Z" fill="#4aa3d8"/>' + quem.map((m, i) => homem(i, m)).join(''), esc(T('Homens bebendo água no ribeiro'))) + '</div>' +
          '<p class="jn-retorno" role="status" aria-live="polite"></p></div>';
        const ret = el.querySelector('.jn-retorno');
        const tocar = (g) => {
          if (!c.vivo() || g.classList.contains('feito')) return;
          const i = +g.dataset.i;
          if (quem[i]) {
            g.classList.add('feito'); achados++; c.som('acerto');
            g.insertAdjacentHTML('beforeend', '<circle cx="' + (W * i + W / 2) + '" cy="88" r="7" fill="#2b8044" stroke="#fff" stroke-width="2"/><path d="M' + (W * i + W / 2 - 3) + ' 88 l2 3 l4 -6" stroke="#fff" stroke-width="2" fill="none"/>');
            ret.textContent = T('Certo! {n} de {t}.', { n: achados, t: ALVOS });
            if (achados >= ALVOS) { ret.textContent = T('Muito bem! Estes levaram a água à boca com a mão, como Deus disse.'); setTimeout(() => pronto(Math.min(3, errosR)), 1400); }
          } else { errosR++; c.som('erro'); ret.textContent = T('Esse se ajoelhou para beber com o rosto na água. Procure os que levam a água à boca com a mão.'); }
        };
        el.querySelectorAll('.gd-h').forEach((g) => {
          g.addEventListener('click', () => tocar(g));
          g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tocar(g); } });
        });
      });
    }

    /* ---------- a noite: os três grupos quebram os jarros, erguem as tochas e tocam as trombetas ---------- */
    function noite() {
      return new Promise((pronto) => {
        const GR = [[50, 'esq'], [160, 'meio'], [270, 'dir']], feitos = [];
        const cena = () => VALE('night') + D.estrelas(36, 12, 100) + ACAMPAMENTO(150, .5) + GR.map(([x], i) => {
          const f = feitos.includes(i);
          return '<g class="gd-g" data-i="' + i + '" tabindex="0" role="button" aria-label="' + esc(T('Grupo {n}', { n: i + 1 })) + '"><rect x="' + (x - 46) + '" y="60" width="92" height="80" fill="transparent"/>' +
            [-24, 0, 24].map((dx, k) => '<g transform="translate(' + (x + dx) + ' ' + (130 + (k % 2) * 4) + ')">' + SOLDADO(i * 3 + k, .32, f ? 'cima' : 'segura') + '</g>' + (f ? JARRO(x + dx + 8, 92, .7, true) + TROMBETA(x + dx - 8, 104, .6) : JARRO(x + dx + 8, 118, .55))).join('') + '</g>';
        }).join('');
        const desenhar = () => {
          el.innerHTML = '<div class="painel-jogo"><p class="jg-sub">' + esc(T('A noite do ataque')) + ' ' + c.biblia('Juízes 7:19-20') + '</p>' +
            '<p class="jg-fala">' + esc(feitos.length >= 3 ? T('Os três grupos quebraram os jarros, ergueram as tochas e tocaram as trombetas!') : T('No meio da noite, os três grupos cercaram o acampamento. Toque em cada grupo para quebrar os jarros, erguer as tochas e tocar as trombetas.')) + '</p>' +
            '<div class="jg-arte">' + PALCO(cena(), esc(T('Os três grupos em volta do acampamento'))) + '</div>' +
            (feitos.length >= 3 ? '<div class="btns"><button class="btn sol" type="button" data-ok>' + esc(T('Continuar')) + '</button></div>' : '') + '</div>';
          el.querySelectorAll('.gd-g').forEach((g) => {
            const ir = () => { const i = +g.dataset.i; if (!c.vivo() || feitos.includes(i)) return; feitos.push(i); c.som('acerto'); desenhar(); };
            g.addEventListener('click', ir);
            g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(); } });
          });
          const ok = el.querySelector('[data-ok]'); if (ok) { ok.focus({ preventScroll: true }); ok.onclick = () => pronto(0); }
        };
        desenhar();
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
