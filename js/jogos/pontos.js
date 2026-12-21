/* Ligue os pontos (D07): tocar os pontos na ordem dos números. Quando a figura fecha, ela ganha cor
   e conta de que história da Bíblia ela é. A cruz vazia é sempre a última. */
Jogos.registrar('pontos', (() => {
  const K = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"';
  const estrela = () => { const p = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 34 : 82, a = -Math.PI / 2 + i * Math.PI / 5; p.push([Math.round(160 + Math.cos(a) * r), Math.round(104 + Math.sin(a) * r)]); } return p; };
  /* [nome, pontos, cor, detalhes por cima, referência, texto, nível mínimo] */
  const FIG = [
    ['A coroa', [[80, 156], [80, 66], [118, 104], [160, 44], [202, 104], [240, 66], [240, 156]], '#ffc83a',
      '<path d="M80 136 H240" stroke="#22303c" stroke-width="3"/>' + [[110, 146, '#e8503a'], [160, 146, '#3aa6dd'], [210, 146, '#2fbf4a']].map((j) => '<circle cx="' + j[0] + '" cy="' + j[1] + '" r="6" fill="' + j[2] + '" stroke="#22303c" stroke-width="2"/>').join(''),
      'Apocalipse 2:10', 'Jesus promete a coroa da vida para quem for fiel até o fim.', 0],
    ['A tenda de Abraão', [[50, 170], [108, 74], [160, 50], [212, 74], [270, 170], [186, 170], [160, 118], [134, 170]], '#d9a560',
      '<path d="M160 50 V118" stroke="#22303c" stroke-width="2.4"/><path d="M134 170 L160 118 L186 170Z" fill="#5e4a3c"/>',
      'Gênesis 18:1', 'Abraão estava sentado à entrada da tenda quando recebeu três visitantes.', 0],
    ['A arca de Noé', [[40, 112], [110, 112], [110, 80], [160, 56], [210, 80], [210, 112], [280, 112], [254, 156], [66, 156]], '#8a5a33',
      '<rect x="146" y="84" width="28" height="22" fill="#5e3a1e" stroke="#22303c" stroke-width="2"/><path d="M52 128 H268 M60 142 H260" stroke="#5e3a1e" stroke-width="3"/>',
      'Gênesis 6:14', 'Deus mandou Noé construir uma arca de madeira para salvar a sua família e os animais.', 0],
    ['A estrela de Belém', estrela(), '#ffd54a', '', 'Mateus 2:9', 'A estrela ia à frente dos magos e parou sobre o lugar onde estava o menino Jesus.', 0],
    ['O peixe', [[66, 100], [100, 70], [150, 56], [200, 62], [240, 92], [286, 58], [276, 100], [286, 142], [240, 108], [200, 138], [150, 144], [100, 130]], '#5aa9e6',
      '<circle cx="100" cy="94" r="6" fill="#22303c"/><path d="M126 76 Q140 100 126 124" fill="none" stroke="#22303c" stroke-width="2.4"/>',
      'Mateus 4:19', 'Jesus chamou os pescadores e disse: "Sigam-me, e eu farei de vocês pescadores de gente."', 0],
    ['As tábuas da Lei', [[70, 170], [70, 66], [84, 44], [114, 34], [144, 44], [160, 62], [176, 44], [206, 34], [236, 44], [250, 66], [250, 170]], '#cfc5b4',
      '<path d="M160 62 V170" stroke="#22303c" stroke-width="3"/>' + [0, 1, 2, 3, 4].map((i) => '<path d="M88 ' + (76 + i * 18) + ' h52 M180 ' + (76 + i * 18) + ' h52" stroke="#7a6a55" stroke-width="4" stroke-linecap="round"/>').join(''),
      'Êxodo 31:18', 'No monte Sinai, Deus deu a Moisés as duas tábuas com os Dez Mandamentos.', 1],
    ['A candeia', [[60, 118], [84, 100], [140, 92], [200, 96], [248, 104], [276, 98], [258, 122], [204, 140], [140, 144], [90, 136]], '#c9774a',
      '<path d="M274 97 Q263 80 274 62 Q286 80 274 97Z" fill="#ffc83a" stroke="#f59b3a" stroke-width="2.4"/><ellipse cx="150" cy="104" rx="16" ry="5" fill="#5e3a1e"/>',
      'Salmos 119:105', 'A Palavra de Deus é lâmpada para os nossos pés e luz para o nosso caminho.', 1],
    ['O cântaro', [[132, 40], [188, 40], [182, 58], [214, 92], [220, 132], [196, 170], [124, 170], [100, 132], [106, 92], [138, 58]], '#c9774a',
      '<path d="M108 110 H212" stroke="#f3e6c8" stroke-width="5"/><path d="M214 90 Q246 96 222 136" fill="none" stroke="#22303c" stroke-width="5"/>',
      'João 2:7', 'Nas bodas de Caná, Jesus mandou encher os cântaros de água, e a água virou vinho.', 1],
    ['A harpa de Davi', [[112, 178], [98, 124], [92, 62], [106, 38], [122, 58], [132, 112], [188, 112], [198, 58], [214, 38], [228, 62], [222, 124], [208, 178]], '#b07a4a',
      '<path d="M96 56 H224" stroke="#7a4a24" stroke-width="8" stroke-linecap="round"/>' + [0, 1, 2, 3, 4, 5].map((i) => '<path d="M' + (135 + i * 10) + ' 58 V160" stroke="#fff6d8" stroke-width="2"/>').join('') + '<ellipse cx="160" cy="146" rx="22" ry="10" fill="#5e3a1e"/>',
      '1 Samuel 16:23', 'Quando Davi tocava a harpa, o rei Saul se acalmava.', 2]
  ];
  const CRUZ = ['A cruz vazia', [[140, 30], [180, 30], [180, 70], [232, 70], [232, 104], [180, 104], [180, 180], [140, 180], [140, 104], [88, 104], [88, 70], [140, 70]], '#a0703f',
    '<path d="M150 40 V170 M160 40 V170" stroke="#7a5230" stroke-width="2" opacity=".6"/>',
    '1 Coríntios 15:3-4', 'Jesus morreu na cruz pelos nossos pecados, foi sepultado e ressuscitou ao terceiro dia. Por isso a cruz está vazia!', 0];

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    const lista = c.sortear(FIG.filter((f) => f[6] <= nv), [3, 4, 5][nv]).concat([CRUZ]);
    let k = 0, erros = 0;

    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.chao(170, '#e8d5a8') + '<path d="M80 150 L120 70 L170 120 L230 60" fill="none" stroke="#22303c" stroke-width="3" stroke-dasharray="7 6"/>' +
        [[80, 150, 1], [120, 70, 2], [170, 120, 3], [230, 60, 4]].map((p) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="#ffc83a" stroke="#22303c" stroke-width="2.4"/><text x="' + p[0] + '" y="' + (p[1] - 14) + '" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="16" fill="#22303c">' + p[2] + '</text>').join(''),
        titulo: T('Ligue os pontos'), fala: T('Toque nos pontos na ordem dos números: 1, 2, 3... Quando a figura fechar, ela vai mostrar uma história da Bíblia.'), botao: T('Começar') });
      if (!c.vivo()) return;
      figura();
    })();

    function figura() {
      if (!c.vivo()) return;
      if (k >= lista.length) { terminar(); return; }
      const F = lista[k], P = F[1], n = P.length;
      const cx = P.reduce((s, p) => s + p[0], 0) / n, cy = P.reduce((s, p) => s + p[1], 0) / n;
      const rotulo = (p) => { const dx = p[0] - cx, dy = p[1] - cy, d = Math.hypot(dx, dy) || 1; return [p[0] + dx / d * 17, p[1] + dy / d * 17 + 5]; };
      let prox = 0;
      el.innerHTML = '<div class="painel-jogo pts">' + Painel.placar([[T('Figura'), (k + 1) + '/' + lista.length], [T('Ponto'), '1/' + n, 'pts-n']]) +
        '<div class="pts-quadro"><svg viewBox="0 0 320 210" role="group" aria-label="' + esc(T('Ligue os pontos')) + '">' +
        '<rect width="320" height="210" fill="#fffaf0"/><g class="pts-fig"></g><g class="pts-linhas"></g>' +
        P.map((p, i) => { const r = rotulo(p); return '<g class="pts-p" data-i="' + i + '" tabindex="0" role="button" aria-label="' + esc(T('Ponto {n}', { n: i + 1 })) + '">' +
          '<circle class="alvo" cx="' + p[0] + '" cy="' + p[1] + '" r="19" fill="transparent"/><circle class="bola" cx="' + p[0] + '" cy="' + p[1] + '" r="6.5"/>' +
          '<text x="' + r[0].toFixed(1) + '" y="' + r[1].toFixed(1) + '" text-anchor="middle">' + (i + 1) + '</text></g>'; }).join('') +
        '</svg></div><div class="corpo"><p class="pts-dica" aria-live="polite">' + esc(T('Comece pelo ponto 1.')) + '</p><div class="jg-explica" aria-live="polite"></div></div></div>';
      const svg = el.querySelector('.pts-quadro svg'), linhas = svg.querySelector('.pts-linhas'), hN = el.querySelector('#pts-n'), dica = el.querySelector('.pts-dica');
      const marca = () => { svg.querySelectorAll('.pts-p').forEach((g) => g.classList.toggle('prox', +g.dataset.i === prox && (nv === 0 || g.dataset.ajuda))); };
      marca();
      const linha = (a, b) => linhas.insertAdjacentHTML('beforeend', '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/>');
      function toca(g) {
        if (prox > n || !g) return;
        const i = +g.dataset.i;
        if (i === prox) {
          c.som('toque'); g.classList.add('feito');
          if (prox > 0) linha(P[prox - 1], P[prox]);
          prox++;
          if (prox === n) { linha(P[n - 1], P[0]); fecha(); return; }
          hN.textContent = (prox + 1) + '/' + n; dica.textContent = T('Agora o ponto {n}.', { n: prox + 1 });
          marca();
        } else {
          if (nv > 0) erros++;
          c.som('erro'); g.classList.remove('errado'); void g.getBBox(); g.classList.add('errado');
          setTimeout(() => g.classList.remove('errado'), 450);
          const certo = svg.querySelector('.pts-p[data-i="' + prox + '"]'); certo.dataset.ajuda = 1; marca();
          dica.textContent = T('Procure o ponto {n}.', { n: prox + 1 });
        }
      }
      svg.addEventListener('pointerdown', (e) => { const g = e.target.closest('.pts-p'); if (g) { e.preventDefault(); toca(g); } });
      svg.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { const g = e.target.closest('.pts-p'); if (g) { e.preventDefault(); toca(g); } } });
      function fecha() {
        prox = n + 1; hN.textContent = n + '/' + n;
        svg.classList.add('pronto');
        svg.querySelector('.pts-fig').innerHTML = '<path d="M' + P.map((p) => p.join(' ')).join(' L') + 'Z" fill="' + F[2] + '" ' + K + '/>' + F[3];
        c.som('acerto');
        dica.textContent = '';
        el.querySelector('.jg-explica').innerHTML = '<div class="explica"><b>' + '✔ ' + esc(T(F[0])) + '</b><p>' + esc(T(F[5])) + '</p>' +
          '<div class="btns">' + Jogos.biblia(F[4]) + '<button class="btn sol" type="button" data-seguir>' + esc(k < lista.length - 1 ? T('Próxima figura') : T('Continuar')) + '</button></div></div>';
        const b = el.querySelector('[data-seguir]'); b.focus({ preventScroll: true });
        el.querySelector('.jg-explica').scrollIntoView({ block: 'nearest', behavior: document.documentElement.classList.contains('calmo') ? 'auto' : 'smooth' });
        b.onclick = () => { k++; figura(); el.scrollIntoView({ block: 'start' }); };
      }
    }
    function terminar() {
      const F = CRUZ;
      c.final({ estrelas: erros <= 2 ? 3 : erros <= 6 ? 2 : 1,
        arte: D.ceu('dawn') + D.raios(160, 100, '#fff3b0', .35) + D.morros(150, '#a9d692', '#86bb6c') + D.chao(176, '#8cc56b') + '<g transform="translate(61 35) scale(.62)"><path d="M' + F[1].map((p) => p.join(' ')).join(' L') + 'Z" fill="' + F[2] + '" ' + K + '/></g>',
        titulo: T('Traço a traço'),
        texto: T('Você ligou os pontos de {n} figuras. A última mostra a melhor notícia: Jesus venceu a morte!', { n: lista.length }),
        verso: T('Ele não está aqui; ressuscitou, como tinha dito.'), ref: 'Mateus 28:6', deNovo: () => iniciar(el, c) });
    }
  }
  return { iniciar, parar() { } };
})());
