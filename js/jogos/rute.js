/* A história de Rute (Rute 1–4). Aventura em etapas (absorve B13, a colheita de Rute):
   1. A fome: Elimeleque, Noemi e os filhos vão para Moabe; os homens morrem (1:1-5).
   2. "Aonde você for, eu irei... o seu Deus será o meu Deus" (1:16). Chegam a Belém no começo da colheita da cevada (1:22).
   3. A colheita (motor arcade): Rute recolhe as espigas que ficam para trás dos ceifeiros, no campo de Boaz; Boaz manda
      deixar cair espigas de propósito (2:2-3, 15-16). No fim do dia, quase um efa de cevada (2:17).
   4. Boaz abençoa Rute: ela veio buscar refúgio debaixo das asas do Senhor (2:12).
   5. Na porta da cidade, diante de dez anciãos, o outro parente tira a sandália para confirmar o acordo (4:2, 7-8).
   6. Boaz e Rute têm Obede, avô do rei Davi; Rute está na família de Jesus (4:13-17; Mateus 1:5).
   Época: ceifeiros com foices curtas, feixes amarrados, a eira e a porta da cidade onde os anciãos se sentavam. */
Jogos.registrar('rute', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const RUTE = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#c9774a', b: '#7a3a24', m: 1, v: '#e9d8b4', k: 2, h: 1, a: a || 'baixo', s: s || .6, f }), R.barra('#7a3a24', '#f2cf5b') + (mais || ''));
  const NOEMI = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#6c6a8a', m: 1, v: '#d9d4cc', k: 1, h: 3, a: a || 'baixo', s: s || .6, f }), R.barra('#45435f', '#d9d4cc') + (mais || ''));
  const BOAZ = (s, a, f) => R.veste(D.P(0, 0, { c: '#5a7a4a', b: '#c9a46a', k: 1, h: 1, d: true, u: '#efe3c8', a: a || 'baixo', s: s || .65, f }), R.LISTRAS + R.barra('#33502a', '#f2cf5b') + R.xale('#e8dcc0', '#33502a'));
  const ANCIAO = (i, a, f) => R.veste(D.P(0, 0, { c: ['#9a8a70', '#8a7a8a', '#7a8a7a', '#a88a6a', '#7f8a9a'][i % 5], b: '#5e4a3c', k: 1 + i % 2, h: 3, d: true, u: ['#efe6d2', '#d9cbb0', '#e6dcc8'][i % 3], a: a || 'baixo', f }), R.LISTRAS + R.barra('#5e4a3c', '#efe6d2'));
  /* ceifeiro curvado com a foice curta */
  const CEIFEIRO = (x, y, s, f) => R.ceifeiro(x, y, s, f, ['#b08a5c', '#8f9a6a', '#a87a5a'][x % 3]);
  const ESPIGA = '<g transform="rotate(14)"><path d="M0 14 Q-1 4 0 -4" stroke="#a97f2c" stroke-width="2.2" fill="none"/>' + [-13, -9, -5, -1].map((y) => '<ellipse cx="-3.2" cy="' + y + '" rx="2.8" ry="3.8" transform="rotate(-22 -3.2 ' + y + ')" fill="#eccb66" stroke="#22303c" stroke-width="1"/><ellipse cx="3.2" cy="' + y + '" rx="2.8" ry="3.8" transform="rotate(22 3.2 ' + y + ')" fill="#e2b94c" stroke="#22303c" stroke-width="1"/>').join('') +
    '<path d="M-3 -16 L-7 -28 M0 -16 V-30 M3 -16 L7 -28 M-5 -11 L-11 -22 M5 -11 L11 -22" stroke="#c9a24a" stroke-width="1.2"/></g>';
  const FEIXE = R.FEIXE;
  const CARDO = '<g><path d="M0 12 V0" stroke="#5a7a4a" stroke-width="2.5"/><path d="M0 4 l-7 -3 M0 6 l7 -3" stroke="#5a7a4a" stroke-width="2"/><circle cx="0" cy="-4" r="6" fill="#8b5aa8" stroke="#22303c" stroke-width="1.5"/>' +
    [0, 60, 120, 180, 240, 300].map((a) => '<path d="M0 -4 l0 -9" stroke="#5a7a4a" stroke-width="1.5" transform="rotate(' + a + ' 0 -4)"/>').join('') + '</g>';
  /* a parte ainda em pé atrás e, na frente, o chão já colhido com os tocos */
  const CAMPO = (y) => '<rect y="' + (y - 4) + '" width="320" height="' + (204 - y) + '" fill="#d8b65e"/>' + R.cevada(y + 2, 22, '#e2bc55') + R.cevada(y + 14, 26) + '<rect y="' + (y + 13) + '" width="320" height="' + (187 - y) + '" fill="#dcc486"/>' +
    [...Array(30)].map((_, i) => { const yy = y + 20 + (i * 29) % Math.max(8, 176 - y); return '<path d="M' + ((i * 47) % 318) + ' ' + yy + ' l-1 -5 m4 5 v-6 m4 6 l1 -5" stroke="#b8923c" stroke-width="1.5"/>'; }).join('');
  const BELEM = (y) => D.morros(y - 14, '#c9b98a', '#a9c27c') + '<path d="M168 ' + (y + 4) + ' Q236 ' + (y - 26) + ' 330 ' + (y + 4) + 'Z" fill="#c4b07a" ' + K + '/>' + E.vila(190, y - 6, .82) + D.palmeira(182, y + 4, .5) + D.palmeira(308, y + 4, .5);
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    const ESTRADA = D.ceu('sunset') + E.montanhas(124, '#b98a76') + D.chao(140, '#c9b27a') + '<path d="M-10 200 Q120 156 330 150 V170 Q180 172 120 204Z" fill="#dcc48c"/>' + D.arbusto(290, 146, .8, '#8a9a5a') + D.arbusto(30, 152, .9, '#8a9a5a') + D.pedra(18, 186, 9, '#a89a7c') + D.pedra(302, 190, 7, '#b8ab8e');
    const TROUXA = '<path d="M-14 -18 Q-20 -30 -9 -31 Q3 -31 0 -18 Q-7 -13 -14 -18Z" fill="#b5803f" stroke="#22303c" stroke-width="1.6"/><path d="M-11 -31 q4 -5 7 0" stroke="#22303c" stroke-width="1.5" fill="none"/>';
    (async () => {
      await Painel.conversa(el, { arte: ESTRADA + g(98, 195, 1, NOEMI(1.6, 'baixo', false, TROUXA)) + g(156, 195, 1, RUTE(1.6)) + g(216, 194, 1, R.veste(D.P(0, 0, { c: '#7f6bb0', b: '#4f3f86', m: 1, v: '#e9d8b4', k: 2, h: 1, s: 1.5, f: true }), R.barra('#4f3f86', '#e9d8b4'))),
        titulo: T('A história de Rute'), fala: T('Houve fome em Belém, e Noemi foi com o marido e os dois filhos para Moabe. Lá os filhos se casaram com Rute e Orfa. Depois o marido e os dois filhos de Noemi morreram, e ela resolveu voltar para Belém.'), ref: 'Rute 1:1-6', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: ESTRADA + g(126, 195, 1, NOEMI(1.65, 'baixo', false, TROUXA)) + g(178, 195, 1, RUTE(1.65, 'segura', true)),
        sub: T('Rute não deixou Noemi'), titulo: T('Monte o que Rute disse a Noemi'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Aonde você for, eu irei.'), T('O seu povo será o meu povo,'), T('e o seu Deus será o meu Deus.')] : [T('Aonde você for, eu irei;'), T('onde você ficar, eu ficarei.'), T('O seu povo será o meu povo,'), T('e o seu Deus será o meu Deus.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.sol(40, 32, 13) + BELEM(112) + CAMPO(126) + CEIFEIRO(38, 160, .95) + CEIFEIRO(112, 164, 1, true) + g(140, 170, .9, FEIXE) + g(206, 196, 1, NOEMI(1.45)) + g(256, 196, 1, RUTE(1.45, 'aponta', true)),
        titulo: T('Em Belém'), quem: T('Rute'), fala: T('Deixe-me ir ao campo recolher as espigas que os ceifeiros deixarem para trás.'), ref: 'Rute 1:22; 2:2', botao: T('Ir para o campo') });
      if (!c.vivo()) return;
      await colheita();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.morros(100, '#c9b98a', '#a9c27c') + CAMPO(120) + CEIFEIRO(288, 158, .95, true) + CEIFEIRO(30, 156, .9) + g(248, 172, 1, FEIXE) + g(110, 196, 1, BOAZ(1.65, 'aponta')) + E.ajoelhado(196, 195, 1.5, '#c9774a', RUTE(1, 'ora'), true),
        titulo: T('Boaz'), quem: T('Boaz'), fala: T('Contaram-me tudo o que você fez pela sua sogra. Que o Senhor, o Deus de Israel, debaixo de cujas asas você veio buscar refúgio, recompense você por isso!'), ref: 'Rute 2:11-12', botao: T('Continuar') });
      if (!c.vivo()) return;
      const opsE = [T('Quase um efa de cevada: muita coisa para uma pessoa só'), T('Só um punhado de grãos'), T('Nada, porque ninguém deixou recolher')];
      erros += await Painel.escolha(el, { arte: D.ceu('sunset') + D.morros(112, '#b8a678', '#a8925e') + D.chao(144, '#cdb27c') + '<ellipse cx="196" cy="184" rx="70" ry="14" fill="#e0c890" ' + K + '/><path d="M160 184 Q176 160 196 156 Q218 160 234 184 Q196 192 160 184Z" fill="#e9c45c" ' + K + '/><path d="M176 178 h2 M188 170 h2 M200 164 h2 M206 176 h2 M218 180 h2 M192 182 h2" stroke="#a97f2c" stroke-width="2"/>' + g(276, 172, 1.4, FEIXE) + g(302, 184, 1.4, FEIXE) + E.saco(254, 194, 1.2, true) + g(104, 196, 1, RUTE(1.7, 'aponta', false, '<path d="M20 -46 L40 -30" stroke="#22303c" stroke-width="4.600" stroke-linecap="round"/><path d="M20 -46 L40 -30" stroke="#8a5a32" stroke-width="2.600" stroke-linecap="round"/>')),
        sub: T('No fim do dia'), pergunta: T('Rute debulhou o que tinha recolhido. Quanto ela levou para Noemi?'),
        opcoes: nv === 0 ? opsE.slice(0, 2) : opsE, certa: 0, ref: 'Rute 2:17-18', explica: T('Boaz tinha mandado os ceifeiros deixarem cair espigas de propósito para ela. Noemi viu a bondade de Deus: Boaz era um parente próximo da família.') });
      if (!c.vivo()) return;
      const PORTA = D.ceu('day') + D.chao(150, '#d9c08a') + R.muro(-4, 152, 330, 92, '#dcc08a', true) + R.muro(108, 152, 104, 112, '#e2cb9a', true) + '<path d="M132 152 V104 a28 28 0 0 1 56 0 V152Z" fill="#cfe3ee" ' + K + '/><path d="M132 132 H188 V152 H132Z" fill="#d9c08a"/>' + E.casa(148, 134, 22, 18, '#d9bd88') + '<path d="M132 152 V104 q0 -16 10 -23 V152Z M188 152 V104 q0 -16 -10 -23 V152Z" fill="#8a5a32" ' + K + ' stroke-width="2"/><path d="M132 152 V104 a28 28 0 0 1 56 0 V152" fill="none" ' + K + '/>';
      const BANCO = (x) => '<rect x="' + x + '" y="156" width="118" height="16" fill="#c2b08a" ' + K + ' stroke-width="2"/>';
      /* os dez anciãos sentados na porta (Rute 4:2) */
      const DEZ = BANCO(0) + BANCO(202) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => R.noTrono(i < 5 ? 12 + i * 23.5 : 214 + (i - 5) * 23.5, 173, .92, ['#9a8a70', '#8a7a8a', '#7a8a7a', '#a88a6a', '#7f8a9a'][i % 5], ANCIAO(i))).join('');
      const SANDALIA = '<path d="M0 -25 h15 q5 1 5 5 h-20Z" fill="#a8703c" stroke="#22303c" stroke-width="1.6"/><path d="M4 -25 q4 -6 8 0" stroke="#5e3b1d" stroke-width="2" fill="none"/>';
      const opsS = [T('Tirou a sandália e deu a Boaz'), T('Assinou um contrato de papel'), T('Deu um aperto de mão e foi embora')];
      erros += await Painel.escolha(el, { arte: PORTA + DEZ + g(134, 197, 1, BOAZ(1.45)) + g(188, 197, 1, R.veste(D.P(0, 0, { c: '#7a6a8a', b: '#4a3a5a', k: 1, h: 1, d: true, u: '#d9c8a0', s: 1.4, a: 'segura', f: true }), R.LISTRAS + R.barra('#4a3a5a', '#e8dcc0') + SANDALIA)),
        sub: T('Na porta da cidade'), pergunta: T('Diante de dez anciãos, o outro parente desistiu do direito de resgatar a terra e de se casar com Rute. Como ele confirmou o acordo?'),
        opcoes: nv === 0 ? opsS.slice(0, 2) : opsS, certa: 0, ref: 'Rute 4:2, 7-8', explica: T('Naquele tempo, para confirmar um acordo, a pessoa tirava a sandália e a dava ao outro. Assim Boaz pôde resgatar a herança da família e se casar com Rute.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.sol(40, 32, 13) + BELEM(122) + D.chao(144, '#c9cf8a') + g(98, 195, 1, BOAZ(1.55)) + g(150, 195, 1, RUTE(1.55, 'ora')) + g(208, 195, 1, NOEMI(1.55, 'segura', true, R.bebe())) + D.ovelha(276, 188, 1, true),
        titulo: T('Obede, o avô de Davi'), fala: T('Boaz se casou com Rute, e Deus lhes deu um filho, Obede. As mulheres disseram a Noemi: louvado seja o Senhor! Obede foi o pai de Jessé, o pai do rei Davi. Muito tempo depois, da família de Davi nasceu Jesus.'), ref: 'Rute 4:13-17; Mateus 1:5', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('rute'); Progresso.lugar('Belém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: D.ceu('sunset') + D.raios(160, 90, '#fff', .22) + D.morros(108, '#c9b98a', '#b8a678') + CAMPO(124) + g(58, 178, 1.3, FEIXE) + g(268, 180, 1.4, FEIXE) + g(132, 196, 1, RUTE(1.65, 'cima')) + g(196, 196, 1, NOEMI(1.6, 'abertos', true)),
        titulo: T('Fiel e bondosa'), texto: T('Rute era estrangeira, mas escolheu o Deus de Israel e foi fiel a Noemi. Deus cuidou das duas por meio da bondade de Boaz e colocou Rute na família de Jesus.'),
        verso: T('Aonde você for, eu irei; onde você ficar, eu ficarei. O seu povo será o meu povo, e o seu Deus será o meu Deus.'), ref: 'Rute 1:16', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- a colheita: recolher as espigas que ficam para trás ---------- */
    function colheita() {
      return new Promise((pronto) => {
        const META = [10, 15, 20][nv];
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Os ceifeiros cortam a cevada. Recolha as espigas que caem atrás deles. Boaz mandou deixar cair algumas de propósito para Rute!')) + ' ' + c.biblia('Rute 2:15-16') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Arcade.criar(caixa, {
          rotulo: T('O campo de Boaz'), fundo: D.ceu('day') + BELEM(72) + CAMPO(86) + CEIFEIRO(36, 110, .68) + CEIFEIRO(118, 107, .66, true) + CEIFEIRO(196, 110, .68) + CEIFEIRO(284, 107, .66, true),
          jogador: { svg: '<g transform="translate(160 188)">' + RUTE(.95, 'segura') + '</g>', y: 166, larg: 28, alt: 30 },
          tempo: nv === 0 ? 0 : 50, vidas: nv === 0 ? 0 : 3,
          acabou: (e) => e.pegos >= META,
          dica: T('Mova Rute para os lados (setas, A e D, toque ou botões) e recolha as espigas. Desvie dos cardos espinhosos!'),
          intervalo: (t) => Math.max(.5, 1 - t / 80),
          nasce: () => {
            if (nv > 0 && Math.random() < .25) return { svg: CARDO, x: 20 + Math.random() * 280, y: 110, vy: 50 + Math.random() * 30, r: 11, bom: false, aviso: T('Ai! Um cardo cheio de espinhos.') };
            const feixe = Math.random() < .15;
            return { svg: feixe ? FEIXE : ESPIGA, x: 20 + Math.random() * 280, y: 110, vy: 40 + Math.random() * 30 + nv * 8, r: 11, pontos: feixe ? 3 : 1, gira: (Math.random() - .5) * 60 };
          },
          aoFim: (e) => { erros += Math.min(3, e.errados); setTimeout(pronto, 300); }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
