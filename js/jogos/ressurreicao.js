/* A cruz e a ressurreição (Mateus 21–28, Lucas 22–24, João 13–20). Aventura em etapas:
   1. A entrada em Jerusalém: Jesus vem montado num jumentinho; o povo estende as capas e os ramos no caminho e grita
      "Hosana!" (toques próprios em SVG `.rs-palco`) (Mateus 21:6-9).
   2. A última ceia: ligar o pão, o cálice, a bacia e o cordeiro ao que querem dizer (Painel.ligar) (Lucas 22:19-20; João 13:14-15).
   3. O Getsêmani: Jesus ora, os discípulos dormem; Jesus é preso, e Pedro o nega três vezes (Mateus 26:36-46; Lucas 22:54-62).
   4. A cruz, contada com respeito (cruzes vazias no monte e o céu escuro): "Pai, perdoa-lhes" (Painel.montar), "Está consumado",
      o túmulo novo e a pedra (Lucas 23:33-46; João 19:30; Mateus 27:59-60).
   5. O domingo: as mulheres encontram a pedra removida e o túmulo vazio; o anjo anuncia "Ele ressuscitou"; Jesus chama
      Maria Madalena pelo nome (Lucas 24:1-3; Mateus 28:5-6; João 20:11-18).
   Fim: um convite simples a crer em Jesus (João 3:16).
   Época: Jerusalém, na semana da Páscoa, no governo de Pôncio Pilatos. */
