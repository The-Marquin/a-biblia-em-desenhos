/* Naamã e Eliseu (2 Reis 5:1-19). Aventura em etapas:
   1. Naamã, comandante do exército do rei da Síria, homem valente, mas doente de lepra (5:1).
   2. A menina de Israel que servia a mulher de Naamã fala do profeta de Samaria (5:2-3).
   3. A viagem com cavalos, carros e presentes; o rei de Israel rasga as roupas; Eliseu manda chamar Naamã (5:5-9).
   4. "Vá e lave-se sete vezes no Jordão" (5:10); a raiva de Naamã e o conselho dos servos (5:11-13).
   5. Os sete mergulhos no Jordão (toques próprios em SVG `.nm-palco`): a pele fica limpa como a de uma criança (5:14).
   6. "Agora sei que não há Deus em toda a terra, a não ser em Israel" (5:15); Eliseu não aceita presentes (5:16).
   Época: século 9 a.C.; a Síria (Arã), com capital em Damasco, guerreava com Israel. A doença aparece só como manchas claras. */
Jogos.registrar('naama', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  /* manchas claras da doença, no rosto e nos braços (escala da figura) */
  const MANCHAS = (s, f) => '<g transform="scale(' + (f ? -s : s) + ' ' + s + ')" opacity=".9">' + [[-4, -50, 2.6], [4, -45, 2], [-15, -30, 2.4], [14, -31, 2.2], [-6, -18, 2.2]].map(([x, y, r]) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#f1ece0" stroke="#c9bfa8" stroke-width=".8"/>').join('') + '</g>';
  const NAAMA = (s, a, f, doente) => D.P(0, 0, { c: '#8a3a2a', b: '#d9b13b', k: 2, h: 0, d: true, u: '#c9a24a', a: a || 'baixo', s: s || .66, f }) + (doente ? MANCHAS(s || .66, f) : '');
  const ELISEU = (s, a, f) => D.P(0, 0, { c: '#7a6a4a', b: '#4a3a2a', k: 1, h: 3, d: true, a: a || 'baixo', s: s || .62, f });
  const MENINA = (s, a, f) => D.P(0, 0, { c: '#d9a441', m: 1, v: '#efe3c8', k: 1, h: 1, a: a || 'baixo', s: s || .44, f });
  const SENHORA = (s, a, f) => D.P(0, 0, { c: '#7a2f8a', m: 1, v: '#f2ead6', k: 2, h: 1, a: a || 'baixo', s: s || .6, f });
  const SERVO = (i, s, a, f) => D.P(0, 0, { c: ['#9a8a70', '#6b8a5a', '#a08050'][i % 3], k: 2, h: i % 4, a: a || 'baixo', s: s || .56, f });
  const CASA_SIRIA = '<rect width="320" height="200" fill="#e8d9b8"/><rect y="150" width="320" height="50" fill="#b99a6a"/><path d="M40 40 h60 v70 h-60z" fill="#c9a46a" ' + K + '/><path d="M46 46 h48 v58 h-48z" fill="#8ec5ea"/>' +
    '<path d="M220 30 q20 -20 40 0 v120 h-40z" fill="#c98a52" ' + K + '/><path d="M0 150 H320" stroke="#22303c" stroke-width="2"/>';
  const RIO = (agua) => D.ceu('day') + D.morros(110, '#b9c98a', '#9ab86a') + '<rect y="130" width="320" height="70" fill="' + (agua || '#5a9ac8') + '"/>' +
    '<path d="M0 138 Q80 130 160 138 T320 136" stroke="#cfe8f6" stroke-width="3" fill="none" opacity=".8"/><path d="M0 120 L0 132 Q60 126 120 132 L120 120Z" fill="#9ab86a"/>' + D.arbusto(30, 132, .8) + D.palmeira(290, 130, .6);
  let atual = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.cidade(150, '#e2cfa0') + D.chao(150, '#c9b27a') + '<g transform="translate(150 194)">' + NAAMA(.78, 'baixo', false, true) + '</g>' +
          [70, 230, 266].map((x, i) => '<g transform="translate(' + x + ' 194)">' + SERVO(i, .6, 'baixo', x > 150) + '</g>').join(''),
        titulo: T('Naamã e Eliseu'), fala: T('Naamã era o comandante do exército do rei da Síria. Era muito respeitado e corajoso, mas tinha uma doença de pele chamada lepra, que nenhum médico conseguia curar.'), ref: '2 Reis 5:1', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CASA_SIRIA + '<g transform="translate(170 194)">' + SENHORA(.68, 'baixo', true) + '</g><g transform="translate(110 194)">' + MENINA(.5, 'aponta') + '</g>',
        sub: T('Na casa de Naamã'), pergunta: T('Uma menina de Israel tinha sido levada como prisioneira e servia a mulher de Naamã. O que ela disse à sua senhora?'),
        opcoes: [T('Se o meu senhor fosse ao profeta de Samaria, ele o curaria'), T('Não há cura para o meu senhor'), T('Quero voltar para a minha casa')], certa: 0, ref: '2 Reis 5:2-3',
        explica: T('Mesmo longe de casa, a menina confiava no Deus de Israel e quis ajudar quem a tinha levado.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.morros(120, '#d8c79a', '#c9b27a') + D.chao(150, '#d6c08a') + '<path d="M210 150 v-40 h50 v40z" fill="#c9b28a" ' + K + '/><path d="M228 150 v-22 h14 v22z" fill="#5a4630" ' + K + '/>' +
          D.camelo(70, 178, .7) + '<g transform="translate(130 194)">' + NAAMA(.72, 'baixo', true, true) + '</g><g transform="translate(286 194)">' + ELISEU(.66, 'baixo', true) + '</g>' +
          [[40, 132], [88, 140]].map(([x, y]) => '<rect x="' + x + '" y="' + y + '" width="16" height="12" rx="2" fill="#d9b13b" ' + K + ' stroke-width="1.6"/>').join(''),
        titulo: T('A viagem até Eliseu'), fala: T('Naamã viajou até Israel com cavalos, carros, prata, ouro e roupas de presente. Foi até a casa do profeta Eliseu e parou na porta, esperando ser recebido.'), ref: '2 Reis 5:5-9', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.chao(150, '#d6c08a') + '<path d="M210 150 v-40 h50 v40z" fill="#c9b28a" ' + K + '/>' + '<g transform="translate(130 194)">' + NAAMA(.74, 'abertos', true, true) + '</g><g transform="translate(200 194)">' + SERVO(1, .6, 'aponta', true) + '</g>',
        sub: T('A mensagem do profeta'), pergunta: T('Eliseu nem saiu para falar com ele. Mandou um mensageiro dizer: "Vá e lave-se sete vezes no rio Jordão." O que Naamã fez?'),
        opcoes: [T('Ficou com raiva e foi embora, mas os servos o convenceram'), T('Correu feliz para o rio'), T('Pagou o mensageiro e voltou para a Síria')], certa: 0, ref: '2 Reis 5:10-13',
        explica: T('Naamã esperava que o profeta fizesse algo grandioso. Os servos disseram: "Se ele mandasse fazer algo difícil, o senhor faria. Por que não fazer algo tão simples?"') });
      if (!c.vivo()) return;
      await mergulhos();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.chao(150, '#d6c08a') + '<path d="M200 150 v-50 h70 v50z" fill="#c9b28a" ' + K + '/><path d="M226 150 v-26 h18 v26z" fill="#5a4630" ' + K + '/>' +
          '<g transform="translate(130 194)">' + NAAMA(.76, 'cima') + '</g><g transform="translate(186 194)">' + ELISEU(.68, 'baixo', true) + '</g>',
        titulo: T('Agora eu sei'), quem: T('Naamã'), fala: T('Naamã voltou à casa de Eliseu e disse: "Agora sei que não há Deus em toda a terra, a não ser em Israel."'), ref: '2 Reis 5:15', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.chao(150, '#d6c08a') + '<g transform="translate(120 194)">' + NAAMA(.74, 'segura') + '</g><g transform="translate(200 194)">' + ELISEU(.68, 'abertos', true) + '</g>' +
          '<rect x="146" y="160" width="22" height="16" rx="2" fill="#d9b13b" ' + K + ' stroke-width="1.6"/><path d="M150 166 h14" stroke="#a8742e" stroke-width="2"/>',
        sub: T('Os presentes'), pergunta: T('Naamã quis dar a Eliseu os presentes que tinha trazido. O que Eliseu fez?'),
        opcoes: [T('Não aceitou nada'), T('Aceitou tudo'), T('Pediu ainda mais ouro')], certa: 0, ref: '2 Reis 5:16',
        explica: T('Eliseu disse: "Juro pelo Senhor, a quem sirvo, que não aceitarei nada." A cura vinha de Deus, de graça.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: RIO() + '<g transform="translate(160 150)">' + NAAMA(.72, 'cima') + '</g>',
        sub: T('O que Naamã aprendeu'), titulo: T('Monte o que Naamã disse'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Agora sei'), T('que não há Deus em toda a terra,'), T('a não ser em Israel.')] : [T('Agora sei'), T('que não há Deus'), T('em toda a terra,'), T('a não ser em Israel.')] });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('naama'); Progresso.lugar('Rio Jordão'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: RIO() + '<g transform="translate(150 150)">' + NAAMA(.74, 'cima') + '</g><g transform="translate(240 128)">' + SERVO(0, .56, 'abertos', true) + '</g>',
        titulo: T('Limpo como uma criança'), texto: T('Naamã era poderoso, mas precisou obedecer a uma ordem simples. Quando confiou e obedeceu, Deus o curou. O que Deus dá, ele dá de graça.'),
        verso: T('Ele mergulhou sete vezes no Jordão, como o homem de Deus tinha mandado, e a sua pele ficou limpa como a de uma criança.'), ref: '2 Reis 5:14', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- os sete mergulhos no Jordão ---------- */
    function mergulhos() {
      return new Promise((pronto) => {
        let n = 0;
        const desenhar = (embaixo) => {
          const fim = n >= 7;
          const corpo = embaixo ? '<g transform="translate(160 178)"><circle cx="0" cy="-6" r="14" fill="#5a9ac8" opacity=".9"/><path d="M-20 -4 q10 -8 20 0 q10 8 20 0" stroke="#cfe8f6" stroke-width="3" fill="none"/></g>' :
            '<g transform="translate(160 184)">' + NAAMA(.95, fim ? 'cima' : 'baixo', false, !fim) + '</g><rect x="110" y="160" width="100" height="40" fill="#5a9ac8" opacity=".85"/><path d="M110 162 Q160 154 210 162" stroke="#cfe8f6" stroke-width="3" fill="none"/>';
          const arte = RIO() + '<g transform="translate(60 136)">' + SERVO(0, .56, 'baixo') + '</g><g transform="translate(250 132)">' + SERVO(2, .56, 'baixo', true) + '</g>' +
            '<g class="nm-alvo" tabindex="' + (fim ? -1 : 0) + '" role="button" aria-label="' + esc(T('Mergulhar no rio')) + '"><rect x="110" y="100" width="100" height="100" fill="transparent"/>' + corpo + '</g>' +
            [...Array(7)].map((_, i) => '<circle cx="' + (112 + i * 16) + '" cy="18" r="6" fill="' + (i < n ? '#ffc83a' : '#ffffff') + '" ' + K + ' stroke-width="1.6"/>').join('');
          el.innerHTML = '<div class="painel-jogo"><p class="jg-sub">' + esc(T('No rio Jordão')) + ' ' + c.biblia('2 Reis 5:14') + '</p><h3>' + esc(fim ? T('A pele ficou limpa!') : T('Sete vezes no Jordão')) + '</h3>' +
            '<p class="jg-fala">' + esc(fim ? T('Na sétima vez, a pele de Naamã ficou limpa como a de uma criança. Ele estava curado!') : T('Naamã desceu ao Jordão. Toque nele para mergulhar, até completar as sete vezes que o profeta mandou.')) + '</p>' +
            '<div class="jg-arte"><svg class="cena nm-palco" viewBox="0 0 320 200" aria-label="' + esc(T('Sete vezes no Jordão')) + '">' + arte + '</svg></div>' +
            (fim ? '<div class="btns"><button class="btn sol" type="button" data-ok>' + esc(T('Continuar')) + '</button></div>' : '<p class="pequeno">' + esc(T('{n} de {t}', { n, t: 7 })) + '</p>') + '</div>';
          const alvo = el.querySelector('.nm-alvo');
          let ocupado = false;
          const ir = () => {
            if (!c.vivo() || n >= 7 || ocupado) return; ocupado = true;
            desenhar(true); c.som('toque');
            setTimeout(() => { if (!c.vivo()) return; n++; if (n >= 7) c.som('brilho'); desenhar(false); }, 420);
          };
          if (!fim && !embaixo) { alvo.addEventListener('click', ir); alvo.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(); } }); if (n) alvo.focus({ preventScroll: true }); }
          const ok = el.querySelector('[data-ok]'); if (ok) { ok.focus({ preventScroll: true }); ok.onclick = () => pronto(0); }
        };
        desenhar(false);
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
