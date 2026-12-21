/* Construa o templo de Salomão (G02): o templo visto de frente, no monte Moriá, montado por etapas
   (alicerce, paredes, telhado de cedro, pórtico, as colunas Jaquim e Boaz, o altar e o mar de bronze).
   Depois a dedicação (a arca entra e a nuvem enche o templo) e perguntas sobre a obra. Base: 1 Reis 5–8 e 2 Crônicas 3–7. */
Jogos.registrar('templo', (() => {
  const K = 'stroke="#22303c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  const k1 = 'stroke="#22303c" stroke-width="1.2" stroke-linejoin="round"';
  const OURO = '#e3b23c', BRONZE = '#b87333', PEDRA = '#f1e6cc', CEDRO = '#8a5a33';
  const blocos = (x, y, w, h, lh) => { let s = ''; for (let yy = y + lh, i = 0; yy < y + h - 1; yy += lh, i++) { s += '<path d="M' + x + ' ' + yy + ' H' + (x + w) + '" stroke="#cdbf9e" stroke-width="1"/>'; for (let xx = x + (i % 2 ? 10 : 20); xx < x + w; xx += 20) s += '<path d="M' + xx + ' ' + (yy - lh) + ' V' + yy + '" stroke="#cdbf9e" stroke-width="1"/>'; } return s; };

  const MONTE = D.ceu('day') + D.sol(40, 34, 13) + D.nuvem(230, 28, .8) + D.morros(150, '#c9d6a0', '#a8c27e') +
    '<path d="M0 176 Q160 160 320 176 V200 H0Z" fill="#d9c08a" ' + K + '/><path d="M0 186 H320" stroke="#c9ae74" stroke-width="2"/>';
  const ALICERCE = '<rect x="58" y="160" width="204" height="14" fill="#d8c8a2" ' + K + '/>' + [78, 106, 134, 162, 190, 218, 246].map((x) => '<path d="M' + x + ' 160 V174" stroke="#a89670" stroke-width="1.4"/>').join('');
  const PAREDES = '<rect x="64" y="104" width="192" height="56" fill="' + PEDRA + '" ' + K + '/>' + blocos(64, 104, 192, 56, 9) + '<path d="M64 122 H256 M64 141 H256" stroke="#b9a882" stroke-width="1.6"/>' +
    '<rect x="84" y="72" width="152" height="34" fill="' + PEDRA + '" ' + K + '/>' + blocos(84, 72, 152, 34, 9) +
    [100, 122, 198, 220].map((x) => '<rect x="' + (x - 3) + '" y="78" width="6" height="12" fill="#3b3150" ' + k1 + '/><path d="M' + x + ' 78 V90 M' + (x - 3) + ' 84 H' + (x + 3) + '" stroke="#c9a24a" stroke-width=".8"/>').join('');
  const TELHADO = '<rect x="80" y="64" width="160" height="9" fill="' + CEDRO + '" ' + K + '/>' + [88, 104, 120, 136, 152, 168, 184, 200, 216, 232].map((x) => '<rect x="' + (x - 3) + '" y="66" width="6" height="5" fill="#b07a4a" stroke="#5e3a20" stroke-width=".8"/>').join('') +
    '<rect x="60" y="100" width="200" height="6" fill="' + CEDRO + '" ' + K + '/>';
  const PORTICO = '<rect x="128" y="44" width="64" height="116" fill="#f6eed8" ' + K + '/>' + blocos(128, 44, 64, 116, 10) + '<rect x="124" y="38" width="72" height="8" fill="' + CEDRO + '" ' + K + '/>' +
    '<path d="M144 160 V112 Q160 98 176 112 V160Z" fill="#3b3150" ' + K + '/><path d="M146 160 V114 Q152 106 159 104 V160Z M174 160 V114 Q168 106 161 104 V160Z" fill="' + OURO + '" ' + k1 + '/>' +
    '<path d="M152 132 q-3 -6 0 -10 q3 4 0 10Z M168 132 q-3 -6 0 -10 q3 4 0 10Z" fill="#f2cf5b" stroke="#8a6a1a" stroke-width=".6"/>';
  const COLUNA = (x) => '<rect x="' + (x - 6) + '" y="82" width="12" height="78" fill="' + BRONZE + '" ' + K + '/><path d="M' + (x - 2) + ' 84 V158" stroke="#d99a5a" stroke-width="2"/>' +
    '<path d="M' + (x - 11) + ' 82 Q' + (x - 12) + ' 66 ' + x + ' 64 Q' + (x + 12) + ' 66 ' + (x + 11) + ' 82Z" fill="' + BRONZE + '" ' + K + '/>' +
    '<path d="M' + (x - 9) + ' 72 Q' + x + ' 78 ' + (x + 9) + ' 72" fill="none" stroke="#22303c" stroke-width="1"/>' + [-7, -2, 3, 8].map((d) => '<circle cx="' + (x + d - .5) + '" cy="76" r="2" fill="#c0392b" stroke="#22303c" stroke-width=".6"/>').join('') +
    '<path d="M' + (x - 6) + ' 64 q6 -10 12 0" fill="#f2cf5b" ' + k1 + '/>' + '<rect x="' + (x - 8) + '" y="158" width="16" height="4" fill="' + BRONZE + '" ' + k1 + '/>';
  const COLUNAS = COLUNA(112) + COLUNA(208);
  const ALTAR = '<rect x="14" y="136" width="52" height="36" fill="' + BRONZE + '" ' + K + '/><path d="M14 148 H66 M14 160 H66 M31 136 V172 M49 136 V172" stroke="#7d4a1f" stroke-width="1.2"/>' +
    '<path d="M12 136 v-6 h6 v6 M62 136 v-6 h6 v6" fill="' + BRONZE + '" ' + k1 + '/>' + D.fogo(40, 136, .7) + '<path d="M66 172 L76 172 L76 166 L70 166 L70 160 L66 160" fill="#d8c8a2" ' + k1 + '/>';
  const BOI = (x, y, f) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -1 : 1) + ' 1)"><path d="M-8 0 V-10 Q-8 -16 0 -16 H6 Q12 -16 12 -10 V0" fill="' + BRONZE + '" ' + k1 + '/><path d="M8 -16 q2 -4 6 -4 M2 -16 q-2 -4 -6 -4" stroke="#22303c" stroke-width="1.2" fill="none"/></g>';
  const MAR = BOI(268, 174, true) + BOI(284, 174) + BOI(300, 174) + '<path d="M256 156 Q284 140 312 156" fill="' + BRONZE + '"/><path d="M254 140 H314 Q312 160 284 160 Q256 160 254 140Z" fill="' + BRONZE + '" ' + K + '/>' +
    '<ellipse cx="284" cy="140" rx="30" ry="4" fill="#7cc6f2" ' + k1 + '/><path d="M258 146 Q284 152 310 146" fill="none" stroke="#f2cf5b" stroke-width="1.4"/>';

  /* [id, nome, desenho, x, y, r, explicação, referência] */
  const PECAS = [
    ['alicerce', 'O alicerce de pedras grandes', ALICERCE, 160, 167, 18, 'Salomão mandou cortar pedras grandes e caras para o alicerce do templo.', '1 Reis 5:17'],
    ['paredes', 'As paredes de pedra', PAREDES, 222, 122, 20, 'As pedras já chegavam prontas da pedreira. Por isso, durante a obra não se ouvia martelo nem machado.', '1 Reis 6:7'],
    ['telhado', 'O telhado de vigas de cedro', TELHADO, 98, 68, 14, 'O teto foi feito de vigas e tábuas de cedro do Líbano.', '1 Reis 6:9'],
    ['portico', 'O pórtico da entrada', PORTICO, 160, 118, 20, 'Na frente do templo havia um pórtico, com portas de madeira entalhadas e cobertas de ouro.', '1 Reis 6:3, 32'],
    ['colunas', 'As colunas Jaquim e Boaz', COLUNAS, 112, 118, 14, 'Duas colunas de bronze ficavam na entrada. Seus nomes eram Jaquim ("ele firma") e Boaz ("nele há força").', '1 Reis 7:21'],
    ['altar', 'O altar de bronze', ALTAR, 40, 154, 16, 'Diante do templo ficava um grande altar de bronze para as ofertas.', '2 Crônicas 4:1'],
    ['mar', 'O mar de bronze', MAR, 284, 152, 16, 'Um enorme tanque de bronze, sobre doze bois, guardava a água para os sacerdotes se lavarem.', '2 Crônicas 4:2-6']
  ];
  /* [pergunta, [certa, erradas...], explicação, referência, nível mínimo] */
  const PERG = [
    ['Por que não se ouvia barulho de martelo durante a obra?', ['As pedras já vinham cortadas da pedreira', 'Era proibido trabalhar de dia', 'Os trabalhadores usavam só as mãos', 'A obra era feita só à noite'], 'As pedras eram preparadas na pedreira e chegavam prontas ao monte do templo.', '1 Reis 6:7', 0],
    ['De onde veio a madeira de cedro do templo?', ['Do Líbano, enviada pelo rei Hirão de Tiro', 'Do Egito', 'Do deserto do Sinai', 'Da Babilônia'], 'Hirão, rei de Tiro, mandou cortar cedros no Líbano e levá-los pelo mar em jangadas.', '1 Reis 5:8-9', 0],
    ['Quanto tempo levou a construção do templo?', ['Sete anos', 'Quarenta anos', 'Três dias', 'Um ano'], 'Salomão levou sete anos para construir o templo.', '1 Reis 6:38', 1],
    ['Quem juntou os materiais e deu a Salomão a planta do templo?', ['Davi, o pai de Salomão', 'Moisés', 'O profeta Samuel', 'Neemias'], 'Davi não pôde construir o templo, mas juntou os materiais e entregou ao filho a planta que recebeu de Deus.', '1 Crônicas 28:11-12', 1],
    ['Para que servia o mar de bronze?', ['Para os sacerdotes se lavarem', 'Para guardar peixes', 'Para o povo beber água', 'Para batizar as pessoas'], 'O mar de bronze guardava água para os sacerdotes se lavarem antes de servir.', '2 Crônicas 4:6', 2]
  ];
  const DEDICACAO = MONTE + ALICERCE + PAREDES + TELHADO + PORTICO + COLUNAS + ALTAR + MAR;

  let atual = null;
  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    const pecas = PECAS.filter((p) => nv > 0 || p[0] !== 'telhado' && p[0] !== 'mar').map((p) => ({ id: p[0], nome: T(p[1]), svg: p[2], x: p[3], y: p[4], r: p[5], txt: T(p[6]) }));
    const perg = c.sortear(PERG.filter((p) => p[4] <= nv), [2, 3, 4][nv]);
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: MONTE + ALICERCE + D.P(110, 168, { c: '#8b2a3a', b: '#ffc83a', r: 1, d: '#dcdcdc', h: 0, k: 1, a: 'aponta', s: 1.1 }) + D.P(170, 168, { c: '#3a5fb0', b: '#ffc83a', r: 1, h: 1, k: 1, a: 'segura', s: 1.05 }) +
        D.rolo(200, 150, .7) + '<rect x="236" y="146" width="40" height="22" fill="#e3b23c" ' + K + '/><rect x="244" y="138" width="26" height="10" fill="#c7ced6" ' + K + '/>',
        titulo: T('Construa o templo de Salomão'), fala: T('Davi queria construir uma casa para Deus. Deus disse que o filho dele, Salomão, construiria o templo. Davi juntou ouro, prata, bronze, madeira e pedras, e entregou a Salomão a planta.'), ref: '1 Crônicas 22:6-11', botao: T('Começar a obra') });
      if (!c.vivo()) return;
      await new Promise((pronto) => {
        el.innerHTML = '<p class="jg-sub">' + esc(T('No monte Moriá, em Jerusalém, construa o templo parte por parte.')) + ' ' + c.biblia('2 Crônicas 3:1') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Construir.criar(caixa, {
          titulo: T('O templo de Salomão'), cena: MONTE, pecas, emOrdem: true,
          pedido: (i) => T('Agora: {p}', { p: pecas[i].nome }),
          dica: T('Uma obra começa de baixo para cima: primeiro o alicerce, depois as paredes.'),
          aoEncaixar: (p) => p.txt,
          aoFim: (e) => { erros += Math.min(4, e.erros); setTimeout(pronto, 1600); }
        });
      });
      if (!c.vivo()) return;
      for (let i = 0; i < perg.length; i++) {
        const [q, ops, expl, ref] = perg[i];
        erros += await Painel.escolha(el, { topo: Painel.placar([[T('Pergunta'), (i + 1) + '/' + perg.length], [T('Erros'), erros]]), arte: MONTE + pecas.map((p) => p.svg).join(''),
          pergunta: T(q), opcoes: ops.slice(0, nv ? 4 : 3).map((o) => T(o)), certa: 0, explica: T(expl), ref, seguir: T('Continuar') });
        if (!c.vivo()) return;
      }
      await Painel.conversa(el, { arte: DEDICACAO + '<g class="tpl-nuvem"><path d="M70 92 q-10 -26 18 -28 q10 -22 36 -8 q22 -16 40 2 q26 -12 36 10 q28 -2 26 22 q14 12 -6 20 H78 q-20 -4 -8 -18Z" fill="#fff" fill-opacity=".92" stroke="#e3d9b0" stroke-width="2"/></g>' + D.raios(160, 70, '#fff3b0', .25),
        titulo: T('A dedicação do templo'), fala: T('Os sacerdotes levaram a arca da aliança para o Lugar Santíssimo. Então uma nuvem encheu o templo, porque a glória do Senhor estava ali. Salomão orou diante de todo o povo.'), ref: '1 Reis 8:6-11', botao: T('Continuar') });
      if (!c.vivo()) return;
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: DEDICACAO,
        titulo: T('Construtor do templo'), texto: T('Você construiu o templo de Salomão, com {e} erros. Hoje, quem crê em Jesus é templo do Espírito Santo: Deus mora em nós.', { e: erros }),
        verso: T('Nem os céus podem conter a Deus; quanto menos este templo que eu construí!'), ref: '1 Reis 8:27', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
