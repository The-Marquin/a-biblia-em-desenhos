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
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const PEDRO = (s, a, f, o) => D.P(0, 0, { c: '#6c8fb3', b: '#a0703f', k: 1, h: 3, d: true, a: a || 'baixo', s: s || .62, f, o });
  const ANJO = (s, a) => D.P(0, 0, { c: '#fffaf0', k: 0, l: 1, w: 1, a: a || 'aponta', s: s || .66 });
  /* soldado romano: túnica vermelha, cinto de couro e capacete de metal */
  const SOLDADO = (s, a, f) => D.P(0, 0, { c: '#a8322a', b: '#5a3a22', k: 1, h: 0, u: '#9aa4ac', a: a || 'baixo', s: s || .55, f });
  const RODE = (s, a) => D.P(0, 0, { c: '#d9a441', k: 2, h: 1, m: true, v: '#efe3c8', a: a || 'baixo', s: s || .52 });
  /* a cela: paredes de pedra, grade, chão de terra */
  const CELA = (luz) => '<rect width="320" height="200" fill="' + (luz ? '#6a6070' : '#3a3440') + '"/>' +
    [...Array(6)].map((_, l) => [...Array(7)].map((_, i) => '<rect x="' + (i * 48 - (l % 2) * 24) + '" y="' + (l * 26) + '" width="46" height="24" rx="3" fill="' + (luz ? '#7a7080' : '#45404c') + '"/>').join('')).join('') +
    '<rect y="156" width="320" height="44" fill="' + (luz ? '#7a6a50' : '#4a4030') + '"/>' +
    (luz ? '<circle cx="250" cy="110" r="100" fill="#fff6c8" opacity=".3"/>' + D.raios(250, 100, '#fff6c8', .12) : '<rect x="140" y="20" width="40" height="30" fill="#1e1a26"/><path d="M150 20 V50 M160 20 V50 M170 20 V50" stroke="#6a6070" stroke-width="3"/>');
  const CORRENTE = (x1, y1, x2, y2, solta) => solta ? [0, 1, 2, 3].map((i) => '<ellipse cx="' + (x1 + i * 7) + '" cy="' + (y1 + 4) + '" rx="4" ry="2.6" fill="none" stroke="#9aa4ac" stroke-width="2"/>').join('') :
    [...Array(6)].map((_, i) => '<ellipse cx="' + (x1 + (x2 - x1) * i / 5) + '" cy="' + (y1 + (y2 - y1) * i / 5) + '" rx="4" ry="2.6" fill="none" stroke="#9aa4ac" stroke-width="2"/>').join('');
  const DORMINDO = (luz, solto) => CELA(luz) + '<g transform="translate(76 194)">' + SOLDADO(.7, 'baixo') + '</g><g transform="translate(226 194)">' + SOLDADO(.7, 'baixo', true) + '</g>' +
    '<g transform="translate(150 186) rotate(-80)">' + PEDRO(.7, 'baixo', false, 1) + '</g>' + CORRENTE(92, 160, 116, 176, solto) + CORRENTE(184, 176, 210, 160, solto);
  const PORTAO = (aberto) => '<rect x="100" y="40" width="120" height="120" fill="#2a2430" ' + K + '/>' + (aberto ?
    '<rect x="102" y="42" width="116" height="116" fill="#1c2a4a"/>' + [[120, 60], [150, 52], [196, 70], [174, 90], [132, 100]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="1.8" fill="#fff"/>').join('') +
    '<path d="M100 40 L70 50 V170 L100 160Z M220 40 L250 50 V170 L220 160Z" fill="#5a646c" ' + K + '/>' :
    [110, 130, 150, 170, 190, 210].map((x) => '<path d="M' + x + ' 40 V160" stroke="#5a646c" stroke-width="6"/>').join('') + '<path d="M100 80 H220 M100 120 H220" stroke="#5a646c" stroke-width="6"/>');
  let atual = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.cidade(150, '#e2cfa0') + D.chao(150, '#c9b27a') + '<g transform="translate(150 196)">' + PEDRO(.7, 'baixo') + '</g><g transform="translate(100 196)">' + SOLDADO(.62) + '</g><g transform="translate(200 196)">' + SOLDADO(.62, 'baixo', true) + '</g>',
        titulo: T('Pedro e o anjo'), fala: T('O rei Herodes começou a perseguir a igreja. Mandou matar Tiago, irmão de João, e depois prendeu Pedro. Ele foi entregue a quatro grupos de quatro soldados, para ser julgado depois da festa da Páscoa.'), ref: 'Atos 12:1-4', botao: T('Continuar') });
      if (!c.vivo()) return;
      const opsO = [T('Orava a Deus sem parar por ele'), T('Fugiu da cidade com medo'), T('Juntou dinheiro para pagar os soldados')];
      erros += await Painel.escolha(el, { arte: '<rect width="320" height="200" fill="#efe0c0"/><rect y="150" width="320" height="50" fill="#c9a46a"/><rect x="40" y="40" width="40" height="50" rx="18" fill="#1c2a4a" ' + K + '/>' +
          [0, 1, 2, 3, 4, 5].map((i) => '<g transform="translate(' + (60 + i * 40) + ' ' + (192 + (i % 2) * 4) + ')">' + D.P(0, 0, { c: ['#9a8a70', '#b5562a', '#6b8a5a', '#8a6a9a', '#a08050', '#3a6aa0'][i], k: i % 3, h: i % 4, m: i % 2 === 1, v: i % 2 ? '#d9c7a0' : 0, s: .46, a: 'ora' }) + '</g>').join(''),
        sub: T('Enquanto isso'), pergunta: T('Pedro estava na prisão. E o que a igreja fazia?'), opcoes: opsO, certa: 0, ref: 'Atos 12:5',
        explica: T('Pedro era vigiado na prisão, mas a igreja orava a Deus sem parar por ele.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: DORMINDO(false, false),
        titulo: T('A noite antes do julgamento'), fala: T('Naquela noite, Pedro dormia entre dois soldados, preso com duas correntes, e havia sentinelas guardando a porta da prisão.'), ref: 'Atos 12:6', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: DORMINDO(true, true) + '<g transform="translate(286 192)">' + ANJO(.7) + '</g>',
        titulo: T('Uma luz na cela'), quem: T('O anjo do Senhor'), fala: T('De repente apareceu um anjo do Senhor, e uma luz brilhou na cela. Ele tocou Pedro no lado, acordou-o e disse: "Levante-se depressa!" E as correntes caíram das mãos de Pedro.'), ref: 'Atos 12:7', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: CELA(true) + '<g transform="translate(150 192)">' + PEDRO(.75, 'segura') + '</g><g transform="translate(230 190)">' + ANJO(.66) + '</g>' + CORRENTE(120, 186, 0, 0, true),
        sub: T('Depressa!'), titulo: T('Ponha na ordem o que o anjo mandou'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Ponha o cinto e as sandálias,'), T('vista a capa'), T('e siga-me.')] : [T('Levante-se depressa!'), T('Ponha o cinto e as sandálias,'), T('vista a capa'), T('e siga-me.')] });
      if (!c.vivo()) return;
      await saida();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('night') + D.estrelas(30, 5, 90) + D.cidade(150, '#5a5470') + D.chao(150, '#4a4030') + '<g transform="translate(160 194)">' + PEDRO(.75, 'abertos') + '</g>',
        titulo: T('Não era um sonho'), quem: T('Pedro'), fala: T('Pedro pensava que estava tendo uma visão. Na rua, o anjo foi embora, e Pedro caiu em si: "Agora sei, sem nenhuma dúvida, que o Senhor enviou o seu anjo e me livrou da mão de Herodes."'), ref: 'Atos 12:9-11', botao: T('Ir para a casa de Maria') });
      if (!c.vivo()) return;
      const PORTA = '<rect width="320" height="200" fill="#1c2a4a"/>' + D.estrelas(20, 11, 60) + '<rect x="100" y="40" width="200" height="120" fill="#d9c7a0" ' + K + '/><rect x="170" y="80" width="44" height="80" fill="#8a5a32" ' + K + '/><circle cx="206" cy="122" r="3" fill="#22303c"/><rect y="156" width="320" height="44" fill="#4a4030"/>';
      const opsR = [T('Ficou tão alegre que correu para contar, sem abrir a porta'), T('Abriu a porta e deu um abraço em Pedro'), T('Não quis responder')];
      erros += await Painel.escolha(el, { arte: PORTA + '<g transform="translate(150 194)">' + PEDRO(.66, 'aponta') + '</g><g transform="translate(250 194)">' + RODE(.55, 'abertos') + '</g>',
        sub: T('Na casa de Maria'), pergunta: T('Muitas pessoas estavam reunidas orando na casa de Maria, mãe de João Marcos. Pedro bateu à porta, e uma criada chamada Rode foi atender. Ela reconheceu a voz de Pedro. O que ela fez?'),
        opcoes: opsR, certa: 0, ref: 'Atos 12:12-14', explica: T('Rode ficou tão alegre que nem abriu a porta: correu para dentro e anunciou que Pedro estava lá fora.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: '<rect width="320" height="200" fill="#efe0c0"/><rect y="150" width="320" height="50" fill="#c9a46a"/><g transform="translate(70 194)">' + PEDRO(.7, 'abertos') + '</g>' +
          [0, 1, 2, 3].map((i) => '<g transform="translate(' + (140 + i * 40) + ' 194)">' + D.P(0, 0, { c: ['#9a8a70', '#b5562a', '#6b8a5a', '#8a6a9a'][i], k: i % 3, h: i % 4, m: i % 2 === 1, v: i % 2 ? '#d9c7a0' : 0, s: .5, a: 'abertos' }) + '</g>').join('') + '<g transform="translate(300 194)">' + RODE(.5, 'cima') + '</g>',
        titulo: T('Era mesmo Pedro!'), fala: T('Disseram a Rode: "Você está louca!" Mas ela insistia. Pedro continuou batendo, e quando abriram a porta, ficaram espantados. Pedro fez sinal para ficarem quietos e contou como o Senhor o tinha tirado da prisão.'), ref: 'Atos 12:15-17', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('pedro'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CELA(true) + CORRENTE(110, 186, 0, 0, true) + CORRENTE(200, 186, 0, 0, true) + '<g transform="translate(150 192)">' + PEDRO(.75, 'cima') + '</g><g transform="translate(220 190)">' + ANJO(.66, 'abertos') + '</g>',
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
          const fundo = '<rect width="320" height="200" fill="#3a3440"/><rect y="156" width="320" height="44" fill="#4a4030"/>' + [0, 1, 2, 3, 4].map((i) => '<rect x="' + (i * 70 - 10) + '" y="20" width="60" height="120" rx="4" fill="#45404c"/>').join('');
          const anjoX = 70, pedroX = 40;
          if (etapa < 2) return fundo + '<g transform="translate(' + (etapa ? 250 : 210) + ' 190)">' + SOLDADO(.55, 'baixo', true) + '</g>' + '<g transform="translate(' + (etapa ? 120 : 270) + ' 190)">' + (etapa ? SOLDADO(.55) : '') + '</g>' +
            '<g transform="translate(' + pedroX + ' 192)">' + PEDRO(.6) + '</g><g transform="translate(' + anjoX + ' 190)">' + ANJO(.6) + '</g><path class="pa-cam" d="M90 176 H300" stroke="#ffe9a8" stroke-width="4" stroke-dasharray="6 8" opacity=".8"/>';
          return fundo + PORTAO(etapa === 3) + '<g transform="translate(' + pedroX + ' 192)">' + PEDRO(.6) + '</g><g transform="translate(' + anjoX + ' 190)">' + ANJO(.6) + '</g>';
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
