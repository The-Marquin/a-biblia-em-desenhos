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
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const RUTE = (s, a, f) => D.P(0, 0, { c: '#c9774a', m: 1, v: '#e9d8b4', k: 2, h: 1, a: a || 'baixo', s: s || .6, f });
  const NOEMI = (s, a, f) => D.P(0, 0, { c: '#6c6a8a', m: 1, v: '#d9d4cc', k: 1, h: 3, a: a || 'baixo', s: s || .6, f });
  const BOAZ = (s, a, f) => D.P(0, 0, { c: '#5a7a4a', b: '#c9a46a', k: 1, h: 1, d: true, u: '#efe3c8', a: a || 'baixo', s: s || .65, f });
  /* ceifeiro curvado com a foice curta */
  const CEIFEIRO = (x, y, s, f) => '<g transform="translate(' + x + ' ' + y + ')">' + D.P(0, 0, { c: '#a08a6a', b: '#6b4423', k: 2, h: 1, s: s || .45, f }) +
    '<g transform="scale(' + (f ? -1 : 1) * (s || .45) + ' ' + (s || .45) + ')"><path d="M14 -30 q14 -2 16 12" stroke="#9aa3ab" stroke-width="3" fill="none"/><path d="M14 -30 l-4 -6" stroke="#6b4423" stroke-width="3"/></g></g>';
  const ESPIGA = '<g><path d="M0 12 V-6" stroke="#b08a3a" stroke-width="2"/>' + [-10, -6, -2, 2].map((y, i) => '<ellipse cx="' + (i % 2 ? 3 : -3) + '" cy="' + y + '" rx="2.6" ry="4" fill="#e8c35a" stroke="#22303c" stroke-width="1"/>').join('') +
    '<path d="M0 -12 l-3 -8 M0 -12 l3 -8 M0 -12 v-9" stroke="#c9a24a" stroke-width="1"/></g>';
  const FEIXE = '<g><path d="M-8 12 L-4 -10 M-2 12 L0 -12 M4 12 L2 -10 M8 12 L4 -8" stroke="#c9a24a" stroke-width="2.4"/><path d="M-6 2 H6" stroke="#8a5a32" stroke-width="3"/>' +
    [-6, 0, 6].map((x) => '<ellipse cx="' + x + '" cy="-12" rx="3" ry="5" fill="#e8c35a" stroke="#22303c" stroke-width="1"/>').join('') + '</g>';
  const CARDO = '<g><path d="M0 12 V0" stroke="#5a7a4a" stroke-width="2.5"/><path d="M0 4 l-7 -3 M0 6 l7 -3" stroke="#5a7a4a" stroke-width="2"/><circle cx="0" cy="-4" r="6" fill="#8b5aa8" stroke="#22303c" stroke-width="1.5"/>' +
    [0, 60, 120, 180, 240, 300].map((a) => '<path d="M0 -4 l0 -9" stroke="#5a7a4a" stroke-width="1.5" transform="rotate(' + a + ' 0 -4)"/>').join('') + '</g>';
  const CAMPO = (y) => '<rect y="' + y + '" width="320" height="' + (200 - y) + '" fill="#e2c46a"/>' +
    [...Array(26)].map((_, i) => '<path d="M' + (i * 13) + ' ' + (y + 4) + ' q2 -14 4 -18 M' + (i * 13 + 6) + ' ' + (y + 6) + ' q-2 -12 -1 -16" stroke="#c9a24a" stroke-width="2" fill="none"/>').join('');
  const BELEM = (y) => D.morros(y - 20, '#c9b98a', '#a9c27c') + D.casa(200, y, 30, 24, '#e7d2a0') + D.casa(232, y - 4, 26, 30, '#d9c08a') + D.casa(262, y, 34, 22, '#e9dcb8') + D.muralha(194, y + 2, 110, 10, '#d9b77a');
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    const ESTRADA = D.ceu('sunset') + D.morros(120, '#b8a678', '#9e8c62') + D.chao(150, '#c9b27a') + '<path d="M0 190 Q160 150 320 160" stroke="#d9c08a" stroke-width="18" fill="none"/>';
    (async () => {
      await Painel.conversa(el, { arte: ESTRADA + '<g transform="translate(120 186)">' + NOEMI(.85) + '</g><g transform="translate(160 184)">' + RUTE(.85) + '</g><g transform="translate(206 180)">' + D.P(0, 0, { c: '#7f6bb0', m: 1, v: '#e9d8b4', k: 2, s: .75, f: true }) + '</g>',
        titulo: T('A história de Rute'), fala: T('Houve fome em Belém, e Noemi foi com o marido e os dois filhos para Moabe. Lá os filhos se casaram com Rute e Orfa. Depois o marido e os dois filhos de Noemi morreram, e ela resolveu voltar para Belém.'), ref: 'Rute 1:1-6', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: ESTRADA + '<g transform="translate(130 186)">' + NOEMI(.85, 'baixo') + '</g><g transform="translate(176 184)">' + RUTE(.85, 'segura', true) + '</g>',
        sub: T('Rute não deixou Noemi'), titulo: T('Monte o que Rute disse a Noemi'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Aonde você for, eu irei.'), T('O seu povo será o meu povo,'), T('e o seu Deus será o meu Deus.')] : [T('Aonde você for, eu irei;'), T('onde você ficar, eu ficarei.'), T('O seu povo será o meu povo,'), T('e o seu Deus será o meu Deus.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + BELEM(120) + CAMPO(140) + CEIFEIRO(60, 176, .5) + CEIFEIRO(100, 180, .5, true) + '<g transform="translate(200 196)">' + NOEMI(.75) + '</g><g transform="translate(236 196)">' + RUTE(.75, 'aponta') + '</g>',
        titulo: T('Em Belém'), quem: T('Rute'), fala: T('Deixe-me ir ao campo recolher as espigas que os ceifeiros deixarem para trás.'), ref: 'Rute 1:22; 2:2', botao: T('Ir para o campo') });
      if (!c.vivo()) return;
      erros += await colheita();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + CAMPO(130) + CEIFEIRO(250, 176, .5, true) + '<g transform="translate(120 196)">' + BOAZ(.9, 'aponta') + '</g><g transform="translate(180 196)">' + RUTE(.8, 'ora', true) + '</g>',
        titulo: T('Boaz'), quem: T('Boaz'), fala: T('Contaram-me tudo o que você fez pela sua sogra. Que o Senhor, o Deus de Israel, debaixo de cujas asas você veio buscar refúgio, recompense você por isso!'), ref: 'Rute 2:11-12', botao: T('Continuar') });
      if (!c.vivo()) return;
      const opsE = [T('Quase um efa de cevada: muita coisa para uma pessoa só'), T('Só um punhado de grãos'), T('Nada, porque ninguém deixou recolher')];
      erros += await Painel.escolha(el, { arte: D.ceu('sunset') + D.chao(150, '#c9b27a') + '<g transform="translate(150 194)">' + RUTE(.85, 'segura') + '</g>' + '<g transform="translate(180 150)">' + FEIXE + '</g>' + '<g transform="translate(200 158)">' + FEIXE + '</g>',
        sub: T('No fim do dia'), pergunta: T('Rute debulhou o que tinha recolhido. Quanto ela levou para Noemi?'),
        opcoes: nv === 0 ? opsE.slice(0, 2) : opsE, certa: 0, ref: 'Rute 2:17-18', explica: T('Boaz tinha mandado os ceifeiros deixarem cair espigas de propósito para ela. Noemi viu a bondade de Deus: Boaz era um parente próximo da família.') });
      if (!c.vivo()) return;
      const PORTA = D.ceu('day') + D.chao(150, '#d9c08a') + D.muralha(0, 150, 320, 90, '#d9b77a') + '<path d="M130 150 V96 a30 30 0 0 1 60 0 V150Z" fill="#3a2a1a" ' + K + '/>';
      const opsS = [T('Tirou a sandália e deu a Boaz'), T('Assinou um contrato de papel'), T('Deu um aperto de mão e foi embora')];
      erros += await Painel.escolha(el, { arte: PORTA + [0, 1, 2, 3].map((i) => '<g transform="translate(' + (30 + i * 26) + ' 194)">' + D.P(0, 0, { c: '#9a8a70', b: '#5e4a3c', k: 1, h: 3, d: true, s: .55 }) + '</g>').join('') +
          '<g transform="translate(220 194)">' + BOAZ(.75) + '</g><g transform="translate(262 194)">' + D.P(0, 0, { c: '#7a6a8a', k: 1, h: 1, d: true, s: .7, a: 'segura', f: true }) + '</g>',
        sub: T('Na porta da cidade'), pergunta: T('Diante de dez anciãos, o outro parente desistiu do direito de resgatar a terra e de se casar com Rute. Como ele confirmou o acordo?'),
        opcoes: nv === 0 ? opsS.slice(0, 2) : opsS, certa: 0, ref: 'Rute 4:2, 7-8', explica: T('Naquele tempo, para confirmar um acordo, a pessoa tirava a sandália e a dava ao outro. Assim Boaz pôde resgatar a herança da família e se casar com Rute.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + BELEM(130) + D.chao(150, '#9fcf7a') + '<g transform="translate(110 194)">' + BOAZ(.8) + '</g><g transform="translate(150 194)">' + RUTE(.8, 'segura') + '</g><g transform="translate(200 194)">' + NOEMI(.8, 'abertos', true) + '</g>' +
          '<g transform="translate(152 152)"><ellipse cx="0" cy="0" rx="9" ry="6" fill="#f3efe4" stroke="#22303c" stroke-width="1.6"/><circle cx="7" cy="-3" r="4" fill="#c9905a" stroke="#22303c" stroke-width="1.4"/></g>',
        titulo: T('Obede, o avô de Davi'), fala: T('Boaz se casou com Rute, e Deus lhes deu um filho, Obede. As mulheres disseram a Noemi: louvado seja o Senhor! Obede foi o pai de Jessé, o pai do rei Davi. Muito tempo depois, da família de Davi nasceu Jesus.'), ref: 'Rute 4:13-17; Mateus 1:5', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('rute'); Progresso.lugar('Belém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: D.ceu('sunset') + CAMPO(140) + '<g transform="translate(150 196)">' + RUTE(.9, 'cima') + '</g><g transform="translate(190 196)">' + NOEMI(.85, 'abertos', true) + '</g>',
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
          rotulo: T('O campo de Boaz'), fundo: D.ceu('day') + BELEM(70) + CAMPO(84) + CEIFEIRO(40, 104, .42) + CEIFEIRO(120, 100, .42, true) + CEIFEIRO(200, 104, .42) + CEIFEIRO(280, 100, .42, true) +
            '<path d="M0 118 H320 V200 H0Z" fill="#d9bd78"/>' + [...Array(14)].map((_, i) => '<path d="M' + (i * 24 + 6) + ' 198 l3 -8 M' + (i * 24 + 14) + ' 196 l-2 -7" stroke="#b08a3a" stroke-width="2"/>').join(''),
          jogador: { svg: '<g transform="translate(160 188)">' + RUTE(.55, 'segura') + '</g>', y: 170, larg: 28, alt: 30 },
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
