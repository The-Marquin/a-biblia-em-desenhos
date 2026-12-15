/* Armadura de Deus (Efésios 6:10-18): vista o soldado com cada peça e aprenda o que ela significa.
   Usa o motor construir (js/nucleo/construir.js) e Painel.escolha. */
Jogos.registrar('armadura', (() => {
  const K = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"';
  /* o soldado, como um legionário romano do tempo de Paulo (sem armadura: só a túnica vermelha) */
  const SOLDADO = '<rect x="146" y="146" width="11" height="38" rx="4" fill="#d9a47c" ' + K + '/><rect x="163" y="146" width="11" height="38" rx="4" fill="#d9a47c" ' + K + '/>' +
    '<path d="M136 80 Q160 72 184 80 L191 150 Q160 157 129 150 Z" fill="#a8322a" ' + K + '/><path d="M146 120 L143 150 M160 122 V154 M174 120 L177 150" stroke="#7d221c" stroke-width="1.6" opacity=".7"/>' +
    '<path d="M136 84 Q118 104 122 132" fill="none" stroke="#22303c" stroke-width="13" stroke-linecap="round"/><path d="M136 84 Q118 104 122 132" fill="none" stroke="#d9a47c" stroke-width="9" stroke-linecap="round"/>' +
    '<path d="M184 84 Q202 104 198 130" fill="none" stroke="#22303c" stroke-width="13" stroke-linecap="round"/><path d="M184 84 Q202 104 198 130" fill="none" stroke="#d9a47c" stroke-width="9" stroke-linecap="round"/>' +
    '<rect x="154" y="68" width="12" height="10" fill="#d9a47c"/><circle cx="142" cy="58" r="4" fill="#d9a47c" ' + K + ' stroke-width="2"/><circle cx="178" cy="58" r="4" fill="#d9a47c" ' + K + ' stroke-width="2"/>' +
    '<circle cx="160" cy="56" r="18" fill="#d9a47c" ' + K + '/><path d="M142 53 Q141 37 160 37 Q179 37 178 53 Q172 45 160 45 Q148 45 142 53Z" fill="#3e2a1c"/>' +
    '<path d="M150 52 h6 M164 52 h6" stroke="#3e2a1c" stroke-width="2" stroke-linecap="round"/><circle cx="153" cy="57" r="2" fill="#22303c"/><circle cx="167" cy="57" r="2" fill="#22303c"/><path d="M160 58 v4" stroke="#a87a58" stroke-width="1.5"/><path d="M155 65 Q160 68 165 65" fill="none" stroke="#22303c" stroke-width="2" stroke-linecap="round"/>';
  const CENA = '<rect width="320" height="200" fill="#efe6d4"/><path d="M0 150 V60 H40 V40 H90 V60 H320 V150Z" fill="#e2d4b8"/>' +
    [...Array(8)].map((_, i) => '<path d="M' + (i * 44) + ' 60 V150 M' + (i * 44 + 22) + ' 82 V150" stroke="#cdbb98" stroke-width="1.5"/>').join('') +
    '<path d="M0 82 H320 M0 104 H320 M0 126 H320" stroke="#cdbb98" stroke-width="1.5"/><rect y="150" width="320" height="50" fill="#bfa77c"/><path d="M0 150 H320" stroke="#22303c" stroke-width="2"/>' + SOLDADO;
  const tachas = (xs, y) => xs.map((x) => '<circle cx="' + x + '" cy="' + y + '" r="1.4" fill="#e3cf8a"/>').join('');
  /* peças: nome, onde encaixa, desenho, o que significa, trecho do versículo */
  const PECAS = [
    { id: 'cinto', nome: 'Cinto da verdade', x: 160, y: 118, r: 18,
      svg: [148, 154, 160, 166, 172].map((x) => '<rect x="' + (x - 1.8) + '" y="120" width="3.6" height="27" rx="1" fill="#6b4423" stroke="#22303c" stroke-width="1"/>' + tachas([x], 126) + tachas([x], 133) + tachas([x], 140) + '<rect x="' + (x - 2.2) + '" y="145" width="4.4" height="4" rx="1" fill="#d6be7a" stroke="#22303c" stroke-width=".8"/>').join('') +
        '<rect x="131" y="111" width="58" height="10" rx="3" fill="#6b4423" ' + K + '/>' + [137, 146, 174, 183].map((x) => '<rect x="' + (x - 3) + '" y="112.5" width="6" height="7" fill="#cdb46e" stroke="#22303c" stroke-width=".8"/>').join('') +
        '<rect x="153" y="109.5" width="14" height="13" rx="2" fill="#d9c27c" ' + K + '/><circle cx="160" cy="116" r="2.5" fill="#a8873e"/>',
      sig: 'Falar sempre a verdade e viver de acordo com ela.', trecho: 'Cingidos com a verdade', ref: 'Efésios 6:14' },
    { id: 'couraca', nome: 'Couraça da justiça', x: 160, y: 94, r: 20,
      svg: '<path d="M134 78 Q160 70 186 78 L188 112 Q160 117 132 112Z" fill="#b4bec8" ' + K + '/>' +
        [86, 93, 100, 107].map((y) => '<path d="M133.5 ' + y + ' Q160 ' + (y + 4) + ' 186.5 ' + y + '" fill="none" stroke="#6f7c88" stroke-width="1.6"/>').join('') +
        '<path d="M160 74 V116" stroke="#6f7c88" stroke-width="1.6"/><path d="M146 80 Q160 76 174 80" fill="none" stroke="#e6ebf0" stroke-width="2" opacity=".8"/>' +
        '<path d="M137 76 Q120 78 118 94 Q127 91 139 91Z" fill="#c3ccd5" ' + K + ' stroke-width="2"/><path d="M121 88 Q128 84 137 84" fill="none" stroke="#6f7c88" stroke-width="1.3"/>' +
        '<path d="M183 76 Q200 78 202 94 Q193 91 181 91Z" fill="#c3ccd5" ' + K + ' stroke-width="2"/><path d="M199 88 Q192 84 183 84" fill="none" stroke="#6f7c88" stroke-width="1.3"/>' +
        tachas([152, 168], 84) + tachas([152, 168], 98),
      sig: 'Fazer o que é certo diante de Deus e das pessoas.', trecho: 'Vestidos da couraça da justiça', ref: 'Efésios 6:14' },
    { id: 'calcados', nome: 'Calçados do evangelho da paz', x: 160, y: 182, r: 18,
      svg: [[146, 157, -1], [163, 174, 1]].map(([a, b, d]) => '<path d="M' + a + ' 168 L' + b + ' 174 M' + b + ' 168 L' + a + ' 174 M' + a + ' 174 L' + b + ' 180 M' + b + ' 174 L' + a + ' 180 M' + a + ' 166 H' + b + '" stroke="#6b4423" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M' + (d < 0 ? a - 5 : a) + ' 182 Q' + (d < 0 ? a - 5 : a) + ' 178 ' + (d < 0 ? a : a + 2) + ' 178 H' + (d < 0 ? b - 2 : b) + ' Q' + (d < 0 ? b : b + 5) + ' 178 ' + (d < 0 ? b : b + 5) + ' 182 V187 H' + (d < 0 ? a - 5 : a) + 'Z" fill="#7a4a26" ' + K + ' stroke-width="2"/>' +
        '<path d="M' + (d < 0 ? a - 3 : a + 2) + ' 186.5 h' + (b - a + 1) + '" stroke="#9aa4ad" stroke-width="1.4" stroke-dasharray="1.2 2"/>').join(''),
      sig: 'Estar pronto para contar a boa notícia de Jesus.', trecho: 'Calçados os pés com a preparação do evangelho da paz', ref: 'Efésios 6:15' },
    { id: 'escudo', nome: 'Escudo da fé', x: 104, y: 118, r: 26,
      svg: '<path d="M78 78 Q104 73 130 78 V158 Q104 163 78 158Z" fill="#9e2a22" ' + K + '/><path d="M78 78 Q82 118 78 158 L86 158 Q89 118 86 78Z" fill="#000" opacity=".18"/>' +
        '<path d="M83 82 Q104 78 125 82 V154 Q104 158 83 154Z" fill="none" stroke="#d9b13b" stroke-width="2.5"/>' +
        '<path d="M104 86 L99 100 L106 100 L101 110 M104 150 L109 136 L102 136 L107 126" fill="none" stroke="#d9b13b" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<path d="M86 118 Q92 108 96 116 M122 118 Q116 108 112 116 M86 118 Q92 128 96 120 M122 118 Q116 128 112 120" fill="none" stroke="#d9b13b" stroke-width="2.2"/>' +
        '<circle cx="104" cy="118" r="9" fill="#d0b060" ' + K + '/><circle cx="102" cy="115.5" r="3" fill="#fff" opacity=".5"/>',
      sig: 'Confiar em Deus quando vêm o medo, a dúvida e a tentação.', trecho: 'Tomando o escudo da fé', ref: 'Efésios 6:16' },
    { id: 'capacete', nome: 'Capacete da salvação', x: 160, y: 42, r: 18,
      svg: '<path d="M147 32 Q160 10 173 32 Q160 27 147 32Z" fill="#b3241c" ' + K + ' stroke-width="2"/>' + [150, 154, 158, 162, 166, 170].map((x) => '<path d="M' + x + ' ' + (31 - (x > 160 ? 170 - x : x - 150) * .7).toFixed(1) + ' v5" stroke="#7d1812" stroke-width="1"/>').join('') +
        '<path d="M140 55 Q139 33 160 32 Q181 33 180 55Z" fill="#c7ced6" ' + K + '/><path d="M146 40 Q160 34 172 40" fill="none" stroke="#eef2f5" stroke-width="2.5" opacity=".9"/>' +
        '<path d="M138 51 H182" stroke="#8a96a3" stroke-width="3.5" stroke-linecap="round"/><path d="M137 54 L130 58 L140 58Z M183 54 L190 58 L180 58Z" fill="#b4bec8" ' + K + ' stroke-width="1.8"/>' +
        '<path d="M141 53 L142 68 Q146 70 149 66 L148 53Z M179 53 L178 68 Q174 70 171 66 L172 53Z" fill="#c7ced6" ' + K + ' stroke-width="2"/>' + tachas([145, 175], 58) + tachas([160], 33),
      sig: 'Lembrar que Jesus nos salvou e que pertencemos a ele.', trecho: 'Tomai também o capacete da salvação', ref: 'Efésios 6:17' },
    { id: 'espada', nome: 'Espada do Espírito', x: 212, y: 106, r: 22,
      svg: '<path d="M200.2 119.4 L216.6 90.6 L221 85 L219.6 92.2 L205.8 122.6Z" fill="#d5dbe1" ' + K + ' stroke-width="2"/><path d="M203 121 L218.6 91" stroke="#8a96a3" stroke-width="1.2"/>' +
        '<path d="M196.5 119 L208 126" stroke="#8a5a32" stroke-width="5" stroke-linecap="round"/><path d="M201.5 124.5 L196 134" stroke="#5e3b1d" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M200.5 127 l-2 -1 M199 129.5 l-2 -1 M197.6 132 l-2 -1" stroke="#3a2412" stroke-width="1"/><circle cx="195" cy="136" r="3.6" fill="#c9a24a" ' + K + ' stroke-width="1.5"/>',
      sig: 'A Palavra de Deus, a Bíblia, que nos ensina e nos protege.', trecho: 'E a espada do Espírito, que é a palavra de Deus', ref: 'Efésios 6:17' }
  ];
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    const TUDO = CENA + PECAS.map((p) => p.svg).join('');
    (async () => {
      await Painel.conversa(el, { arte: CENA, titulo: T('Armadura de Deus'), quem: T('Paulo'), fala: T('Vistam toda a armadura de Deus, para poderem ficar firmes.'), ref: 'Efésios 6:11', botao: T('Vestir a armadura') });
      if (!c.vivo()) return;
      el.innerHTML = '';
      const caixa = document.createElement('div'); el.appendChild(caixa);
      const erros = await new Promise((ok) => {
        atual = Construir.criar(caixa, {
          titulo: T('Armadura de Deus'), cena: CENA,
          pecas: PECAS.map((p) => Object.assign({}, p, { nome: T(p.nome) })),
          emOrdem: nv === 2, pedido: (i) => T('Qual peça? “{t}” ({r})', { t: T(PECAS[i].trecho), r: c.ref(PECAS[i].ref) }),
          dica: nv === 2 ? T('Leia o trecho de Efésios 6 e ponha a peça certa, na ordem.') : '',
          aoEncaixar: (p) => T(p.nome) + ': ' + T(PECAS.find((x) => x.id === p.id).sig),
          aoFim: (e) => ok(e.erros)
        });
      });
      if (!c.vivo()) return;
      let errosQ = 0;
      if (nv > 0) {
        for (const p of c.sortear(PECAS, 3)) {
          const outras = c.sortear(PECAS.filter((x) => x !== p), 2);
          errosQ += await Painel.escolha(el, { arte: TUDO, sub: T('Para lembrar'), pergunta: T('Qual peça da armadura significa isto?'), citacao: T(p.sig),
            opcoes: [p].concat(outras).map((x) => T(x.nome)), certa: 0, ref: p.ref });
          if (!c.vivo()) return;
        }
      }
      const falhas = erros + errosQ;
      c.final({ estrelas: falhas === 0 ? 3 : falhas <= 3 ? 2 : 1, arte: TUDO, titulo: T('Pronto para ficar firme!'),
        texto: T('A armadura de Deus não é de metal: é verdade, justiça, paz, fé, salvação e a Palavra de Deus, junto com a oração.'),
        verso: T('Fortaleçam-se no Senhor e no seu forte poder.'), ref: 'Efésios 6:10', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