Jogos.registrar('ressurreicao', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const JESUS = (s, a, f) => D.J(0, 0, { s: s || .62, a: a || 'baixo', f });
  const PEDRO = (s, a, f) => D.P(0, 0, { c: '#6c8fb3', b: '#a0703f', k: 1, h: 3, d: true, a: a || 'baixo', s: s || .58, f });
  const MARIA = (s, a, f) => D.P(0, 0, { c: '#9fc7e0', m: 1, k: 2, h: 1, v: '#efe3c8', a: a || 'baixo', s: s || .56, f });
  const ANJO = (s, a, f) => D.P(0, 0, { c: '#fffaf0', k: 0, l: 1, w: 1, a: a || 'abertos', s: s || .64, f });
  const CORES = ['#9a8a70', '#b5562a', '#6b8a5a', '#8a6a9a', '#a08050', '#3a6aa0', '#c9774a'];
  const PESSOA = (i, s, a, f) => D.P(0, 0, { c: CORES[i % 7], k: i % 3, h: i % 4, m: i % 3 === 1, v: i % 3 === 1 ? '#e9d8b4' : 0, d: i % 3 === 2, a: a || 'baixo', s: s || .5, f });
  /* Jesus montado no jumentinho: o corpo do jumento cobre as pernas */
  const MONTADO = (x, y) => '<g transform="translate(' + (x - 3) + ' ' + (y - 22) + ')">' + JESUS(.54, 'abertos') + '</g>' + D.jumento(x, y, .9);
  const RAMO = (x, y, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ')"><path d="M-16 0 Q0 -3 16 0" stroke="#3f7a3a" stroke-width="2.4" fill="none"/>' +
    [-12, -6, 0, 6, 12].map((p) => '<path d="M' + p + ' -1 l4 -5 M' + p + ' 0 l4 5" stroke="#5aa64b" stroke-width="2.4" stroke-linecap="round"/>').join('') + '</g>';
  const CAPA = (x, y, c) => '<ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="4.5" fill="' + c + '" ' + K + ' stroke-width="1.6"/>';
  const PORTA_CIDADE = '<path d="M226 150 V70 H320 V150Z" fill="#e2cfa0" ' + K + '/><path d="M250 150 V112 a16 16 0 0 1 32 0 V150Z" fill="#5a4630" ' + K + '/>' +
    [230, 248, 266, 284, 302].map((x) => '<rect x="' + x + '" y="60" width="10" height="12" fill="#e2cfa0" ' + K + ' stroke-width="1.8"/>').join('');
  const CALVARIO = (escuro) => D.ceu(escuro ? 'storm' : 'dusk') + (escuro ? D.nuvemEscura(20, 40, 1.4) + D.nuvemEscura(200, 30, 1.5) : '') +
    '<path d="M0 200 L0 170 Q160 100 320 170 L320 200Z" fill="#6a5a4a" ' + K + '/>' + D.cruz(90, 160, .8, '#6a4a2a') + D.cruz(230, 160, .8, '#6a4a2a') + D.cruz(160, 128, 1.3, '#8a5a33');
  const JARDIM = (ceu, aberto, luz) => D.ceu(ceu) + D.morros(130, '#a9c98f', '#8cb873') + D.chao(160, '#9cc27a') + D.arvore(34, 166, 1.1) + D.arvore(292, 168, .9) +
    (luz ? '<circle cx="150" cy="130" r="80" fill="#fff6c8" opacity=".35"/>' + D.raios(150, 120, '#fff6c8', .14) : '') + D.tumulo(150, 166, 1.3, aberto);
  /* a sala da ceia: os discípulos atrás da mesa baixa, com o pão, o cálice e o cordeiro; a bacia e a toalha no chão */
  const PAO = (x, y) => '<ellipse cx="' + x + '" cy="' + y + '" rx="13" ry="6" fill="#d9a35a" ' + K + ' stroke-width="1.8"/><path d="M' + (x - 6) + ' ' + (y - 3) + ' l3 4 M' + x + ' ' + (y - 4) + ' l3 4 M' + (x + 6) + ' ' + (y - 3) + ' l3 4" stroke="#a8742e" stroke-width="1.5"/>';
  const CALICE = (x, y) => '<path d="M' + (x - 7) + ' ' + (y - 16) + ' h14 l-3 9 h-8z" fill="#c9a46a" ' + K + ' stroke-width="1.8"/><path d="M' + x + ' ' + (y - 7) + ' V' + (y - 2) + ' M' + (x - 5) + ' ' + y + ' h10" stroke="#22303c" stroke-width="2.2"/>';
  const BACIA = (x, y) => '<path d="M' + (x - 26) + ' ' + (y - 5) + ' q2 -14 20 -14 h14 q2 0 2 14" fill="#f2ead6" ' + K + ' stroke-width="1.8"/>' +
    '<ellipse cx="' + (x + 14) + '" cy="' + (y - 4) + '" rx="16" ry="5" fill="#8a9aa4" ' + K + ' stroke-width="1.8"/><ellipse cx="' + (x + 14) + '" cy="' + (y - 6) + '" rx="11" ry="2.4" fill="#cfe4ee"/>';
  const SALA = (pessoas, itens) => '<rect width="320" height="200" fill="#6a4a30"/><rect y="150" width="320" height="50" fill="#8a6a48"/><rect x="250" y="26" width="44" height="52" rx="20" fill="#1c2a4a" ' + K + '/>' + '<circle cx="262" cy="44" r="1.6" fill="#fff"/><circle cx="280" cy="56" r="1.2" fill="#fff"/>' +
    '<path d="M60 30 q0 14 -10 16 h20 q-10 -2 -10 -16" fill="#ffcf5a" opacity=".8"/>' + pessoas +
    '<rect x="44" y="140" width="232" height="16" rx="4" fill="#a0703f" ' + K + '/><path d="M56 156 V176 M264 156 V176" stroke="#22303c" stroke-width="5"/>' + (itens === false ? '' : PAO(130, 136) + CALICE(186, 140) + D.ovelha(236, 140, .55)) + BACIA(70, 194);
  const MESA_GENTE = (jesusA) => [70, 112, 208, 250].map((x, i) => '<g transform="translate(' + x + ' 160)">' + PESSOA(i + 2, .84, 'baixo', x > 160) + '</g>').join('') + '<g transform="translate(160 160)">' + JESUS(.9, jesusA || 'abertos') + '</g>';
  /* o galo no alto do muro */
  const GALO = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-12 -2 q-10 -12 -2 -20 q2 8 8 10" fill="#3a6a4a" ' + K + ' stroke-width="1.6"/><ellipse cx="0" cy="-6" rx="10" ry="7" fill="#c9774a" ' + K + ' stroke-width="1.6"/>' +
    '<circle cx="9" cy="-15" r="5" fill="#c9774a" ' + K + ' stroke-width="1.6"/><path d="M7 -20 l2 -5 l2 4 l2 -4 l1 6z" fill="#d23f2f"/><path d="M14 -15 l5 1 l-5 2z" fill="#ffc83a"/><circle cx="10" cy="-16" r="1" fill="#22303c"/><path d="M-2 1 v6 M3 1 v6" stroke="#c98a2a" stroke-width="2"/></g>';
  const NOITE = (cena) => cena + '<rect width="320" height="200" fill="#0c1430" opacity=".45"/>';
  let atual = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.morros(120, '#d8c79a', '#c9b27a') + D.chao(150, '#d6c08a') + PORTA_CIDADE + D.palmeira(200, 152, .9) + MONTADO(110, 176) +
          '<g transform="translate(50 194)">' + PESSOA(1, .68) + '</g><g transform="translate(176 196)">' + PESSOA(2, .68, 'cima', true) + '</g>',
        titulo: T('A cruz e a ressurreição'), fala: T('Era a semana da Páscoa. Jesus estava chegando a Jerusalém. Ele mandou buscar um jumentinho e veio montado nele, como o profeta Zacarias tinha anunciado.'), ref: 'Mateus 21:1-5', botao: T('Continuar') });
      if (!c.vivo()) return;
      await entrada();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SALA(MESA_GENTE('abertos')),
        titulo: T('A última ceia'), quem: T('Jesus'), fala: T('Na noite da Páscoa, Jesus jantou com os doze. Antes, lavou os pés deles para ensinar a servir. Depois tomou o pão, deu graças, partiu e disse: "Isto é o meu corpo, que é dado por vocês."'), ref: 'Lucas 22:19 · João 13:5', botao: T('Continuar') });
      if (!c.vivo()) return;
      const pares = [
        [T('O pão'), T('O corpo de Jesus, dado por nós'), T('Jesus partiu o pão e disse: "Isto é o meu corpo, que é dado por vocês."'), 'Lucas 22:19'],
        [T('O cálice'), T('O sangue de Jesus, da nova aliança'), T('Depois da ceia, Jesus tomou o cálice e disse: "Este cálice é a nova aliança no meu sangue."'), 'Lucas 22:20'],
        [T('A bacia e a toalha'), T('Servir uns aos outros'), T('Jesus lavou os pés dos discípulos e disse que eles também deviam lavar os pés uns dos outros.'), 'João 13:14-15'],
        [T('O cordeiro da Páscoa'), T('Jesus, o Cordeiro de Deus'), T('João Batista disse ao ver Jesus: "Vejam! É o Cordeiro de Deus, que tira o pecado do mundo!"'), 'João 1:29']];
      erros += await Painel.ligar(el, { arte: SALA(''),
        sub: T('A última ceia'), titulo: T('O que cada coisa quer dizer?'), texto: T('Ligue cada coisa da ceia ao que ela ensina.'), pares: nv === 0 ? pares.slice(0, 3) : pares });
      if (!c.vivo()) return;
      const OLIVAL = NOITE(D.ceu('night') + D.estrelas(24, 7, 100) + D.lua(270, 36) + D.chao(150, '#5a6a4a') + D.arvore(40, 168, 1.7) + D.arvore(282, 170, 1.5) + '<path d="M180 186 q-4 -22 18 -26 q22 -2 26 22 z" fill="#7a7a72" ' + K + '/>');
      await Painel.conversa(el, { arte: OLIVAL + '<g transform="translate(168 186)">' + JESUS(.82, 'ora') + '</g>',
        titulo: T('No jardim do Getsêmani'), quem: T('Jesus'), fala: T('Depois da ceia, Jesus foi orar num jardim de oliveiras. Muito triste, ele disse: "Meu Pai, se for possível, afasta de mim este cálice. Mas não seja como eu quero, e sim como tu queres."'), ref: 'Mateus 26:36-39', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: OLIVAL + '<g transform="translate(70 184) rotate(-82)">' + PEDRO(.6) + '</g><g transform="translate(116 190) rotate(-84)">' + PESSOA(4, .58) + '</g><g transform="translate(160 194) rotate(-80)">' + PESSOA(2, .58) + '</g><g transform="translate(240 186)">' + JESUS(.78, 'abertos', true) + '</g>',
        sub: T('No jardim do Getsêmani'), pergunta: T('Jesus pediu que Pedro, Tiago e João vigiassem e orassem com ele. O que eles fizeram?'),
        opcoes: [T('Dormiram'), T('Foram buscar comida'), T('Voltaram para a Galileia')], certa: 0, ref: 'Mateus 26:40',
        explica: T('Quando Jesus voltou, encontrou os discípulos dormindo. "Vigiem e orem", ele disse.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: NOITE('<rect width="320" height="200" fill="#1c2a4a"/>' + D.estrelas(16, 4, 60) + '<rect y="70" width="320" height="130" fill="#8a7a5a"/><rect y="64" width="320" height="10" fill="#a08a64" ' + K + '/><rect y="150" width="320" height="50" fill="#6a5a40"/>') +
          GALO(276, 64) + '<circle cx="112" cy="170" r="34" fill="#ffb347" opacity=".2"/>' + D.fogo(112, 184, .85) + '<g transform="translate(168 192)">' + PEDRO(.8, 'segura', true) + '</g><g transform="translate(52 192)">' + PESSOA(5, .74, 'aponta') + '</g>',
        titulo: T('Jesus é preso'), fala: T('Judas chegou com uma multidão armada, e Jesus foi preso. Os discípulos fugiram. Pedro seguiu de longe e, no pátio, disse três vezes que não conhecia Jesus. Então o galo cantou, e Pedro chorou.'), ref: 'Lucas 22:47-62', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CALVARIO(true),
        titulo: T('A cruz'), fala: T('Jesus foi julgado injustamente e condenado. Levaram-no para fora da cidade, a um lugar chamado Calvário, e ali o crucificaram entre dois ladrões. Ao meio-dia, o céu escureceu.'), ref: 'Lucas 23:33,44', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: CALVARIO(true), sub: T('Mesmo na cruz'), titulo: T('Monte o que Jesus pediu ao Pai'), texto: T('Toque nas partes na ordem certa.'),
        partes: [T('Pai, perdoa-lhes,'), T('porque não sabem'), T('o que fazem.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CALVARIO(true),
        titulo: T('Está consumado'), quem: T('Jesus'), fala: T('Antes de morrer, Jesus disse: "Está consumado." Ele nunca pecou, mas levou sobre si o castigo dos nossos pecados. Morreu por amor a nós.'), ref: 'João 19:30 · Romanos 5:8', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: JARDIM('dusk', false) + '<g transform="translate(250 192)">' + PESSOA(6, .72, 'baixo', true) + '</g>',
        titulo: T('O túmulo novo'), fala: T('José de Arimateia, um discípulo de Jesus, pediu o corpo a Pilatos. Envolveu-o num lençol de linho e o pôs num túmulo novo, cavado na rocha. Depois rolou uma grande pedra na entrada.'), ref: 'Mateus 27:57-60', botao: T('Continuar') });
      if (!c.vivo()) return;
      const MULHERES = (a) => '<g transform="translate(238 194)">' + MARIA(.72, a || 'segura', true) + '</g><g transform="translate(282 196)">' + PESSOA(4, .68, a || 'segura', true) + '</g>';
      erros += await Painel.escolha(el, { arte: JARDIM('dawn', true) + MULHERES(),
        sub: T('No domingo bem cedo'), pergunta: T('No primeiro dia da semana, bem cedo, as mulheres foram ao túmulo levando perfumes. O que elas encontraram?'),
        opcoes: [T('A pedra removida e o túmulo vazio'), T('O túmulo fechado, como antes'), T('Uma multidão fazendo festa')], certa: 0, ref: 'Lucas 24:1-3',
        explica: T('A pedra tinha sido removida, e o corpo de Jesus não estava lá.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: JARDIM('dawn', true, true) + '<g transform="translate(96 186)">' + ANJO(.8, 'cima') + '</g>' + MULHERES('abertos'),
        titulo: T('Ele ressuscitou!'), quem: T('O anjo do Senhor'), fala: T('"Não tenham medo! Sei que vocês procuram Jesus, que foi crucificado. Ele não está aqui; ressuscitou, como tinha dito!"'), ref: 'Mateus 28:5-6', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: JARDIM('day', true) + '<g transform="translate(232 194)">' + MARIA(.8, 'abertos', true) + '</g><g transform="translate(80 194)">' + JESUS(.84, 'abertos') + '</g>',
        sub: T('Maria Madalena'), pergunta: T('Maria Madalena chorava perto do túmulo. Pensou que Jesus era o jardineiro. Então Jesus disse: "Maria!" O que ela fez?'),
        opcoes: [T('Reconheceu Jesus e disse: "Mestre!"'), T('Foi embora sem responder'), T('Continuou procurando o jardineiro')], certa: 0, ref: 'João 20:15-16',
        explica: T('Quando Jesus a chamou pelo nome, Maria o reconheceu e disse: "Rabôni!", que quer dizer Mestre.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: '<rect width="320" height="200" fill="#efe0c0"/><rect y="150" width="320" height="50" fill="#c9a46a"/><rect x="30" y="40" width="40" height="50" rx="18" fill="#8ec5ea" ' + K + '/>' +
          '<g transform="translate(70 194)">' + MARIA(.8, 'cima') + '</g>' + [140, 186, 232, 278].map((x, i) => '<g transform="translate(' + x + ' 194)">' + (i === 0 ? PEDRO(.76, 'abertos', true) : PESSOA(i + 1, .74, 'abertos', true)) + '</g>').join(''),
        titulo: T('Eu vi o Senhor!'), quem: T('Maria Madalena'), fala: T('Maria correu e anunciou aos discípulos: "Eu vi o Senhor!" Jesus está vivo! Depois ele apareceu aos discípulos e a muitas outras pessoas.'), ref: 'João 20:18 · 1 Coríntios 15:6', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('maria-madalena'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: JARDIM('day', true, true) + '<g transform="translate(160 192)">' + JESUS(.9, 'abertos') + '</g>',
        titulo: T('Jesus está vivo!'), texto: T('Jesus morreu na cruz por amor e ressuscitou ao terceiro dia. Quem crê nele recebe o perdão dos pecados e a vida eterna. Você também pode falar com ele agora, numa oração simples, e entregar a sua vida a ele.'),
        verso: T('Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.'), ref: 'João 3:16', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- a entrada em Jerusalém: o povo estende capas e ramos ---------- */
    function entrada() {
      return new Promise((pronto) => {
        const N = [3, 4, 5][nv];
        const XS = [...Array(N)].map((_, i) => 86 + i * (136 / Math.max(1, N - 1)));
        const feito = new Set();
        const desenhar = () => {
          const fim = feito.size >= N;
          const jx = 30 + feito.size * (100 / N);
          const chao = [...feito].map((i) => i % 2 ? RAMO(XS[i] + 6, 172, -6) : CAPA(XS[i] + 6, 172, CORES[(i + 3) % 7])).join('');
          const povo = XS.map((x, i) => '<g class="rs-p' + (feito.has(i) ? ' feito' : '') + '" data-i="' + i + '" tabindex="' + (feito.has(i) || fim ? -1 : 0) + '" role="button" aria-label="' + esc(T('Pessoa {n}', { n: i + 1 })) + '">' +
            '<rect x="' + (x - 17) + '" y="100" width="34" height="64" rx="8" fill="transparent"/><g transform="translate(' + x + ' 160)">' + PESSOA(i, .64, feito.has(i) ? 'cima' : (i % 2 ? 'segura' : 'baixo'), i % 2 === 1) + '</g>' +
            (feito.has(i) || fim ? '' : '<circle cx="' + x + '" cy="90" r="5" fill="#ffc83a" ' + K + ' stroke-width="1.6"/>') + '</g>').join('');
          const arte = D.ceu('day') + D.morros(110, '#d8c79a', '#c9b27a') + '<rect y="150" width="320" height="50" fill="#d6c08a"/><path d="M0 168 H320" stroke="#c4a870" stroke-width="18"/>' + PORTA_CIDADE + D.palmeira(300, 150, .7) +
            chao + povo + MONTADO(jx, 190);
          el.innerHTML = '<div class="painel-jogo"><p class="jg-sub">' + esc(T('A entrada em Jerusalém')) + ' ' + c.biblia('Mateus 21:8-9') + '</p><h3>' + esc(fim ? T('Hosana!') : T('Preparem o caminho')) + '</h3>' +
            '<p class="jg-fala">' + esc(fim ? T('A multidão gritava: "Hosana ao Filho de Davi! Bendito o que vem em nome do Senhor!"') : T('Muita gente estendeu as capas no caminho, e outros cortaram ramos das árvores. Toque em cada pessoa para ela preparar o caminho de Jesus.')) + '</p>' +
            '<div class="jg-arte"><svg class="cena rs-palco" viewBox="0 0 320 200" aria-label="' + esc(T('A entrada em Jerusalém')) + '">' + arte + '</svg></div>' +
            (fim ? '<div class="btns"><button class="btn sol" type="button" data-ok>' + esc(T('Continuar')) + '</button></div>' : '<p class="pequeno">' + esc(T('{n} de {t}', { n: feito.size, t: N })) + '</p>') + '</div>';
          el.querySelectorAll('.rs-p:not(.feito)').forEach((g) => {
            const ir = () => { if (!c.vivo() || feito.size >= N) return; feito.add(+g.dataset.i); c.som(feito.size >= N ? 'acerto' : 'toque'); desenhar(); };
            g.addEventListener('click', ir);
            g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(); } });
          });
          const prox = el.querySelector('.rs-p:not(.feito)[tabindex="0"]'); if (prox && feito.size) prox.focus({ preventScroll: true });
          const ok = el.querySelector('[data-ok]'); if (ok) { ok.focus({ preventScroll: true }); ok.onclick = () => pronto(0); }
        };
        desenhar();
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
