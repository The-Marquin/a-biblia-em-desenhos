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
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const NEEMIAS = (s, a, f) => D.P(0, 0, { c: '#2f6f6a', b: '#d9b13b', k: 1, h: 1, d: true, u: '#efe3c8', a: a || 'baixo', s: s || .6, f });
  const ESDRAS = (s, a, f) => D.P(0, 0, { c: '#f3efe4', b: '#3a6aa0', k: 1, h: 3, d: true, u: '#3a6aa0', a: a || 'segura', s: s || .6, f });
  const REI = (s, a, f) => D.P(0, 0, { c: '#7a2f8a', b: '#d9b13b', k: 1, h: 1, d: true, r: 1, a: a || 'baixo', s: s || .7, f });
  const PEDRA = '#e2d3ae', ESCURA = '#c9b68a';
  const TACA = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-7 -14 H7 Q6 -4 0 -3 Q-6 -4 -7 -14Z" fill="#d9b13b" stroke="#22303c" stroke-width="1.6"/><path d="M0 -3 V3 M-4 3 H4" stroke="#22303c" stroke-width="1.8"/></g>';
  /* ruínas: pedras caídas e uma porta queimada */
  const RUINAS = (y) => [...Array(9)].map((_, i) => '<rect x="' + (14 + i * 34) + '" y="' + (y - (i % 3) * 8 - 10) + '" width="26" height="' + (10 + (i % 3) * 8) + '" fill="' + PEDRA + '" ' + K + ' stroke-width="2"/>').join('') +
    [...Array(12)].map((_, i) => '<rect x="' + (8 + i * 26) + '" y="' + (y + 4 + (i % 2) * 6) + '" width="12" height="8" rx="2" fill="' + ESCURA + '" stroke="#22303c" stroke-width="1.4" transform="rotate(' + (i * 23 % 40 - 20) + ' ' + (14 + i * 26) + ' ' + (y + 8) + ')"/>').join('') +
    '<path d="M140 ' + y + ' V' + (y - 30) + ' H170 V' + y + '" fill="#3a2a1a" ' + K + '/><path d="M146 ' + (y - 6) + ' l6 -16 l6 10 l6 -14" stroke="#e8503a" stroke-width="2" fill="none" opacity=".7"/>';
  /* trechos da muralha: cada um encaixa no seu lugar (x é o meio do trecho) */
  const trecho = (x, porta) => {
    const a = x - 26, b = x + 26;
    let s = '<rect x="' + a + '" y="86" width="52" height="64" fill="' + PEDRA + '" ' + K + '/>' +
      '<path d="M' + a + ' 102 H' + b + ' M' + a + ' 118 H' + b + ' M' + a + ' 134 H' + b + ' M' + (x - 12) + ' 86 V102 M' + (x + 12) + ' 102 V118 M' + (x - 12) + ' 118 V134 M' + (x + 12) + ' 134 V150" stroke="' + ESCURA + '" stroke-width="2"/>' +
      [a, x - 8, x + 12].map((m) => '<rect x="' + m + '" y="76" width="14" height="10" fill="' + PEDRA + '" ' + K + ' stroke-width="2"/>').join('');
    if (porta) s += '<path d="M' + (x - 12) + ' 150 V122 a12 12 0 0 1 24 0 V150Z" fill="#8a5a32" ' + K + ' stroke-width="2"/><path d="M' + x + ' 112 V150 M' + (x - 12) + ' 136 H' + (x + 12) + '" stroke="#5e3c1e" stroke-width="2"/>';
    return s;
  };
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
    const PALACIO = D.ceu('day') + '<rect width="320" height="200" fill="#e8d9b8"/><rect y="150" width="320" height="50" fill="#c9a46a"/><path d="M0 150 H320" stroke="#22303c" stroke-width="2.5"/>' +
      '<rect x="20" y="30" width="14" height="120" fill="#efe3c8" ' + K + '/><rect x="286" y="30" width="14" height="120" fill="#efe3c8" ' + K + '/><path d="M110 24 H210 V110 H110Z" fill="#3a6aa0" ' + K + '/>';
    (async () => {
      await Painel.conversa(el, { arte: PALACIO + '<g transform="translate(110 194)">' + NEEMIAS(.85, 'ora') + '</g><g transform="translate(200 194)">' + D.P(0, 0, { c: '#8a6a4a', k: 2, h: 0, d: true, g: '#a0702c', s: .8, a: 'aponta', f: true }) + '</g>',
        titulo: T('A reconstrução de Jerusalém'), fala: T('Neemias era copeiro do rei Artaxerxes, em Susã. Uns homens chegaram de Judá e contaram: a muralha de Jerusalém está derrubada e as portas foram queimadas. Neemias chorou, jejuou e orou ao Deus dos céus durante dias.'), ref: 'Neemias 1:1-4', botao: T('Continuar') });
      if (!c.vivo()) return;
      const ops = [T('Orou ao Deus dos céus e depois respondeu ao rei'), T('Ficou calado com medo'), T('Inventou uma desculpa')];
      erros += await Painel.escolha(el, { arte: PALACIO + '<g transform="translate(200 190)">' + REI(.8, 'aponta', true) + '</g><g transform="translate(120 194)">' + NEEMIAS(.85, 'segura') + '</g>' + TACA(130, 156),
        sub: T('Diante do rei'), pergunta: T('O rei perguntou: "Por que você está triste? O que você quer?" O que Neemias fez?'),
        opcoes: nv === 0 ? ops.slice(0, 2) : ops, certa: 0, ref: 'Neemias 2:4-8', explica: T('Neemias orou ao Deus dos céus e pediu para reconstruir a cidade. O rei deixou e ainda mandou cartas para os governadores e madeira das florestas do rei. A mão bondosa de Deus estava sobre ele.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('night') + D.estrelas(26, 9, 90) + D.lua(270, 34) + D.chao(160, '#6b5a3e') + RUINAS(160) + '<g transform="translate(80 192)">' + D.jumento(0, 0, .7) + '</g><g transform="translate(80 176)">' + NEEMIAS(.6) + '</g>',
        titulo: T('Uma noite nas ruínas'), quem: T('Neemias'), fala: T('Vocês estão vendo a desgraça em que estamos: Jerusalém está em ruínas. Venham, vamos reconstruir a muralha! A mão bondosa do meu Deus está sobre mim.'), ref: 'Neemias 2:13-18', botao: T('Vamos construir') });
      if (!c.vivo()) return;
      erros += await muralha();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('dusk') + D.chao(150, '#c9b27a') + '<rect y="86" width="320" height="64" fill="' + PEDRA + '" ' + K + '/>' +
          '<g transform="translate(60 196)">' + D.P(0, 0, { c: '#3d6b3a', k: 1, h: 0, d: true, s: .7, a: 'aponta' }) + '</g><g transform="translate(100 196)">' + D.P(0, 0, { c: '#7a4a2a', k: 2, h: 1, d: true, s: .7, a: 'abertos' }) + '</g>' +
          '<g transform="translate(240 80)"><path d="M-14 0 q2 -10 14 -10 q10 0 14 6 l6 -6 l0 10 q-6 2 -8 0 H-14Z" fill="#d9732a" stroke="#22303c" stroke-width="1.8"/><path d="M-14 -4 q-10 -4 -14 4 q8 2 14 0" fill="#d9732a" stroke="#22303c" stroke-width="1.6"/></g>',
        titulo: T('Os inimigos zombam'), fala: T('Sambalate e Tobias riram: "O que esses judeus pensam que estão fazendo? Se uma raposa subir nesse muro, ele cai!" Depois combinaram atacar Jerusalém para parar a obra.'), ref: 'Neemias 4:1-3, 8', botao: T('Continuar') });
      if (!c.vivo()) return;
      const opsG = [T('Oraram, puseram guardas e trabalharam com a ferramenta numa mão e a arma na outra'), T('Desistiram e voltaram para casa'), T('Pararam a obra até os inimigos irem embora')];
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.chao(150, '#c9b27a') + '<rect y="86" width="320" height="64" fill="' + PEDRA + '" ' + K + '/>' +
          [0, 1, 2].map((i) => '<g transform="translate(' + (70 + i * 90) + ' 84)">' + D.P(0, 0, { c: ['#8a5a32', '#5a7a4a', '#4f7a9a'][i], k: i, h: i, d: true, s: .55, a: i === 1 ? 'aponta' : 'segura' }) + '</g>').join(''),
        sub: T('Trabalhar e vigiar'), pergunta: T('Diante das ameaças, o que o povo fez?'),
        opcoes: nv === 0 ? opsG.slice(0, 2) : opsG, certa: 0, ref: 'Neemias 4:9, 14, 17', explica: T('Neemias disse: não tenham medo deles; lembrem-se do Senhor, que é grande e temível. Um homem com uma trombeta ficava ao lado dele para chamar todos se houvesse perigo.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: D.ceu('day') + D.chao(150, '#c9b27a') + '<rect y="86" width="320" height="64" fill="' + PEDRA + '" ' + K + '/><g transform="translate(160 84)">' + NEEMIAS(.6, 'cima') + '</g>',
        sub: T('Em 52 dias'), titulo: T('Monte o que os inimigos perceberam'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Esta obra'), T('foi feita'), T('com a ajuda do nosso Deus.')] : [T('Os inimigos perceberam'), T('que esta obra'), T('foi feita'), T('com a ajuda'), T('do nosso Deus.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.chao(150, '#d9c08a') + '<rect x="120" y="112" width="80" height="38" fill="#a0702c" ' + K + '/><g transform="translate(160 112)">' + ESDRAS(.75, 'cima') + '</g>' + D.rolo(160, 70, .7) +
          [0, 1, 2, 3, 4, 5].map((i) => '<g transform="translate(' + (24 + i * 54) + ' 196)">' + D.P(0, 0, { c: ['#e8503a', '#3aa6dd', '#7cc36b', '#d9a441', '#c57b8f', '#6c8fb3'][i], k: i % 4, s: .55, a: 'cima', m: i % 2, f: i > 2 }) + '</g>').join(''),
        titulo: T('A alegria do Senhor'), fala: T('Quando a muralha ficou pronta, o povo se reuniu na praça. O escriba Esdras subiu numa plataforma de madeira e leu o livro da Lei de manhã até o meio-dia. O povo ouviu de pé, chorou e depois fez festa.'), ref: 'Neemias 8:1-12', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('neemias'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: D.ceu('sunset') + D.chao(150, '#c9b27a') + XS.map((x, i) => trecho(x, i % 2 === 0)).join('') + '<g transform="translate(160 84)">' + NEEMIAS(.6, 'cima') + '</g>',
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
          lista.map((t, i) => '<text x="' + (i === 0 ? xs[i] - 26 : i === lista.length - 1 ? xs[i] + 22 : xs[i]) + '" y="' + (i % 2 ? 177 : 162) + '" font-size="10.5" font-weight="800" fill="#5e3c1e" text-anchor="' + (i === 0 ? 'start' : i === lista.length - 1 ? 'end' : 'middle') + '">' + c.esc(T(t.nome)) + '</text>').join('') +
          [20, 70, 150, 230, 300].map((x, i) => '<rect x="' + x + '" y="' + (184 + (i % 2) * 6) + '" width="14" height="9" rx="2" fill="' + ESCURA + '" stroke="#22303c" stroke-width="1.4"/>').join('');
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
