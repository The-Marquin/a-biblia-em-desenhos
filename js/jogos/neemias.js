/* A reconstrução de Jerusalém (Neemias 1–8). Aventura em etapas:
   1. Em Susã, Neemias, copeiro do rei Artaxerxes, sabe que as muralhas de Jerusalém estão derrubadas e as portas queimadas;
      chora, jejua e ora (1:1-4, 1:11).
   2. O rei pergunta por que ele está triste. Neemias ora ao Deus dos céus e responde (2:1-8).
   3. À noite, Neemias examina as muralhas em segredo e chama o povo: "vamos reconstruir" (2:12-18).
   4. Cada família reconstrói um trecho perto de casa (motor construir): Porta das Ovelhas, dos Peixes, Velha,
      do Vale, do Monturo e da Fonte (cap. 3).
   5. Sambalate e Tobias zombam e ameaçam; o povo ora, põe guardas e trabalha com a ferramenta numa mão
      e a arma na outra (4:1-3, 9, 17).
   6. A muralha fica pronta em 52 dias, com a ajuda de Deus (6:15-16).
   7. Esdras lê o livro da Lei numa plataforma de madeira; "a alegria do Senhor é a força de vocês" (8:4-10).
   Época: muralhas de pedra calcária, portas de madeira com trancas e ferrolhos, cestos de entulho e trombeta de alarme. */
