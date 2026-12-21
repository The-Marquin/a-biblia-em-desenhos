/* Toque um instrumento (H01 + H02): harpa de dez cordas (a harpa de Davi), flauta, teclado e percussão
   (tamborim, címbalos, shofar e campainhas de ouro). Para tocar livre; cada instrumento conta onde aparece na Bíblia.
   Usa js/nucleo/musica.js. Conta como feito depois de algumas notas. */
Jogos.registrar('instrumento', (() => {
  /* [id, nome, pele, instrumento, notas, texto, referência] */
  const ABAS = [
    ['harpa', 'Harpa de Davi', 'harpa', 'harpa', ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5'], 'Davi tocava harpa para o rei Saul, e Saul se acalmava. Os salmos falam de uma harpa de dez cordas, como esta.', '1 Samuel 16:23'],
    ['flauta', 'Flauta', 'flauta', 'flauta', ['C5', 'D5', 'E5', 'F5', 'G5', 'A5', 'B5', 'C6'], 'A flauta é um dos instrumentos mais antigos. A Bíblia diz que Jubal foi o pai de todos os que tocam harpa e flauta.', 'Gênesis 4:21'],
    ['teclado', 'Teclado', 'teclado', 'teclado', ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5'], 'O teclado não existia nos tempos da Bíblia, mas toda música pode louvar a Deus.', 'Salmos 150:6'],
    ['perc', 'Percussão', 'perc', '', [], 'Toque cada instrumento e descubra onde ele aparece na Bíblia.', 'Salmos 150:3-5']
  ];
  /* percussão: [instrumento, nome, nota, texto, referência] */
  const PERC = [
    ['tamborim', 'Tamborim', 'C3', 'Depois da travessia do mar Vermelho, Miriã pegou o tamborim, e as mulheres a seguiram dançando.', 'Êxodo 15:20'],
    ['cimbalos', 'Címbalos', 'C5', 'Davi e todo o povo celebravam diante do Senhor com harpas, tamborins e címbalos.', '2 Samuel 6:5'],
    ['shofar', 'Shofar', 'Bb3', 'O shofar é a trombeta de chifre de carneiro. Os sacerdotes o tocaram em Jericó.', 'Josué 6:20'],
    ['campainhas', 'Campainhas de ouro', 'G6', 'A veste do sumo sacerdote tinha campainhas de ouro na barra, entre romãs bordadas.', 'Êxodo 28:33-35']
  ];
  let teclas = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    let aba = 'harpa', notas = 0, feito = false;
    const contar = () => { notas++; if (!feito && notas >= 16) { feito = true; if (window.Progresso) Progresso.concluir('instrumento', { estrelas: 3 }); } };
    el.innerHTML = '<div class="mus">' +
      '<div class="mus-abas" role="tablist">' + ABAS.map((a) => '<button class="chip" type="button" role="tab" data-aba="' + a[0] + '">' + esc(T(a[1])) + '</button>').join('') + '</div>' +
      '<div class="mus-ficha"><svg viewBox="0 0 320 200" aria-hidden="true"></svg><div><h3></h3><p></p><div class="btns"></div></div></div>' +
      '<div class="mus-palco"></div><p class="mus-dica"></p></div>';
    Musica.aviso(el.querySelector('.mus'), T);
    const ficha = el.querySelector('.mus-ficha'), palco = el.querySelector('.mus-palco'), dica = el.querySelector('.mus-dica');
    function mostrar(desenho, nome, texto, ref) {
      ficha.querySelector('svg').innerHTML = '<rect width="320" height="200" rx="18" fill="#fff8e6"/>' + Musica.DESENHOS[desenho];
      ficha.querySelector('h3').textContent = nome; ficha.querySelector('p').textContent = texto;
      ficha.querySelector('.btns').innerHTML = Jogos.biblia(ref);
    }
    function abrir(id) {
      aba = id; if (teclas) teclas.parar(); teclas = null; Musica.parar();
      el.querySelectorAll('[data-aba]').forEach((b) => b.setAttribute('aria-selected', b.dataset.aba === id));
      const a = ABAS.find((x) => x[0] === id);
      if (id === 'perc') {
        mostrar('tamborim', T(a[1]), T(a[5]), a[6]);
        palco.innerHTML = '<div class="mus-perc">' + PERC.map((p, i) => '<button type="button" class="mus-pad" data-p="' + i + '"><svg viewBox="0 0 320 200" aria-hidden="true">' + Musica.DESENHOS[p[0]] + '</svg><span>' + esc(T(p[1])) + '</span></button>').join('') + '</div>';
        palco.querySelector('.mus-perc').addEventListener('pointerdown', (e) => {
          const b = e.target.closest('.mus-pad'); if (!b) return; e.preventDefault();
          const p = PERC[+b.dataset.p];
          if (p[0] === 'shofar') { Musica.nota('shofar', 'Bb3', 0, .35, .5); Musica.nota('shofar', 'F4', .42, .8, .5); } else Musica.nota(p[0], p[2], 0, .4, .6);
          b.classList.remove('toca'); void b.offsetWidth; b.classList.add('toca');
          mostrar(p[0], T(p[1]), T(p[3]), p[4]); contar();
        });
        palco.querySelector('.mus-perc').addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.mus-pad')) { e.preventDefault(); e.target.closest('.mus-pad').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); } });
        dica.textContent = T('Toque nos instrumentos para ouvir o som de cada um.');
      } else {
        mostrar(id, T(a[1]), T(a[5]), a[6]);
        teclas = Musica.teclas(palco, { pele: a[2], instr: a[3], notas: a[4], dur: id === 'flauta' ? .5 : .45, aoTocar: contar });
        dica.textContent = id === 'harpa' ? T('Toque nas cordas ou passe o dedo por elas. No computador, use as teclas de 1 a 0.') : T('Toque para tocar. No computador, use as teclas de 1 a 0.');
      }
    }
    el.querySelector('.mus-abas').addEventListener('click', (e) => { const b = e.target.closest('[data-aba]'); if (b) abrir(b.dataset.aba); });
    abrir('harpa');
  }
  return { iniciar, parar() { if (teclas) teclas.parar(); teclas = null; if (window.Musica) Musica.parar(); } };
})());
