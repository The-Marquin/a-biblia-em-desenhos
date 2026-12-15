/* Encontre a ovelha perdida (Lucas 15:3-7): em cada lugar, ache a ovelha escondida
   (e, para os maiores, outras coisas). Usa o motor cena-busca (js/nucleo/cena-busca.js). */
Jogos.registrar('ovelha-perdida', (() => {
  const D = window.D;
  let atual = null;
  /* cada lugar: cenário, onde está a ovelha (x, y do chão), o que esconde (por cima) e as coisas extras */
  const LUGARES = [
    { nome: 'No pasto', cena: () => D.ceu('day') + D.nuvem(70, 40, .9) + D.morros(100, '#a9d692', '#86bb6c') + D.chao(130, '#8cc56b') + D.arvore(70, 150, 1.1) + D.arvore(150, 140, .8),
      ovelha: [246, 170], frente: () => D.arbusto(280, 178, 1) + D.arbusto(214, 182, .8),
      extras: [['Uma pomba na árvore', (k) => D.pomba(64, 96, .5), 64, 94, 11], ['Um cesto', () => D.cesto(150, 184, .5), 150, 178, 11]] },
    { nome: 'Entre as pedras', cena: () => D.ceu('dawn') + D.morros(90, '#b9a58f', '#9c876f') + D.chao(140, '#c9b48a') + D.pedra(60, 150, 26) + D.pedra(250, 160, 30) + D.pedra(170, 120, 18),
      ovelha: [104, 152], frente: () => D.pedra(130, 160, 20, '#a8957c') + D.pedra(292, 186, 20),
      extras: [['Um rolo das Escrituras', () => D.rolo(230, 192, .45), 230, 186, 12], ['Uma estrela', () => D.estrela(285, 40, 8), 285, 40, 11]] },
    { nome: 'Perto do rio', cena: () => D.ceu('day') + D.morros(96, '#a9d692', '#86bb6c') + D.chao(120, '#9fcf7a') + D.mar(150, '#4aa3d8') + D.palmeira(40, 150, .9) + D.arbusto(150, 140, .8),
      ovelha: [284, 140], frente: () => D.arbusto(304, 150, .7),
      extras: [['Um peixe no rio', () => D.peixe(120, 178, .7, '#f08a3a'), 120, 178, 12], ['Uma pomba', () => D.pomba(210, 52, .55, true), 210, 50, 12]] },
    { nome: 'De noite, no monte', cena: () => D.ceu('night') + D.estrelas(22, 3, 90) + D.lua(260, 42) + D.morros(110, '#3c4f72', '#2c3c5a') + D.chao(150, '#2f4a3a') + D.arvore(230, 170, 1),
      ovelha: [52, 172], frente: () => D.arbusto(78, 182, .8, '#3f6a4a') + D.pedra(30, 188, 16, '#6d6a78'),
      extras: [['Um cesto', () => D.cesto(170, 186, .5), 170, 180, 11], ['Uma estrela cadente', () => D.estrela(110, 40, 7, '#fff1a8') + '<path d="M118 34 L150 18" stroke="#fff1a8" stroke-width="3" stroke-linecap="round"/>', 110, 40, 11]] }
  ];

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel(), s = [.8, .5, .42][nv];
    let erros = 0, ajudas = 0, i = 0;
    const PASTOR = D.ceu('day') + D.morros(120, '#a9d692', '#86bb6c') + D.chao(150, '#8cc56b') + D.P(160, 196, { c: '#c96f4a', s: 1.3 }) + D.ovelha(205, 190, 1) + D.ovelha(250, 192, .9, true) + D.ovelha(95, 192, .9);
    async function lugar() {
      if (!c.vivo()) return;
      if (i >= LUGARES.length) {
        const falhas = erros + ajudas * 2;
        c.final({ estrelas: falhas <= 3 ? 3 : falhas <= 8 ? 2 : 1, arte: PASTOR + D.estrela(160, 50, 14),
          titulo: T('Você encontrou todas!'), texto: T('Jesus é o bom pastor. Ele procura cada pessoa, e há festa no céu quando alguém volta para Deus.'),
          verso: T('Haverá alegria no céu por um pecador que se arrepende.'), ref: 'Lucas 15:7', deNovo: () => iniciar(el, c) });
        return;
      }
      const L = LUGARES[i], [ox, oy] = L.ovelha;
      const alvos = [{ nome: T('A ovelha perdida'), x: ox, y: oy - 14 * s, r: Math.max(12, 30 * s), svg: D.ovelha(ox, oy, s, i % 2 === 1) }];
      if (nv > 0) L.extras.forEach((e) => alvos.push({ nome: T(e[0]), svg: e[1](), x: e[2], y: e[3], r: e[4] }));
      el.innerHTML = '';
      const caixa = document.createElement('div');
      el.appendChild(caixa);
      caixa.insertAdjacentHTML('beforebegin', '<p class="jg-sub">' + c.esc(T('Lugar {n} de {t}', { n: i + 1, t: LUGARES.length }) + ' · ' + T(L.nome)) + '</p>');
      atual = Busca.criar(caixa, {
        titulo: T(L.nome), cena: L.cena(), alvos, frente: L.frente(), ajuda: nv === 0 ? 10 : 20,
        dica: nv > 0 ? T('Toque na ovelha perdida e nas outras coisas da lista.') : T('Toque na ovelhinha que se perdeu.'),
        aoAchar: (a) => { if (a === alvos[0]) c.som('pessoa'); },
        aoFim: async (e) => {
          erros += e.erros; ajudas += e.ajudas; i++;
          if (!c.vivo()) return;
          if (i < LUGARES.length) await Painel.conversa(el, { arte: PASTOR, titulo: T('Achou!'), fala: T('O pastor ficou muito feliz. Vamos procurar no próximo lugar?'), botao: T('Próximo lugar') });
          lugar();
        }
      });
    }
    (async () => {
      await Painel.conversa(el, { arte: PASTOR, titulo: T('Encontre a ovelha perdida'), quem: T('Jesus'),
        fala: T('Se alguém tem cem ovelhas e perde uma, não deixa as noventa e nove e vai procurar a perdida até achá-la?'), ref: 'Lucas 15:4', botao: T('Vamos procurar!') });
      lugar();
    })();
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
