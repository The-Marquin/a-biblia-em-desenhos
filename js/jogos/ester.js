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
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const ESTER = (s, a, f) => D.P(0, 0, { c: '#9a4ab0', b: '#ffc83a', m: 1, k: 1, h: 0, r: 1, a: a || 'baixo', s: s || .6, f });
  const MARDOQUEU = (s, a, f) => D.P(0, 0, { c: '#4f7a9a', b: '#c9a46a', k: 1, h: 3, d: true, u: '#efe3c8', a: a || 'baixo', s: s || .55, f });
  const REI = (s, a) => D.P(0, 0, { c: '#7a2f8a', b: '#d9b13b', k: 1, h: 1, d: true, r: 1, a: a || 'baixo', s: s || .7 });
  const HAMA = (s, a, f) => D.P(0, 0, { c: '#2f4a3a', b: '#c94f4f', k: 1, h: 0, d: true, u: '#c94f4f', a: a || 'baixo', s: s || .6, f });
  const GUARDA = (s, c2, f) => D.P(0, 0, { c: c2 || '#8a5a32', b: '#d9b13b', k: 2, h: 0, d: true, s: s || .5, f }) +
    '<g transform="scale(' + (f ? -1 : 1) * (s || .5) + ' ' + (s || .5) + ')"><path d="M16 -66 V2" stroke="#6b4423" stroke-width="3"/><path d="M16 -74 l3 8 h-6Z" fill="#c9a24a" stroke="#22303c" stroke-width="1.4"/></g>';
  /* coluna persa com capitel de dois touros */
  const COLUNA = (x, y, h) => '<g transform="translate(' + x + ' ' + y + ')"><rect x="-6" y="' + (-h) + '" width="12" height="' + h + '" fill="#efe3c8" ' + K + ' stroke-width="2"/>' +
    '<path d="M-6 ' + (-h + 10) + ' H6 M-6 ' + (-h + 30) + ' H6" stroke="#c9b48a" stroke-width="1.5"/><path d="M-16 ' + (-h) + ' q0 -10 10 -10 h12 q10 0 10 10Z" fill="#c9a46a" stroke="#22303c" stroke-width="2"/>' +
    '<rect x="-10" y="4" width="20" height="5" fill="#d9c08a" stroke="#22303c" stroke-width="1.6" transform="translate(0 -9)"/></g>';
  const SALAO = D.ceu('day') + '<rect width="320" height="200" fill="#e8d9b8"/><rect y="150" width="320" height="50" fill="#c9a46a"/>' +
    '<path d="M0 150 H320" stroke="#22303c" stroke-width="2.5"/>' + [20, 80, 240, 300].map((x) => COLUNA(x, 150, 120)).join('') +
    '<path d="M120 20 H200 V120 H120Z" fill="#3a6aa0" ' + K + '/><path d="M128 30 H192 M128 110 H192" stroke="#ffc83a" stroke-width="3"/>' +
    '<path d="M140 150 V126 H180 V150Z" fill="#d9b13b" ' + K + '/><path d="M136 126 H184" stroke="#22303c" stroke-width="3"/>';
  const CETRO = (x, y, rot) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ')"><path d="M0 0 V-46" stroke="#d9b13b" stroke-width="3.5" stroke-linecap="round"/><circle cx="0" cy="-48" r="5" fill="#ffd54a" stroke="#22303c" stroke-width="1.6"/></g>';
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: SALAO + '<g transform="translate(160 150)">' + REI(.75) + '</g><g transform="translate(104 194)">' + ESTER(.85, 'segura') + '</g><g transform="translate(228 194)">' + MARDOQUEU(.75, 'baixo', true) + '</g>',
        titulo: T('Ester e o reino'), fala: T('Ester era uma jovem judia, órfã, criada pelo primo Mardoqueu. O rei Xerxes, da Pérsia, gostou mais dela do que de todas as outras jovens e a fez rainha em Susã.'), ref: 'Ester 2:7, 17', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await portao();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SALAO + '<g transform="translate(160 150)">' + REI(.75) + '</g><g transform="translate(110 194)">' + HAMA(.85, 'aponta') + '</g>' +
          '<g transform="translate(230 180)"><path d="M-12 0 L-8 -18 H8 L12 0Z" fill="#a0702c" ' + K + ' stroke-width="2"/><rect x="-5" y="-10" width="8" height="8" rx="1.5" fill="#fffaf0" stroke="#22303c" stroke-width="1.5"/><circle cx="-1" cy="-6" r="1.3" fill="#22303c"/></g>',
        titulo: T('O plano de Hamã'), fala: T('Hamã, o homem mais importante do reino, ficou furioso porque Mardoqueu não se ajoelhava diante dele. Ele tirou a sorte, o "pur", para escolher um dia e convenceu o rei a mandar destruir todos os judeus.'), ref: 'Ester 3:5-13', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: D.ceu('dusk') + D.chao(150, '#c9a46a') + '<g transform="translate(110 194)">' + MARDOQUEU(.85, 'aponta') + '</g><g transform="translate(200 194)">' + ESTER(.85, 'ora', true) + '</g>',
        sub: T('Mardoqueu fala com Ester'), titulo: T('Monte o recado de Mardoqueu'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Quem sabe se não foi'), T('para um momento como este'), T('que você se tornou rainha?')] : [T('Quem sabe'), T('se não foi'), T('para um momento como este'), T('que você chegou'), T('à posição de rainha?')] });
      if (!c.vivo()) return;
      const ops = [T('Jejuou três dias e pediu que o povo jejuasse com ela'), T('Fugiu do palácio para se esconder'), T('Pediu que Hamã fosse falar com o rei')];
      erros += await Painel.escolha(el, { arte: D.ceu('night') + D.estrelas(30, 6, 100) + D.chao(150, '#6b5a3e') + '<g transform="translate(160 194)">' + ESTER(.9, 'ora') + '</g>',
        sub: T('Três dias de jejum'), pergunta: T('Entrar no pátio do rei sem ser chamada podia custar a vida. O que Ester fez antes?'),
        opcoes: nv === 0 ? ops.slice(0, 2) : ops, certa: 0, ref: 'Ester 4:16', explica: T('Ester disse: jejuem por mim durante três dias. Depois irei falar com o rei, mesmo sendo contra a lei. Se eu tiver de morrer, morrerei.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SALAO + '<g transform="translate(160 150)">' + REI(.75, 'aponta') + '</g>' + CETRO(178, 134, 50) + '<g transform="translate(220 194)">' + ESTER(.85, 'segura', true) + '</g>',
        titulo: T('O cetro de ouro'), fala: T('No terceiro dia, Ester vestiu as roupas de rainha e ficou no pátio do palácio. Quando o rei a viu, estendeu para ela o cetro de ouro, e Ester tocou na ponta do cetro.'), ref: 'Ester 5:1-2', botao: T('Continuar') });
      if (!c.vivo()) return;
      const opsN = [T('Mandou ler o livro das crônicas do reino'), T('Foi passear no jardim'), T('Chamou os músicos para tocar')];
      erros += await Painel.escolha(el, { arte: D.ceu('night') + '<rect width="320" height="200" fill="#3b3170"/><rect x="180" y="120" width="110" height="24" rx="6" fill="#7a2f8a" ' + K + '/>' + '<g transform="translate(230 140) rotate(-80)">' + REI(.5) + '</g>' +
          '<g transform="translate(90 196)">' + D.P(0, 0, { c: '#e7d2a0', k: 2, s: .6, a: 'segura' }) + '</g>' + D.rolo(110, 156, .7),
        sub: T('Uma noite sem sono'), pergunta: T('Naquela noite o rei não conseguiu dormir. O que ele fez?'),
        opcoes: nv === 0 ? opsN.slice(0, 2) : opsN, certa: 0, ref: 'Ester 6:1-3', explica: T('No livro estava escrito que Mardoqueu tinha salvado a vida do rei. Ele nunca tinha recebido nenhuma honra, e o rei mandou honrá-lo diante de toda a cidade.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SALAO + '<rect x="70" y="150" width="180" height="16" fill="#8a5a32" ' + K + '/>' + '<g transform="translate(100 186)">' + REI(.65) + '</g><g transform="translate(160 186)">' + ESTER(.65, 'aponta') + '</g><g transform="translate(226 186)">' + HAMA(.62, 'baixo', true) + '</g>',
        titulo: T('O banquete da rainha'), quem: T('Ester'), fala: T('Se o rei se agrada de mim, poupe a minha vida e a vida do meu povo. Fomos vendidos para ser destruídos. O inimigo é este mau Hamã!'), ref: 'Ester 7:3-6', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.chao(150, '#d9c08a') + D.casa(20, 150, 50, 36, '#d9b87a') + D.casa(250, 150, 50, 40, '#e7d2a0') +
          [0, 1, 2, 3, 4].map((i) => '<g transform="translate(' + (90 + i * 34) + ' 194)">' + D.P(0, 0, { c: ['#e8503a', '#3aa6dd', '#7cc36b', '#d9a441', '#c57b8f'][i], k: i % 4, s: .6, a: i % 2 ? 'cima' : 'abertos', m: i % 2 ? 1 : 0 }) + '</g>').join(''),
        titulo: T('A festa de Purim'), fala: T('O rei deu a Mardoqueu o anel do reino, e um novo decreto deixou os judeus se defenderem. O dia de tristeza virou dia de alegria: a festa de Purim, com presentes para os amigos e ajuda para os pobres.'), ref: 'Ester 8:2, 11; 9:22', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('ester'); Progresso.lugar('Susã'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: SALAO + '<g transform="translate(160 194)">' + ESTER(.95, 'cima') + '</g>',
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
        for (let x = 80; x < W; x += 160) colunas += COLUNA(x, 92, 70) + COLUNA(x, 590, 70);
        const fundo = '<rect width="' + W + '" height="' + H + '" fill="#e8d9b8"/>' + [...Array(12)].map((_, i) => '<path d="M0 ' + (i * 50) + ' H' + W + '" stroke="#d9c8a0" stroke-width="1.5"/>').join('') +
          '<rect x="430" y="0" width="100" height="40" fill="#3a6aa0" ' + K + '/><path d="M450 40 V14 a30 30 0 0 1 60 0 V40Z" fill="#6b4423" ' + K + '/>' +
          '<text x="480" y="60" font-size="15" font-weight="800" fill="#7a5a32" text-anchor="middle">' + c.esc(T('Porta do rei')) + '</text>' + colunas +
          D.palmeira(60, 300, .9) + D.palmeira(900, 300, .9) + D.arbusto(120, 560, 1.4, '#6aa84f') + D.arbusto(840, 560, 1.4, '#6aa84f') +
          [...Array(20)].map(() => '<circle cx="' + (r() * W).toFixed(0) + '" cy="' + (r() * H).toFixed(0) + '" r="2" fill="#cdb98a"/>').join('');
        const cores = ['#e8503a', '#7cc36b', '#d9a441', '#c57b8f', '#6c8fb3', '#f08a3a'];
        const objs = ordem.map(([x, y], i) => i === 0
          ? { id: 'trama', x, y, raio: 30, svg: '<g transform="translate(-10 0)">' + GUARDA(.5, '#8a3a2a') + '</g><g transform="translate(10 0)">' + GUARDA(.5, '#6a4a7a', true) + '</g>' }
          : { id: 'p' + i, x, y, raio: 26, svg: D.P(0, 0, { c: cores[i % 6], k: i % 4, s: .5, m: i % 2, v: i % 2 ? '#efe3c8' : undefined }) });
        const ouviu = {};
        const hud = document.createElement('div'); hud.className = 'contador mu-hud';
        const atualizar = () => { hud.innerHTML = '<span>👂 ' + c.esc(T('Pessoas ouvidas')) + ' <b>' + Object.keys(ouviu).length + '/' + n + '</b></span>'; };
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Mardoqueu ficava na porta do rei. Ande pelo pátio e ouça as pessoas: alguém está tramando contra o rei.')) + ' ' + c.biblia('Ester 2:21') + '</p>';
        el.appendChild(hud); atualizar();
        const caixa = document.createElement('div'); el.appendChild(caixa);
        let fim = false, k = 0;
        atual = Mundo.criar(caixa, {
          largura: W, altura: H, fundo, rotulo: T('O pátio do palácio de Susã'),
          jogador: { x: 480, y: 90, svg: MARDOQUEU() },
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
