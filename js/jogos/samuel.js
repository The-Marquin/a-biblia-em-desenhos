/* Samuel, o menino que ouviu Deus (1 Samuel 1–3). Aventura em etapas:
   1. Ana não tinha filhos; em Siló, ela orou chorando e prometeu dedicar o filho ao Senhor. O sacerdote Eli a abençoou (1:9-17).
   2. Samuel nasceu, e Ana o levou a Siló para servir ao Senhor com Eli (1:20, 24-28).
   3. A casa do Senhor em Siló (motor cena-busca): a lâmpada de Deus, a arca de Deus, o éfode de linho que Samuel usava,
      a pequena túnica que a mãe fazia todo ano, a cadeira de Eli e as portas que Samuel abria de manhã (1:9; 2:18-19; 3:3, 15).
   4. A noite (Painel.escolha): o Senhor chama Samuel três vezes, e ele corre até Eli, porque ainda não conhecia a voz do Senhor;
      na quarta vez ele responde: "Fala, porque o teu servo ouve" (3:4-10).
   5. Samuel cresceu, o Senhor estava com ele, e todo Israel soube que ele era profeta do Senhor (3:19-20).
   Época: Siló, onde ficava o tabernáculo antes do templo; Eli era sacerdote e juiz. */
Jogos.registrar('samuel', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const SAMUEL = (s, a, f) => D.P(0, 0, { c: '#f2ead6', b: '#3a6aa0', k: 1, h: 1, a: a || 'baixo', s: s || .45, f });
  const ANA = (s, a) => D.P(0, 0, { c: '#8a4a6a', k: 1, h: 2, m: true, v: '#3a6aa0', a: a || 'baixo', s: s || .6 });
  const ELI = (s, a, f) => D.P(0, 0, { c: '#d9d2c2', b: '#6a4a9a', k: 0, h: 3, d: true, u: '#e8e2d6', a: a || 'baixo', s: s || .62, f });
  /* a casa do Senhor em Siló: a tenda de cortinas com o pátio (o tabernáculo) */
  const SILO = (ceu) => D.ceu(ceu || 'day') + D.morros(110, '#b5c98a', '#9fb876') + D.chao(150, '#d9c48a') +
    '<rect x="70" y="80" width="180" height="70" fill="#e8dcc0" ' + K + '/><path d="M70 80 L160 56 L250 80Z" fill="#8a5a3a" ' + K + '/>' +
    [90, 130, 190, 230].map((x) => '<path d="M' + x + ' 80 V150" stroke="#c9b48a" stroke-width="2"/>').join('') + '<path d="M146 150 V104 H174 V150Z" fill="#3a6aa0" ' + K + '/>';
  /* dentro: o lugar santo, com a lâmpada; a arca, atrás da cortina */
  const DENTRO = (noite) => '<rect width="320" height="200" fill="' + (noite ? '#2a2440' : '#e8dcc0') + '"/><rect y="150" width="320" height="50" fill="' + (noite ? '#3b3170' : '#c9b48a') + '"/>' +
    '<rect x="196" y="30" width="124" height="120" fill="' + (noite ? '#3a2a5a' : '#6a4a9a') + '" ' + K + '/>' + [214, 240, 266, 292].map((x) => '<path d="M' + x + ' 30 V150" stroke="' + (noite ? '#2a1e44' : '#5a3a8a') + '" stroke-width="3"/>').join('');
  const LAMPADA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M0 30 V-4 M-14 -4 Q-14 10 0 10 Q14 10 14 -4 M-7 -4 Q-7 4 0 4 Q7 4 7 -4" stroke="#d9a72a" stroke-width="3" fill="none"/><path d="M-8 30 H8" stroke="#d9a72a" stroke-width="4"/>' +
    [-14, -7, 0, 7, 14].map((dx) => '<path d="M' + dx + ' -6 q-3 -6 0 -10 q3 4 0 10Z" fill="#ffb040"/>').join('') + '</g>';
  const ARCA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><rect x="-22" y="-12" width="44" height="22" fill="#d9a72a" ' + K + '/><path d="M-22 -12 H22" stroke="#a8781a" stroke-width="3"/>' +
    '<path d="M-18 -12 Q-14 -26 -4 -16 M18 -12 Q14 -26 4 -16" stroke="#d9a72a" stroke-width="3" fill="none"/><path d="M-30 4 H30" stroke="#8a5a32" stroke-width="3"/></g>';
  const EFODE = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-10 -14 H10 L12 14 H-12Z" fill="#f4efe2" ' + K + ' stroke-width="1.8"/><path d="M-12 0 H12" stroke="#c9b48a" stroke-width="3"/><path d="M-6 -14 v-6 M6 -14 v-6" stroke="#22303c" stroke-width="1.6"/></g>';
  const TUNICA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-6 -12 H6 L16 -6 L12 0 L8 -2 L9 14 H-9 L-8 -2 L-12 0 L-16 -6Z" fill="#3a6aa0" ' + K + ' stroke-width="1.8"/><path d="M-9 10 H9" stroke="#ffc83a" stroke-width="2"/></g>';
  const CADEIRA = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-12 14 V-2 H12 V14 M-12 -2 V-20 H-6 V-2" fill="none" stroke="#8a5a32" stroke-width="4"/><rect x="-13" y="-4" width="26" height="5" fill="#a0703f" ' + K + ' stroke-width="1.4"/></g>';
  const PORTAS = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><rect x="-16" y="-22" width="15" height="44" fill="#a0703f" ' + K + ' stroke-width="1.8"/><rect x="1" y="-22" width="15" height="44" fill="#a0703f" ' + K + ' stroke-width="1.8"/><circle cx="-4" cy="2" r="1.6" fill="#22303c"/><circle cx="4" cy="2" r="1.6" fill="#22303c"/></g>';
  let atual = null;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: SILO() + '<g transform="translate(120 194)">' + ANA(.7, 'ora') + '</g><g transform="translate(240 194)">' + CADEIRA(0, -14, .9) + ELI(.62, 'baixo', true) + '</g>',
        titulo: T('Samuel, o menino que ouviu Deus'), quem: T('Ana'), fala: T('Senhor dos Exércitos, se olhares para a tua serva e me deres um filho, eu o entregarei ao Senhor por todos os dias da vida dele.'), ref: '1 Samuel 1:10-11', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SILO() + '<g transform="translate(140 194)">' + ANA(.7, 'baixo') + '</g><g transform="translate(220 194)">' + ELI(.62, 'abertos', true) + '</g>',
        titulo: T('Eli abençoa Ana'), quem: T('Eli'), fala: T('O sacerdote Eli viu Ana orando em silêncio, só mexendo os lábios, e pensou que ela estivesse bêbada. Ana explicou que estava contando a Deus a sua tristeza. Então Eli disse: "Vá em paz, e que o Deus de Israel atenda o seu pedido."'), ref: '1 Samuel 1:13-17', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SILO('dawn') + '<g transform="translate(110 194)">' + ANA(.7, 'abertos') + '</g><g transform="translate(150 194)">' + SAMUEL(.42, 'cima') + '</g><g transform="translate(220 194)">' + ELI(.62, 'baixo', true) + '</g>',
        titulo: T('Pedi ao Senhor'), quem: T('Ana'), fala: T('Deus deu um filho a Ana, e ela o chamou Samuel, porque disse: "Eu o pedi ao Senhor." Quando o menino cresceu um pouco, ela o levou a Siló: "Pedi este menino, e o Senhor me deu. Agora eu o entrego ao Senhor."'), ref: '1 Samuel 1:20, 27-28', botao: T('Entrar na casa do Senhor') });
      if (!c.vivo()) return;
      await casa();
      if (!c.vivo()) return;
      /* a noite: o Senhor chama */
      await Painel.conversa(el, { arte: DENTRO(true) + LAMPADA(110, 110, 1) + '<g transform="translate(250 150)">' + ARCA(0, 0, .9) + '</g><g transform="translate(150 158) rotate(-90)">' + SAMUEL(.42, 'baixo') + '</g>',
        titulo: T('De noite, na casa do Senhor'), fala: T('Naqueles dias, quase não se ouvia a palavra do Senhor. Certa noite, a lâmpada de Deus ainda não tinha apagado, e Samuel estava deitado na casa do Senhor, onde estava a arca de Deus.'), ref: '1 Samuel 3:1-3', botao: T('Continuar') });
      if (!c.vivo()) return;
      const OPS = () => [T('Correr até Eli e dizer: "Aqui estou, você me chamou."'), T('Responder: "Fala, porque o teu servo ouve."'), T('Virar para o lado e continuar dormindo')];
      const NOITE = (eliPerto) => DENTRO(true) + LAMPADA(110, 110, 1) + '<g transform="translate(250 150)">' + ARCA(0, 0, .9) + '</g><g transform="translate(150 196)">' + SAMUEL(.45, 'abertos') + '</g>' +
        (eliPerto ? '<g transform="translate(60 196)">' + ELI(.6, 'aponta') + '</g>' : '') + '<text x="160" y="40" text-anchor="middle" font-size="16" font-weight="800" fill="#ffe9a8">“Samuel!”</text>';
      for (let vez = 1; vez <= 3; vez++) {
        if (!c.vivo()) return;
        erros += await Painel.escolha(el, { arte: NOITE(false), sub: T('{n}ª vez', { n: vez }), pergunta: vez === 1 ? T('O Senhor chamou: "Samuel!" O menino ainda não conhecia a voz do Senhor. O que ele fez?') : T('O Senhor chamou de novo: "Samuel!" O que o menino fez?'),
          opcoes: OPS(), certa: 0, ref: vez === 1 ? '1 Samuel 3:4-5' : vez === 2 ? '1 Samuel 3:6-7' : '1 Samuel 3:8',
          explica: vez < 3 ? T('Samuel correu até Eli: "Aqui estou, você me chamou." Eli respondeu: "Não chamei, volte a deitar." Samuel ainda não conhecia o Senhor, e a palavra do Senhor ainda não tinha sido revelada a ele.')
            : T('Pela terceira vez, Samuel foi até Eli. Então Eli entendeu que era o Senhor que chamava o menino.') });
      }
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: DENTRO(true) + LAMPADA(110, 110, 1) + '<g transform="translate(130 196)">' + ELI(.62, 'aponta', true) + '</g><g transform="translate(190 196)">' + SAMUEL(.45, 'baixo') + '</g>',
        titulo: T('O conselho de Eli'), quem: T('Eli'), fala: T('Volte a deitar. Se ele chamar você de novo, diga: "Fala, Senhor, porque o teu servo ouve."'), ref: '1 Samuel 3:9', botao: T('Voltar a deitar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: NOITE(false) + '<g transform="translate(160 70)" opacity=".5">' + D.raios(0, 0, '#ffe9a8', .5) + '</g>', sub: T('4ª vez'), pergunta: T('O Senhor veio, ficou ali e chamou como antes: "Samuel, Samuel!" O que Samuel respondeu?'),
        opcoes: OPS(), certa: 1, ref: '1 Samuel 3:10', explica: T('Samuel respondeu: "Fala, porque o teu servo ouve." E o Senhor falou com ele.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: DENTRO(false) + LAMPADA(110, 110, 1) + '<g transform="translate(160 196)">' + SAMUEL(.5, 'ora') + '</g>',
        sub: T('A resposta de Samuel'), titulo: T('Monte o que Samuel disse'), texto: T('Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Fala,'), T('porque o teu servo'), T('ouve.')] : [T('Fala,'), T('porque'), T('o teu servo'), T('ouve.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SILO('sunset') + '<g transform="translate(160 194)">' + D.P(0, 0, { c: '#f2ead6', b: '#3a6aa0', k: 1, h: 1, d: true, a: 'abertos', s: .7 }) + '</g>' +
          [0, 1, 2, 3].map((i) => '<g transform="translate(' + (40 + i * 30 + (i > 1 ? 150 : 0)) + ' 196)">' + D.P(0, 0, { c: ['#9a8a70', '#b5562a', '#6b8a5a', '#8a6a9a'][i], k: i % 3, h: i % 4, s: .42 }) + '</g>').join(''),
        titulo: T('Profeta do Senhor'), fala: T('Samuel cresceu, e o Senhor estava com ele. Nenhuma das palavras que Deus lhe dava deixava de se cumprir. Todo o Israel, de Dã até Berseba, ficou sabendo que Samuel era profeta do Senhor.'), ref: '1 Samuel 3:19-20', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('samuel'); Progresso.lugar('Siló'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: DENTRO(false) + LAMPADA(110, 110, 1) + '<g transform="translate(250 150)">' + ARCA(0, 0, .9) + '</g><g transform="translate(170 196)">' + SAMUEL(.5, 'cima') + '</g>',
        titulo: T('Pronto para ouvir'), texto: T('Samuel era só um menino, mas aprendeu a ouvir Deus. Hoje Deus fala com a gente pela Bíblia. Quando você ler, também pode dizer: fala, Senhor, que eu estou ouvindo.'),
        verso: T('Fala, porque o teu servo ouve.'), ref: '1 Samuel 3:10', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- a casa do Senhor em Siló ---------- */
    function casa() {
      return new Promise((pronto) => {
        const todos = [
          { nome: T('A lâmpada de Deus'), x: 110, y: 112, r: 18, svg: LAMPADA(110, 110, 1) },
          { nome: T('A arca de Deus'), x: 262, y: 128, r: 18, svg: ARCA(262, 130, .8) },
          { nome: T('O éfode de linho de Samuel'), x: 34, y: 96, r: 14, svg: EFODE(34, 96, .9) },
          { nome: T('A pequena túnica que a mãe fazia'), x: 178, y: 166, r: 13, svg: TUNICA(178, 166, .8) },
          { nome: T('A cadeira de Eli'), x: 64, y: 160, r: 15, svg: CADEIRA(64, 160, 1) },
          { nome: T('As portas da casa do Senhor'), x: 160, y: 60, r: 16, svg: PORTAS(160, 60, .8) }
        ];
        const alvos = todos.slice(0, [4, 5, 6][nv]);
        el.innerHTML = '<p class="jg-sub">' + c.esc(T('Samuel ajudava o sacerdote Eli. Encontre as coisas da casa do Senhor em Siló.')) + ' ' + c.biblia('1 Samuel 2:18-19') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Busca.criar(caixa, {
          titulo: T('A casa do Senhor em Siló'), cena: DENTRO(false) + alvos.map((a) => a.svg).join(''),
          alvos, frente: '<g transform="translate(130 196)">' + ELI(.55, 'baixo') + '</g><g transform="translate(220 196)">' + SAMUEL(.4, 'segura') + '</g>',
          dica: T('Toque em cada coisa da lista quando a encontrar.'), ajuda: nv === 0 ? 10 : 20,
          aoFim: (e) => { erros += Math.min(3, e.erros || 0); setTimeout(pronto, 700); }
        });
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
