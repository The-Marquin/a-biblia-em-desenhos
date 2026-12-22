/* Memória de versículos (C15): ligar os pares com versículos conhecidos (Painel.ligar).
   Rodada 1: o começo do versículo com o fim. Rodada 2: o começo com a referência. Rodada 3: o fim com a referência.
   Os versículos são curtos, em linguagem simples, e cada um leva o botão para ler na Bíblia. */
Jogos.registrar('memoria-versiculos', (() => {
  const D = window.D;
  /* [referência, começo, fim] */
  const VERSOS = [
    ['Gênesis 1:1', 'No princípio, Deus', 'criou os céus e a terra.'],
    ['Josué 1:9', 'Seja forte e corajoso!', 'O Senhor, o seu Deus, estará com você por onde você andar.'],
    ['Salmos 23:1', 'O Senhor é o meu pastor;', 'nada me faltará.'],
    ['Salmos 46:1', 'Deus é o nosso refúgio e a nossa força,', 'socorro bem presente na angústia.'],
    ['Salmos 118:24', 'Este é o dia que o Senhor fez;', 'vamos nos alegrar e exultar nele.'],
    ['Salmos 119:105', 'A tua palavra é lâmpada para os meus pés', 'e luz para o meu caminho.'],
    ['Provérbios 3:5', 'Confie no Senhor de todo o seu coração', 'e não se apoie no seu próprio entendimento.'],
    ['Isaías 40:31', 'Os que esperam no Senhor', 'renovam as suas forças.'],
    ['Mateus 6:33', 'Busquem primeiro o reino de Deus e a sua justiça,', 'e todas essas coisas serão acrescentadas a vocês.'],
    ['Mateus 11:28', 'Venham a mim, todos os que estão cansados e sobrecarregados,', 'e eu darei descanso a vocês.'],
    ['Lucas 1:37', 'Para Deus', 'nada é impossível.'],
    ['João 8:32', 'Vocês conhecerão a verdade,', 'e a verdade os libertará.'],
    ['João 14:6', 'Eu sou o caminho, a verdade e a vida.', 'Ninguém vem ao Pai a não ser por mim.'],
    ['João 15:12', 'O meu mandamento é este:', 'que vocês se amem uns aos outros, assim como eu os amei.'],
    ['Romanos 8:28', 'Todas as coisas cooperam para o bem', 'daqueles que amam a Deus.'],
    ['Efésios 6:1', 'Filhos, obedeçam a seus pais no Senhor,', 'pois isso é justo.'],
    ['Filipenses 4:13', 'Tudo posso', 'naquele que me fortalece.'],
    ['1 Tessalonicenses 5:17', 'Orem', 'sem cessar.'],
    ['Hebreus 11:1', 'A fé é a certeza daquilo que esperamos', 'e a prova das coisas que não vemos.'],
    ['1 João 4:8', 'Quem não ama não conhece a Deus,', 'porque Deus é amor.']
  ];
  const RODADAS = [
    ['Complete o versículo', 'Toque no começo de um versículo e depois no fim dele.'],
    ['Onde está escrito?', 'Toque no começo de um versículo e depois na referência dele.'],
    ['Do fim para o endereço', 'Agora é mais difícil: toque no fim de um versículo e depois na referência.']
  ];
  /* rolo aberto com linhas, para a arte das telas */
  const ROLO = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-70" y="-40" width="140" height="80" rx="6" fill="#fffaf0" stroke="#22303c" stroke-width="3"/>' +
    [-22, -8, 6, 20].map((ly) => '<path d="M-52 ' + ly + ' H52" stroke="#c9b27a" stroke-width="3" stroke-linecap="round"/>').join('') +
    '<rect x="-84" y="-46" width="16" height="92" rx="8" fill="#c9a46a" stroke="#22303c" stroke-width="3"/><rect x="68" y="-46" width="16" height="92" rx="8" fill="#c9a46a" stroke="#22303c" stroke-width="3"/></g>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    const tam = [3, 4, 5][nv];
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.chao(150, '#c9b27a') + ROLO(180, 92, 1) + '<g transform="translate(62 194)">' + D.P(0, 0, { c: '#7a9a5a', h: 1, a: 'aponta', s: .7 }) + '</g>',
        titulo: T('Memória de versículos'), fala: T('Guardar a Palavra de Deus no coração é como levar uma lâmpada no bolso: ela ajuda nas horas difíceis. Vamos ver quantos versículos você já conhece!'), ref: 'Salmos 119:11' });
      /* versículos diferentes em cada rodada */
      const usados = c.sortear(VERSOS, tam * RODADAS.length);
      for (let r = 0; r < RODADAS.length; r++) {
        if (!c.vivo()) return;
        const lote = usados.slice(r * tam, r * tam + tam);
        const pares = lote.map((v) => {
          const comeco = T(v[1]), fim = T(v[2]), ref = c.ref(v[0]);
          const esq = r === 2 ? fim : comeco, dir = r === 0 ? fim : ref;
          return [esq, dir, '“' + comeco + ' ' + fim + '”', v[0], ref];
        });
        erros += await Painel.ligar(el, {
          topo: Painel.placar([[T('Rodada'), (r + 1) + '/' + RODADAS.length]]),
          titulo: T(RODADAS[r][0]), texto: T(RODADAS[r][1]), pares,
          seguir: r < RODADAS.length - 1 ? T('Próxima rodada') : T('Ver resultado')
        });
      }
      if (!c.vivo()) return;
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 5 ? 2 : 1,
        arte: D.ceu('sunset') + D.chao(150, '#c9b27a') + ROLO(160, 96, 1.05) + D.estrela(70, 50, 10, '#ffc83a') + D.estrela(256, 40, 8, '#ffc83a'),
        titulo: T('Palavra no coração'), texto: T('Repita os versículos em voz alta durante a semana, escreva num papel ou ensine para alguém. Assim eles ficam guardados de verdade.'),
        verso: T('Guardei a tua palavra no meu coração, para não pecar contra ti.'), ref: 'Salmos 119:11', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar };
})());
