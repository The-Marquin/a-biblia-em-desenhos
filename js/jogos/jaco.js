/* Jacó (Gênesis 25–33). Aventura em etapas:
   1. Os gêmeos de Isaque e Rebeca: Esaú, caçador, e Jacó, homem tranquilo que vivia nas tendas (25:24-27).
   2. O prato de lentilhas: Esaú troca o direito de filho mais velho por um ensopado (25:29-34).
   3. Jacó engana o pai e foge da raiva de Esaú para Harã, a casa de Labão (27:41-43; 28:10).
   4. Betel (toques próprios em SVG `.jc-palco`): o sonho da escada, com os anjos subindo e descendo (28:12), e a promessa
      de Deus: "Estou com você e o guardarei por onde for" (28:15).
   5. Os anos em Harã: sete anos por Raquel, que pareceram poucos dias (29:20); a família de Jacó (Painel.ligar).
   6. A volta: Jacó ora com medo (32:9-12), e Esaú corre ao seu encontro e o abraça (33:4).
   Época: tempo dos patriarcas; pastores que moravam em tendas, com ovelhas, cabras e camelos. */
Jogos.registrar('jaco', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const JACO = (s, a, f, o) => D.P(0, 0, { c: '#6b8a5a', b: '#c9a46a', k: 1, h: 1, d: true, u: '#e8dcc0', a: a || 'baixo', s: s || .62, f, o });
  const ESAU = (s, a, f) => D.P(0, 0, { c: '#b5562a', b: '#6a4a2a', k: 2, h: 3, d: true, a: a || 'baixo', s: s || .66, f });
  const ISAQUE = (s, a, f) => D.P(0, 0, { c: '#e8dcc0', b: '#8a6a4a', k: 1, h: 2, d: true, u: '#f4efe2', o: 1, a: a || 'baixo', s: s || .6, f });
  const REBECA = (s, a, f) => D.P(0, 0, { c: '#3a6aa0', m: 1, v: '#e9d8b4', k: 1, h: 1, a: a || 'baixo', s: s || .58, f });
  const RAQUEL = (s, a, f) => D.P(0, 0, { c: '#c94f6a', m: 1, v: '#f2ead6', k: 1, h: 1, a: a || 'baixo', s: s || .58, f });
  const ANJO = (s, a) => D.P(0, 0, { c: '#fffaf0', k: 0, l: 1, w: 1, a: a || 'abertos', s: s || .4 });
  const TENDA = (x, y, s, c) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-46 0 L-30 -44 H30 L46 0Z" fill="' + (c || '#6a4a3a') + '" ' + K + '/><path d="M-30 -44 L-36 0 M30 -44 L36 0 M0 -44 V0" stroke="#22303c" stroke-width="2"/><path d="M-10 0 L0 -30 L10 0Z" fill="#2a1e16"/></g>';
  const CAMPO = (ceu) => D.ceu(ceu || 'day') + D.morros(120, '#c9d49a', '#a9c27a') + D.chao(150, '#b9c98a');
  const PANELA = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-14 -16 h28 q2 16 -14 16 q-16 0 -14 -16z" fill="#8a5a32" ' + K + ' stroke-width="2"/><ellipse cx="0" cy="-16" rx="14" ry="4" fill="#b5562a" ' + K + ' stroke-width="2"/>' +
    '<path d="M-6 -24 q-3 -6 0 -10 M2 -24 q-3 -6 0 -10" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/><path d="M-10 4 L10 4" stroke="#22303c" stroke-width="2"/></g>' + D.fogo(x, y + 14, .55);
  /* a escada de Betel, da terra até o céu */
  const ESCADA = () => D.ceu('night') + D.estrelas(34, 5, 140) + '<circle cx="188" cy="6" r="70" fill="#ffe9a8" opacity=".12"/><circle cx="188" cy="6" r="40" fill="#fff3b0" opacity=".25"/>' + D.chao(160, '#4a5a3a') +
    '<path d="M150 166 L170 16 M182 166 L202 16" stroke="#ffe9a8" stroke-width="4"/>' + [...Array(12)].map((_, i) => { const t = i / 11; return '<path d="M' + (150 + t * 20) + ' ' + (166 - t * 150) + ' H' + (182 + t * 20) + '" stroke="#ffe9a8" stroke-width="3"/>'; }).join('');
  const OVELHAS = (xs, y) => xs.map((x, i) => D.ovelha(x, y + (i % 2) * 4, .55, i % 2 === 1)).join('');
  let atual = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: CAMPO() + TENDA(250, 150, 1.1) + '<g transform="translate(70 194)">' + ESAU(.7, 'segura') + '</g><g transform="translate(140 194)">' + ISAQUE(.66) + '</g>' +
          '<g transform="translate(186 194)">' + REBECA(.64, 'baixo', true) + '</g><g transform="translate(240 194)">' + JACO(.68, 'baixo', true) + '</g>',
        titulo: T('Jacó'), fala: T('Isaque e Rebeca tiveram gêmeos. Esaú nasceu primeiro e cresceu caçador, homem do campo. Jacó era tranquilo e gostava de ficar nas tendas.'), ref: 'Gênesis 25:24-27', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAMPO('sunset') + TENDA(250, 150, 1.1) + PANELA(160, 170) + '<g transform="translate(100 194)">' + ESAU(.72, 'abertos') + '</g><g transform="translate(214 194)">' + JACO(.68, 'segura', true) + '</g>',
        sub: T('O prato de lentilhas'), pergunta: T('Esaú voltou do campo cansado e com fome, e Jacó estava cozinhando um ensopado de lentilhas. O que Esaú deu a Jacó em troca do prato?'),
        opcoes: [T('O direito de filho mais velho'), T('O seu arco e as flechas'), T('Dez ovelhas do rebanho')], certa: 0, ref: 'Gênesis 25:29-34',
        explica: T('Esaú trocou o direito de filho mais velho por um prato de comida. Ele não deu valor à bênção que Deus tinha prometido à família.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('dusk') + D.morros(120, '#b9a98a', '#a0906a') + D.chao(150, '#c9b27a') + D.palmeira(270, 154, .7) + '<g transform="translate(130 194)">' + JACO(.66, 'cajado') + '</g>' +
          '<g transform="translate(60 194)">' + REBECA(.6, 'aponta') + '</g>',
        titulo: T('Jacó foge para Harã'), fala: T('Mais tarde, Jacó enganou o pai, que já não enxergava bem, e recebeu a bênção que Isaque queria dar a Esaú. Esaú ficou furioso, e Rebeca mandou Jacó fugir para Harã, para a casa do seu irmão Labão.'), ref: 'Gênesis 27:41-43', botao: T('Continuar') });
      if (!c.vivo()) return;
      await betel();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('dawn') + D.morros(120, '#b9a98a', '#a0906a') + D.chao(150, '#c9b27a') + '<path d="M180 152 v-40 h18 v40z" fill="#9a8a70" ' + K + '/><path d="M182 112 q8 -6 14 0" stroke="#d9b13b" stroke-width="3" fill="none"/>' +
          '<g transform="translate(130 194)">' + JACO(.7, 'ora') + '</g>',
        titulo: T('A casa de Deus'), quem: T('Jacó'), fala: T('Jacó acordou e disse: "O Senhor está neste lugar, e eu não sabia!" De manhã, pôs de pé a pedra em que tinha dormido, como lembrança, e chamou aquele lugar de Betel, que quer dizer casa de Deus.'), ref: 'Gênesis 28:16-19', botao: T('Continuar a viagem') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAMPO() + OVELHAS([40, 80, 120, 250, 290], 186) + '<g transform="translate(170 194)">' + JACO(.68, 'cajado') + '</g><g transform="translate(210 194)">' + RAQUEL(.62, 'baixo', true) + '</g>',
        sub: T('Em Harã'), pergunta: T('Em Harã, Jacó se apaixonou por Raquel, filha de Labão, que cuidava das ovelhas do pai. Quantos anos ele trabalhou por ela no começo?'),
        opcoes: [T('Sete anos'), T('Um ano'), T('Quarenta anos')], certa: 0, ref: 'Gênesis 29:18-20',
        explica: T('Jacó trabalhou sete anos por Raquel, e eles pareceram poucos dias, de tanto que ele a amava. Labão o enganou, e Jacó trabalhou mais sete anos.') });
      if (!c.vivo()) return;
      const pares = [
        [T('Isaque'), T('O pai de Jacó'), T('Isaque era filho de Abraão e pai de Esaú e Jacó.'), 'Gênesis 25:26'],
        [T('Esaú'), T('O irmão gêmeo'), T('Esaú nasceu primeiro, e Jacó nasceu segurando o calcanhar dele.'), 'Gênesis 25:25-26'],
        [T('Raquel'), T('A esposa que ele amava'), T('Jacó amava Raquel, a filha mais nova de Labão.'), 'Gênesis 29:18'],
        [T('Rebeca'), T('A mãe de Jacó'), T('Rebeca era a esposa de Isaque e mãe dos gêmeos.'), 'Gênesis 25:21'],
        [T('Labão'), T('O tio, irmão de Rebeca'), T('Labão era irmão de Rebeca e morava em Harã.'), 'Gênesis 29:10'],
        [T('Abraão'), T('O avô de Jacó'), T('Deus fez a Jacó a mesma promessa que tinha feito ao avô dele, Abraão.'), 'Gênesis 28:13']];
      erros += await Painel.ligar(el, { arte: CAMPO() + TENDA(240, 150, 1) + OVELHAS([60, 100], 186) + '<g transform="translate(150 194)">' + JACO(.66, 'abertos') + '</g>',
        sub: T('A família de Jacó'), titulo: T('Quem é quem?'), texto: T('Ligue cada pessoa ao que ela era de Jacó.'), pares: pares.slice(0, [3, 5, 6][nv]) });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('night') + D.estrelas(26, 4, 110) + D.chao(150, '#6a7a5a') + '<path d="M0 176 Q160 160 320 176 V200 H0Z" fill="#3a7ab0" opacity=".7"/>' + '<g transform="translate(160 186)">' + JACO(.72, 'ora') + '</g>',
        titulo: T('A volta para casa'), quem: T('Jacó'), fala: T('Depois de vinte anos, Deus mandou Jacó voltar para a sua terra. Ele soube que Esaú vinha ao seu encontro com quatrocentos homens e teve muito medo. Então orou: "Livra-me da mão do meu irmão, Senhor, porque tenho medo dele."'), ref: 'Gênesis 32:6-11', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CAMPO('day') + D.camelo(270, 176, .7) + OVELHAS([30, 60], 188) + '<g transform="translate(140 194)">' + JACO(.7, 'abertos') + '</g><g transform="translate(190 194)">' + ESAU(.72, 'abertos', true) + '</g>',
        sub: T('O encontro'), pergunta: T('Jacó se curvou até o chão sete vezes enquanto se aproximava do irmão. O que Esaú fez?'),
        opcoes: [T('Correu ao encontro de Jacó e o abraçou'), T('Mandou os homens prenderem Jacó'), T('Virou as costas e foi embora')], certa: 0, ref: 'Gênesis 33:3-4',
        explica: T('Esaú correu ao encontro de Jacó, abraçou-o, beijou-o, e os dois choraram. Deus tinha mudado o coração dos irmãos.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: ESCADA() + '<g transform="translate(96 186)">' + JACO(.66, 'ora') + '</g>',
        sub: T('A promessa de Deus em Betel'), titulo: T('Monte o que Deus prometeu a Jacó'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Estou com você'), T('e o guardarei'), T('por onde você for.')] : [T('Estou com você'), T('e o guardarei'), T('por onde você for'), T('e não o abandonarei.')] });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('jaco'); Progresso.lugar('Harã'); Progresso.lugar('Betel'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CAMPO('sunset') + TENDA(270, 150, .9) + D.camelo(60, 176, .6) + '<g transform="translate(140 194)">' + JACO(.72, 'abertos') + '</g><g transform="translate(184 194)">' + ESAU(.72, 'abertos', true) + '</g>',
        titulo: T('Deus esteve com Jacó'), texto: T('Jacó errou e precisou fugir, mas Deus não o abandonou. Cuidou dele em Harã, trouxe-o de volta e fez os irmãos fazerem as pazes. Deus é fiel às suas promessas.'),
        verso: T('Estou com você e o guardarei por onde você for.'), ref: 'Gênesis 28:15', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- Betel: a escada com os anjos subindo e descendo ---------- */
    function betel() {
      return new Promise((pronto) => {
        const N = [3, 4, 5][nv];
        const POS = [[152, 150], [188, 120], [158, 90], [194, 62], [166, 38]].slice(0, N);
        const vistos = new Set();
        const desenhar = () => {
          const fim = vistos.size >= N;
          const degraus = [...Array(12)].map((_, i) => { const t = i / 11; return '<path d="M' + (150 + t * 20) + ' ' + (166 - t * 150) + ' H' + (182 + t * 20) + '" stroke="#ffe9a8" stroke-width="3"/>'; }).join('');
          const arte = D.ceu('night') + D.estrelas(34, 5, 140) + '<circle cx="188" cy="6" r="70" fill="#ffe9a8" opacity=".12"/><circle cx="188" cy="6" r="40" fill="#fff3b0" opacity=".25"/>' + D.chao(160, '#4a5a3a') +
            '<path d="M150 166 L170 16 M182 166 L202 16" stroke="#ffe9a8" stroke-width="4"/>' + degraus +
            '<ellipse cx="46" cy="184" rx="11" ry="6" fill="#9a8a70" ' + K + ' stroke-width="1.8"/><g transform="translate(92 184) rotate(-82)">' + JACO(.66, 'baixo', false, 1) + '</g>' +
            POS.map(([x, y], i) => '<g class="jc-anjo' + (vistos.has(i) ? ' feito' : '') + '" data-i="' + i + '" tabindex="' + (vistos.has(i) || fim ? -1 : 0) + '" role="button" aria-label="' + esc(T('Anjo {n}', { n: i + 1 })) + '">' +
              '<rect x="' + (x - 16) + '" y="' + (y - 28) + '" width="32" height="32" rx="8" fill="transparent"/><g transform="translate(' + x + ' ' + (vistos.has(i) ? y - (i % 2 ? -6 : 10) : y) + ')"' + (vistos.has(i) ? '' : ' opacity=".55"') + '>' + ANJO(.4, i % 2 ? 'baixo' : 'cima') + '</g></g>').join('');
          el.innerHTML = '<div class="painel-jogo"><p class="jg-sub">' + esc(T('Em Betel')) + ' ' + c.biblia('Gênesis 28:11-12') + '</p><h3>' + esc(fim ? T('Uma escada até o céu') : T('O sonho de Jacó')) + '</h3>' +
            '<p class="jg-fala">' + esc(fim ? T('No alto da escada estava o Senhor, que disse: "Eu sou o Senhor, o Deus de Abraão e de Isaque. Estou com você e o guardarei por onde você for."') : T('Jacó dormiu ao ar livre, com uma pedra como travesseiro, e sonhou com uma escada que ia da terra até o céu. Toque nos anjos que subiam e desciam por ela.')) + '</p>' +
            '<div class="jg-arte"><svg class="cena jc-palco" viewBox="0 0 320 200" aria-label="' + esc(T('O sonho de Jacó')) + '">' + arte + '</svg></div>' +
            (fim ? '<div class="btns"><button class="btn sol" type="button" data-ok>' + esc(T('Continuar')) + '</button></div>' : '<p class="pequeno">' + esc(T('{n} de {t}', { n: vistos.size, t: N })) + '</p>') + '</div>';
          el.querySelectorAll('.jc-anjo:not(.feito)').forEach((g) => {
            const ir = () => { if (!c.vivo() || vistos.size >= N) return; vistos.add(+g.dataset.i); c.som(vistos.size >= N ? 'brilho' : 'toque'); desenhar(); };
            g.addEventListener('click', ir);
            g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(); } });
          });
          const prox = el.querySelector('.jc-anjo[tabindex="0"]'); if (prox && vistos.size) prox.focus({ preventScroll: true });
          const ok = el.querySelector('[data-ok]'); if (ok) { ok.focus({ preventScroll: true }); ok.onclick = () => pronto(0); }
        };
        desenhar();
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
