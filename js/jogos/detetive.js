/* Detetive bíblico: cada caso traz pistas, uma de cada vez. Descubra quem é com o menor número
   de pistas (3 pontos com uma pista, 2 com duas, 1 com três). Escolha com pistas, no estilo do Painel. */
Jogos.registrar('detetive', (() => {
  /* título do caso, pistas (da mais difícil para a mais fácil), resposta, suspeitos, referência, o que aconteceu */
  const CASOS = [
    ['O caso do gigante que caiu', ['Um jovem pastor de Belém', 'Cinco pedras lisas tiradas do riacho', 'Uma funda girando no ar'], 'Davi', ['Saul', 'Jônatas', 'Samuel'], '1 Samuel 17:49', 'Davi venceu o gigante Golias confiando em Deus, com uma funda e uma pedra.'],
    ['O caso do barco no alto do monte', ['Madeira e piche', 'Animais entrando de dois em dois', 'Um arco-íris no céu depois da chuva'], 'Noé', ['Moisés', 'Abraão', 'Jonas'], 'Gênesis 8:4', 'Noé construiu a arca, e ela parou nos montes de Ararate quando as águas baixaram.'],
    ['O caso do passageiro que fugiu', ['Um navio indo para Társis', 'Uma grande tempestade no mar', 'Três dias dentro de um grande peixe'], 'Jonas', ['Paulo', 'Pedro', 'Elias'], 'Jonas 1:17', 'Jonas fugiu de Deus, mas depois obedeceu e foi pregar em Nínive.'],
    ['O caso das muralhas no chão', ['Sete dias marchando ao redor da cidade', 'Sacerdotes tocando trombetas', 'Um grande grito do povo'], 'Josué', ['Gideão', 'Davi', 'Sansão'], 'Josué 6:20', 'Josué obedeceu a Deus, e as muralhas de Jericó caíram.'],
    ['O caso da cova dos leões', ['Orava três vezes por dia, de janela aberta', 'O rei Dario não conseguiu dormir', 'Um anjo fechou a boca dos leões'], 'Daniel', ['Ezequiel', 'Neemias', 'Jeremias'], 'Daniel 6:22', 'Daniel continuou orando a Deus, e Deus o protegeu dos leões.'],
    ['O caso do homem na árvore', ['Era cobrador de impostos em Jericó', 'Era baixinho', 'Subiu num sicômoro para ver Jesus passar'], 'Zaqueu', ['Mateus', 'Nicodemos', 'Bartimeu'], 'Lucas 19:4', 'Zaqueu recebeu Jesus em casa e mudou de vida.'],
    ['O caso da túnica colorida', ['Tinha onze irmãos', 'Sonhava com estrelas e feixes de trigo', 'Foi vendido e levado para o Egito'], 'José', ['Benjamim', 'Jacó', 'Rúben'], 'Gênesis 37:3', 'José foi vendido pelos irmãos, mas Deus o fez governador do Egito.'],
    ['O caso do cabelo comprido', ['Nunca cortou o cabelo', 'Venceu um leão sem armas', 'Derrubou as colunas do templo dos filisteus'], 'Sansão', ['Golias', 'Davi', 'Gideão'], 'Juízes 16:17', 'A força de Sansão vinha de Deus, como sinal do seu voto.'],
    ['O caso do pão que caía do céu', ['O povo reclamou de fome no deserto', 'Toda manhã o chão ficava branco', 'O povo perguntou: “Que é isto?”'], 'Moisés', ['Arão', 'Josué', 'Elias'], 'Êxodo 16:15', 'Deus mandou o maná para alimentar o povo guiado por Moisés no deserto.'],
    ['O caso do túmulo vazio', ['A pedra estava fora do lugar', 'Os panos de linho ficaram dobrados', 'Um anjo disse: “Não está aqui!”'], 'Jesus', ['Lázaro', 'Pedro', 'João'], 'Mateus 28:6', 'Jesus ressuscitou ao terceiro dia, como tinha dito. Ele está vivo!'],
    ['O caso do fogo que desceu do céu', ['Um desafio no monte Carmelo', 'Doze pedras e um altar molhado', 'O fogo de Deus queimou tudo'], 'Elias', ['Eliseu', 'Samuel', 'Isaías'], '1 Reis 18:38', 'Elias orou, e Deus mostrou que só ele é o Deus verdadeiro.'],
    ['O caso da menina que acordou', ['Seu pai era chefe da sinagoga', 'Tinha doze anos', 'Jesus disse: “Talita cumi!”'], 'A filha de Jairo', ['Marta', 'Maria', 'Rode'], 'Marcos 5:41', 'Jesus pegou a menina pela mão e ela se levantou.']
  ];
  const RODADA = 5;
  const ARTE = '<rect width="320" height="200" fill="#3b3170"/><circle cx="40" cy="30" r="70" fill="#4b3f8a"/><rect x="70" y="40" width="150" height="120" rx="10" fill="#f3e6c8" stroke="#22303c" stroke-width="4"/><path d="M70 52 H140 L150 40" fill="none" stroke="#22303c" stroke-width="4"/><rect x="88" y="70" width="90" height="10" rx="5" fill="#c9b48a"/><rect x="88" y="92" width="110" height="10" rx="5" fill="#c9b48a"/><rect x="88" y="114" width="70" height="10" rx="5" fill="#c9b48a"/><circle cx="220" cy="120" r="34" fill="#bfe6ff" fill-opacity=".7" stroke="#22303c" stroke-width="8"/><path d="M245 146 L280 182" stroke="#22303c" stroke-width="14" stroke-linecap="round"/><text x="220" y="133" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="38" fill="#3b3170">?</text>';

  function iniciar(el, c) {
    const { T, esc } = c;
    const casos = c.sortear(CASOS, RODADA);
    let pontos = 0, n = 0;
    function caso() {
      if (!c.vivo()) return;
      if (n >= casos.length) {
        const max = casos.length * 3;
        c.final({ estrelas: pontos >= max * .8 ? 3 : pontos >= max * .5 ? 2 : 1, pontos, arte: ARTE,
          texto: T('Casos resolvidos: {n} pontos de {t}.', { n: pontos, t: max }),
          verso: T('Examinai as Escrituras, porque são elas que testificam de mim.'), ref: 'João 5:39', deNovo: () => iniciar(el, c) });
        return;
      }
      const [titulo, pistas, resp, outros, ref, fato] = casos[n];
      const ops = c.embaralhar([resp].concat(outros));
      let abertas = 1, fim = false;
      el.innerHTML = '<div class="painel-jogo jg-detetive">' + Painel.placar([[T('Caso'), (n + 1) + '/' + casos.length], [T('Pontos'), pontos]]) +
        '<div class="jg-arte">' + D.cena(ARTE, '') + '</div><div class="corpo"><p class="jg-sub">' + esc(T('Detetive bíblico')) + '</p><h3>' + esc(T(titulo)) + '</h3>' +
        '<ol class="dt-pistas">' + pistas.map((p, i) => '<li data-p="' + i + '"' + (i ? ' class="fechada"' : '') + '><b>' + esc(T('Pista {n}', { n: i + 1 })) + ':</b> <span>' + (i ? '???' : esc(T(p))) + '</span></li>').join('') + '</ol>' +
        '<div class="btns"><button class="btn azul" type="button" id="dt-mais">🔍 ' + esc(T('Ver mais uma pista')) + '</button></div>' +
        '<p class="jg-sub">' + esc(T('Quem é?')) + ' ' + esc(T('Com menos pistas, você ganha mais pontos.')) + '</p>' +
        '<div class="jg-ops">' + ops.map((o) => '<button class="btn clara jg-op" type="button" data-o="' + esc(o) + '"><span>' + esc(T(o)) + '</span></button>').join('') + '</div>' +
        '<div class="jg-explica" aria-live="polite"></div></div></div>';
      const mais = el.querySelector('#dt-mais');
      function abrir() {
        if (abertas >= pistas.length) return;
        const li = el.querySelector('[data-p="' + abertas + '"]');
        li.classList.remove('fechada'); li.querySelector('span').textContent = T(pistas[abertas]);
        abertas++; c.som('brilho');
        if (abertas >= pistas.length) mais.disabled = true;
      }
      mais.onclick = abrir;
      el.querySelector('.jg-ops').addEventListener('click', (e) => {
        const b = e.target.closest('[data-o]'); if (!b || b.disabled || fim) return;
        if (b.dataset.o === resp) {
          fim = true;
          const ganho = Math.max(1, 4 - abertas);
          pontos += ganho; c.som('acerto'); b.classList.add('certo');
          el.querySelectorAll('.jg-op').forEach((x) => { x.disabled = true; });
          mais.disabled = true;
          el.querySelectorAll('.dt-pistas li').forEach((li, i) => { li.classList.remove('fechada'); li.querySelector('span').textContent = T(pistas[i]); });
          const ex = el.querySelector('.jg-explica');
          ex.innerHTML = '<div class="explica"><b>' + esc(T('Caso resolvido! +{n} pontos', { n: ganho })) + '</b><p>' + esc(T(fato)) + '</p><div class="btns">' + c.biblia(ref) +
            '<button class="btn sol" type="button" id="dt-prox">' + esc(T(n < casos.length - 1 ? 'Próximo caso' : 'Ver resultado')) + '</button></div></div>';
          const p = ex.querySelector('#dt-prox'); p.onclick = () => { n++; caso(); }; p.focus({ preventScroll: true });
        } else {
          c.som('erro'); b.disabled = true; b.classList.add('errado');
          abrir();
        }
      });
    }
    caso();
  }
  return { iniciar };
})());
