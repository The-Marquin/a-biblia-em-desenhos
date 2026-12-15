/* A aventura de Jonas (Jonas 1–4). Grande aventura em etapas:
   1. Jonas foge para Társis pelo porto de Jope (1:3). 2. A tempestade (motor arcade, andando pelo convés nas 4 direções):
   ajude os marinheiros a jogar a carga ao mar (1:5) e fuja das ondas. 3. O grande peixe (1:17): monte a oração de Jonas (2:2).
   4. Nínive (motor mundo): leve a mensagem ao povo e ao rei, que se vestem de pano de saco (3:4-8). 5. A planta, o verme e a
   lição: Deus ama até os inimigos (4:6-11). Navio mercante com vela quadrada e ânforas; Nínive com muralha, casas de tijolo e o rio Tigre. */
Jogos.registrar('jonas', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const JONAS = (s, a, f) => D.P(0, 0, { c: '#6c8fb3', b: '#5a3a1a', k: 1, h: 1, a: a || 'baixo', s: s || .55, f }) +
    '<g transform="scale(' + (f ? -1 : 1) * (s || .55) + ' ' + (s || .55) + ')"><path d="M-7 -42 Q-7.5 -34 0 -32.5 Q7.5 -34 7 -42 Q4 -39.5 0 -40 Q-4 -39.5 -7 -42Z" fill="#4a3020" stroke="#22303c" stroke-width="1.2"/></g>';
  /* navio mercante: casco curvo, vela quadrada, remo de leme e ânforas */
  const NAVIO = (x, y, s, inclina) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') rotate(' + (inclina || 0) + ')">' +
    '<path d="M0 -104 V-14" stroke="#6b4423" stroke-width="4"/><path d="M-34 -96 H34" stroke="#6b4423" stroke-width="3"/>' +
    '<path d="M-32 -94 Q0 -86 32 -94 L30 -40 Q0 -34 -30 -40Z" fill="#efe3c8" ' + K + '/><path d="M-31 -78 Q0 -71 31 -78 M-30 -60 Q0 -53 30 -60" stroke="#c9a46a" stroke-width="3" fill="none"/>' +
    '<path d="M-74 -26 Q-60 4 0 6 Q60 4 72 -26 L80 -40 Q74 -28 60 -26 H-62 Q-76 -28 -84 -42Z" fill="#8a5a32" ' + K + '/>' +
    '<path d="M-70 -18 Q0 -8 68 -18 M-62 -8 Q0 0 60 -8" stroke="#5e3b1d" stroke-width="1.8" fill="none"/>' +
    [-40, -28, 30, 42].map((a) => '<path d="M' + a + ' -26 q-4 -6 0 -14 h4 q4 8 0 14Z" fill="#c9774a" stroke="#22303c" stroke-width="1.4"/>').join('') +
    '<path d="M62 -26 L76 14" stroke="#6b4423" stroke-width="3.5" stroke-linecap="round"/><path d="M72 4 l8 12 -6 2Z" fill="#8a5a32" stroke="#22303c" stroke-width="1.4"/></g>';
  /* o grande peixe (Jonas 1:17: um grande peixe), olhando para a direita */
  const PEIXAO = (x, y, s, boca) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-120 0 L-150 -34 L-146 0 L-150 34Z" fill="#4f6f80" ' + K + '/>' +
    '<path d="M-124 0 C-100 -50 40 -64 96 -18 Q110 -6 112 0 Q110 6 96 18 C40 64 -100 50 -124 0Z" fill="#5f8496" ' + K + '/>' +
    '<path d="M-110 6 C-60 40 40 44 96 16 Q60 34 -20 36 Q-80 30 -110 6Z" fill="#c7d6de" opacity=".8"/>' +
    [...Array(7)].map((_, i) => '<path d="M' + (-80 + i * 22) + ' -24 q8 8 0 16" stroke="#46677a" stroke-width="1.6" fill="none"/>').join('') +
    '<path d="M-10 -44 Q10 -70 30 -46Z" fill="#4f6f80" ' + K + ' stroke-width="2"/><path d="M0 26 Q14 46 30 28Z" fill="#4f6f80" ' + K + ' stroke-width="2"/>' +
    (boca ? '<path d="M112 0 L84 -12 L84 14Z" fill="#7a2f2a" ' + K + ' stroke-width="2"/>' : '<path d="M112 0 Q100 4 86 6" stroke="#22303c" stroke-width="2.5" fill="none"/>') +
    '<circle cx="78" cy="-14" r="6" fill="#fff" stroke="#22303c" stroke-width="2"/><circle cx="79.5" cy="-14" r="3" fill="#22303c"/><path d="M58 -24 Q66 0 58 22" stroke="#46677a" stroke-width="2" fill="none"/></g>';
  const CHUVA = (seed) => { const r = rnd(seed); let s = '<g class="jg-chuva" stroke="#cfe4f5" stroke-width="1.4" stroke-linecap="round" opacity=".7">'; for (let i = 0; i < 60; i++) s += '<path d="M' + (r() * 340 - 10).toFixed(0) + ' ' + (r() * 220 - 20).toFixed(0) + ' l-4 12"/>'; return s + '</g>'; };
  const ONDAS = (y, cor) => '<g class="jg-onda">' + [0, 1, 2].map((i) => '<path d="M-20 ' + (y + i * 18) + ' q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="' + cor + '" stroke-width="2.5" opacity=".6"/>').join('') + '</g>';
  const ANFORA = '<path d="M-5 -12 h10 v3 q7 4 6 12 q-1 9 -11 12 q-10 -3 -11 -12 q-1 -8 6 -12Z" fill="#c9774a" ' + K + ' stroke-width="1.8"/><path d="M-5 -9 q-6 0 -6 5 M5 -9 q6 0 6 5" stroke="#22303c" stroke-width="1.5" fill="none"/>';
  const SACO = '<path d="M-9 10 Q-12 -4 -5 -9 L-3 -13 H3 L5 -9 Q12 -4 9 10Z" fill="#c9b07a" ' + K + ' stroke-width="1.8"/><path d="M-4 -10 H4" stroke="#6b4423" stroke-width="2"/>';
  const CAIXA = '<rect x="-10" y="-9" width="20" height="18" fill="#a87444" ' + K + ' stroke-width="1.8"/><path d="M-10 0 H10 M-3 -9 V9" stroke="#6e4524" stroke-width="1.4"/>';
  const ONDA = '<path d="M-18 8 Q-14 -14 4 -14 Q16 -14 18 -2 Q10 -8 4 -2 Q12 2 14 8Z" fill="#3f86c0" ' + K + ' stroke-width="1.8"/><path d="M-10 2 q4 -8 12 -8" stroke="#d8eefa" stroke-width="2" fill="none"/>';
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    const JOPE = D.ceu('day') + D.mar(120, '#2f86c6') + '<path d="M0 124 H140 V200 H0Z" fill="#d9c08a"/><path d="M140 124 h14 v76 h-14Z" fill="#a39885" ' + K + '/>' + D.casa(8, 124, 36, 30, '#e7d2a0') + D.casa(48, 124, 30, 40, '#d9c08a') + NAVIO(230, 140, .8);
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('sunset') + D.morros(140, '#b8a678', '#9e8c62') + D.chao(160, '#c9b27a') + '<g transform="translate(160 194)">' + JONAS(1, 'ora') + '</g>',
        titulo: T('A aventura de Jonas'), quem: T('Deus'), fala: T('Vá depressa à grande cidade de Nínive e anuncie a minha mensagem, pois a maldade dela chegou até mim.'), ref: 'Jonas 1:2', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: JOPE + '<g transform="translate(112 168)">' + JONAS(.7, 'baixo', true) + '</g>',
        titulo: T('Jonas fugiu'), fala: T('Mas Jonas fugiu para o outro lado: desceu a Jope, pagou a passagem e embarcou num navio para Társis.'), ref: 'Jonas 1:3', botao: T('Embarcar') });
      if (!c.vivo()) return;
      await tempestade();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('storm') + CHUVA(4) + D.mar(130, '#2c5f8f') + ONDAS(140, '#9cc3e0') + '<g class="jg-boia">' + NAVIO(160, 150, .8, -6) + '</g>' + '<g transform="translate(150 132)">' + JONAS(.45, 'abertos') + '</g>',
        titulo: T('Joguem-me ao mar'), quem: T('Jonas'), fala: T('Peguem-me e joguem-me ao mar, e ele se acalmará. Sei que é por minha causa que veio esta grande tempestade.'), ref: 'Jonas 1:12', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + '<rect y="60" width="320" height="140" fill="#2f6fae"/>' + ONDAS(64, '#bfe0f5') + PEIXAO(150, 140, .8, true) + '<g transform="translate(238 136) rotate(-30)">' + JONAS(.32, 'abertos') + '</g>' + NAVIO(250, 64, .35),
        titulo: T('O grande peixe'), fala: T('O mar se acalmou. E o Senhor fez que um grande peixe engolisse Jonas. Ele ficou dentro do peixe três dias e três noites.'), ref: 'Jonas 1:17', botao: T('Continuar') });
      if (!c.vivo()) return;
      const DENTRO = '<rect width="320" height="200" fill="#3a2a30"/>' + [...Array(7)].map((_, i) => '<path d="M' + (20 + i * 46) + ' 0 Q' + (10 + i * 46) + ' 100 ' + (20 + i * 46) + ' 200" stroke="#6e4f58" stroke-width="7" fill="none" opacity=".8"/>').join('') +
        '<path d="M0 170 Q160 150 320 172 V200 H0Z" fill="#4f6f80" opacity=".7"/>' + '<g transform="translate(160 182)">' + JONAS(1, 'ora') + '</g>' +
        '<path d="M140 128 q-8 -10 2 -18 q8 -8 -2 -16 M178 126 q8 -10 -2 -18" stroke="#5c8a3a" stroke-width="3" fill="none" stroke-linecap="round"/>';
      erros += await Painel.montar(el, { arte: DENTRO, sub: T('Dentro do grande peixe'), titulo: T('Monte a oração de Jonas'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Na minha angústia'), T('clamei ao Senhor,'), T('e ele me respondeu.')] : [T('Na minha angústia'), T('clamei ao Senhor,'), T('e ele me respondeu.'), T('A salvação'), T('vem do Senhor!')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.mar(120, '#2f86c6') + D.chao(150, '#d9c08a') + PEIXAO(120, 128, .55, true) + '<g transform="translate(226 186)">' + JONAS(.8, 'abertos') + '</g>',
        titulo: T('Em terra firme'), fala: T('O Senhor deu ordem ao peixe, e ele vomitou Jonas em terra firme. Deus falou de novo: "Vá a Nínive". Desta vez, Jonas obedeceu.'), ref: 'Jonas 3:3', botao: T('Ir a Nínive') });
      if (!c.vivo()) return;
      await ninive();
      if (!c.vivo()) return;
      const PLANTA = D.ceu('day') + '<path d="M0 150 H320 V200 H0Z" fill="#d9c08a"/>' + D.casa(220, 150, 60, 34, '#c9a46a') + D.casa(270, 150, 40, 44, '#b8925a') +
        '<path d="M60 186 V120 Q70 100 90 110" stroke="#6b8a3a" stroke-width="4" fill="none"/>' + [[50, 112], [74, 102], [96, 114], [62, 126]].map(([x, y]) => '<path d="M' + x + ' ' + y + ' q12 -16 26 -4 q-12 14 -26 4Z" fill="#6aa84f" stroke="#22303c" stroke-width="1.5"/>').join('') +
        '<g transform="translate(80 188)">' + JONAS(.8, 'baixo') + '</g>';
      await Painel.conversa(el, { arte: PLANTA, titulo: T('A planta e o verme'), fala: T('Jonas ficou irritado porque Deus perdoou Nínive. Deus fez crescer uma planta para lhe dar sombra; depois, um verme a secou.'), ref: 'Jonas 4:6-7', botao: T('Continuar') });
      if (!c.vivo()) return;
      const ops = [T('Porque Deus é misericordioso e ama todas as pessoas, até os inimigos.'), T('Porque Jonas pediu a Deus.'), T('Porque o povo de Nínive sempre foi bom.')];
      erros += await Painel.escolha(el, { arte: PLANTA, sub: T('Para pensar'), pergunta: T('Por que Deus perdoou Nínive?'),
        opcoes: nv === 0 ? ops.slice(0, 2) : ops, certa: 0, embaralhar: true, ref: 'Jonas 4:11',
        explica: T('Deus perguntou a Jonas: "Não deveria eu ter pena desta grande cidade?" Ele quer que todos se arrependam e vivam.') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('jonas'); Progresso.lugar('Nínive'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: D.ceu('day') + D.mar(130, '#2f86c6') + ONDAS(140, '#bfe0f5') + PEIXAO(110, 172, .5) + D.chao(160, '#d9c08a') + '<g transform="translate(240 192)">' + JONAS(.9, 'cima') + '</g>',
        titulo: T('Deus é misericordioso!'), texto: T('Jonas aprendeu que não dá para fugir de Deus, e que Deus ama todas as pessoas e dá uma nova chance a quem se arrepende.'),
        verso: T('Tu és Deus misericordioso e compassivo, muito paciente e cheio de amor.'), ref: 'Jonas 4:2', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- 2. a tempestade: jogar a carga ao mar ---------- */
    function tempestade() {
      return new Promise((pronto) => {
        const META = [10, 15, 22][nv];
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Os marinheiros ficaram com medo e jogaram a carga ao mar para deixar o navio mais leve. Pegue a carga que rola pelo convés!')) + ' ' + c.biblia('Jonas 1:5') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        const fundo = D.ceu('storm') + CHUVA(8) + '<rect y="96" width="320" height="104" fill="#2c5f8f"/>' + ONDAS(100, '#9cc3e0') +
          '<path d="M-10 118 H330 L320 200 H0Z" fill="#a87444" stroke="#22303c" stroke-width="2.5"/>' + [130, 146, 162, 178, 194].map((y) => '<path d="M0 ' + y + ' H320" stroke="#7d522c" stroke-width="1.4"/>').join('') +
          '<path d="M160 0 V118" stroke="#6b4423" stroke-width="6"/><path d="M110 18 Q160 30 210 18 L206 70 Q160 80 114 70Z" fill="#efe3c8" opacity=".85" ' + K + '/>' + CHUVA(13);
        atual = Arcade.criar(caixa, {
          rotulo: T('O convés do navio na tempestade'), fundo,
          jogador: { svg: '<g transform="translate(160 182)">' + D.P(0, 0, { c: '#7a5a3a', b: '#5e3b1d', k: 2, a: 'abertos', s: .5 }) + '</g>', y: 166, larg: 30, alt: 34, cima: 130, baixo: 178 },
          tempo: nv === 0 ? 0 : [0, 35, 40][nv], vidas: nv === 0 ? 0 : 3,
          acabou: (e) => e.pegos >= META,
          dica: T('Ande pelo convés (setas, W A S D, toque ou botões) e pegue a carga. Fuja das ondas!'),
          intervalo: (t) => Math.max(.45, 1.1 - t / 60),
          nasce: () => {
            if (nv > 0 && Math.random() < .3) { const esq = Math.random() < .5; return { svg: ONDA, x: esq ? -20 : 340, y: 132 + Math.random() * 44, vx: (esq ? 1 : -1) * (70 + Math.random() * 40), r: 13, bom: false, aviso: T('Uma onda! O navio quase se partiu.') }; }
            const esq = Math.random() < .5;
            return { svg: [ANFORA, SACO, CAIXA][(Math.random() * 3) | 0], x: esq ? -16 : 336, y: 130 + Math.random() * 46, vx: (esq ? 1 : -1) * (40 + Math.random() * 40), vy: (Math.random() - .5) * 20, r: 11, gira: (esq ? 1 : -1) * 90, pontos: 1 };
          },
          aoFim: (e) => { erros += e.errados; setTimeout(pronto, 300); }
        });
      });
    }

    /* ---------- 4. Nínive: levar a mensagem ---------- */
    function ninive() {
      return new Promise((pronto) => {
        const W = 960, H = 600, RIO = 70;
        const r = rnd(17);
        let casas = '';
        for (let i = 0; i < 26; i++) {
          const x = 110 + (i % 7) * 120 + r() * 30, y = 150 + Math.floor(i / 7) * 120 + r() * 30;
          if (Math.abs(x - 520) < 120 && y < 200) continue;
          casas += D.casa(x, y, 46 + r() * 20, 30 + r() * 16, ['#c9a46a', '#d9b87a', '#b8925a'][i % 3]);
        }
        const fundo = '<rect width="' + W + '" height="' + H + '" fill="#e2c995"/>' +
          '<path d="M0 0 H' + RIO + ' V' + H + ' H0Z" fill="#4f9bd0"/><path d="M20 40 q10 -4 20 0 M30 300 q10 -4 20 0 M16 500 q10 -4 20 0" stroke="#d8eefa" stroke-width="2" fill="none"/>' +
          '<rect x="' + (RIO + 4) + '" y="4" width="' + (W - RIO - 8) + '" height="' + (H - 8) + '" fill="none" stroke="#b08a52" stroke-width="10"/>' +
          '<path d="M' + (RIO + 4) + ' 4 H' + (W - 4) + ' V' + (H - 4) + ' H' + (RIO + 4) + 'Z" fill="none" stroke="#22303c" stroke-width="2"/>' +
          [...Array(20)].map((_, i) => '<path d="M' + (160 + i * 40) + ' 300 h18" stroke="#cdb27a" stroke-width="2"/>').join('') +
          '<g transform="translate(520 132)"><rect x="-70" y="-10" width="140" height="22" fill="#c9a46a" ' + K + '/><rect x="-52" y="-30" width="104" height="22" fill="#d9b87a" ' + K + '/><rect x="-34" y="-50" width="68" height="22" fill="#e7cc90" ' + K + '/><rect x="-12" y="4" width="24" height="8" fill="#6b4a2c"/></g>' +
          casas + D.palmeira(240, 560, .8) + D.palmeira(820, 540, .8) + D.palmeira(880, 220, .7);
        const LUGAR = [[240, 230], [400, 330], [700, 250], [860, 400], [300, 470], [560, 430], [760, 520], [180, 380]];
        const n = nv === 0 ? 4 : 8;
        const cores = ['#e8503a', '#3aa6dd', '#7cc36b', '#d9a441', '#c57b8f', '#8b5aa8', '#6c8fb3', '#f08a3a'];
        const pessoa = (i, saco) => D.P(0, 0, saco ? { c: '#7d6a55', b: '#5a4a3a', k: i % 4, s: .5, a: 'ora' } : { c: cores[i], k: i % 4, s: .5, v: i % 2 ? '#efe3c8' : undefined }) +
          (saco ? '<ellipse cx="0" cy="1" rx="12" ry="3" fill="#8a8680" opacity=".7"/>' : '');
        const objs = LUGAR.slice(0, n).map(([x, y], i) => ({ id: 'p' + i, x, y, raio: 26, svg: '<g transform="translate(-8 0)">' + pessoa(i) + '</g><g transform="translate(9 2)">' + pessoa((i + 3) % 8) + '</g>' }));
        objs.push({ id: 'rei', x: 520, y: 160, raio: 30, svg: D.P(0, 0, { c: '#8b2a5a', b: '#d9b13b', k: 2, s: .55 }) + '<path d="M-6 -33 l2 -5 2 3 2 -4 2 4 2 -3 2 5Z" fill="#ffc83a" stroke="#22303c" stroke-width="1" transform="scale(.55) translate(0 -2)"/>' });
        const falou = {}; let primeira = true, fim = false;
        const hud = document.createElement('div'); hud.className = 'contador mu-hud';
        const atualizar = () => { const k = Object.keys(falou).length; hud.innerHTML = '<span>📣 ' + c.esc(T('Pessoas avisadas')) + ' <b>' + Math.min(k, n + 1) + '/' + (n + 1) + '</b></span>'; };
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Ande pela grande cidade e leve a mensagem de Deus ao povo e ao rei.')) + ' ' + c.biblia('Jonas 3:4') + '</p>';
        el.appendChild(hud); atualizar();
        const caixa = document.createElement('div'); el.appendChild(caixa);
        const faltam = () => objs.filter((o) => !falou[o.id]);
        atual = Mundo.criar(caixa, {
          largura: W, altura: H, fundo, rotulo: T('A grande cidade de Nínive'),
          jogador: { x: 520, y: 560, svg: JONAS() },
          objetos: objs,
          bloqueado: (x) => x < RIO + 14,
          alvo: () => { const f = faltam(); if (!f.length) return null; const j = atual ? atual.jogador : { x: 0, y: 0 }; return f.reduce((a, b) => Math.hypot(a.x - j.x, a.y - j.y) < Math.hypot(b.x - j.x, b.y - j.y) ? a : b); },
          perto: (ob) => {
            if (fim || falou[ob.id]) return;
            falou[ob.id] = 1; atualizar(); c.som('pessoa');
            const i = +ob.id.slice(1);
            const depois = () => {
              if (ob.id === 'rei') atual.tirar('rei'), atual.por({ id: 'rei2', x: 520, y: 160, raio: -1, svg: D.P(0, 0, { c: '#7d6a55', b: '#5a4a3a', k: 2, s: .55, a: 'ora' }) + '<ellipse cx="0" cy="1" rx="12" ry="3" fill="#8a8680" opacity=".7"/>' });
              else atual.tirar(ob.id), atual.por({ id: 's' + i, x: ob.x, y: ob.y, raio: -1, svg: '<g transform="translate(-8 0)">' + pessoa(i, 1) + '</g><g transform="translate(9 2)">' + pessoa((i + 3) % 8, 1) + '</g>' });
              if (!faltam().length) {
                fim = true;
                atual.painel((cx) => Painel.conversa(cx, { arte: D.ceu('day') + D.chao(150, '#e2c995') + '<g transform="translate(160 194)">' + D.P(0, 0, { c: '#7d6a55', b: '#5a4a3a', k: 2, s: 1, a: 'abertos' }) + '</g>',
                  quem: T('O rei de Nínive'), fala: T('Que todos se vistam de pano de saco, clamem a Deus e deixem o mau caminho. Talvez Deus tenha compaixão de nós.'), ref: 'Jonas 3:8-9', botao: T('Continuar') }))
                  .then(() => { atual.parar(); pronto(); });
              }
            };
            if (primeira || ob.id === 'rei') {
              primeira = false;
              atual.painel((cx) => Painel.conversa(cx, { quem: T('Jonas'), fala: T('Daqui a quarenta dias, Nínive será destruída!'), ref: 'Jonas 3:4', botao: T('Ok') }))
                .then(() => atual.painel((cx) => Painel.conversa(cx, { fala: ob.id === 'rei' ? T('O rei levantou-se do trono, tirou o manto real, vestiu-se de pano de saco e sentou-se na cinza.') : T('O povo de Nínive creu em Deus. Todos, do maior ao menor, vestiram pano de saco.'), ref: ob.id === 'rei' ? 'Jonas 3:6' : 'Jonas 3:5', botao: T('Continuar') })))
                .then(depois);
            } else depois();
          }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
