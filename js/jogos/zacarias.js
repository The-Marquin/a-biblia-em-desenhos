/* Zacarias e Isabel (Lucas 1:5-25, 57-80). Aventura em etapas:
   1. Um casal que orava (1:5-7). 2. O incenso no Lugar Santo (1:8-10; Êxodo 30:7-8), com Painel.tocar. 3. O anjo (1:11-12).
   4. A mensagem (1:13-17), com Painel.montar. 5. Zacarias não creu (1:18-20). 6. Os sinais com as mãos (1:21-22).
   7. Isabel e Maria (1:24-25, 39-45). 8. Os vizinhos (1:57-58), com Painel.tocar. 9. "O nome dele é João" (1:59-63), com
   Painel.montar (as letras). 10. O cântico (1:64-79). 11. Para pensar. 12. Quem foi quem, com Painel.ligar.
   Época: o altar do incenso ficava no Lugar Santo, diante da cortina, com o candelabro de um lado e a mesa dos pães do outro.
   Só um sacerdote sorteado entrava com o incenso; o povo orava do lado de fora. A tábua de escrever era de madeira com cera. */
Jogos.registrar('zacarias', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  /* o sacerdote: túnica e turbante de linho branco, faixa bordada */
  const ZAC = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#fbf8ee', b: '#8a3f7a', d: '#e8e4da', k: 1, h: 3, u: '#ffffff', a: a || 'baixo', s, f }), '<path d="M-1 -23 L-3 -6 L1 -6 L3 -23Z" fill="#8a3f7a" ' + F + ' stroke-width="1"/><path d="M-11.500 -7 H11.500" stroke="#d9c79a" stroke-width="1.6"/>' + (mais || ''));
  const ISABEL = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#5f7f9a', b: '#d9b56a', m: 1, v: '#efe6d2', k: 1, h: 3, a: a || 'baixo', s, f }), R.barra('#3a566e', '#f2dfae') + (mais || ''));
  const MARIA = (s, a, f) => R.veste(D.P(0, 0, { c: '#4a7ab0', b: '#d9c7a0', m: 1, v: '#e9f0f7', k: 1, h: 0, a: a || 'baixo', s, f }), R.barra('#2f5684', '#f2e6c4'));
  const VIZ = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#a8683a', '#8a6a9a', '#6b8a5a', '#b5534a', '#c9974a'][i % 5], b: '#5a3a1c', m: i % 2, v: i % 2 ? '#e9d8b4' : 0, k: (i + 1) % 3, h: i % 3, d: i % 2 === 0, u: i === 2 ? '#e0c48a' : 0, a: a || 'baixo', s, f }), R.barra('#4a3524', '#e8d3a0'));
  const ANJO = (s, a, f) => D.P(0, 0, { c: '#ffffff', b: '#e3b23c', w: 1, l: 1, k: 0, h: 2, a: a || 'baixo', s, f });
  /* o Lugar Santo: paredes forradas de ouro com palmeiras gravadas, cortina bordada, candelabro e mesa dos pães */
  const PALMA = (x) => g(x, 104, 1, '<path d="M0 0 V-34 M0 -34 q-10 -8 -15 1 M0 -34 q10 -8 15 1 M0 -34 q-6 -14 -14 -12 M0 -34 q6 -14 14 -12 M0 -34 V-48" stroke="#a87a26" stroke-width="2" fill="none" stroke-linecap="round"/>');
  const CANDELABRO = (x, y, s) => g(x, y, s, [['#22303c', 6.4], ['#e8b23a', 3.2]].map(([c, w]) => '<path d="M0 0 V-58 M-13 0 H13 M-10 -52 V-46 Q-10 -36 0 -36 Q10 -36 10 -46 V-52 M-20 -52 V-44 Q-20 -27 0 -27 Q20 -27 20 -44 V-52 M-30 -52 V-42 Q-30 -18 0 -18 Q30 -18 30 -42 V-52" stroke="' + c + '" stroke-width="' + w + '" fill="none" stroke-linecap="round"/>').join('') +
    '<g class="an-pulsa">' + [-30, -20, -10, 0, 10, 20, 30].map((a) => '<path d="M' + a + ' -' + (a ? 55 : 61) + ' q-4 -5 0 -11 q4 6 0 11Z" fill="#ffc83a" stroke="#e8703a" stroke-width="1.200"/>').join('') + '</g>');
  const PAES = (x, y, s) => g(x, y, s, '<path d="M-24 0 V-26 M24 0 V-26" stroke="#22303c" stroke-width="7"/><path d="M-24 0 V-26 M24 0 V-26" stroke="#e8b23a" stroke-width="3.600"/><path d="M-30 -32 H30 V-24 H-30Z" fill="#e8b23a" ' + K + '/>' + [-14, 12].map((a) => [0, 1, 2, 3].map((i) => '<ellipse cx="' + a + '" cy="' + (-35 - i * 5) + '" rx="11" ry="3.600" fill="#d9a35a" ' + F + '/>').join('')).join(''));
  /* o altar do incenso, com quatro pontas; b = brasas, i = incenso, f = fumaça */
  const ALTAR = (x, y, s, b, i, f) => g(x, y, s, '<ellipse cy="1" rx="26" ry="4" opacity=".18"/><path d="M-18 0 L-16 -40 H16 L18 0Z" fill="#e8b23a" ' + K + '/><path d="M-14 -8 H14 M-13 -32 H13 M-8 -28 V-12 M0 -28 V-12 M8 -28 V-12" stroke="#a87a26" stroke-width="1.800"/><path d="M-21 -40 L-22 -52 L-15 -46 H15 L22 -52 L21 -40Z" fill="#f2cf5b" ' + K + '/>' +
    (b ? '<g class="an-pulsa"><ellipse cx="-6" cy="-48" rx="5" ry="3" fill="#e8503a" ' + F + '/><ellipse cx="5" cy="-48" rx="5.500" ry="3.200" fill="#f08a3a" ' + F + '/></g>' : '') + (i ? '<path d="M-7 -51 l4 -4 4 4Z M1 -51 l4 -5 4 5Z" fill="#f6ead0" ' + F + ' stroke-width="1.100"/>' : '') +
    (f ? '<g class="an-sobe"><path d="M-3 -58 q-9 -12 0 -22 q9 -10 1 -24 M6 -58 q9 -12 1 -24 q-7 -10 2 -20" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/></g>' : ''));
  const SANTO = (altar) => '<rect width="320" height="200" fill="#e2b95c"/><path d="M0 18 H320" stroke="#22303c" stroke-width="12"/><path d="M0 18 H320" stroke="#c9963a" stroke-width="8"/>' + [22, 84, 236, 298].map(PALMA).join('') + '<path d="M54 24 V136 M266 24 V136" stroke="#b5852a" stroke-width="2.500"/>' +
    '<path d="M108 24 H212 V136 H108Z" fill="#6a3f8a" ' + K + '/><path d="M121 26 V134 M147 26 V134 M173 26 V134 M199 26 V134" stroke="#3f6ab0" stroke-width="8"/><path d="M134 26 V134 M160 26 V134 M186 26 V134" stroke="#b5384a" stroke-width="5"/><path d="M108 40 l8 6 8 -6 8 6 8 -6 8 6 8 -6 8 6 8 -6 8 6 8 -6 8 6 8 -6 8 6 M108 122 l8 6 8 -6 8 6 8 -6 8 6 8 -6 8 6 8 -6 8 6 8 -6 8 6 8 -6 8 6" stroke="#f2cf5b" stroke-width="2" fill="none"/><path d="M104 25 H216" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M104 25 H216" stroke="#f2cf5b" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M0 136 H320 V200 H0Z" fill="#c99a5a"/><path d="M0 136 H320" ' + K + '/><path d="M0 156 H320 M0 178 H320 M60 136 L44 156 M140 136 L134 156 M220 136 L228 156 M290 136 L304 156 M92 156 L80 178 M180 156 V178 M262 156 L274 178" stroke="#a87a42" stroke-width="1.600"/>' + CANDELABRO(44, 158, 1) + PAES(282, 158, .95) + (altar === false ? '' : ALTAR(160, 158, 1.05, true, true, true));
  /* o pátio, com a frente do templo de Herodes */
  const PATIO = (ceu) => D.ceu(ceu || 'day') + '<path d="M-4 128 V76 H86 V128Z M234 128 V76 H324 V128Z" fill="#d9c49a" ' + K + '/><path d="M-6 88 V74 H90 V88Z M230 88 V74 H326 V88Z" fill="#efe0bc" ' + K + '/>' + [14, 40, 66, 254, 280, 306].map((x) => '<path d="M' + (x - 5) + ' 128 V88 H' + (x + 5) + ' V128Z" fill="#f6edd8" ' + F + '/>').join('') +
    '<path d="M98 128 V34 H222 V128Z" fill="#f7efdc" ' + K + '/><path d="M92 34 V24 H228 V34Z" fill="#e8b23a" ' + K + '/>' + [118, 138, 182, 202].map((x) => '<path d="M' + (x - 5) + ' 120 V50 H' + (x + 5) + ' V120Z" fill="#fffaf0" ' + F + '/><path d="M' + (x - 7) + ' 50 v-5 h14 v5Z" fill="#e8b23a" ' + F + '/>').join('') +
    '<path d="M147 122 V58 H173 V122Z" fill="#7a3f6a" ' + K + '/><path d="M153 60 V120 M160 60 V120 M167 60 V120" stroke="#a8659a" stroke-width="2"/><path d="M84 128 V121 H236 V128Z M72 136 V128 H248 V136Z M60 144 V136 H260 V144Z" fill="#e6d8b6" ' + K + '/><path d="M0 144 H320 V200 H0Z" fill="#dccba4"/><path d="M0 144 H320" ' + K + '/><path d="M0 162 H320 M0 182 H320 M50 144 L36 162 M130 144 L124 162 M200 144 L206 162 M276 144 L290 162 M80 162 L68 182 M164 162 V182 M250 162 L262 182" stroke="#bfa97a" stroke-width="1.600" fill="none"/>';
  /* a aldeia nas montanhas de Judá */
  const ALDEIA = (ceu) => D.ceu(ceu || 'day') + D.morros(104, '#cfd3a0', '#a9b974') + E.casa(196, 116, 40, 28, '#e6cd9c') + E.casa(244, 122, 48, 34, '#f1dcae') + D.arvore(182, 124, .7) + D.arvore(304, 128, .8) + D.chao(142, '#cdbf7c') + E.casa(8, 150, 108, 74, '#ecd5a2', '#4f7a8a') + D.arvore(136, 148, .95);
  const SALA = () => '<rect width="320" height="200" fill="#e8d3a4"/><path d="M0 15 H320" stroke="#22303c" stroke-width="13"/><path d="M0 15 H320" stroke="#8a5a32" stroke-width="9"/>' + [30, 96, 162, 228, 292].map((x) => '<circle cx="' + x + '" cy="15" r="5.500" fill="#7a4a24" ' + F + '/>').join('') + '<path d="M134 86 V52 Q134 38 160 38 Q186 38 186 52 V86Z" fill="#aee0f5" ' + K + '/><path d="M135 72 Q150 62 168 70 T185 68 V85 H135Z" fill="#a9c97a"/><path d="M128 88 H192" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M128 88 H192" stroke="#c9a66a" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M0 146 H320 V200 H0Z" fill="#b98f5a"/><path d="M0 146 H320" ' + K + '/><path d="M0 170 H320 M70 146 L56 170 M180 146 L184 170 M270 146 L284 170" stroke="#96703e" stroke-width="1.600"/><path d="M18 78 H64" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M18 78 H64" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/>' + E.jarro(30, 75, .8) + E.jarro(52, 75, .65, '#a8683a') + R.lampada(278, 84, .8);
  const TABUA = (x, y, s, txt) => g(x, y, s, '<path d="M-34 -20 H34 V20 H-34Z" fill="#8a5a32" ' + K + '/><path d="M-28 -14 H28 V14 H-28Z" fill="#f0dca8" ' + F + '/>' + (txt ? '<text y="5.500" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="15" fill="#4a2c17">' + txt + '</text>' : '<path d="M-20 -5 H20 M-20 5 H8" stroke="#c9a96a" stroke-width="2"/>'));

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: ALDEIA('dawn') + D.sol(258, 38, 15) + g(176, 195, 1, ZAC(1.7, 'ora')) + g(238, 195, 1, ISABEL(1.6, 'ora', true)),
        titulo: T('Zacarias e Isabel'), fala: T('No tempo do rei Herodes vivia o sacerdote Zacarias com a esposa, Isabel. Os dois obedeciam a Deus de coração. Eles não tinham filhos e já eram bem idosos, mas continuavam orando.'), ref: 'Lucas 1:5-7', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const br = (x, y, r) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="6" fill="#fff3b0" opacity=".75"/>';
      const COI = [
        ['As brasas', [226, 146, 64, 48], br(258, 190, 27) + g(258, 188, 1.15, '<path d="M-18 -14 H18 L13 2 H-13Z" fill="#c9963a" ' + K + '/><path d="M18 -10 H34" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M18 -10 H34" stroke="#c9963a" stroke-width="3.600" stroke-linecap="round"/><g class="an-pulsa"><ellipse cx="-8" cy="-16" rx="7" ry="4.500" fill="#e8503a" ' + F + '/><ellipse cx="6" cy="-17" rx="7.500" ry="5" fill="#f08a3a" ' + F + '/></g>')],
        ['O incenso', [30, 146, 60, 48], br(60, 190, 25) + g(60, 188, 1.15, '<path d="M-17 -16 H17 Q16 0 0 2 Q-16 0 -17 -16Z" fill="#e8b23a" ' + K + '/><path d="M-14 -16 q4 -8 9 -3 q5 -8 10 -1 q6 -5 9 4Z" fill="#f6ead0" ' + F + '/>')]];
      await Painel.tocar(el, { sub: T('A vez de Zacarias'), ref: 'Lucas 1:8-10', titulo: T('Prepare o altar do incenso'), total: 2,
        texto: T('Havia muitos sacerdotes, e Zacarias foi sorteado para entrar no templo e queimar o incenso. Toque nas brasas e no incenso para pôr tudo no altar.'),
        fim: { titulo: T('O perfume subiu!'), texto: T('Lá fora, o povo todo orava. A fumaça perfumada lembrava as orações subindo até Deus.') },
        desenho: (n, feitos) => ({ fundo: SANTO(false) + ALTAR(160, 158, 1.05, feitos.includes(0), feitos.includes(1), n >= 2) + g(n >= 2 ? 106 : 116, 196, 1, ZAC(1.65, n >= 2 ? 'ora' : 'segura')),
          alvos: COI.map((m, i) => ({ i, nome: T(m[0]), area: m[1], svg: m[2] })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SANTO() + E.luz(222, .4) + g(222, 192, 1, ANJO(1.75, 'abertos', true)) + g(88, 196, 1, ZAC(1.6, 'cima')),
        sub: T('Uma surpresa no templo'), pergunta: T('Do lado direito do altar apareceu um anjo do Senhor. Como Zacarias se sentiu?'),
        opcoes: [T('Ficou assustado, com muito medo'), T('Achou graça'), T('Nem percebeu')], certa: 0, ref: 'Lucas 1:11-12',
        explica: T('Quase todo mundo que viu um anjo na Bíblia se assustou. E a primeira coisa que o anjo disse foi: "Não tenha medo!"') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: SANTO() + E.luz(222, .4) + g(222, 192, 1, ANJO(1.75, 'aponta', true)) + g(88, 196, 1, ZAC(1.6, 'ora')),
        sub: T('O recado do anjo'), titulo: T('Monte a boa notícia'), texto: T('Deus não tinha esquecido as orações daquele casal. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('A sua oração foi ouvida.'), T('Isabel vai ter um filho,'), T('e o nome dele será João.')] : [T('Não tenha medo, Zacarias.'), T('A sua oração foi ouvida.'), T('Isabel vai ter um filho,'), T('e o nome dele será João.'), T('Muita gente vai se alegrar!')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SANTO() + E.luz(222, .4) + g(222, 192, 1, ANJO(1.75, 'baixo', true)) + g(88, 196, 1, ZAC(1.6, 'abertos')),
        sub: T('Difícil de acreditar'), pergunta: T('Zacarias perguntou: "Como vou ter certeza? Eu e minha esposa já somos idosos!" O anjo era Gabriel, que vinha da presença de Deus. O que aconteceu?'),
        opcoes: [T('Zacarias ficou sem voz até a promessa se cumprir'), T('A promessa foi cancelada'), T('O anjo ficou bravo e foi embora')], certa: 0, ref: 'Lucas 1:18-20',
        explica: T('Zacarias duvidou, mas Deus não desistiu dele. A promessa continuou de pé, e o silêncio virou um sinal.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: PATIO() + [[34, 182, 0], [74, 190, 1], [252, 190, 2], [290, 182, 3]].map(([x, y, i]) => g(x, y, 1, VIZ(i, 1.25, i % 2 ? 'baixo' : 'abertos', x > 160))).join('') + g(160, 194, 1, ZAC(1.7, 'aponta')),
        sub: T('Falando com as mãos'), titulo: T('O povo esperava lá fora'), fala: T('Todos estranharam a demora. Quando Zacarias saiu, não conseguia falar: só fazia sinais com as mãos. Então entenderam que ele tinha tido uma visão no templo. Depois ele voltou para casa, nas montanhas.'), ref: 'Lucas 1:21-23', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: ALDEIA() + g(164, 195, 1, ISABEL(1.75, 'abertos')) + g(246, 195, 1, MARIA(1.65, 'cima', true)),
        sub: T('Uma visita querida'), pergunta: T('Isabel ficou grávida, como Deus prometeu! Meses depois, Maria, sua parente, chegou de Nazaré. O que o bebê de Isabel fez ao ouvir a voz de Maria?'),
        opcoes: [T('Pulou de alegria dentro da barriga'), T('Começou a chorar'), T('Dormiu')], certa: 0, ref: 'Lucas 1:41-44',
        explica: T('Maria também esperava um bebê: Jesus! Isabel, cheia do Espírito Santo, ficou muito feliz e abençoou Maria.') });
      if (!c.vivo()) return;
      const NP = [3, 4, 5][nv], PP = [[128, 180, 0], [294, 180, 1], [84, 192, 2], [250, 193, 3], [38, 184, 4]];
      await Painel.tocar(el, { sub: T('O bebê nasceu!'), ref: 'Lucas 1:57-58', titulo: T('Chame os vizinhos para a festa'), total: NP,
        texto: T('Os vizinhos e os parentes souberam como Deus tinha sido bom com Isabel. Toque em cada um para ele festejar com ela.'),
        fim: { titulo: T('Quanta alegria!'), texto: T('Alegria repartida fica maior. Todos se alegraram junto com Isabel.') },
        desenho: (n, feitos) => ({
          fundo: ALDEIA(n >= NP ? 'gold' : 'day') + PP.map(([x, y, i], k) => ({ x, y, i, k })).filter((p) => feitos.includes(p.k)).sort((a, b) => a.y - b.y).map((p) => g(p.x, p.y, 1, VIZ(p.i, .95 + (p.y - 160) / 90, 'cima', p.x > 180))).join('') + g(186, 195, 1, ISABEL(1.75, 'segura', false, R.bebe())),
          alvos: PP.slice(0, NP).map(([x, y, i], k) => { const s = .95 + (y - 160) / 90; return { i: k, nome: T('Vizinho {n}', { n: k + 1 }), area: [x - 23, y - 62 * s, 46, 66 * s], svg: '<ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="23" ry="5" fill="#ffd54a" opacity=".75"/>' + g(x, y, 1, VIZ(i, s, 'baixo', x > 180)) }; }).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const NOME = T('João').toUpperCase();
      erros += await Painel.montar(el, { arte: SALA() + g(70, 195, 1, ISABEL(1.65, 'segura', false, R.bebe())) + g(252, 195, 1, ZAC(1.75, 'segura', true)) + TABUA(168, 158, 1.15),
        sub: T('Qual vai ser o nome?'), titulo: T('Escreva na tábua'), texto: T('Os parentes queriam que o bebê se chamasse Zacarias, como o pai. Isabel disse que não. Zacarias pediu uma tábua e escreveu: "O nome dele é..." Toque nas letras na ordem certa.'),
        partes: NOME.split('') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SALA() + D.raios(160, 70, '#fff', .3) + g(54, 195, 1, ISABEL(1.6, 'segura', false, R.bebe())) + g(150, 195, 1, ZAC(1.8, 'cima')) + TABUA(246, 164, 1.2, NOME),
        sub: T('A voz voltou!'), titulo: T('O cântico de Zacarias'), fala: T('Na mesma hora, Zacarias voltou a falar. E a primeira coisa que fez foi louvar a Deus: "Bendito seja o Senhor! E você, menino, vai preparar o caminho dele. Pela bondade do nosso Deus, o sol vai nascer sobre nós e iluminar quem está no escuro."'), ref: 'Lucas 1:64-79', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: ALDEIA('dusk') + '<g class="an-pulsa"><circle cx="232" cy="52" r="20" fill="#fff3b0" opacity=".4"/></g>' + D.lua(232, 52) + g(170, 195, 1, ZAC(1.7, 'ora')) + g(232, 195, 1, ISABEL(1.6, 'ora', true)),
        sub: T('Para pensar'), pergunta: T('Você ora por uma coisa há muito tempo, e a resposta não chega. O que pode lembrar?'),
        opcoes: [T('Deus ouve todas as orações e sabe a hora certa'), T('Deus se esqueceu de mim'), T('Orar não adianta')], certa: 0, ref: 'Lucas 1:13',
        explica: T('Às vezes Deus responde "sim", às vezes "não" e às vezes "espere". Ele sempre ouve, e sempre está por perto.') });
      if (!c.vivo()) return;
      const pares = [
        [T('Zacarias'), T('Escreveu o nome do filho numa tábua'), T('Ele obedeceu ao que o anjo tinha falado e voltou a ter voz.'), 'Lucas 1:63-64'],
        [T('Isabel'), T('Foi mãe quando já era idosa'), T('Ela disse: "O Senhor foi bom para mim."'), 'Lucas 1:25'],
        [T('Gabriel'), T('Trouxe a boa notícia no templo'), T('Seis meses depois, ele também visitou Maria, em Nazaré.'), 'Lucas 1:19'],
        [T('João Batista'), T('Preparou o caminho para Jesus'), T('Ele cresceu, ficou forte e viveu no deserto até começar a pregar.'), 'Lucas 1:80']];
      erros += await Painel.ligar(el, { arte: ALDEIA() + g(100, 195, 1, ZAC(1.6, 'abertos')) + g(170, 195, 1, ISABEL(1.55, 'segura', false, R.bebe())) + g(250, 195, 1, ANJO(1.5, 'baixo', true)),
        sub: T('Uma família de fé'), titulo: T('Quem foi quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('zacarias-isabel'); Progresso.personagem('joao-batista'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: ALDEIA('gold') + D.raios(200, 70, '#fff', .3) + g(158, 195, 1, ZAC(1.85, 'cima')) + g(238, 195, 1, ISABEL(1.75, 'segura', true, R.bebe())),
        titulo: T('Deus ouviu!'), texto: T('Zacarias e Isabel esperaram por muitos anos, e Deus respondeu na hora certa. O filho deles, João Batista, mostrou a todos o caminho para Jesus. Continue orando: Deus ouve você também.'),
        verso: T('Não tenha medo, porque a sua oração foi ouvida.'), ref: 'Lucas 1:13', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
