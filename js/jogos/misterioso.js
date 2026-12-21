/* O personagem misterioso: pistas que vão da mais difícil para a mais fácil, com a silhueta do personagem.
   A pessoa pode chutar a qualquer momento: quanto menos pistas usar, mais pontos ganha. Um palpite errado abre a
   próxima pista. No fim de cada personagem, a silhueta ganha cor. Junta o "Quem sou eu?" e os enigmas (C11). */
Jogos.registrar('misterioso', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.2" stroke-linejoin="round"';
  /* [nome, pistas (da mais difícil para a mais fácil), referência, desenho (x=160, pés em y=190), nível mínimo] */
  const PERS = [
    ['Noé', ['Andava com Deus numa época em que quase todos faziam o mal.', 'Trabalhei muitos anos numa enorme construção de madeira.', 'Tive três filhos: Sem, Cam e Jafé.', 'Soltei um corvo e depois uma pomba pela janela.', 'Entrei na arca com a minha família e os animais.'], 'Gênesis 6:9',
      () => D.P(150, 190, { c: '#8a6a4a', k: 1, h: 3, d: '#e8e2d6', a: 'cajado', s: 1.6 }) + D.pomba(214, 96, .7, true), 0],
    ['Abraão', ['Morava em Ur dos caldeus.', 'Recebi três visitantes debaixo dos carvalhos de Manre.', 'Deus mudou o meu nome de Abrão para este.', 'Deus me pediu para contar as estrelas do céu.', 'Fui pai de Isaque quando tinha cem anos.'], 'Gênesis 15:5',
      () => D.P(150, 190, { c: '#c98a52', u: '#e8dcc6', k: 1, h: 3, d: '#e8e2d6', a: 'cajado', s: 1.6 }) + D.estrela(220, 50, 8) + D.estrela(250, 80, 6) + D.estrela(90, 60, 6), 0],
    ['José', ['Era o filho preferido do meu pai.', 'Tive sonhos com feixes de trigo e com estrelas.', 'Fiquei preso no Egito sem ter feito nada de errado.', 'Guardei trigo durante sete anos de fartura.', 'Ganhei do meu pai uma túnica muito especial.'], 'Gênesis 37:3',
      () => D.P(160, 190, { c: '#e8503a', b: '#3aa6dd', k: 1, h: 1, a: 'abertos', s: 1.6 }), 0],
    ['Moisés', ['Fui criado no palácio do faraó.', 'Fugi para Midiã e lá fui pastor de ovelhas.', 'Deus falou comigo de dentro de uma sarça que pegava fogo e não se queimava.', 'Estendi a mão sobre o mar, e as águas se abriram.', 'Desci do monte Sinai com as tábuas da Lei.'], 'Êxodo 3:2',
      () => D.P(140, 190, { c: '#c98a52', b: '#7a4a24', k: 1, h: 3, d: '#e8e2d6', a: 'cajado', s: 1.6 }) + D.tabuas(214, 172, 1.2), 0],
    ['Samuel', ['Minha mãe se chamava Ana.', 'Ainda menino, servia no tabernáculo com o sacerdote Eli.', 'Ungi o primeiro rei de Israel, Saul.', 'Também ungi Davi, o filho mais novo de Jessé.', 'Deus me chamou à noite, e eu respondi: "Fala, que o teu servo ouve."'], '1 Samuel 3:10',
      () => D.P(160, 190, { c: '#fbf0d4', b: '#3aa6dd', k: 1, h: 2, a: 'ora', s: 1.5 }) + '<path d="M214 190 h16 M222 190 V140" stroke="#c9a24a" stroke-width="5" stroke-linecap="round"/><path d="M208 140 Q222 150 236 140 L232 134 H212Z" fill="#c9a24a" ' + K + '/><path d="M222 132 q-6 -8 0 -18 q6 10 0 18Z" fill="#ffc83a" stroke="#f59b3a" stroke-width="1.4"/>', 1],
    ['Davi', ['Fui o filho mais novo de Jessé.', 'Tocava harpa para acalmar o rei Saul.', 'Defendi as ovelhas de um leão e de um urso.', 'Escrevi muitos dos Salmos.', 'Venci um gigante com uma funda e uma pedra.'], '1 Samuel 17:50',
      () => D.P(150, 190, { c: '#c96f4a', k: 1, h: 1, a: 'aponta', s: 1.6 }) + D.ovelha(220, 190, 1), 0],
    ['Salomão', ['Era filho do rei Davi e de Bate-Seba.', 'Pedi a Deus sabedoria em vez de riquezas.', 'Resolvi a briga de duas mães que diziam ter o mesmo bebê.', 'A rainha de Sabá veio de longe para me ouvir.', 'Construí o templo de Jerusalém.'], '1 Reis 3:9',
      () => D.P(140, 190, { c: '#6a5acd', b: '#ffc83a', r: true, k: 2, h: 1, d: true, a: 'segura', s: 1.6 }) + D.templo(234, 190, .6), 1],
    ['Elias', ['Era profeta no tempo do rei Acabe.', 'Fui alimentado por corvos perto de um riacho.', 'O azeite e a farinha de uma viúva não acabaram enquanto eu estava lá.', 'Orei no monte Carmelo, e desceu fogo do céu.', 'Fui levado ao céu num redemoinho, com um carro de fogo.'], '2 Reis 2:11',
      () => D.P(150, 190, { c: '#8a6a4a', b: '#5e4a3c', k: 1, h: 3, d: true, a: 'cima', s: 1.6 }) + D.fogo(224, 188, 1.2), 1],
    ['Jonas', ['Deus me mandou avisar uma cidade muito grande.', 'Peguei um navio para Társis, para longe de Nínive.', 'Dormi no fundo do navio durante uma tempestade.', 'Os marinheiros me jogaram no mar.', 'Fiquei três dias dentro de um grande peixe.'], 'Jonas 1:17',
      () => D.mar(150, '#2c5f8f') + D.P(130, 150, { c: '#7a9a5a', k: 1, h: 1, d: true, a: 'cima', s: 1.2 }) + D.baleia(230, 176, .45), 0],
    ['Daniel', ['Fui levado para a Babilônia ainda jovem.', 'Pedi para comer só legumes e beber água.', 'Expliquei o sonho do rei sobre uma grande estátua.', 'Orava três vezes por dia, com a janela aberta para Jerusalém.', 'Passei uma noite na cova dos leões, e Deus me guardou.'], 'Daniel 6:22',
      () => D.P(130, 190, { c: '#3a6aa0', b: '#c9a24a', k: 2, h: 0, d: true, a: 'ora', s: 1.6 }) + D.leao(220, 190, 1, true), 0],
    ['Ester', ['Fui criada pelo meu primo Mardoqueu.', 'Fui escolhida rainha pelo rei Assuero.', 'Pedi que o povo jejuasse três dias por mim.', 'Entrei sem ser chamada, e o rei me estendeu o cetro de ouro.', 'Ajudei a salvar o meu povo do plano de Hamã.'], 'Ester 4:16',
      () => D.P(160, 190, { c: '#c94f8a', m: true, r: true, k: 1, h: 2, a: 'abertos', s: 1.6 }), 1],
    ['Maria', ['Morava em Nazaré, na Galileia.', 'Visitei minha parente Isabel, que também esperava um bebê.', 'Cantei: "A minha alma engrandece o Senhor."', 'O anjo Gabriel me trouxe uma grande notícia.', 'Sou a mãe de Jesus.'], 'Lucas 1:30-31',
      () => D.P(160, 190, { c: '#5a8acb', v: '#3a6aa0', m: true, k: 1, a: 'ora', s: 1.6 }), 0],
    ['João Batista', ['Meu pai se chamava Zacarias e era sacerdote.', 'Vivia no deserto e comia gafanhotos e mel silvestre.', 'Usava roupa de pelos de camelo.', 'Eu disse: "Preparem o caminho do Senhor!"', 'Batizei Jesus no rio Jordão.'], 'Mateus 3:13',
      () => D.mar(160, '#4aa3d8') + D.P(160, 180, { c: '#a0703f', b: '#5e4a3c', k: 1, h: 3, d: true, a: 'abertos', s: 1.5 }), 1],
    ['Pedro', ['Meu irmão André me levou até Jesus.', 'Jesus mudou o meu nome de Simão para este.', 'Andei sobre as águas por um momento.', 'Neguei Jesus três vezes antes de o galo cantar.', 'Preguei no dia de Pentecostes, e três mil pessoas creram.'], 'Atos 2:41',
      () => D.mar(160, '#2f86c6') + D.barco(210, 164, .9) + D.P(120, 190, { c: '#5a7a9a', b: '#a0702c', k: 1, h: 2, d: true, a: 'segura', s: 1.5 }), 0],
    ['Zaqueu', ['Morava em Jericó.', 'Era chefe dos cobradores de impostos.', 'Era muito rico.', 'Era baixinho e não via Jesus no meio da multidão.', 'Subi num sicômoro, uma árvore, para ver Jesus passar.'], 'Lucas 19:4',
      () => D.arvore(160, 196, 2.4) + D.P(176, 108, { c: '#c9a24a', k: 1, h: 0, d: true, a: 'abertos', s: .9 }), 0],
    ['Paulo', ['Nasci em Tarso e estudei com o mestre Gamaliel.', 'Fazia tendas para ganhar a vida.', 'Antes me chamavam de Saulo.', 'Uma luz do céu me derrubou no caminho de Damasco.', 'Escrevi muitas cartas que estão no Novo Testamento.'], 'Atos 9:3-4',
      () => D.P(140, 190, { c: '#7a5a8a', b: '#c9a24a', k: 1, h: 3, d: true, g: '#8a5a33', a: 'segura', s: 1.6 }) + D.rolo(222, 150, 1.1), 1],
    ['Lídia', ['Era da cidade de Tiatira.', 'Vendia tecidos de cor púrpura.', 'Ouvia Paulo falar perto de um rio, num lugar de oração em Filipos.', 'Fui batizada com toda a minha casa.', 'Insisti para que Paulo e os amigos ficassem na minha casa.'], 'Atos 16:14-15',
      () => D.P(150, 190, { c: '#7a3a8a', v: '#a05ab0', m: true, k: 2, a: 'segura', s: 1.6 }) + '<path d="M196 150 h40 v34 h-40Z" fill="#7a3a8a" ' + K + '/><path d="M196 160 h40" stroke="#c9a6f0" stroke-width="3"/>', 2],
    ['Gideão', ['Estava malhando trigo escondido quando o anjo me chamou.', 'Pedi a Deus um sinal com uma lã de ovelha e o orvalho.', 'Deus diminuiu o meu exército para trezentos homens.', 'Meus soldados levavam tochas dentro de cântaros e trombetas.', 'Vencemos os midianitas gritando: "Pela espada do Senhor e de Gideão!"'], 'Juízes 7:20',
      () => D.P(140, 190, { c: '#7a7a5a', b: '#a0702c', k: 1, h: 1, d: true, a: 'cima', s: 1.6 }) + '<path d="M212 190 Q200 160 214 150 H236 Q250 160 238 190Z" fill="#c9774a" ' + K + '/>' + D.fogo(225, 150, .8), 2]
  ];

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    const base = PERS.filter((p) => p[4] <= nv);
    const lista = c.sortear(base, [6, 8, 8][nv]);
    const nOps = [4, 4, 6][nv];
    let pontos = 0, k = 0;
    const FUNDO = () => D.ceu('dawn') + D.morros(140, '#c9b98a', '#b5a47a') + D.chao(170, '#d9c08a');

    (async () => {
      await Painel.conversa(el, { arte: FUNDO() + '<g class="mist-silh">' + D.P(160, 190, { c: '#888', k: 1, a: 'abertos', s: 1.6 }) + '</g><text x="160" y="96" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="40" fill="#fff">?</text>',
        titulo: T('O personagem misterioso'), fala: T('Cada personagem dá até cinco pistas, da mais difícil para a mais fácil. Você pode responder quando quiser: quanto menos pistas usar, mais pontos ganha.'), botao: T('Começar') });
      if (!c.vivo()) return;
      rodada();
    })();

    function rodada() {
      if (!c.vivo()) return;
      if (k >= lista.length) { terminar(); return; }
      const P = lista[k], nome = T(P[0]);
      const outros = c.sortear(PERS.filter((x) => x !== P), nOps - 1).map((x) => T(x[0]));
      const ops = c.embaralhar([nome].concat(outros));
      let abertas = 1, feito = false;
      el.innerHTML = '<div class="painel-jogo jg-escolha mist">' + Painel.placar([[T('Personagem'), (k + 1) + '/' + lista.length], [T('Pontos'), pontos, 'mist-p']]) +
        '<div class="jg-arte"><svg viewBox="0 0 320 200" role="img" aria-label="' + esc(T('Silhueta do personagem misterioso')) + '">' + FUNDO() + '<g class="mist-silh">' + P[3]() + '</g></svg></div>' +
        '<div class="corpo"><h3 class="jg-pergunta">' + esc(T('Quem sou eu?')) + '</h3><ol class="mist-pistas"></ol>' +
        '<div class="btns"><button class="btn clara" type="button" data-mais>🔎 ' + esc(T('Mais uma pista')) + '</button><span class="mist-vale"></span></div>' +
        '<div class="jg-ops">' + ops.map((o, i) => '<button class="btn clara jg-op" type="button" data-i="' + i + '"><span>' + esc(o) + '</span></button>').join('') + '</div>' +
        '<div class="jg-explica" aria-live="polite"></div></div></div>';
      const ol = el.querySelector('.mist-pistas'), mais = el.querySelector('[data-mais]'), vale = el.querySelector('.mist-vale');
      function mostra() {
        ol.innerHTML = P[1].slice(0, abertas).map((p, i) => '<li' + (i === abertas - 1 ? ' class="nova"' : '') + '>' + esc(T(p)) + '</li>').join('');
        mais.disabled = abertas >= P[1].length;
        vale.textContent = T('Vale {n} pontos', { n: valor() });
      }
      const valor = () => Math.max(1, 6 - abertas) * 10;
      function abre() { if (abertas < P[1].length) { abertas++; c.som('toque'); mostra(); } }
      mais.onclick = abre;
      el.querySelector('.jg-ops').addEventListener('click', (e) => {
        const b = e.target.closest('[data-i]'); if (!b || b.disabled || feito) return;
        if (ops[+b.dataset.i] === nome) {
          feito = true; c.som('acerto'); b.classList.add('certo');
          const ganho = valor(); pontos += ganho; el.querySelector('#mist-p').textContent = pontos;
          el.querySelectorAll('.jg-op, [data-mais]').forEach((x) => { x.disabled = true; });
          abertas = P[1].length; mostra(); vale.textContent = '';
          el.querySelector('.mist-silh').classList.add('revela');
          const ex = el.querySelector('.jg-explica');
          ex.innerHTML = '<div class="explica"><b>' + esc(T('Acertou! Eu sou {n}.', { n: nome })) + '</b><p>' + esc(T('Você ganhou {n} pontos.', { n: ganho })) + '</p>' +
            '<div class="btns">' + Jogos.biblia(P[2]) + '<button class="btn sol" type="button" data-seguir>' + esc(k < lista.length - 1 ? T('Próximo personagem') : T('Continuar')) + '</button></div></div>';
          const s = ex.querySelector('[data-seguir]'); s.focus({ preventScroll: true });
          ex.scrollIntoView({ block: 'nearest', behavior: document.documentElement.classList.contains('calmo') ? 'auto' : 'smooth' });
          s.onclick = () => { k++; rodada(); };
        } else {
          c.som('erro'); b.disabled = true; b.classList.add('errado'); abre();
        }
      });
      mostra();
    }
    function terminar() {
      const max = lista.length * 50;
      c.final({ estrelas: pontos >= max * .6 ? 3 : pontos >= max * .35 ? 2 : 1, pontos,
        arte: D.ceu('sunset') + D.morros(140, '#c9b98a', '#b5a47a') + D.chao(170, '#d9c08a') + lista.slice(0, 3).map((p, i) => '<g transform="translate(' + (i - 1) * 96 + ' 0) scale(1)"><g transform="translate(160 190) scale(.55) translate(-160 -190)">' + p[3]() + '</g></g>').join(''),
        titulo: T('Detetive da Bíblia'), texto: T('Você descobriu {n} personagens e fez {p} pontos. Cada um deles conheceu a Deus de um jeito diferente, e Deus também quer fazer parte da sua história.', { n: lista.length, p: pontos }),
        verso: T('Todas essas coisas foram escritas para nos ensinar, para que tenhamos esperança.'), ref: 'Romanos 15:4', deNovo: () => iniciar(el, c) });
    }
  }
  return { iniciar, parar() { } };
})());
