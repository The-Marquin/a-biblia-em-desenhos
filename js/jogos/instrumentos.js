/* Identifique os instrumentos (H04): ouvir um som sintetizado e escolher o instrumento bíblico que o faz.
   Sem gravações: os sons vêm de js/nucleo/musica.js. */
Jogos.registrar('instrumentos', (() => {
  /* [instrumento, nome, texto, referência, nível mínimo] */
  const LISTA = [
    ['harpa', 'Harpa', 'Davi tocava harpa para o rei Saul, e Saul se acalmava.', '1 Samuel 16:23', 0],
    ['flauta', 'Flauta', 'Jubal foi o pai de todos os que tocam harpa e flauta.', 'Gênesis 4:21', 0],
    ['shofar', 'Shofar', 'O shofar é a trombeta de chifre de carneiro. Os sacerdotes o tocaram em Jericó.', 'Josué 6:20', 0],
    ['tamborim', 'Tamborim', 'Depois da travessia do mar Vermelho, Miriã pegou o tamborim, e as mulheres a seguiram dançando.', 'Êxodo 15:20', 0],
    ['cimbalos', 'Címbalos', 'O salmo diz: louvem a Deus com címbalos sonoros e com címbalos vibrantes.', 'Salmos 150:5', 1],
    ['campainhas', 'Campainhas de ouro', 'A veste do sumo sacerdote tinha campainhas de ouro na barra, e elas soavam quando ele andava.', 'Êxodo 28:33-35', 2]
  ];
  const SOM = {
    harpa: () => ['C4', 'E4', 'G4', 'C5', 'E5'].forEach((n, i) => Musica.nota('harpa', n, i * .16, .5, .5)),
    flauta: () => [['G5', .35], ['A5', .35], ['G5', .35], ['E5', .7]].reduce((t, n) => { Musica.nota('flauta', n[0], t, n[1], .5); return t + n[1] + .02; }, 0),
    shofar: () => { Musica.nota('shofar', 'Bb3', 0, .35, .5); Musica.nota('shofar', 'F4', .42, .9, .5); },
    tamborim: () => [0, .3, .45, .6, .9].forEach((t) => Musica.nota('tamborim', 'C3', t, .2, .6)),
    cimbalos: () => { Musica.nota('cimbalos', 'C5', 0, .4, .6); Musica.nota('cimbalos', 'C5', .7, .4, .6); },
    campainhas: () => [0, .12, .24, .5, .62].forEach((t, i) => Musica.nota('campainhas', i % 2 ? 'A6' : 'G6', t, .3, .35))
  };
  const ALTO = '<rect width="320" height="200" fill="#2a2350"/>' + [0, 1, 2].map((i) => '<path d="M' + (196 + i * 22) + ' ' + (70 - i * 14) + ' q' + (18 + i * 6) + ' ' + (30 + i * 14) + ' 0 ' + (60 + i * 28) + '" fill="none" stroke="#ffc83a" stroke-width="8" stroke-linecap="round" opacity="' + (1 - i * .25) + '"/>').join('') +
    '<path d="M110 78 H140 L178 46 V154 L140 122 H110Z" fill="#fffaf0" stroke="#22303c" stroke-width="4" stroke-linejoin="round"/>';

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    const usar = LISTA.filter((x) => x[4] <= nv);
    const n = [5, 7, 8][nv], nOps = [3, 4, 4][nv];
    let rodadas = c.embaralhar(usar.slice());
    while (rodadas.length < n) rodadas = rodadas.concat(c.sortear(usar, 1));
    rodadas = rodadas.slice(0, n);
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: ALTO, titulo: T('Identifique os instrumentos'), fala: T('A Bíblia fala de muitos instrumentos usados para louvar a Deus. Ouça cada som e descubra qual instrumento está tocando.'), ref: 'Salmos 150:3-5', botao: T('Ouvir o primeiro som') });
      for (let i = 0; i < rodadas.length; i++) {
        if (!c.vivo()) return;
        const [k, nome, txt, ref] = rodadas[i];
        const outras = c.sortear(usar.filter((x) => x[0] !== k), nOps - 1);
        const p = Painel.escolha(el, { topo: Painel.placar([[T('Som'), (i + 1) + '/' + rodadas.length], [T('Erros'), erros]]) + '<div class="btns ins-ouvir"><button class="btn sol" type="button" data-som>🔊 ' + esc(T('Ouvir de novo')) + '</button></div>',
          arte: ALTO, pergunta: T('Que instrumento está tocando?'), opcoes: [[k, nome]].concat(outras).map((x) => ({ t: T(x[1]), svg: '<rect width="320" height="200" fill="#fff8e6"/>' + Musica.DESENHOS[x[0]] })), certa: 0,
          explica: T(txt), ref, seguir: i < rodadas.length - 1 ? T('Próximo som') : T('Continuar'), ouvir: false,
          aoAcertar: () => { const a = el.querySelector('.jg-arte'); if (a) a.innerHTML = D.cena('<rect width="320" height="200" fill="#fff8e6"/>' + Musica.DESENHOS[k], T(nome)); a.classList.add('completa'); SOM[k](); } });
        const b = el.querySelector('[data-som]'); if (b) b.onclick = () => { Musica.parar(); SOM[k](); };
        Musica.aviso(el.querySelector('.painel-jogo') || el, T);
        setTimeout(() => { if (c.vivo()) SOM[k](); }, 250);
        erros += await p;
        Musica.parar();
      }
      if (!c.vivo()) return;
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 3 ? 2 : 1, arte: '<rect width="320" height="200" fill="#fff8e6"/>' + ['harpa', 'tamborim', 'shofar'].map((k, i) => '<g transform="translate(' + (i * 100 - 50) + ' 40) scale(.62)">' + Musica.DESENHOS[k] + '</g>').join(''),
        titulo: T('Ouvido de músico'), texto: T('Você reconheceu {n} sons de instrumentos da Bíblia, com {e} erros.', { n: rodadas.length, e: erros }),
        verso: T('Tudo o que tem fôlego louve o Senhor!'), ref: 'Salmos 150:6', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { if (window.Musica) Musica.parar(); } };
})());
