/* Arqueólogo bíblico: escavar com o pincel (tocar ou arrastar sobre a terra) até achar uma peça.
   A escavação é de brincadeira, mas toda peça é um ACHADO REAL, com o lugar e o ano em que foi encontrado e o museu
   onde está hoje (docs/CONTENT_GUIDELINES.md: separar o achado real do enfeite do jogo). Nada de exagero:
   a ficha diz o que a peça mostra, sem dizer que ela "prova" a Bíblia inteira. */
Jogos.registrar('arqueologo', (() => {
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  /* marquinhas de escrita: hebraico antigo e aramaico (traços) ou cuneiforme (cunhas) */
  function escrita(x0, y0, w, linhas, gap, cor, cunha, semente) {
    let s = '', r = semente || 7;
    const rnd = () => { r = (r * 9301 + 49297) % 233280; return r / 233280; };
    for (let l = 0; l < linhas; l++) {
      let x = x0;
      const y = y0 + l * gap;
      while (x < x0 + w - 4) {
        if (cunha) s += '<path d="M' + x.toFixed(1) + ' ' + y + ' l4.5 -2 l0 4Z" fill="' + cor + '"/>' + (rnd() < .5 ? '<path d="M' + (x + 1).toFixed(1) + ' ' + (y + 3) + ' v3" stroke="' + cor + '" stroke-width="1.2"/>' : '');
        else s += '<path d="M' + x.toFixed(1) + ' ' + (y - 3) + ' l' + (rnd() * 4 - 2).toFixed(1) + ' 6' + (rnd() < .5 ? ' m-3 -3 h5' : ' m0 -6 l3 2') + '" stroke="' + cor + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
        x += 6 + rnd() * 3;
      }
    }
    return s;
  }
  const ACHADOS = [
    { id: 'rolo', nome: 'O Grande Rolo de Isaías', caixa: [70, 56, 190, 100],
      desenho: () => '<path d="M76 150 Q70 110 84 96 H112 Q126 110 120 150Z" fill="#c98a52" ' + K + '/><rect x="82" y="88" width="32" height="10" rx="3" fill="#a66a3a" ' + K + '/>' +
        '<rect x="134" y="64" width="116" height="84" fill="#e9d9b0" ' + K + '/><rect x="128" y="60" width="9" height="92" rx="4" fill="#c9a77a" ' + K + '/><rect x="247" y="60" width="9" height="92" rx="4" fill="#c9a77a" ' + K + '/>' +
        escrita(142, 76, 46, 8, 9, '#5a4a3a', false, 3) + escrita(196, 76, 46, 8, 9, '#5a4a3a', false, 11),
      onde: 'Numa caverna em Qumran, perto do mar Morto', quando: '1947, por um pastor que procurava uma cabra perdida', museu: 'Santuário do Livro, no Museu de Israel, em Jerusalém',
      mostra: 'É uma cópia do livro de Isaías feita mais de cem anos antes de Jesus nascer. Comparado com as cópias de mil anos depois, o texto é quase igual: a Bíblia foi copiada com muito cuidado.',
      ref: 'Isaías 40:8', pergunta: 'O que o Grande Rolo de Isaías mostra?',
      opcoes: ['Que o texto da Bíblia foi copiado com muito cuidado', 'Que Isaías escrevia em português', 'Que ninguém lia a Bíblia antigamente'] },
    { id: 'siloe', nome: 'A Inscrição de Siloé', caixa: [86, 70, 150, 66],
      desenho: () => '<path d="M92 78 L232 74 L236 132 L90 136Z" fill="#d8cdb8" ' + K + '/><path d="M98 84 L226 81 L229 126 L97 129Z" fill="none" stroke="#b8ab96" stroke-width="1.6"/>' + escrita(104, 92, 120, 5, 8, '#6a5a48', false, 21),
      onde: 'Na parede do túnel de Ezequias, em Jerusalém', quando: '1880, por um menino que brincava no túnel', museu: 'Museu de Arqueologia de Istambul, na Turquia',
      mostra: 'Conta, em hebraico antigo, como duas turmas cavaram a rocha, uma de cada lado, até se encontrarem no meio. O túnel levava a água da fonte para dentro da cidade.',
      ref: '2 Reis 20:20', pergunta: 'Que rei mandou cavar o túnel que levava água para dentro de Jerusalém?', opcoes: ['Ezequias', 'Davi', 'Herodes'] },
    { id: 'pilatos', nome: 'A Pedra de Pilatos', caixa: [92, 50, 150, 110],
      desenho: () => '<path d="M110 54 L236 52 L240 158 L100 160 L106 130 L96 110 L108 86Z" fill="#e8e2d6" ' + K + '/>' +
        ['S TIBERIEVM', 'TIVS PILATVS', 'ECTVS IVDAE', 'E'].map((t, i) => '<text x="' + [228, 228, 228, 196][i] + '" y="' + (80 + i * 22) + '" text-anchor="end" font-family="Georgia, serif" font-size="12.5" letter-spacing=".6" fill="#7a6a55">' + t + '</text>').join(''),
      onde: 'No antigo teatro de Cesareia, à beira do mar, em Israel', quando: '1961', museu: 'Museu de Israel, em Jerusalém (há uma cópia em Cesareia)',
      mostra: 'A pedra traz, em latim, o nome de Pôncio Pilatos e o seu cargo: prefeito da Judeia. É o mesmo governador romano que os Evangelhos contam no julgamento de Jesus.',
      ref: 'Lucas 3:1', pergunta: 'Quem foi Pôncio Pilatos?', opcoes: ['O governador romano da Judeia no tempo de Jesus', 'Um profeta de Israel', 'Um rei da Babilônia'] },
    { id: 'caifas', nome: 'O Ossuário de Caifás', caixa: [90, 60, 140, 100],
      desenho: () => '<path d="M96 84 H226 V154 H96Z" fill="#e3d6bc" ' + K + '/><path d="M92 72 H230 V86 H92Z" fill="#d6c8aa" ' + K + '/>' +
        [130, 192].map((x) => '<circle cx="' + x + '" cy="118" r="20" fill="none" stroke="#8a7a62" stroke-width="2"/>' + [0, 60, 120, 180, 240, 300].map((a) => '<path d="M' + x + ' 118 L' + (x + Math.cos(a * Math.PI / 180) * 18).toFixed(1) + ' ' + (118 + Math.sin(a * Math.PI / 180) * 18).toFixed(1) + '" stroke="#8a7a62" stroke-width="1.6"/>').join('')).join('') +
        '<path d="M100 92 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6" stroke="#8a7a62" stroke-width="1.6" fill="none"/>' + escrita(150, 146, 30, 1, 0, '#6a5a48', false, 5),
      onde: 'Num túmulo antigo ao sul de Jerusalém', quando: '1990, durante uma obra', museu: 'Museu de Israel, em Jerusalém',
      mostra: 'É uma caixa de pedra onde se guardavam os ossos. Traz escrito "José, filho de Caifás". Muitos estudiosos entendem que é a família do sumo sacerdote Caifás, que interrogou Jesus.',
      ref: 'Mateus 26:57', pergunta: 'Quem foi Caifás?', opcoes: ['O sumo sacerdote quando Jesus foi julgado', 'Um pescador amigo de Pedro', 'Um rei da Pérsia'] },
    { id: 'teldan', nome: 'A Estela de Tel Dan', caixa: [100, 52, 120, 106],
      desenho: () => '<path d="M120 56 L190 52 L214 80 L208 120 L190 156 L132 154 L106 120 L112 84Z" fill="#5f5f66" ' + K + '/>' + escrita(122, 72, 82, 8, 10, '#c9c9cf', false, 33),
      onde: 'Em Tel Dan, no norte de Israel', quando: '1993', museu: 'Museu de Israel, em Jerusalém',
      mostra: 'Um rei inimigo de Israel mandou escrever esta pedra uns 150 anos depois de Davi. Nela aparece a expressão "casa de Davi", isto é, a família de reis que veio de Davi.',
      ref: '2 Samuel 7:16', pergunta: 'Que expressão aparece na Estela de Tel Dan?', opcoes: ['Casa de Davi', 'Casa de Faraó', 'Casa de Noé'] },
    { id: 'ciro', nome: 'O Cilindro de Ciro', caixa: [84, 72, 156, 64],
      desenho: () => '<path d="M100 78 Q160 66 220 78 Q236 104 220 130 Q160 142 100 130 Q84 104 100 78Z" fill="#c9a27a" ' + K + '/>' + escrita(106, 88, 110, 5, 8, '#7a5a3a', true, 9) +
        '<path d="M150 70 l8 24 l-6 20 l10 24" stroke="#8a6a4a" stroke-width="1.6" fill="none"/>',
      onde: 'Nas ruínas da Babilônia, no atual Iraque', quando: '1879', museu: 'Museu Britânico, em Londres',
      mostra: 'Escrito em cuneiforme, conta que o rei Ciro, da Pérsia, deixou povos levados para a Babilônia voltarem para a sua terra e reconstruírem os seus templos. A Bíblia conta que ele fez isso com os judeus.',
      ref: 'Esdras 1:1-3', pergunta: 'O que o rei Ciro permitiu aos judeus, segundo a Bíblia?', opcoes: ['Voltar a Jerusalém e reconstruir o templo', 'Ficar para sempre na Babilônia', 'Construir uma torre até o céu'] },
    { id: 'prisma', nome: 'O Prisma de Senaqueribe', caixa: [118, 30, 84, 146],
      desenho: () => '<path d="M128 40 L150 32 L172 32 L194 40 V168 L172 176 L150 176 L128 168Z" fill="#c9a27a" ' + K + '/><path d="M150 32 V176 M172 32 V176" stroke="#22303c" stroke-width="1.8"/>' +
        '<path d="M150 32 L172 32 L172 176 L150 176Z" fill="#fff" opacity=".12"/>' + escrita(152, 46, 20, 14, 9, '#7a5a3a', true, 17) + escrita(130, 48, 20, 14, 9, '#6a4a2a', true, 4) + escrita(174, 48, 20, 14, 9, '#6a4a2a', true, 25),
      onde: 'Em Nínive, no atual Iraque', quando: '1830', museu: 'Museu Britânico, em Londres',
      mostra: 'O rei Senaqueribe, da Assíria, conta que prendeu o rei Ezequias em Jerusalém "como um passarinho numa gaiola". Mas ele não diz que conquistou a cidade: a Bíblia conta que Deus a protegeu.',
      ref: '2 Reis 19:32-36', pergunta: 'Segundo a Bíblia, o que o rei da Assíria não conseguiu fazer?', opcoes: ['Conquistar Jerusalém', 'Chegar até Judá', 'Mandar cartas a Ezequias'] }
  ];
  const COL = 16, LIN = 10, TAM = 20;
  let fim = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    const lista = c.sortear(ACHADOS, [3, 4, 6][nv]);
    let erros = 0, n = 0;
    const camadas = nv === 0 ? 1 : 2;
    const CORES = ['', '#c9a77a', '#9a7a54'];
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.morros(110, '#d9c08a', '#c9b27a') + D.chao(130, '#c9a77a') +
          '<path d="M70 200 L90 150 H230 L250 200Z" fill="#9a7a54" stroke="#22303c" stroke-width="2.4"/>' + D.P(120, 186, { c: '#c9a24a', u: '#e8dcc6', k: 1, h: 1, a: 'segura', s: .8 }) +
          '<g transform="translate(206 172) rotate(-30)"><rect x="-2" y="-20" width="4" height="20" fill="#8a5a33"/><rect x="-5" y="-26" width="10" height="8" rx="2" fill="#e8dcc6" stroke="#22303c" stroke-width="1.6"/></g>',
        titulo: T('Arqueólogo bíblico'), fala: T('Arqueólogos cavam devagar, com pincéis, para não quebrar nada. Aqui a escavação é de brincadeira, mas cada peça que você achar existe de verdade e está num museu.'),
        botao: T('Começar a escavar') });
      if (!c.vivo()) return;
      proximo();
    })();

    function proximo() {
      if (!c.vivo()) return;
      if (n >= lista.length) { terminar(); return; }
      const A = lista[n];
      const hp = [...Array(COL * LIN)].map(() => camadas);
      const [bx, by, bw, bh] = A.caixa;
      const alvo = [];
      for (let i = 0; i < COL * LIN; i++) {
        const x = (i % COL) * TAM, y = Math.floor(i / COL) * TAM;
        if (x + TAM > bx && x < bx + bw && y + TAM > by && y < by + bh) alvo.push(i);
      }
      el.innerHTML = '<div class="painel-jogo arq">' + Painel.placar([[T('Escavação'), (n + 1) + '/' + lista.length], [T('Achado'), '0%', 'arq-p']]) +
        '<div class="corpo"><h3>' + esc(T('Onde será que está?')) + '</h3><p>' + esc(T('Passe o pincel sobre a terra: toque ou arraste o dedo. Com o teclado, use Enter.')) + '</p>' +
        '<div class="arq-cova"><svg viewBox="0 0 320 200" tabindex="0" role="img" aria-label="' + esc(T('Área da escavação')) + '">' +
        '<rect width="320" height="200" fill="#e3cfa4"/>' + A.desenho() + '<g class="arq-terra">' +
        hp.map((h, i) => '<rect data-i="' + i + '" x="' + (i % COL) * TAM + '" y="' + Math.floor(i / COL) * TAM + '" width="' + (TAM + .6) + '" height="' + (TAM + .6) + '" fill="' + CORES[h] + '"/>').join('') +
        [...Array(40)].map((_, k) => '<circle cx="' + ((k * 73) % 320) + '" cy="' + ((k * 41) % 200) + '" r="' + (1 + k % 3) + '" fill="#7a5a3a" opacity=".35" data-p="' + (Math.floor(((k * 41) % 200) / TAM) * COL + Math.floor(((k * 73) % 320) / TAM)) + '"/>').join('') +
        '</g></svg></div><div class="jg-explica" aria-live="polite"></div></div></div>';
      const svg = el.querySelector('.arq-cova svg'), pct = el.querySelector('#arq-p');
      let achou = false, pinta = false;
      function limpar(i) {
        if (hp[i] <= 0) return;
        hp[i]--;
        const r = svg.querySelector('[data-i="' + i + '"]');
        if (hp[i] <= 0) { r.remove(); svg.querySelectorAll('[data-p="' + i + '"]').forEach((p) => p.remove()); } else r.setAttribute('fill', CORES[hp[i]]);
      }
      function confere() {
        const feitos = alvo.filter((i) => hp[i] <= 0).length, p = Math.round(feitos * 100 / alvo.length);
        pct.textContent = p + '%';
        if (!achou && p >= 85) { achou = true; c.som('brilho'); hp.forEach((h, i) => { if (h > 0) { hp[i] = 1; limpar(i); } }); pct.textContent = '100%'; setTimeout(ficha, 700); }
      }
      function pincel(e) {
        if (achou) return;
        const m = svg.getScreenCTM(); if (!m) return;
        const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
        const q = p.matrixTransform(m.inverse());
        let mexeu = false;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const cx = Math.floor(q.x / TAM) + dx, cy = Math.floor(q.y / TAM) + dy;
          if (cx < 0 || cy < 0 || cx >= COL || cy >= LIN) continue;
          const d = Math.hypot((cx + .5) * TAM - q.x, (cy + .5) * TAM - q.y);
          if (d < TAM * 1.3 && hp[cx + cy * COL] > 0) { limpar(cx + cy * COL); mexeu = true; }
        }
        if (mexeu) { c.som('toque'); confere(); }
      }
      svg.addEventListener('pointerdown', (e) => { pinta = true; svg.setPointerCapture(e.pointerId); pincel(e); });
      svg.addEventListener('pointermove', (e) => { if (pinta) pincel(e); });
      const solta = () => { pinta = false; };
      svg.addEventListener('pointerup', solta); svg.addEventListener('pointercancel', solta);
      svg.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        const resta = alvo.filter((i) => hp[i] > 0).slice(0, 4);
        resta.forEach(limpar); c.som('toque'); confere();
      });
      fim = null;
      async function ficha() {
        if (!c.vivo()) return;
        const ex = el.querySelector('.jg-explica');
        ex.innerHTML = '<div class="explica arq-ficha"><span class="arq-selo">✔ ' + esc(T('Achado real')) + '</span><b>' + esc(T(A.nome)) + '</b>' +
          '<dl><dt>' + esc(T('Onde foi achado')) + '</dt><dd>' + esc(T(A.onde)) + '</dd><dt>' + esc(T('Quando')) + '</dt><dd>' + esc(T(A.quando)) + '</dd>' +
          '<dt>' + esc(T('Onde está hoje')) + '</dt><dd>' + esc(T(A.museu)) + '</dd></dl><p>' + esc(T(A.mostra)) + '</p>' +
          '<div class="btns">' + Jogos.biblia(A.ref) + '<button class="btn sol" type="button" data-seguir>' + esc(nv > 0 ? T('Responder') : n < lista.length - 1 ? T('Próxima escavação') : T('Continuar')) + '</button></div></div>';
        el.querySelector('.painel-jogo h3').textContent = T('Você achou!');
        const dica = el.querySelector('.painel-jogo .corpo > p'); if (dica) dica.hidden = true;
        const b = ex.querySelector('[data-seguir]'); b.focus({ preventScroll: true });
        ex.scrollIntoView({ block: 'nearest', behavior: document.documentElement.classList.contains('calmo') ? 'auto' : 'smooth' });
        b.onclick = async () => {
          if (nv > 0) {
            erros += await Painel.escolha(el, { arte: '<rect width="320" height="200" fill="#e3cfa4"/>' + A.desenho(), sub: T(A.nome), pergunta: T(A.pergunta),
              opcoes: A.opcoes.map((o) => T(o)), certa: 0, ref: A.ref, seguir: n < lista.length - 1 ? T('Próxima escavação') : T('Continuar') });
          }
          n++; proximo();
        };
      }
    }
    function terminar() {
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 3 ? 2 : 1, pontos: lista.length * 10 - erros * 3,
        arte: '<rect width="320" height="200" fill="#e3cfa4"/>' + lista[0].desenho(),
        titulo: T('Arqueólogo da Bíblia'), texto: T('Você achou {n} peças de verdade. Elas não substituem a fé, mas mostram que as pessoas, os reis e os lugares da Bíblia fazem parte da história real.', { n: lista.length }),
        verso: T('A erva seca e a flor cai, mas a palavra do nosso Deus permanece para sempre.'), ref: 'Isaías 40:8', deNovo: () => iniciar(el, c) });
    }
  }
  return { iniciar, parar() { if (fim) fim(); fim = null; } };
})());
