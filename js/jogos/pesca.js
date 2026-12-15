/* Pesca milagrosa (Lucas 5:1-11): depois de uma noite sem peixe, Pedro obedece a Jesus e lança a rede.
   Mova a rede para pegar os peixes. Usa o motor arcade (js/nucleo/arcade.js). */
Jogos.registrar('pesca', (() => {
  const D = window.D;
  let jogo = null;
  const CORES = ['#f08a3a', '#ffc83a', '#e8503a', '#7cc6f2', '#9b7fd1'];

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    const TEMPO = [35, 40, 40][nv], META = [15, 30, 40][nv];
    const NOITE = D.ceu('night') + D.estrelas(18, 9, 80) + D.lua(260, 36) + D.mar(110, '#24507a') + D.barco(110, 112, 1.1, true) + D.P(96, 100, { c: '#4f7a9a', s: .8 }) + D.P(126, 100, { c: '#8b5aa8', s: .8 });
    const PRAIA = D.ceu('dawn') + D.mar(120, '#2f86c6') + D.chao(160, '#e7c27a') + D.barco(90, 126, 1, true) + D.P(210, 190, { c: '#fff', s: 1.1 }) + D.P(250, 190, { c: '#4f7a9a', s: 1 });
    (async () => {
      await Painel.conversa(el, { arte: NOITE, titulo: T('Pesca milagrosa'), quem: T('Pedro'), fala: T('Mestre, trabalhamos a noite toda e não pegamos nada. Mas, porque tu dizes, vou lançar as redes.'), ref: 'Lucas 5:5', botao: T('Lançar as redes') });
      if (!c.vivo()) return;
      jogar();
    })();

    function jogar() {
      const BARCO = D.barco(160, 106, .7, false);
      const REDE = '<path d="M132 150 Q160 182 188 150 Z" fill="#fff" fill-opacity=".35" stroke="#f3e6c8" stroke-width="3"/><path d="M139 150 Q160 166 181 150 M146 150 L156 170 M174 150 L164 170 M160 150 V174" stroke="#f3e6c8" stroke-width="2" fill="none"/>';
      jogo = Arcade.criar(el, {
        rotulo: T('O mar da Galileia'),
        fundo: D.ceu('day') + D.sol(280, 30, 16) + D.morros(80, '#a9d692', '#86bb6c') + D.mar(100, '#2f86c6') + '<rect y="110" width="320" height="90" fill="#1f6fae" opacity=".35"/>',
        jogador: { svg: REDE, topo: BARCO, corda: 104, y: 158, larg: 56, alt: 30, cima: 130, baixo: 184 },
        /* os pequenos jogam sem relógio: a partida acaba quando a rede junta 20 peixes */
        tempo: nv === 0 ? 0 : TEMPO,
        acabou: nv === 0 ? (e) => e.pontos >= 20 : null,
        dica: T('Arraste, toque ou use as setas para levar a rede para cima, para baixo e para os lados. Os peixes dourados valem 3!'),
        intervalo: (t) => Math.max(.28, .8 - t / 60) * [1.3, 1, .85][nv],
        nasce: () => {
          const esq = Math.random() < .5, dourado = Math.random() < .12;
          const vel = (40 + Math.random() * 50) * [.8, 1, 1.25][nv];
          const s = .8 + Math.random() * .4;
          return { svg: D.peixe(0, 0, s, dourado ? '#ffd23a' : CORES[(Math.random() * CORES.length) | 0], esq ? false : true) + (dourado ? '<path d="M0 -24 l2.4 5 5.4 .6 -4 3.7 1.2 5.3 -5 -2.8 -5 2.8 1.2 -5.3 -4 -3.7 5.4 -.6z" fill="#fff8c0" stroke="#22303c" stroke-width="1.5"/>' : ''),
            x: esq ? -20 : 340, y: 128 + Math.random() * 62, vx: esq ? vel : -vel, onda: 14, r: 12 * s, pontos: dourado ? 3 : 1 };
        },
        aoPegar: (it, e) => { if (e.pegos === META) jogo.mostrar(T('As redes estão ficando cheias!')); },
        aoFim: (e) => {
          if (!c.vivo()) return;
          if (window.Progresso) Progresso.personagem('pedro');
          c.final({ estrelas: nv === 0 ? 3 : e.pontos >= META * 1.4 ? 3 : e.pontos >= META ? 2 : 1, pontos: e.pontos, arte: PRAIA,
            texto: T('Foram tantos peixes que as redes quase se rompiam! Pedro deixou tudo e seguiu Jesus.'),
            verso: T('Não tenha medo; de agora em diante você será pescador de gente.'), ref: 'Lucas 5:10', deNovo: () => iniciar(el, c) });
        }
      });
    }
  }
  return { iniciar, parar() { if (jogo) jogo.parar(); } };
})());