Jogos.registrar('neemias', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const NEEMIAS = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#2f6f6a', b: '#d9b13b', k: 1, h: 1, d: true, u: '#efe3c8', a: a || 'baixo', s: s || .6, f }), R.LISTRAS + R.barra('#1d4a46', '#f2cf5b') + (mais || ''));
  const ESDRAS = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#f7f3e8', b: '#3a6aa0', k: 1, h: 3, d: true, u: '#fbf8ef', a: a || 'segura', s: s || .6, f }), R.barra('#3a6aa0', '#f2cf5b') + R.xale('#dfe8f2', '#3a6aa0') + (mais || ''));
  const POVO = (i, s, a, f, mais) => R.veste(D.P(0, 0, { c: ['#a8623c', '#5f8f6a', '#5a86b0', '#d9a441', '#b8708a', '#7f7a9a'][i % 6], b: '#5e3b1d', k: 1 + i % 2, h: i % 3 === 2 ? 3 : 1, m: i % 2, v: i % 2 ? '#efe3c8' : undefined, u: i % 2 ? undefined : '#e8dcc0', d: i % 2 === 0, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#5e3b1d', '#f4e6bf') + (mais || ''));
  const PEDRA = '#e2d3ae', ESCURA = '#c9b68a';
  /* ferramentas de quem constrói e vigia (Neemias 4:17-18) */
  const ESPADA = '<path d="M-10 -21 L-17 -3" stroke="#22303c" stroke-width="5" stroke-linecap="round"/><path d="M-10 -21 L-17 -3" stroke="#a8703c" stroke-width="2.800" stroke-linecap="round"/><path d="M-13.500 -21 L-6 -18" stroke="#c3ccd3" stroke-width="2.600" stroke-linecap="round"/>';
  const MARTELO = '<path d="M20 -42 L27 -62" stroke="#22303c" stroke-width="5" stroke-linecap="round"/><path d="M20 -42 L27 -62" stroke="#8a5a32" stroke-width="2.800" stroke-linecap="round"/><path d="M19 -66 L33 -61 L31 -55 L17 -60Z" fill="#9aa3ab" stroke="#22303c" stroke-width="1.600"/><circle cx="22" cy="-48" r="3.600" fill="#c98d62" stroke="#22303c" stroke-width="1.600"/>';
  const BLOCO = '<path d="M-13 -31 H13 V-17 H-13Z" fill="' + PEDRA + '" stroke="#22303c" stroke-width="1.800"/><path d="M-10 -27 h8 M2 -22 h7" stroke="' + ESCURA + '" stroke-width="1.500"/><circle cx="-12" cy="-22" r="3.400" fill="#c98d62" stroke="#22303c" stroke-width="1.400"/><circle cx="12" cy="-22" r="3.400" fill="#c98d62" stroke="#22303c" stroke-width="1.400"/>';
  const TROMBETA = '<path d="M3 -43 Q14 -42 20 -48 Q26 -54 26 -64 L34 -62 Q33 -49 25 -43 Q15 -36 4 -39.500Z" fill="#e8d6a8" stroke="#22303c" stroke-width="1.600"/>';
  const PORTA = (x, base, k, queimada) => g(x, base, k, '<path d="M-15 0 V-32 a15 15 0 0 1 30 0 V0Z" fill="' + (queimada ? '#2a1c14' : '#cdb98c') + '" ' + K + ' stroke-width="2"/>' + (queimada ? '<path d="M-12 0 V-30 L-7 -34 L-4 -22 L-1 -27 V0Z M3 0 V-16 L7 -24 L12 -14 V0Z" fill="#4a3222" stroke="#160d08" stroke-width="1.500"/><path d="M-9 -8 l3 -5 M6 -6 l3 -4" stroke="#c9502a" stroke-width="1.500"/>' :
    '<path d="M-12 0 V-32 a12 12 0 0 1 24 0 V0Z" fill="#9a6536" ' + K + ' stroke-width="1.800"/><path d="M0 -43 V0 M-6 -41 V0 M6 -41 V0" stroke="#5e3c1e" stroke-width="1.400"/><path d="M-12 -28 H12 M-12 -10 H12" stroke="#6b7680" stroke-width="2.600"/><path d="M-9 -19 H9" stroke="#22303c" stroke-width="4.600"/><path d="M-9 -19 H9" stroke="#c9a066" stroke-width="2.400"/>'));
  /* ruínas: a muralha quebrada em pedaços e uma porta queimada (Neemias 1:3) */
  const RUINAS = (y) => R.muro(-4, y, 50, 40, PEDRA) + R.muro(46, y, 34, 20, PEDRA) + R.muro(112, y, 24, 34, PEDRA) + R.muro(136, y, 56, 62, PEDRA) + PORTA(164, y, 1.05, true) + R.muro(192, y, 22, 26, PEDRA) + R.muro(246, y, 40, 16, PEDRA) + R.muro(286, y, 40, 46, PEDRA) +
    [...Array(18)].map((_, i) => '<path d="M0 0 h' + (11 + i % 4 * 3) + ' l2 -9 h-' + (13 + i % 3 * 2) + 'Z" transform="translate(' + (6 + (i * 53) % 300) + ' ' + (y + 4 + (i * 7) % 14) + ') rotate(' + ((i * 37) % 50 - 25) + ')" fill="' + (i % 2 ? PEDRA : ESCURA) + '" stroke="#22303c" stroke-width="1.500"/>').join('');
  /* trechos da muralha: cada um encaixa no seu lugar (x é o meio do trecho) */
  const trecho = (x, porta) => R.muro(x - 26, 150, 52, 64, PEDRA, true) + (porta ? PORTA(x, 150, 1) : '');
  /* a muralha inteira ao fundo; meia = ainda em obra, com andaime */
  const MURALHA = (meia) => R.muro(-4, 150, 328, meia ? 50 : 70, PEDRA, !meia) + (meia ? R.muro(-4, 100, 92, 22, PEDRA) + R.muro(236, 100, 90, 14, PEDRA) + '<path d="M104 150 V76 M150 150 V76 M196 150 V76 M98 100 H204 M98 80 H204 M104 150 L150 100 M150 150 L196 100" stroke="#22303c" stroke-width="5.500"/><path d="M104 150 V76 M150 150 V76 M196 150 V76 M98 100 H204 M98 80 H204 M104 150 L150 100 M150 150 L196 100" stroke="#a8703c" stroke-width="3"/>' : '') + PORTA(meia ? 270 : 46, 150, 1.15) + (meia ? '' : PORTA(274, 150, 1.15));
  const XS = [32, 85, 138, 191, 244, 297];
  const TRECHOS = [
    { id: 'ovelhas', nome: 'Porta das Ovelhas', ref: 'Neemias 3:1', dica: 'O sumo sacerdote Eliasibe e os sacerdotes reconstruíram a Porta das Ovelhas.' },
    { id: 'peixes', nome: 'Porta dos Peixes', ref: 'Neemias 3:3', dica: 'Os filhos de Hassenaá colocaram as vigas, as portas, os ferrolhos e as trancas.' },
    { id: 'velha', nome: 'Porta Velha', ref: 'Neemias 3:6', dica: 'Joiada e Mesulão consertaram a Porta Velha.' },
    { id: 'vale', nome: 'Porta do Vale', ref: 'Neemias 3:13', dica: 'Hanum e os moradores de Zanoa consertaram a Porta do Vale e quinhentos metros de muralha.' },
    { id: 'monturo', nome: 'Porta do Monturo', ref: 'Neemias 3:14', dica: 'Malquias consertou a Porta do Monturo, por onde se levava o lixo para fora.' },
    { id: 'fonte', nome: 'Porta da Fonte', ref: 'Neemias 3:15', dica: 'Salum consertou a Porta da Fonte e o muro do tanque de Siloé.' }
  ];
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    const PALACIO = R.salaPersa();
    (async () => {
      await Painel.conversa(el, { arte: PALACIO + E.ajoelhado(112, 195, 1.75, '#2f6f6a', NEEMIAS(1, 'ora')) + g(222, 196, 1, R.veste(D.P(0, 0, { c: '#8a6a4a', b: '#5a3a24', k: 2, h: 1, d: true, u: '#b8a27a', g: '#a0702c', s: 1.6, a: 'aponta', f: true }), R.barra('#5a3a24', '#e8dcc0'))),
        titulo: T('A reconstrução de Jerusalém'), fala: T('Neemias era copeiro do rei Artaxerxes, em Susã. Uns homens chegaram de Judá e contaram: a muralha de Jerusalém está derrubada e as portas foram queimadas. Neemias chorou, jejuou e orou ao Deus dos céus durante dias.'), ref: 'Neemias 1:1-4', botao: T('Continuar') });
      if (!c.vivo()) return;
      const ops = [T('Orou ao Deus dos céus e depois respondeu ao rei'), T('Ficou calado com medo'), T('Inventou uma desculpa')];
      erros += await Painel.escolha(el, { arte: PALACIO + R.trono(196, 164) + R.noTrono(196, 157, 1.2, '#6f2f8c', R.reiPersa('aponta', true)) + g(92, 196, 1, NEEMIAS(1.65, 'segura', false, R.taca(9, -26, .95))) + g(282, 196, 1.35, R.guarda('', true)),
        sub: T('Diante do rei'), pergunta: T('O rei perguntou: "Por que você está triste? O que você quer?" O que Neemias fez?'),
        opcoes: nv === 0 ? ops.slice(0, 2) : ops, certa: 0, ref: 'Neemias 2:4-8', explica: T('Neemias orou ao Deus dos céus e pediu para reconstruir a cidade. O rei deixou e ainda mandou cartas para os governadores e madeira das florestas do rei. A mão bondosa de Deus estava sobre ele.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('night') + D.estrelas(26, 9, 90) + D.lua(270, 34) + D.morros(118, '#2f3f6a', '#3f4660') + D.chao(150, '#7a6a4c') + RUINAS(150) + '<rect y="60" width="320" height="140" fill="#141a3c" opacity=".3"/>' + R.montado(110, 194, 1.45, '#2f6f6a', NEEMIAS(1, 'baixo')) + g(214, 196, 1, POVO(0, 1.35, 'baixo', true)) + g(258, 194, 1, POVO(2, 1.3, 'baixo', true)),
        titulo: T('Uma noite nas ruínas'), quem: T('Neemias'), fala: T('Vocês estão vendo a desgraça em que estamos: Jerusalém está em ruínas. Venham, vamos reconstruir a muralha! A mão bondosa do meu Deus está sobre mim.'), ref: 'Neemias 2:13-18', botao: T('Vamos construir') });
      if (!c.vivo()) return;
      await muralha();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('dusk') + D.chao(150, '#b99a62') + MURALHA(true) + E.balao(214, 42, 78, 34, '<rect x="-90" y="-40" width="180" height="90" fill="#bfe0f7"/>' + R.muro(-70, 40, 140, 28, PEDRA) + R.raposa(0, 12, 1.1), 132, 110) + g(64, 196, 1, R.veste(D.P(0, 0, { c: '#3d6b3a', b: '#c94f4f', k: 1, h: '#241712', d: true, u: '#c9b07a', s: 1.65, a: 'aponta' }), R.LISTRAS + R.barra('#7a2f2a', '#f2cf5b'))) + g(128, 196, 1, R.veste(D.P(0, 0, { c: '#7a4a2a', b: '#e3b23c', k: 2, h: 1, d: true, u: '#8a3a4a', s: 1.55, a: 'baixo' }), R.LISTRAS + R.barra('#4a2a16', '#f2cf5b'))),
        titulo: T('Os inimigos zombam'), fala: T('Sambalate e Tobias riram: "O que esses judeus pensam que estão fazendo? Se uma raposa subir nesse muro, ele cai!" Depois combinaram atacar Jerusalém para parar a obra.'), ref: 'Neemias 4:1-3, 8', botao: T('Continuar') });
      if (!c.vivo()) return;
      const opsG = [T('Oraram, puseram guardas e trabalharam com a ferramenta numa mão e a arma na outra'), T('Desistiram e voltaram para casa'), T('Pararam a obra até os inimigos irem embora')];
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.chao(150, '#c9b27a') + MURALHA(true) + g(48, 196, 1, POVO(0, 1.5, 'aponta', false, ESPADA + MARTELO)) + g(112, 196, 1, POVO(1, 1.35, 'segura', false, BLOCO)) + g(176, 196, 1, NEEMIAS(1.5, 'baixo')) + g(228, 196, 1, POVO(2, 1.45, 'aponta', false, ESPADA + TROMBETA)) + g(292, 196, 1.3, R.guarda('#8a7a5a', true)),
        sub: T('Trabalhar e vigiar'), pergunta: T('Diante das ameaças, o que o povo fez?'),
        opcoes: nv === 0 ? opsG.slice(0, 2) : opsG, certa: 0, ref: 'Neemias 4:9, 14, 17', explica: T('Neemias disse: não tenham medo deles; lembrem-se do Senhor, que é grande e temível. Um homem com uma trombeta ficava ao lado dele para chamar todos se houvesse perigo.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: D.ceu('day') + D.sol(34, 28, 12) + D.chao(150, '#c9b27a') + MURALHA() + g(160, 82, 1, NEEMIAS(1.15, 'cima')) + [0, 1, 2, 3].map((i) => g([98, 138, 184, 224][i], 195, 1, POVO(i, 1.3, i % 2 ? 'cima' : 'abertos'))).join(''),
        sub: T('Em 52 dias'), titulo: T('Monte o que os inimigos perceberam'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Esta obra'), T('foi feita'), T('com a ajuda do nosso Deus.')] : [T('Os inimigos perceberam'), T('que esta obra'), T('foi feita'), T('com a ajuda'), T('do nosso Deus.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.sol(290, 26, 12) + MURALHA() + D.chao(148, '#d9c08a') + '<path d="M84 158 H236 V122 H84Z" fill="#a8703c" ' + K + '/><path d="M78 116 H242 V124 H78Z" fill="#c08a50" ' + K + '/><path d="M104 124 V158 M130 124 V158 M190 124 V158 M216 124 V158" stroke="#6b4423" stroke-width="2"/><path d="M140 160 h40 v-9 h-40Z M144 151 h32 v-9 h-32Z M148 142 h24 v-9 h-24Z" fill="#c9965a" ' + K + ' stroke-width="1.800"/>' +
          g(106, 118, 1, POVO(2, 1.05)) + g(214, 118, 1, POVO(0, 1.05)) + g(160, 118, 1, ESDRAS(1.35, 'segura', false, '<path d="M-16 -32 H16 V-16 H-16Z" fill="#fbf0d4" stroke="#22303c" stroke-width="1.600"/><path d="M-20 -35 h5 v22 h-5Z M15 -35 h5 v22 h-5Z" fill="#a66a3a" stroke="#22303c" stroke-width="1.500"/><path d="M-11 -28 H11 M-11 -24 H11 M-11 -20 H5" stroke="#b9a37a" stroke-width="1.500"/>')) +
          [0, 1, 2, 3, 4, 5, 6].map((i) => g(24 + i * 45, 198, 1, POVO(i, i % 3 === 1 ? .85 : 1.15, i % 2 ? 'cima' : 'baixo'))).join(''),
        titulo: T('A alegria do Senhor'), fala: T('Quando a muralha ficou pronta, o povo se reuniu na praça. O escriba Esdras subiu numa plataforma de madeira e leu o livro da Lei de manhã até o meio-dia. O povo ouviu de pé, chorou e depois fez festa.'), ref: 'Neemias 8:1-12', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('neemias'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: D.ceu('sunset') + D.raios(160, 60, '#fff', .22) + D.chao(150, '#c9b27a') + XS.map((x, i) => trecho(x, i % 2 === 0)).join('') + g(160, 78, 1, NEEMIAS(1.1, 'cima')) + [0, 1, 2, 3, 4, 5].map((i) => g(30 + i * 52, 196, 1, POVO(i, 1.2, i % 2 ? 'cima' : 'abertos'))).join(''),
        titulo: T('A muralha ficou pronta!'), texto: T('Neemias orou antes de agir, e o povo trabalhou junto, cada um no seu pedaço. Mesmo com zombarias e ameaças, a obra foi terminada, porque Deus estava com eles.'),
        verso: T('Não fiquem tristes, pois a alegria do Senhor é a força de vocês.'), ref: 'Neemias 8:10', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- cada família reconstrói um trecho da muralha ---------- */
    function muralha() {
      return new Promise((pronto) => {
        const lista = nv === 0 ? TRECHOS.slice(0, 4) : TRECHOS;
        const xs = nv === 0 ? [56, 128, 200, 272] : XS;
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Cada família reconstruiu um pedaço da muralha, perto da sua casa. Arraste cada trecho com a sua porta até o lugar certo.')) + ' ' + c.biblia('Neemias 3:28') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        const pecas = lista.map((t, i) => ({ id: t.id, nome: T(t.nome), x: xs[i], y: 118, r: 26, svg: trecho(xs[i], true) }));
        const cena = D.ceu('day') + D.morros(120, '#c9b98a', '#b8a678') + D.chao(150, '#c9b27a') +
          xs.map((x) => '<rect x="' + (x - 26) + '" y="86" width="52" height="64" fill="none" stroke="#7a5a32" stroke-width="2" stroke-dasharray="5 4"/>').join('') +
          lista.map((t, i) => '<text x="' + (i === 0 ? xs[i] - 26 : i === lista.length - 1 ? xs[i] + 18 : xs[i]) + '" y="' + (i % 2 ? 177 : 162) + '" font-size="10.5" font-weight="800" fill="#5e3c1e" text-anchor="' + (i === 0 ? 'start' : i === lista.length - 1 ? 'end' : 'middle') + '">' + c.esc(T(t.nome)) + '</text>').join('') +
          [20, 70, 150, 230, 300].map((x, i) => '<rect x="' + x + '" y="' + (184 + (i % 2) * 6) + '" width="14" height="9" rx="2" fill="#efe3c4" stroke="#22303c" stroke-width="1.4"/>').join('');
        atual = Construir.criar(caixa, {
          titulo: T('A muralha de Jerusalém'), emOrdem: true, pecas, cena,
          pedido: (i) => T('Agora: {p}', { p: T(lista[i].nome) }),
          aoEncaixar: (p) => { const t = lista.find((x) => x.id === p.id); return t ? T(t.dica) + ' (' + t.ref + ')' : ''; },
          aoFim: (e) => { erros += Math.min(3, e.erros); setTimeout(pronto, 700); }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
