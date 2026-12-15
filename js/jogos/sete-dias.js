/* Sete dias da criação (Gênesis 1–2): para cada dia, escolha o que Deus criou; os maiores
   terminam pondo os sete dias em ordem. Usa Painel.escolha e Painel.montar. */
Jogos.registrar('sete-dias', (() => {
  const D = window.D;
  const DIAS = [
    { o: 'A luz', v: 'Disse Deus: Haja luz. E houve luz.', r: 'Gênesis 1:3',
      s: () => '<rect width="320" height="200" fill="#1b2340"/><rect x="160" width="160" height="200" fill="#fff3c4"/><circle cx="160" cy="100" r="46" fill="#fff8dc" stroke="#ffc83a" stroke-width="6"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => '<path d="M' + (160 + Math.cos(i * .785) * 58) + ' ' + (100 + Math.sin(i * .785) * 58) + ' L' + (160 + Math.cos(i * .785) * 84) + ' ' + (100 + Math.sin(i * .785) * 84) + '" stroke="#ffc83a" stroke-width="7" stroke-linecap="round"/>').join('') },
    { o: 'O céu, separando as águas', v: 'E chamou Deus ao firmamento Céus.', r: 'Gênesis 1:8',
      s: () => D.ceu('day') + D.nuvem(80, 50, 1.1) + D.nuvem(230, 70, .9) + D.mar(120) },
    { o: 'A terra, os mares e as plantas', v: 'Produza a terra erva verde e árvores que dão fruto.', r: 'Gênesis 1:11',
      s: () => D.ceu('day') + D.morros(110, '#a9d692', '#86bb6c') + D.mar(160) + D.arvore(90, 150, 1, true) + D.arvore(230, 145, .9) + D.arbusto(160, 150, 1) },
    { o: 'O sol, a lua e as estrelas', v: 'Fez Deus os dois grandes luminares; fez também as estrelas.', r: 'Gênesis 1:16',
      s: () => '<rect width="160" height="200" fill="#7cc6f2"/><rect x="160" width="160" height="200" fill="#1b2a4a"/>' + D.sol(80, 100, 34) + '<g transform="translate(150 0)">' + D.estrelas(14, 5, 200) + '</g>' + D.lua(250, 90) },
    { o: 'Os peixes e as aves', v: 'Criou Deus os grandes animais do mar e todas as aves.', r: 'Gênesis 1:21',
      s: () => D.ceu('day') + D.mar(110) + D.pomba(90, 50, 1) + D.pomba(220, 70, .8, true) + D.peixe(100, 150, 1.4, '#f08a3a') + D.peixe(230, 170, 1.2, '#ffc83a', true) + D.peixe(170, 130, 1, '#e8503a') },
    { o: 'Os animais e o ser humano', v: 'Criou Deus o ser humano à sua imagem; homem e mulher os criou.', r: 'Gênesis 1:27',
      s: () => D.ceu('day') + D.chao(130, '#8cc56b') + D.leao(70, 170, .9) + D.ovelha(130, 185, 1) + D.P(210, 192, { c: '#c9a46a' }) + D.P(248, 192, { c: '#e39ab8', h: 2 }) },
    { o: 'Deus descansou', v: 'No sétimo dia, Deus descansou de toda a obra que tinha feito.', r: 'Gênesis 2:2',
      s: () => D.ceu('sunset') + D.sol(160, 120, 30) + D.morros(130, '#c98a6a', '#a86a4e') + D.arvore(60, 180, 1) + D.palmeira(270, 186, 1) + '<text x="160" y="60" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="46" fill="#fff" stroke="#22303c" stroke-width="3" paint-order="stroke">7</text>' }
  ];
  let vivo = false;

  function iniciar(el, c) {
    vivo = true;
    const { T, esc } = c;
    const nOps = [2, 3, 4][c.nivel()];
    const artes = DIAS.map((d) => d.s());
    let erros = 0;
    const faixa = (feitos) => '<ol class="jg-faixa" aria-label="' + esc(T('Os sete dias')) + '">' + DIAS.map((d, i) => '<li class="' + (i < feitos ? 'ok' : '') + '">' + (i < feitos ? '<svg viewBox="0 0 320 200" aria-hidden="true">' + artes[i] + '</svg>' : '') + '<b>' + (i + 1) + '</b></li>').join('') + '</ol>';

    (async () => {
      await Painel.conversa(el, { arte: artes[0], titulo: T('Sete dias da criação'), fala: T('No princípio, Deus criou os céus e a terra. Vamos lembrar o que ele fez em cada dia?'), ref: 'Gênesis 1:1', botao: T('Começar') });
      for (let i = 0; i < DIAS.length; i++) {
        if (!c.vivo()) return;
        const outros = c.sortear(DIAS.map((d, k) => k).filter((k) => k !== i), nOps - 1);
        const ops = [i].concat(outros);
        erros += await Painel.escolha(el, {
          topo: faixa(i), sub: T('Dia {n} de 7', { n: i + 1 }), pergunta: T('Dia {n}: o que Deus fez?', { n: i + 1 }),
          opcoes: ops.map((k) => ({ t: T(DIAS[k].o), svg: artes[k] })), certa: 0,
          explica: T(DIAS[i].v), ref: DIAS[i].r, seguir: i < 6 ? T('Próximo dia') : T('Continuar')
        });
      }
      if (!c.vivo()) return;
      if (c.nivel() > 0) {
        erros += await Painel.montar(el, { sub: T('Desafio final'), titulo: T('Ponha os dias da criação em ordem'), texto: T('Toque no que Deus fez, do primeiro ao sétimo dia.'), partes: DIAS.map((d) => T(d.o)) });
      }
      if (!c.vivo()) return;
      c.final({ estrelas: erros === 0 ? 3 : erros <= 3 ? 2 : 1, arte: D.ceu('day') + D.arcoiris(160, 200, 150) + D.morros(150, '#a9d692', '#86bb6c'),
        texto: T('Tudo o que existe foi feito por Deus, com cuidado e amor.'), verso: T('E viu Deus tudo quanto tinha feito, e eis que era muito bom.'), ref: 'Gênesis 1:31',
        deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { vivo = false; } };
})());
