/* Construa uma cidade bíblica (G05): uma cidade de Israel no tempo dos reis, no alto de um monte.
   Monta-se a muralha, a porta, as casas de teto plano, o poço, a eira, as oliveiras e a torre de vigia da vinha;
   cada parte conta para que servia. Depois, perguntas sobre a vida na cidade. */
Jogos.registrar('cidade', (() => {
  const K = 'stroke="#22303c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  const k1 = 'stroke="#22303c" stroke-width="1.2" stroke-linejoin="round"';
  const PEDRA = '#d9c9a3', CASA = '#eadbb8';
  const ameias = (x1, x2, y) => { let s = ''; for (let x = x1; x < x2 - 4; x += 10) s += '<rect x="' + x + '" y="' + (y - 6) + '" width="6" height="7" fill="' + PEDRA + '" ' + k1 + '/>'; return s; };
  const fiadas = (x, y, w, h) => { let s = ''; for (let yy = y + 8, i = 0; yy < y + h; yy += 8, i++) { s += '<path d="M' + x + ' ' + yy + ' H' + (x + w) + '" stroke="#b5a37a" stroke-width="1"/>'; for (let xx = x + (i % 2 ? 6 : 12); xx < x + w; xx += 14) s += '<path d="M' + xx + ' ' + (yy - 8) + ' V' + yy + '" stroke="#b5a37a" stroke-width="1"/>'; } return s; };

  const MONTE = D.ceu('day') + D.sol(286, 30, 12) + D.nuvem(60, 30, .8) + D.morros(150, '#c9d6a0', '#a8c27e') +
    '<path d="M0 190 Q40 188 60 184 Q80 180 92 158 L106 136 H260 L274 158 Q290 182 320 184 V200 H0Z" fill="#c9a86a" ' + K + '/>' +
    '<path d="M0 192 Q60 186 100 190 Q200 196 320 190 V200 H0Z" fill="#b8c97a"/>';
  /* a muralha tem um vão no meio, onde entra a porta */
  const MURALHA = '<path d="M102 136 V104 H162 V136Z M198 136 V104 H264 V136Z" fill="' + PEDRA + '" ' + K + '/>' + fiadas(102, 104, 60, 32) + fiadas(198, 104, 66, 32) + ameias(102, 162, 104) + ameias(198, 264, 104);
  const PORTA = '<rect x="156" y="92" width="48" height="44" fill="' + PEDRA + '" ' + K + '/>' + fiadas(156, 92, 48, 44) + ameias(156, 204, 92) +
    '<path d="M168 136 V114 Q180 102 192 114 V136Z" fill="#3b2a20" ' + K + '/><path d="M170 136 V116 Q180 106 190 116 V136" fill="none" stroke="#8a5a33" stroke-width="2"/>' +
    '<rect x="150" y="134" width="14" height="3" fill="#8a5a33"/>' + D.P(152, 136, { c: '#8a6a4a', d: '#dcdcdc', h: 3, k: 1, s: .42 });
  const CASAS = [[110, 76, 26, 24], [140, 70, 22, 30], [208, 74, 28, 26], [238, 80, 24, 20]].map((h) => {
    const [x, y, w, a] = h;
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + a + '" fill="' + CASA + '" ' + k1 + '/><path d="M' + (x - 1) + ' ' + y + ' H' + (x + w + 1) + '" stroke="#8a6a42" stroke-width="2.4"/>' +
      '<path d="M' + x + ' ' + (y - 5) + ' H' + (x + w) + ' V' + y + ' H' + x + 'Z" fill="' + CASA + '" ' + k1 + '/>' +
      '<rect x="' + (x + w / 2 - 3) + '" y="' + (y + 8) + '" width="6" height="7" fill="#3b2a20" ' + k1 + '/>';
  }).join('') + '<path d="M130 100 l6 -8 h4 l-6 8Z" fill="#c9b48a" ' + k1 + '/>';
  const POCO = '<ellipse cx="22" cy="183" rx="13" ry="4" fill="#5a4a3a" ' + k1 + '/><path d="M9 183 V172 Q22 168 35 172 V183" fill="#b5a37a" ' + K + '/><ellipse cx="22" cy="172" rx="13" ry="3.6" fill="#3a5f80" ' + k1 + '/>' +
    D.P(44, 186, { c: '#c94f8a', m: true, k: 1, a: 'segura', s: .5 }) + '<path d="M40 166 q4 -6 8 0 v6 h-8Z" fill="#c9774a" ' + k1 + '/>';
  const EIRA = '<ellipse cx="72" cy="189" rx="20" ry="5" fill="#e6d29a" ' + k1 + '/><path d="M64 188 q8 -10 16 0Z" fill="#f2c94c" ' + k1 + '/>' +
    D.P(92, 190, { c: '#5a7a9a', h: 1, k: 2, a: 'cima', s: .46 }) + '<path d="M86 160 q2 -4 4 0 M80 166 q2 -3 4 0 M92 156 q2 -3 4 0" stroke="#e8c96a" stroke-width="1.4" fill="none"/>';
  const OLIVEIRA = (x, y) => '<path d="M' + x + ' ' + y + ' q-2 -10 2 -18" stroke="#6b4e30" stroke-width="4" fill="none"/><ellipse cx="' + (x + 2) + '" cy="' + (y - 24) + '" rx="14" ry="10" fill="#8aa07a" ' + k1 + '/>' +
    [[-6, -26], [4, -30], [8, -22], [-2, -20]].map((p) => '<circle cx="' + (x + p[0]) + '" cy="' + (y + p[1]) + '" r="1.6" fill="#3e3a4a"/>').join('');
  const OLIVEIRAS = OLIVEIRA(20, 162) + OLIVEIRA(54, 166);
  const TORRE = '<path d="M286 182 V150 Q298 142 310 150 V182Z" fill="' + PEDRA + '" ' + K + '/>' + ameias(286, 312, 150) + '<rect x="295" y="160" width="6" height="8" fill="#3b2a20"/>' +
    [272, 280, 314].map((x, i) => '<path d="M' + x + ' 186 V176" stroke="#6b4e30" stroke-width="2"/><circle cx="' + (x - 2) + '" cy="' + (175 + i % 2) + '" r="3" fill="#7a3a8a"/><circle cx="' + (x + 2) + '" cy="174" r="2.6" fill="#6a2a7a"/><path d="M' + (x - 5) + ' 172 q5 -5 10 0" fill="#5a9a3a"/>').join('');

  /* [id, nome, desenho, x, y, r, explicação, referência, pergunta, [certa, erradas]] */
  const PECAS = [
    ['muralha', 'A muralha', MURALHA, 230, 120, 18, 'A muralha protegia o povo dos inimigos. Por isso Neemias reconstruiu a muralha de Jerusalém.', 'Neemias 2:17',
      'Para que servia a muralha da cidade?', ['Proteger o povo dos inimigos', 'Guardar a água da chuva', 'Marcar o caminho do mercado', 'Segurar o teto das casas']],
    ['porta', 'A porta da cidade', PORTA, 180, 114, 16, 'Na porta da cidade, os anciãos se sentavam para julgar e resolver os negócios. Foi ali que Boaz resolveu o casamento com Rute.', 'Rute 4:1-2',
      'Onde os anciãos se sentavam para julgar e resolver negócios?', ['Na porta da cidade', 'No alto da torre', 'Dentro do poço', 'Na eira']],
    ['casas', 'As casas de teto plano', CASAS, 150, 84, 18, 'O teto das casas era plano, e o povo subia nele. A lei mandava fazer um parapeito em volta do terraço, para ninguém cair.', 'Deuteronômio 22:8',
      'O que a lei mandava construir no terraço de uma casa nova?', ['Um parapeito, para ninguém cair', 'Uma torre de vigia', 'Um forno de pão', 'Um poço de água']],
    ['poco', 'O poço', POCO, 22, 176, 13, 'No fim da tarde, as mulheres saíam da cidade para tirar água do poço. Foi num poço assim que Rebeca deu água aos camelos.', 'Gênesis 24:11',
      'Onde as mulheres buscavam água no fim da tarde?', ['No poço, fora da cidade', 'No mar de bronze', 'No rio dentro da muralha', 'No telhado das casas']],
    ['eira', 'A eira', EIRA, 74, 184, 13, 'Na eira, o trigo era batido e jogado para o alto: o vento levava a palha, e os grãos caíam no chão.', 'Rute 3:2',
      'Para que servia a eira?', ['Separar o grão de trigo da palha', 'Guardar os animais à noite', 'Fazer reuniões do povo', 'Secar as roupas']],
    ['oliveiras', 'As oliveiras', OLIVEIRAS, 38, 148, 18, 'Das azeitonas se fazia o azeite, usado na comida, nas lâmpadas e para ungir os reis.', 'Deuteronômio 8:8',
      'O que se fazia com as azeitonas?', ['Azeite para comer, para as lâmpadas e para ungir', 'Vinho para as festas', 'Pão para a viagem', 'Tinta para os rolos']],
    ['torre', 'A torre de vigia da vinha', TORRE, 298, 164, 14, 'Na vinha se construía uma torre, para vigiar a colheita contra ladrões e animais.', 'Marcos 12:1',
      'Para que servia a torre na vinha?', ['Vigiar a colheita contra ladrões e animais', 'Tocar o sino das horas', 'Guardar o trigo da eira', 'Morar o rei']]
  ];

  let atual = null;
  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    const usar = PECAS.filter((p) => nv > 0 || p[0] !== 'eira' && p[0] !== 'torre');
    const perg = c.sortear(usar, [3, 4, 5][nv]);
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: MONTE + D.P(40, 190, { c: '#c96f4a', k: 1, h: 1, a: 'aponta', s: 1 }) + D.jumento(290, 192, .8),
        titulo: T('Construa uma cidade bíblica'), fala: T('Em Israel, as cidades ficavam no alto dos montes, cercadas por muralhas. Vamos construir uma cidade do tempo dos reis e descobrir para que servia cada parte.'), ref: 'Mateus 5:14', botao: T('Começar a construir') });
      if (!c.vivo()) return;
      await new Promise((pronto) => {
        el.innerHTML = '<p class="jg-sub">' + esc(T('Coloque cada parte da cidade no seu lugar.')) + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        const pecas = usar.map((p) => ({ id: p[0], nome: T(p[1]), svg: p[2], x: p[3], y: p[4], r: p[5], txt: T(p[6]) }));
        atual = Construir.criar(caixa, {
          titulo: T('A cidade bíblica'), cena: MONTE, pecas, emOrdem: false,
          dica: T('A muralha e a porta ficam no alto do monte, com as casas dentro. O poço, a eira e os campos ficam do lado de fora.'),
          aoEncaixar: (p) => p.txt,
          aoFim: (e) => { erros += Math.min(4, e.erros); setTimeout(pronto, 1600); }
        });
      });
      if (!c.vivo()) return;
      const cidade = MONTE + usar.map((p) => p[2]).join('');
      for (let i = 0; i < perg.length; i++) {
        const p = perg[i];
        erros += await Painel.escolha(el, { topo: Painel.placar([[T('Pergunta'), (i + 1) + '/' + perg.length], [T('Erros'), erros]]), arte: cidade,
          pergunta: T(p[8]), opcoes: p[9].slice(0, nv ? 4 : 3).map((o) => T(o)), certa: 0, explica: T(p[6]), ref: p[7], seguir: T('Continuar') });
        if (!c.vivo()) return;
      }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: cidade,
        titulo: T('Cidade sobre o monte'), texto: T('Você construiu uma cidade bíblica com {n} partes, com {e} erros. Jesus disse que quem o segue é como uma cidade no alto do monte, que todos podem ver.', { n: usar.length, e: erros }),
        verso: T('Se o Senhor não construir a casa, não adianta o trabalho dos construtores.'), ref: 'Salmos 127:1', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
