/* Ester e o reino (Ester 2–9). Aventura em etapas:
   1. Ester, criada pelo primo Mardoqueu, é escolhida rainha pelo rei Xerxes (Assuero) em Susã (2:7, 17).
   2. Na porta do rei (motor mundo): Mardoqueu descobre o plano de Bigtã e Teres contra o rei e avisa Ester;
      o caso é escrito no livro das crônicas (2:21-23).
   3. Hamã manda matar os judeus, sorteando o dia com o "pur" (3:5-13). "Quem sabe se não foi para um momento como este?" (4:14).
   4. Ester jejua três dias e entra no pátio do rei sem ser chamada; o rei estende o cetro de ouro (4:16; 5:1-2).
   5. O rei sem sono lê as crônicas e honra Mardoqueu (6:1-11). No banquete, Ester revela o plano de Hamã (7:3-6).
   6. Um novo decreto salva os judeus, e a festa de Purim lembra o livramento (8:11; 9:20-22).
   Época: o palácio persa de Susã, com colunas altas de capitéis de touros, tapeçarias e o cetro de ouro. */
Jogos.registrar('ester', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const ESTER = (s, a, f) => g(0, 0, s, R.rainha(a, f));
  const MARDOQUEU = (s, a, f) => R.veste(D.P(0, 0, { c: '#4f7a9a', b: '#c9a46a', k: 1, h: 3, d: true, u: '#efe3c8', a: a || 'baixo', s: s || .75, f }), R.LISTRAS + R.barra('#2f5470', '#e8dcc0') + R.xale('#e8dcc0', '#2f5470'));
  /* vestido de pano de saco, em luto (Ester 4:1) */
  const DE_LUTO = (s, a, f) => R.veste(D.P(0, 0, { c: '#8f7d5e', b: '#5e4a34', k: 1, h: 3, d: true, a: a || 'baixo', s, f }), '<path d="M-7 -30 L-9 -8 M-3 -30 L-4 -8 M3 -30 L4 -8 M7 -30 L9 -8 M-8 -26 H8 M-9 -15 H9 M-10 -9 H10" stroke="#6b5a40" stroke-width="1.200" opacity=".8"/>');
  /* barrete alto de feltro e corrente de ouro */
  const HAMA = (s, a, f) => R.veste(D.P(0, 0, { c: '#2f4a3a', b: '#e3b23c', k: 1, h: '#241712', d: true, a: a || 'baixo', s: s || .6, f }), R.LISTRAS + R.barra('#c94f4f', '#f2cf5b') + '<path d="M-10 -50 Q-12 -66 -1 -67 Q9 -68 10 -50 Q0 -54.500 -10 -50Z" fill="#c94f4f" stroke="#22303c" stroke-width="1.600"/><path d="M-10 -52 Q0 -56.500 10 -52" stroke="#f2cf5b" stroke-width="2.400" fill="none"/><path d="M-6 -36 Q0 -25 6 -36" stroke="#f2cf5b" stroke-width="2" fill="none"/><circle cy="-29.500" r="2.200" fill="#f2cf5b" stroke="#22303c" stroke-width="1"/>');
  const SERVO = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#e7d2a0', b: '#7a3a9a', k: 2, h: '#241712', a: a || 'segura', s, f }), R.barra('#7a3a9a', '#f2cf5b') + '<path d="M-10 -51 Q-10 -61 0 -61 Q10 -61 10 -51 Q0 -55 -10 -51Z" fill="#d9c8a0" stroke="#22303c" stroke-width="1.500"/>' + (mais || ''));
  const POVO = (i, s, a, f, mais) => R.veste(D.P(0, 0, { c: ['#c9503a', '#4a8ab8', '#5f9a58', '#d9a441', '#b8708a'][i % 5], b: '#5e3b1d', k: 1 + i % 2, h: 1, m: i % 2, v: i % 2 ? '#efe3c8' : undefined, u: i % 2 ? undefined : '#e8dcc0', d: i % 4 === 0, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#5e3b1d', '#f4e6bf') + (mais || ''));
  const SALAO = R.salaPersa(), COM_TRONO = SALAO + R.trono(160, 164);
  const NO_TRONO = (a, f) => COM_TRONO + R.noTrono(160, 157, 1.2, '#6f2f8c', R.reiPersa(a, f));
  const ESCURO = '<rect width="320" height="200" fill="#141a3c" opacity=".46"/>';
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: NO_TRONO('abertos') + g(78, 196, 1, ESTER(1.6, 'segura')) + g(250, 196, 1, MARDOQUEU(1.5, 'baixo', true)),
        titulo: T('Ester e o reino'), fala: T('Ester era uma jovem judia, órfã, criada pelo primo Mardoqueu. O rei Xerxes, da Pérsia, gostou mais dela do que de todas as outras jovens e a fez rainha em Susã.'), ref: 'Ester 2:7, 17', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await portao();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: NO_TRONO() + g(76, 196, 1, HAMA(1.65, 'aponta')) + '<path d="M214 178 H290 V184 H284 V197 H278 V184 H226 V197 H220 V184 H214Z" fill="#a8703c" ' + K + ' stroke-width="2"/><path d="M226 177 L230 160 H246 L250 177Z" fill="#c9774a" ' + K + ' stroke-width="2"/><ellipse cx="238" cy="160" rx="8" ry="2.600" fill="#5a3018" stroke="#22303c" stroke-width="1.500"/><path d="M262 168 h9 v9 h-9Z M275 170 h8 v7 h-8Z" fill="#fffaf0" stroke="#22303c" stroke-width="1.600"/><path d="M265 171 h1 M268 174 h1 M279 173.500 h.5" stroke="#22303c" stroke-width="2" stroke-linecap="round"/>',
        titulo: T('O plano de Hamã'), fala: T('Hamã, o homem mais importante do reino, ficou furioso porque Mardoqueu não se ajoelhava diante dele. Ele tirou a sorte, o "pur", para escolher um dia e convenceu o rei a mandar destruir todos os judeus.'), ref: 'Ester 3:5-13', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: D.ceu('dusk') + D.chao(150, '#c9a46a') + E.casa(4, 150, 40, 40, '#c9a878') + E.casa(50, 148, 34, 54, '#d3b47c') + '<rect x="176" y="20" width="150" height="132" fill="#ecdcb6" ' + K + '/><path d="M176 20 H326 V34 H176Z" fill="#2f8f94" ' + K + ' stroke-width="2"/><path d="M186 27 l5 -4 5 4 -5 4Z M206 27 l5 -4 5 4 -5 4Z M226 27 l5 -4 5 4 -5 4Z M246 27 l5 -4 5 4 -5 4Z M266 27 l5 -4 5 4 -5 4Z M286 27 l5 -4 5 4 -5 4Z M306 27 l5 -4 5 4 -5 4Z" fill="#f2cf5b"/><path d="M212 152 V84 a36 36 0 0 1 72 0 V152Z" fill="#6b4a5e" ' + K + '/><path d="M212 152 V84 q0 -20 12 -30 V152Z" fill="#f7f2e4" stroke="#22303c" stroke-width="1.800"/><path d="M284 152 V84 q0 -20 -12 -30 V152Z" fill="#f7f2e4" stroke="#22303c" stroke-width="1.800"/>' +
          R.lampada(190, 146, .9) + '<path d="M200 152 H296 V160 H200Z" fill="#e6d3a2" ' + K + ' stroke-width="2"/>' + g(248, 158, 1, ESTER(1.35, 'ora', true)) + g(62, 196, 1, DE_LUTO(1.6, 'aponta')) + g(148, 196, 1, SERVO(1.4, 'segura', false, '<path d="M-9 -30 H10 V-20 H-9Z" fill="#fbf0d4" stroke="#22303c" stroke-width="1.500"/><path d="M-6 -27 h13 M-6 -23.500 h9" stroke="#b9a37a" stroke-width="1.300"/>')),
        sub: T('Mardoqueu fala com Ester'), titulo: T('Monte o recado de Mardoqueu'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Quem sabe se não foi'), T('para um momento como este'), T('que você se tornou rainha?')] : [T('Quem sabe'), T('se não foi'), T('para um momento como este'), T('que você chegou'), T('à posição de rainha?')] });
      if (!c.vivo()) return;
      const ops = [T('Jejuou três dias e pediu que o povo jejuasse com ela'), T('Fugiu do palácio para se esconder'), T('Pediu que Hamã fosse falar com o rei')];
      erros += await Painel.escolha(el, { arte: SALAO + ESCURO + R.lampada(70, 184, 1.4) + R.lampada(252, 184, 1.4) + E.ajoelhado(160, 195, 1.8, '#8e44a8', R.rainha('ora')),
        sub: T('Três dias de jejum'), pergunta: T('Entrar no pátio do rei sem ser chamada podia custar a vida. O que Ester fez antes?'),
        opcoes: nv === 0 ? ops.slice(0, 2) : ops, certa: 0, ref: 'Ester 4:16', explica: T('Ester disse: jejuem por mim durante três dias. Depois irei falar com o rei, mesmo sendo contra a lei. Se eu tiver de morrer, morrerei.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: NO_TRONO('aponta') + g(246, 196, 1, ESTER(1.6, 'aponta', true)) + R.cetro(187, 97, 125, .75) + g(56, 196, 1.4, R.guarda()),
        titulo: T('O cetro de ouro'), fala: T('No terceiro dia, Ester vestiu as roupas de rainha e ficou no pátio do palácio. Quando o rei a viu, estendeu para ela o cetro de ouro, e Ester tocou na ponta do cetro.'), ref: 'Ester 5:1-2', botao: T('Continuar') });
      if (!c.vivo()) return;
      const opsN = [T('Mandou ler o livro das crônicas do reino'), T('Foi passear no jardim'), T('Chamou os músicos para tocar')];
      erros += await Painel.escolha(el, { arte: SALAO + ESCURO + R.cama(220, 193, 1.45, '#6f2f8c', true) + R.lampada(26, 188, 1.3) + g(94, 196, 1, SERVO(1.6, 'segura', false, '<path d="M-13 -33 H13 V-17 H-13Z" fill="#fbf0d4" stroke="#22303c" stroke-width="1.600"/><path d="M-16 -35 h4 v20 h-4Z M12 -35 h4 v20 h-4Z" fill="#a66a3a" stroke="#22303c" stroke-width="1.400"/><path d="M-9 -29 H9 M-9 -25 H9 M-9 -21 H4" stroke="#b9a37a" stroke-width="1.400"/>')),
        sub: T('Uma noite sem sono'), pergunta: T('Naquela noite o rei não conseguiu dormir. O que ele fez?'),
        opcoes: nv === 0 ? opsN.slice(0, 2) : opsN, certa: 0, ref: 'Ester 6:1-3', explica: T('No livro estava escrito que Mardoqueu tinha salvado a vida do rei. Ele nunca tinha recebido nenhuma honra, e o rei mandou honrá-lo diante de toda a cidade.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SALAO + '<path d="M96 158 V122 Q130 112 164 122 V158Z" fill="#e3b23c" ' + K + '/><path d="M102 154 V127 Q130 119 158 127 V154Z" fill="#7a3a9a" ' + K + ' stroke-width="1.800"/>' + R.noTrono(130, 160, 1.3, '#6f2f8c', R.reiPersa('abertos')) + g(204, 176, 1, ESTER(1.45, 'aponta')) + g(278, 182, 1, HAMA(1.4, 'ora', true)) +
          '<path d="M36 176 H248 V184 H238 V198 H230 V184 H54 V198 H46 V184 H36Z" fill="#a8703c" ' + K + '/><path d="M32 171 H252 V178 H32Z" fill="#f7f2e4" ' + K + ' stroke-width="2"/>' + R.taca(62, 169, 1.3) + R.taca(172, 169, 1.3) + '<path d="M82 171 q0 -12 13 -12 q13 0 13 12Z" fill="#d9a560" ' + K + ' stroke-width="1.800"/><path d="M88 163 q3 -2 6 0 M96 163 q3 -2 6 0" stroke="#a8743c" stroke-width="1.500" fill="none"/><path d="M120 171 Q122 160 137 160 Q152 160 154 171Z" fill="#7a3a8a" ' + K + ' stroke-width="1.800"/><circle cx="130" cy="162" r="4" fill="#c94f4f" stroke="#22303c" stroke-width="1.500"/><circle cx="141" cy="161" r="4" fill="#8fae4a" stroke="#22303c" stroke-width="1.500"/>',
        titulo: T('O banquete da rainha'), quem: T('Ester'), fala: T('Se o rei se agrada de mim, poupe a minha vida e a vida do meu povo. Fomos vendidos para ser destruídos. O inimigo é este mau Hamã!'), ref: 'Ester 7:3-6', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.sol(160, 28, 13) + D.chao(146, '#d9c08a') + E.casa(-6, 152, 58, 62, '#d9bd88', '#c94f4f') + E.casa(56, 150, 42, 46, '#e6cd9c') + E.casa(222, 150, 44, 50, '#d3b47c', '#3a6fb5') + E.casa(268, 152, 58, 66, '#e0c590') + '<path d="M46 84 Q160 130 272 82" stroke="#5a7a3a" stroke-width="3" fill="none"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => '<circle cx="' + (62 + i * 24.500) + '" cy="' + (105.500 - Math.pow((i - 4) / 4, 2) * 15).toFixed(1) + '" r="4" fill="' + ['#c94f4f', '#f2cf5b', '#fff'][i % 3] + '" stroke="#22303c" stroke-width="1.200"/>').join('') +
          g(36, 196, 1, POVO(1, 1.35, 'segura', false, '<path d="M-10 -24 H10 L8 -14 H-8Z" fill="#c9a064" stroke="#22303c" stroke-width="1.500"/><path d="M-8 -24 q4 -6 8 0 q4 -6 8 0" fill="#d9a560" stroke="#22303c" stroke-width="1.300"/>')) + g(88, 196, 1, POVO(2, 1.35, 'cima')) + g(230, 196, 1, POVO(3, 1.35, 'cima')) + g(282, 196, 1, POVO(0, 1.35, 'abertos')) +
          g(160, 196, 1, R.veste(D.P(0, 0, { c: '#f4f1e6', b: '#7a3a9a', k: 1, h: 3, d: true, a: 'abertos', s: 1.6 }), '<path d="M-7 -37 L-12 -4 L-6 -4 L-3.500 -36Z M7 -37 L12 -4 L6 -4 L3.500 -36Z" fill="#3a6fb5" stroke="#22303c" stroke-width="1.200"/><path d="M-10 -23 L10 -23" stroke="#7a3a9a" stroke-width="3.600"/><path d="M-9.500 -52 Q0 -57 9.500 -52 L11 -61 L5.500 -57.500 L0 -64 L-5.500 -57.500 L-11 -61Z" fill="#f2cf5b" stroke="#22303c" stroke-width="1.500"/>')),
        titulo: T('A festa de Purim'), fala: T('O rei deu a Mardoqueu o anel do reino, e um novo decreto deixou os judeus se defenderem. O dia de tristeza virou dia de alegria: a festa de Purim, com presentes para os amigos e ajuda para os pobres.'), ref: 'Ester 8:2, 11; 9:22', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('ester'); Progresso.lugar('Susã'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: COM_TRONO + D.raios(160, 90, '#fff', .2) + g(160, 198, 1, ESTER(1.9, 'cima')) + g(46, 196, 1.35, R.guarda()) + g(276, 196, 1.35, R.guarda('', true)),
        titulo: T('Para um momento como este'), texto: T('O nome de Deus nem aparece no livro de Ester, mas a mão dele está em cada detalhe: na noite sem sono do rei, no livro das crônicas e na coragem de Ester.'),
        verso: T('Quem sabe se não foi para um momento como este que você chegou à posição de rainha?'), ref: 'Ester 4:14', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- na porta do rei: Mardoqueu descobre o plano dos dois guardas ---------- */
    function portao() {
      return new Promise((pronto) => {
        const W = 960, H = 600, r = rnd(29 + nv);
        const SPOTS = [[200, 180], [420, 140], [700, 180], [820, 380], [560, 420], [260, 460], [440, 300]];
        const n = nv === 0 ? 4 : 7;
        const ordem = c.embaralhar(SPOTS.slice(0, n));
        const FALAS = [T('Estou levando água fresca para os cavalos do rei.'), T('Hoje chegam mensageiros de cento e vinte e sete províncias!'), T('Vou varrer o pátio antes de o rei passar.'),
          T('Estas tapeçarias azuis e brancas são para o salão do banquete.'), T('O jardim do palácio está cheio de flores hoje.'), T('Cuidado: ninguém entra no pátio interno sem ser chamado.')];
        let colunas = '';
        for (let x = 80; x < W; x += 160) colunas += R.coluna(x, 10, 100, 9) + R.coluna(x, 500, 594, 9);
        const fundo = '<rect width="' + W + '" height="' + H + '" fill="#e8d9b8"/>' + [...Array(12)].map((_, i) => '<path d="M0 ' + (i * 50) + ' H' + W + ' M' + (i * 80 + 40) + ' 0 V' + H + '" stroke="#d9c8a0" stroke-width="1.5"/>').join('') +
          [...Array(15)].map((_, i) => '<path d="M' + (160 + (i % 5) * 160) + ' ' + (165 + Math.floor(i / 5) * 130) + ' l16 -9 16 9 -16 9Z" fill="' + ['#b5706a', '#8fa0b0', '#c9a24a'][i % 3] + '" opacity=".45"/>').join('') +
          /* tanque com lótus no meio do pátio */
          '<rect x="600" y="250" width="150" height="84" rx="8" fill="#d8c08a" ' + K + '/><rect x="610" y="260" width="130" height="64" rx="5" fill="#4a97cc" ' + K + ' stroke-width="2"/><path d="M626 280 q9 -4 18 0 M690 300 q9 -4 18 0 M650 310 q9 -4 18 0" stroke="#d8eefa" stroke-width="2" fill="none"/><ellipse cx="668" cy="284" rx="13" ry="6" fill="#5f9a58" ' + K + ' stroke-width="1.6"/><path d="M668 282 q-8 -8 -2 -12 q3 -4 6 0 q6 5 -4 12Z" fill="#f6c8d8" ' + K + ' stroke-width="1.4"/>' +
          '<rect x="418" y="-6" width="124" height="72" fill="#2f8f94" ' + K + '/><path d="M424 4 H536 M424 58 H444 M516 58 H536" stroke="#f2cf5b" stroke-width="3"/>' + [430, 530].map((x) => [18, 32, 46].map((y) => '<path d="M' + x + ' ' + (y - 5) + ' l5 5 -5 5 -5 -5Z" fill="#f2cf5b"/>').join('')).join('') + '<path d="M448 66 V38 a32 28 0 0 1 64 0 V66Z" fill="#7a4a28" ' + K + '/><path d="M480 10 V66 M448 44 H512" stroke="#4a2c16" stroke-width="2.500"/><circle cx="474" cy="44" r="3" fill="#f2cf5b"/><circle cx="486" cy="44" r="3" fill="#f2cf5b"/>' +
          '<text x="480" y="82" font-size="15" font-weight="800" fill="#5a3a1a" stroke="#f4e6bf" stroke-width="3.500" paint-order="stroke" text-anchor="middle">' + c.esc(T('Porta do rei')) + '</text>' + colunas +
          [[70, 250], [890, 250], [70, 400], [890, 420]].map((p) => '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="38" ry="12" fill="#8fae5a" ' + K + ' stroke-width="2"/>' + D.palmeira(p[0], p[1], 1.15) + D.arbusto(p[0] + 22, p[1] + 4, .7, '#6aa84f')).join('') +
          [...Array(20)].map(() => '<circle cx="' + (r() * W).toFixed(0) + '" cy="' + (r() * H).toFixed(0) + '" r="2" fill="#cdb98a"/>').join('');
        const cores = ['#e8503a', '#7cc36b', '#d9a441', '#c57b8f', '#6c8fb3', '#f08a3a'];
        const objs = ordem.map(([x, y], i) => i === 0
          ? { id: 'trama', x, y, raio: 30, svg: '<g transform="translate(-10 0)">' + g(-6, 0, .8, R.guarda('#c9623a')) + '</g><g transform="translate(10 0)">' + g(6, 0, .8, R.guarda('#8a6ab0', true)) + '</g>' }
          : { id: 'p' + i, x, y, raio: 26, svg: R.veste(D.P(0, 0, { c: cores[i % 6], b: '#5e3b1d', k: i % 4, s: .75, m: i % 2, v: i % 2 ? '#efe3c8' : undefined, u: i % 2 ? undefined : '#e8dcc0' }), R.LISTRAS + R.barra('#5e3b1d', '#f4e6bf')) });
        const ouviu = {};
        const hud = document.createElement('div'); hud.className = 'contador mu-hud';
        const atualizar = () => { hud.innerHTML = '<span>👂 ' + c.esc(T('Pessoas ouvidas')) + ' <b>' + Object.keys(ouviu).length + '/' + n + '</b></span>'; };
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Mardoqueu ficava na porta do rei. Ande pelo pátio e ouça as pessoas: alguém está tramando contra o rei.')) + ' ' + c.biblia('Ester 2:21') + '</p>';
        el.appendChild(hud); atualizar();
        const caixa = document.createElement('div'); el.appendChild(caixa);
        let fim = false, k = 0;
        atual = Mundo.criar(caixa, {
          largura: W, altura: H, fundo, rotulo: T('O pátio do palácio de Susã'),
          jogador: { x: 480, y: 136, svg: MARDOQUEU() },
          objetos: objs,
          alvo: () => { if (fim) return null; const f = objs.filter((o) => !ouviu[o.id]); if (!f.length) return null; const j = atual ? atual.jogador : { x: 480, y: 90 }; return f.reduce((a, b) => Math.hypot(a.x - j.x, a.y - j.y) < Math.hypot(b.x - j.x, b.y - j.y) ? a : b); },
          perto: (ob) => {
            if (fim || ouviu[ob.id]) return;
            ouviu[ob.id] = 1; atualizar(); c.som('pessoa');
            if (ob.id !== 'trama') { atual.painel((cx) => Painel.conversa(cx, { fala: FALAS[k++ % FALAS.length], botao: T('Continuar') })); return; }
            fim = true;
            atual.painel((cx) => Painel.conversa(cx, { titulo: T('Um plano contra o rei!'), fala: T('Mardoqueu ouviu Bigtã e Teres, dois guardas da porta, combinando atacar o rei Xerxes. Ele contou tudo à rainha Ester, e Ester avisou o rei em nome de Mardoqueu.'), ref: 'Ester 2:21-22', botao: T('Continuar') }))
              .then(() => atual.painel((cx) => Painel.conversa(cx, { fala: T('O caso foi investigado e confirmado, e tudo foi escrito no livro das crônicas do rei. Mas ninguém deu nenhuma recompensa a Mardoqueu... ainda.'), ref: 'Ester 2:23', botao: T('Continuar') })))
              .then(() => { atual.parar(); pronto(0); });
          }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
