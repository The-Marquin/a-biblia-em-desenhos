/* Pedro e o anjo na prisão (Atos 12:1-17). Aventura em etapas:
   1. O rei Herodes mandou matar Tiago e prendeu Pedro, vigiado por quatro grupos de quatro soldados; a igreja orava
      a Deus sem parar por ele (12:1-5).
   2. Na noite antes do julgamento, Pedro dormia entre dois soldados, preso com duas correntes; o anjo do Senhor chega,
      uma luz brilha na cela e as correntes caem (12:6-7).
   3. Pedro se prepara (Painel.montar): levantar, pôr o cinto e as sandálias, a capa, seguir o anjo (12:7-8).
   4. A saída (toques próprios em SVG): a primeira guarda, a segunda guarda e o portão de ferro que se abre sozinho (12:10).
   5. Na casa de Maria, mãe de João Marcos, a criada Rode reconhece a voz e, de alegria, corre sem abrir a porta (12:12-16).
   Época: Jerusalém, nos dias da festa dos pães sem fermento (12:3); Herodes Agripa I governava a Judeia. */
Jogos.registrar('pedro-anjo', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const PEDRO = (s, a, f, o) => R.pedro(s || 1.1, a, f, o);
  const ANJO = (s, a, f) => R.anjo(s || 1.1, a || 'aponta', f);
  const LANCA = '<path d="M12 2 V-72" stroke="#22303c" stroke-width="4.400" stroke-linecap="round"/><path d="M12 2 V-72" stroke="#9a6a3a" stroke-width="2.200"/><path d="M12 -88 l4 11 l-4 6 l-4 -6Z" fill="#c9d1d8" ' + F + '/><circle cx="10" cy="-16" r="3.600" fill="#c98d62" ' + F + '/>';
  /* soldado romano: couraça, saiote de tiras de couro e capacete; de guarda, com a lança */
  const SOLDADO = (s, a, f, lanca, k) => { const p = R.romano({ s: s || 1.1, a: a || 'baixo', f, k: k || 1, c: '#a8322a' }); return lanca ? R.veste(p, LANCA) : p; };
  const RODE = (s, a, f) => R.veste(D.P(0, 0, { c: '#d9a441', b: '#8a5a2a', k: 2, h: 1, m: true, v: '#efe3c8', a: a || 'baixo', s: s || 1, f }), R.barra('#96691c', '#fff0c8'));
  const IRMAO = (i, s, a, f) => R.galileu(i, s || 1, a, f);
  const TOCHA = (x, y) => g(x, y, '<circle cy="-16" r="30" fill="#ffb347" opacity=".16"/><circle cy="-16" r="17" fill="#ffd98a" opacity=".22"/><path d="M-6 4 h12 M0 12 V-6" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M0 12 V-6" stroke="#8a5a32" stroke-width="3"/>' + D.fogo(0, -5, .5));
  /* parede de blocos grandes, como nas fortalezas de Herodes */
  const PEDRAS = (luz) => '<rect width="320" height="200" fill="' + (luz ? '#5f5664' : '#302b38') + '"/>' + [...Array(6)].map((_, l) => [...Array(7)].map((_, i) => '<path d="M' + (i * 54 - (l % 2) * 27 + 2) + ' ' + (l * 26 + 2) + ' h50 v22 h-50Z" fill="' + (luz ? ['#8d8290', '#857a89', '#948998'] : ['#4b4555', '#464050', '#514b5b'])[(i + l * 2) % 3] + '" stroke="' + (luz ? '#6d6372' : '#3a3543') + '" stroke-width="1.500"/><path d="M' + (i * 54 - (l % 2) * 27 + 5) + ' ' + (l * 26 + 5) + ' h44" stroke="#fff" stroke-width="1.500" opacity=".1"/>').join('')).join('') +
    '<rect y="156" width="320" height="44" fill="' + (luz ? '#a08a68' : '#574b3a') + '"/><path d="M0 156 H320" ' + K + '/><path d="M0 172 H320 M0 187 H320 M60 156 L48 172 M150 156 V172 M246 156 L256 172 M100 172 L90 187 M208 172 L214 187" stroke="' + (luz ? '#7f6b4c' : '#41372a') + '" stroke-width="1.500"/>';
  const PALHA = '<path d="M84 186 q30 -12 70 -9 q50 -3 82 9 q-30 10 -78 9 q-50 1 -74 -9Z" fill="#c9a552" ' + F + '/><path d="M98 184 l14 -4 M124 190 l16 -4 M168 190 l18 2 M200 184 l16 3 M220 188 l12 -4 M112 191 l10 3" stroke="#8a6a26" stroke-width="1.500"/>';
  const CELA = (luz) => PEDRAS(luz) + '<path d="M144 60 V28 a16 13 0 0 1 32 0 V60Z" fill="#1c2a4a" ' + K + '/><circle cx="156" cy="32" r="1.400" fill="#fff"/><circle cx="167" cy="44" r="1.200" fill="#fff"/><path d="M152 17 V60 M160 15 V60 M168 17 V60 M144 40 H176" stroke="#22303c" stroke-width="3.600"/><path d="M152 17 V60 M160 15 V60 M168 17 V60 M144 40 H176" stroke="#7d8791" stroke-width="1.600"/>' +
    [28, 292].map((x) => '<circle cx="' + x + '" cy="106" r="7" fill="none" stroke="#22303c" stroke-width="5"/><circle cx="' + x + '" cy="106" r="7" fill="none" stroke="#7d8791" stroke-width="2.400"/>').join('') +
    (luz ? '<circle cx="' + (luz === true ? 250 : luz) + '" cy="110" r="112" fill="#fff6c8" opacity=".32"/>' + D.raios(luz === true ? 250 : luz, 100, '#fff6c8', .16) : '');
  /* corrente de elos entre dois pontos, com barriga; solta fica caída no chão */
  const CORRENTE = (x1, y1, x2, y2, solta) => [...Array(solta ? 7 : 8)].map((_, i) => { const t = i / 7, x = solta ? x1 + i * 7.500 : x1 + (x2 - x1) * t, y = solta ? y1 + [0, 2, 3, 1, 2, 4, 2][i] : y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 7;
    return '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + (i % 2 ? 2.400 : 5) + '" ry="3" fill="none" stroke="#22303c" stroke-width="4"/><ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + (i % 2 ? 2.400 : 5) + '" ry="3" fill="none" stroke="#c3ccd4" stroke-width="1.800"/>'; }).join('') + (solta ? '<circle cx="' + (x1 - 7) + '" cy="' + (y1 + 1) + '" r="6" fill="none" stroke="#22303c" stroke-width="5"/><circle cx="' + (x1 - 7) + '" cy="' + (y1 + 1) + '" r="6" fill="none" stroke="#c3ccd4" stroke-width="2.200"/>' : '');
  /* Pedro dorme entre dois soldados, que também cochilam encostados na parede */
  const GUARDA = (x, f) => E.sentado(x, 184, 1.12, '#a8322a', R.romano({ k: f ? 1 : 0, c: '#a8322a' }).replace(/<circle cx="-?3\.2" cy="-47\.5" r="1\.5"[^>]*><circle cx="-?3\.2" cy="-47\.5" r="1\.5"[^>]*>/, '<path d="M-5 -47 q2 1.500 4 0 M1 -47 q2 1.500 4 0" stroke="#22303c" stroke-width="1.400" fill="none"/>'), f);
  const DORMINDO = (luz, solto) => CELA(luz) + PALHA + GUARDA(50) + GUARDA(270, true) + (solto ? '<!--anjo-->' : CORRENTE(62, 168, 122, 172) + CORRENTE(258, 168, 184, 172)) + R.dorme(158, 187, 1.02, { cor: '#6c8fb3', barba: '#b9b9b9', cab: '#b9b9b9', apoio: 'esteira' }) + (solto ? CORRENTE(76, 193, 0, 0, true) + CORRENTE(210, 193, 0, 0, true) : '');
  /* o portão de ferro que dava para a cidade */
  const PORTAO = (aberto) => { const folha = (x, w) => '<path d="M' + x + ' 170 V62 h' + w + ' V170Z" fill="#59636c" ' + K + '/><path d="M' + x + ' 84 h' + w + ' M' + x + ' 114 h' + w + ' M' + x + ' 146 h' + w + '" stroke="#22303c" stroke-width="7"/><path d="M' + x + ' 84 h' + w + ' M' + x + ' 114 h' + w + ' M' + x + ' 146 h' + w + '" stroke="#87929c" stroke-width="3.600"/>' + [84, 114, 146].map((y) => [.2, .5, .8].map((t) => '<circle cx="' + (x + w * t).toFixed(1) + '" cy="' + y + '" r="2.200" fill="#c3ccd4" stroke="#22303c" stroke-width="1"/>').join('')).join('');
    return '<path d="M142 172 V74 Q142 24 208 24 Q274 24 274 74 V172Z" fill="#756b7a" ' + K + '/><path d="M154 170 V76 Q154 36 208 36 Q262 36 262 76 V170Z" fill="#141a30" ' + K + '/>' + (aberto ?
      '<clipPath id="pa-porta"><path d="M155 169 V76 Q155 37 208 37 Q261 37 261 76 V169Z"/></clipPath><g clip-path="url(#pa-porta)"><rect x="150" y="30" width="116" height="142" fill="#22305e"/>' + [[172, 62], [190, 50], [214, 58], [236, 52], [246, 74], [204, 76]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="1.600" fill="#fff"/>').join('') + E.casa(152, 156, 34, 46, '#8a7f86') + E.casa(188, 154, 32, 34, '#9a8f92') + E.casa(224, 156, 42, 54, '#857a84') + '<path d="M150 154 H266 V172 H150Z" fill="#8f8474"/><rect x="238" y="116" width="7" height="10" fill="#ffd98a"/><rect x="164" y="122" width="6" height="9" fill="#ffd98a"/></g>' +
      '<path d="M154 172 V72 L128 58 V188Z M262 172 V72 L288 58 V188Z" fill="#59636c" ' + K + '/><path d="M154 92 L128 82 M154 122 L128 122 M154 150 L128 160 M262 92 L288 82 M262 122 H288 M262 150 L288 160" stroke="#87929c" stroke-width="4"/>' :
      '<path d="M156 62 Q164 38 208 38 Q252 38 260 62Z" fill="#59636c" ' + K + '/>' + folha(156, 51) + folha(209, 51) + '<path d="M196 122 h24 v9 h-24Z" fill="#87929c" ' + K + '/>'); };
  /* dentro da casa de Maria, à noite, com a lamparina acesa */
  const CASA = R.sala(true) + R.lampada(152, 62, .85) + '<path d="M136 68 h40 v4 h-40Z" fill="#8a5f38" ' + F + '/>';
  const COR_ORA = ['#6b8a5a', '#8a6a9a', '#c9974a', '#4f8a8a', '#a8683a', '#a8486a'];
  let atual = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: R.jerusalem('day') + g(92, 194, SOLDADO(1.2, 'baixo', false, true)) + g(236, 194, SOLDADO(1.2, 'baixo', true, true, 2)) + g(164, 196, PEDRO(1.24, 'segura')) + CORRENTE(112, 176, 154, 166) + CORRENTE(216, 176, 174, 166),
        titulo: T('Pedro e o anjo'), fala: T('O rei Herodes começou a perseguir a igreja. Mandou matar Tiago, irmão de João, e depois prendeu Pedro. Ele foi entregue a quatro grupos de quatro soldados, para ser julgado depois da festa da Páscoa.'), ref: 'Atos 12:1-4', botao: T('Continuar') });
      if (!c.vivo()) return;
      const opsO = [T('Orava a Deus sem parar por ele'), T('Fugiu da cidade com medo'), T('Juntou dinheiro para pagar os soldados')];
      erros += await Painel.escolha(el, { arte: CASA + [3, 0, 1].map((n, i) => g(70 + i * 90, 178, IRMAO(n, 1.02, 'ora', i > 1))).join('') + [2, 5, 4, 1].map((n, i) => E.ajoelhado(44 + i * 78, 196, 1.12, COR_ORA[n], IRMAO(n, 1, 'ora'), i > 1)).join(''),
        sub: T('Enquanto isso'), pergunta: T('Pedro estava na prisão. E o que a igreja fazia?'), opcoes: opsO, certa: 0, ref: 'Atos 12:5',
        explica: T('Pedro era vigiado na prisão, mas a igreja orava a Deus sem parar por ele.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: DORMINDO(false, false),
        titulo: T('A noite antes do julgamento'), fala: T('Naquela noite, Pedro dormia entre dois soldados, preso com duas correntes, e havia sentinelas guardando a porta da prisão.'), ref: 'Atos 12:6', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: DORMINDO(166, true).replace('<!--anjo-->', g(166, 172, ANJO(1.24, 'baixo'))),
        titulo: T('Uma luz na cela'), quem: T('O anjo do Senhor'), fala: T('De repente apareceu um anjo do Senhor, e uma luz brilhou na cela. Ele tocou Pedro no lado, acordou-o e disse: "Levante-se depressa!" E as correntes caíram das mãos de Pedro.'), ref: 'Atos 12:7', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: CELA(true) + PALHA + CORRENTE(50, 192, 0, 0, true) + CORRENTE(196, 193, 0, 0, true) + g(122, 194, PEDRO(1.32, 'segura')) + g(222, 192, ANJO(1.34, 'aponta')) + E.sandalias(84, 188, 1.1),
        sub: T('Depressa!'), titulo: T('Ponha na ordem o que o anjo mandou'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Ponha o cinto e as sandálias,'), T('vista a capa'), T('e siga-me.')] : [T('Levante-se depressa!'), T('Ponha o cinto e as sandálias,'), T('vista a capa'), T('e siga-me.')] });
      if (!c.vivo()) return;
      await saida();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: R.jerusalem('night', true) + D.estrelas(26, 5, 44) + g(160, 196, PEDRO(1.4, 'abertos')),
        titulo: T('Não era um sonho'), quem: T('Pedro'), fala: T('Pedro pensava que estava tendo uma visão. Na rua, o anjo foi embora, e Pedro caiu em si: "Agora sei, sem nenhuma dúvida, que o Senhor enviou o seu anjo e me livrou da mão de Herodes."'), ref: 'Atos 12:9-11', botao: T('Ir para a casa de Maria') });
      if (!c.vivo()) return;
      /* o portão da casa: Pedro na rua; Rode, no pátio, do lado de dentro */
      const PORTA = D.ceu('night') + D.estrelas(22, 11, 60) + E.casa(-14, 158, 70, 62, '#8a7f86') + '<path d="M120 160 V52 H324 V160Z" fill="#d9c49a" ' + K + '/><path d="M114 52 V42 H324 V52Z" fill="#c9a66a" ' + K + '/><path d="M206 160 V66 H324 V160Z" fill="#f0dcae" ' + F + '/>' + '<path d="M120 78 H150 M120 104 H146 M120 132 H148 M196 90 H206 M196 118 H206" stroke="#b69b69" stroke-width="1.600"/>' + R.lampada(286, 92, .8) + '<path d="M272 98 h36 v4 h-36Z" fill="#8a5f38" ' + F + '/>' +
        '<rect y="158" width="320" height="42" fill="#6a5f58"/><path d="M206 158 H320 V200 H206Z" fill="#b58d5c"/><path d="M0 158 H320 M206 158 V200" ' + K + '/><path d="M0 176 H206 M50 158 L40 176 M110 158 V176" stroke="#544a45" stroke-width="1.500"/><path d="M152 196 V88 H200 V196Z" fill="#8a5a32" ' + K + '/><path d="M168 89 V195 M184 89 V195" stroke="#5e3b1d" stroke-width="1.800"/><path d="M152 106 H200 M152 172 H200" stroke="#22303c" stroke-width="6"/><path d="M152 106 H200 M152 172 H200" stroke="#a9733f" stroke-width="3"/><circle cx="160" cy="140" r="4" fill="none" stroke="#22303c" stroke-width="2.400"/>';
      const opsR = [T('Ficou tão alegre que correu para contar, sem abrir a porta'), T('Abriu a porta e deu um abraço em Pedro'), T('Não quis responder')];
      erros += await Painel.escolha(el, { arte: PORTA + g(108, 196, PEDRO(1.26, 'aponta')) + g(258, 196, RODE(1.2, 'abertos')),
        sub: T('Na casa de Maria'), pergunta: T('Muitas pessoas estavam reunidas orando na casa de Maria, mãe de João Marcos. Pedro bateu à porta, e uma criada chamada Rode foi atender. Ela reconheceu a voz de Pedro. O que ela fez?'),
        opcoes: opsR, certa: 0, ref: 'Atos 12:12-14', explica: T('Rode ficou tão alegre que nem abriu a porta: correu para dentro e anunciou que Pedro estava lá fora.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CASA + [0, 3, 2].map((n, i) => g(150 + i * 52, 178, IRMAO(n, 1, 'baixo', true))).join('') + g(60, 196, PEDRO(1.3, 'abertos')) + [1, 4, 5].map((n, i) => g(128 + i * 54, 196, IRMAO(n, 1.16, i % 2 ? 'cima' : 'segura', true))).join('') + g(292, 196, RODE(1.1, 'cima', true)),
        titulo: T('Era mesmo Pedro!'), fala: T('Disseram a Rode: "Você está louca!" Mas ela insistia. Pedro continuou batendo, e quando abriram a porta, ficaram espantados. Pedro fez sinal para ficarem quietos e contou como o Senhor o tinha tirado da prisão.'), ref: 'Atos 12:15-17', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('pedro'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CELA(true) + PALHA + CORRENTE(40, 192, 0, 0, true) + CORRENTE(248, 193, 0, 0, true) + g(122, 194, PEDRO(1.36, 'cima')) + g(218, 192, ANJO(1.34, 'abertos')),
        titulo: T('Deus ouviu a oração'), texto: T('Enquanto a igreja orava, Deus mandou o seu anjo, as correntes caíram e o portão de ferro se abriu sozinho. Nenhuma prisão é forte demais para Deus.'),
        verso: T('A igreja orava a Deus sem parar por ele.'), ref: 'Atos 12:5', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- a saída: duas guardas e o portão de ferro ---------- */
    function saida() {
      return new Promise((pronto) => {
        let etapa = 0;
        const textos = [
          [T('A primeira guarda'), T('Toque no caminho para passar pela primeira guarda.')],
          [T('A segunda guarda'), T('Agora, passe pela segunda guarda.')],
          [T('O portão de ferro'), T('Chegaram ao portão de ferro que dava para a cidade. Toque no portão.')],
          [T('O portão se abriu sozinho!'), T('O portão se abriu sozinho para eles. Saíram e andaram por uma rua.')]
        ];
        const cena = () => {
          const dupla = g(34, 194, PEDRO(1.08)) + g(88, 192, ANJO(1.12, 'aponta'));
          if (etapa < 2) return PEDRAS(false) + TOCHA(146, 78) + TOCHA(270, 78) + (etapa ? g(206, 190, SOLDADO(1.12, 'baixo', false, true)) + g(278, 190, SOLDADO(1.12, 'baixo', true, true, 2)) : g(236, 190, SOLDADO(1.12, 'baixo', true, true))) + dupla +
            '<path class="pa-cam" d="M112 190 H312" stroke="#ffe9a8" stroke-width="4" stroke-dasharray="6 8" opacity=".8"/>';
          return PEDRAS(false) + TOCHA(118, 74) + TOCHA(300, 74) + PORTAO(etapa === 3) + dupla;
        };
        const desenhar = () => {
          const fim = etapa >= 3;
          el.innerHTML = '<div class="painel-jogo"><p class="jg-sub">' + esc(T('A saída da prisão')) + ' ' + c.biblia('Atos 12:10') + '</p><h3>' + esc(textos[etapa][0]) + '</h3><p class="jg-fala">' + esc(textos[etapa][1]) + '</p>' +
            '<div class="jg-arte"><svg class="cena pa-palco" viewBox="0 0 320 200" aria-label="' + esc(textos[etapa][0]) + '"><g class="pa-alvo" tabindex="' + (fim ? -1 : 0) + '" role="button" aria-label="' + esc(etapa < 2 ? T('Passar pela guarda') : T('Tocar no portão')) + '">' +
            '<rect x="90" y="30" width="230" height="170" fill="transparent"/>' + cena() + '</g></svg></div>' +
            (fim ? '<div class="btns"><button class="btn sol" type="button" data-ok>' + esc(T('Continuar')) + '</button></div>' : '') + '</div>';
          const alvo = el.querySelector('.pa-alvo');
          const ir = () => { if (!c.vivo() || fim) return; etapa++; c.som(etapa === 3 ? 'brilho' : 'toque'); desenhar(); };
          if (!fim) { alvo.addEventListener('click', ir); alvo.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(); } }); alvo.focus({ preventScroll: true }); }
          const ok = el.querySelector('[data-ok]'); if (ok) { ok.focus({ preventScroll: true }); ok.onclick = () => pronto(0); }
        };
        desenhar();
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
