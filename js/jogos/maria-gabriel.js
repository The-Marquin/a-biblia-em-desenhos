/* Maria e o anjo Gabriel (Lucas 1:26-56). Aventura em etapas:
   1. Nazaré (1:26-27). 2. A casa de Maria, com Painel.tocar (a Bíblia não conta o que ela fazia; o texto diz isso).
   3. "Não tenha medo" (1:28-30). 4. A promessa (1:31-33), com Painel.ligar. 5. O sinal: Isabel (1:34-37).
   6. A resposta de Maria (1:38), com Painel.montar. 7. A viagem às montanhas de Judá (1:39), com Painel.tocar.
   8. A saudação de Isabel (1:40-45). 9. O cântico (1:46-49), com Painel.montar.
   Época: casa de pedra rebocada com barro, janela pequena, moinho de mão, jarros de barro e lamparina de azeite. */
Jogos.registrar('maria-gabriel', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  /* luz suave, sem borda */
  const LUZ = (x, y, r, cor, op) => { const id = 'mg-' + Math.round(x) + '-' + Math.round(y) + '-' + Math.round(r); return '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + cor + '" stop-opacity="' + op + '"/><stop offset=".55" stop-color="' + cor + '" stop-opacity="' + op * .55 + '"/><stop offset="1" stop-color="' + cor + '" stop-opacity="0"/></radialGradient><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + id + ')"/>'; };
  const MARIA = (s, a, f, o) => D.P(0, 0, { c: '#4a7ab0', b: '#d9c7a0', m: 1, v: '#e9f0f7', k: 1, h: 0, a: a || 'baixo', s: s || 1, f, o });
  const GABRIEL = (s, a, f) => D.P(0, 0, { c: '#fffaf0', k: 0, l: 1, w: 1, a: a || 'aponta', s: s || 1, f });
  const ISABEL = (s, a, f) => D.P(0, 0, { c: '#8a5a7a', b: '#e0c890', m: 1, v: '#e6d6b4', k: 1, h: 3, a: a || 'baixo', s: s || 1, f });
  const VIAJANTE = (i, s, f) => D.P(0, 0, { c: ['#a8683a', '#6b8a5a'][i], b: '#5a3a1c', k: 1 + i, h: i, d: i === 0, m: i, v: i ? '#e9d8b4' : 0, a: i ? 'baixo' : 'cajado', g: i ? '#b5903a' : 0, s: s || 1, f });
  /* Nazaré: aldeia pequena na encosta dos montes da Galileia */
  const NAZARE = (ceu) => D.ceu(ceu || 'dawn') + D.nuvem(250, 34, .8) + D.morros(112, '#c8d49c', '#a8bf78') + '<path d="M96 150 Q160 84 236 92 Q300 98 330 150Z" fill="#b7b876" ' + K + '/>' + D.casa(150, 118, 34, 26, '#ead3a2') + D.casa(192, 108, 30, 28, '#f1dcae') + D.casa(228, 116, 36, 24, '#e3c894') + D.casa(126, 142, 38, 30, '#f1dcae') + D.casa(176, 140, 40, 28, '#e3c894') + D.casa(228, 146, 44, 32, '#ead3a2') + D.arvore(288, 150, .85) + D.chao(148, '#cdb87e');
  /* dentro da casa: parede rebocada, janela pequena e alta, nicho e esteira */
  const CASA = (luz) => '<rect width="320" height="200" fill="' + (luz ? '#f3dfb4' : '#dcc093') + '"/><path d="M0 48 q36 -7 70 0 M210 74 q40 7 84 0 M24 112 q30 6 58 0 M236 128 q30 -6 62 0" stroke="#b99a68" stroke-width="2" fill="none" opacity=".7"/><path d="M0 16 H320" stroke="#7a4f2c" stroke-width="13"/><path d="M0 9.500 H320 M0 22.500 H320" stroke="#22303c" stroke-width="2.2"/><rect x="38" y="42" width="34" height="38" fill="#a9dcf5" ' + K + '/><path d="M49 42 V80 M61 42 V80" stroke="#7a4f2c" stroke-width="3.4"/><path d="M34 82 H76" stroke="#22303c" stroke-width="4"/><rect y="152" width="320" height="48" fill="#b08a5c"/><path d="M0 152 H320" ' + K + '/><path d="M22 192 L42 164 H148 L140 192Z" fill="#d9b46a" ' + K + '/><path d="M34 186 H140 M38 178 H142 M44 170 H146" stroke="#a87f3a" stroke-width="1.8"/>' + (luz ? LUZ(228, 112, 140, '#fffbe6', .95) : '');
  const COISAS = [
    ['O jarro de água', g(40, 192, '<path d="M-14 0 Q-24 -22 -9 -36 V-46 H9 V-36 Q24 -22 14 0Z" fill="#b5703f" ' + K + '/><ellipse cy="-46" rx="10" ry="3.200" fill="#5f8fae" ' + K + ' stroke-width="1.800"/><path d="M9 -42 Q25 -38 16 -20" fill="none" stroke="#22303c" stroke-width="5"/><path d="M9 -42 Q25 -38 16 -20" fill="none" stroke="#b5703f" stroke-width="2"/><path d="M-17 -20 H17" stroke="#7a4524" stroke-width="2"/>')],
    ['O moinho de mão', g(104, 190, '<ellipse cy="-4" rx="30" ry="9" fill="#8f8a80" ' + K + '/><path d="M-22 -8 V-20 A22 6.500 0 0 0 22 -20 V-8 A22 6.500 0 0 1 -22 -8Z" fill="#a8a296" ' + K + '/><ellipse cy="-20" rx="22" ry="6.500" fill="#c4beb0" ' + K + '/><ellipse cy="-20" rx="4.500" ry="1.800" fill="#22303c"/><path d="M15 -21 V-34" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M15 -21 V-34" stroke="#a66a3a" stroke-width="3" stroke-linecap="round"/><path d="M-28 -1 q9 5 20 4 M6 4 q12 0 22 -5" stroke="#f1dfae" stroke-width="3.400" stroke-linecap="round" fill="none"/>')],
    ['O pão', g(272, 190, '<path d="M-28 -6 Q0 8 28 -6 L23 4 Q0 12 -23 4Z" fill="#c9a05a" ' + K + '/><ellipse cx="-9" cy="-9" rx="14" ry="6.500" fill="#d9a560" ' + K + ' stroke-width="1.900"/><ellipse cx="10" cy="-10" rx="14" ry="6.500" fill="#e3b26c" ' + K + ' stroke-width="1.900"/><path d="M4 -11 q3 -2 6 0 M12 -9 q3 -2 6 0 M-15 -10 q3 -2 6 0" stroke="#9a6a34" stroke-width="1.400" fill="none"/>')],
    ['A lamparina', g(278, 104, '<path d="M-24 8 H26" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M-24 8 H26" stroke="#a66a3a" stroke-width="3.500" stroke-linecap="round"/><circle cx="15" cy="-14" r="17" fill="#ffe9a8" opacity=".5"/><path d="M-15 3 Q-17 -8 -2 -8 Q9 -8 18 -5 L15 0 Q8 4 -15 3Z" fill="#c9774a" ' + K + '/><path d="M15 -6 q-5 -7 0 -14 q6 7 0 14Z" fill="#ffc83a" stroke="#e8703a" stroke-width="1.500"/>')],
    ['A lã e o fuso', g(212, 190, '<path d="M-24 0 Q-28 -15 -14 -17 Q-6 -24 3 -17 Q15 -18 14 -6 Q15 0 8 0Z" fill="#f4ecd8" ' + K + '/><path d="M-17 -8 q5 -6 9 0 M-5 -11 q5 -5 9 1" stroke="#b9a882" stroke-width="1.600" fill="none"/><path d="M12 -1 L31 -36" stroke="#22303c" stroke-width="5" stroke-linecap="round"/><path d="M12 -1 L31 -36" stroke="#a66a3a" stroke-width="2.400" stroke-linecap="round"/><path d="M17 -9 L28 -27" stroke="#22303c" stroke-width="12" stroke-linecap="round"/><path d="M17 -9 L28 -27" stroke="#f4ecd8" stroke-width="8" stroke-linecap="round"/><path d="M4 -13 Q14 -26 22 -20" stroke="#cbbd98" stroke-width="1.800" fill="none"/>')]];
  /* casa de Zacarias e Isabel, na região montanhosa de Judá */
  const JUDA = (ceu) => D.ceu(ceu || 'day') + D.nuvem(40, 32, .8) + D.morros(106, '#d6cf9c', '#b9b878') + '<rect x="190" y="62" width="140" height="92" fill="#ead3a2" ' + K + '/><path d="M190 84 H330 M190 108 H330 M190 132 H330 M214 62 V84 M262 62 V84 M304 84 V108 M206 108 V132" stroke="#c4a56c" stroke-width="1.800"/><rect x="184" y="54" width="150" height="10" fill="#c9a66a" ' + K + '/><path d="M248 154 V104 Q268 84 288 104 V154Z" fill="#5a4030" ' + K + '/><rect x="206" y="92" width="20" height="18" fill="#4a3826" ' + K + '/>' + D.arvore(30, 152, 1.05) + D.arbusto(84, 152, .9, '#8fa85a') + D.chao(150, '#cdb87e');
  /* o caminho, de Nazaré até as montanhas de Judá */
  const PARADAS = [[40, 88], [106, 131], [176, 172], [237, 123], [270, 86]];
  const ESTRADA = (n) => D.ceu(['dawn', 'day', 'gold', 'day', 'dawn'][n]) + D.sol([118, 130, 250, 150, 60][n], 34, 13) + '<path d="M-6 96 Q46 62 108 90 Q178 116 226 84 Q276 52 326 80 V206 H-6Z" fill="#c4cc8c" ' + K + '/><path d="M-6 128 Q80 108 150 138 Q240 160 326 112 V206 H-6Z" fill="#b5bd78" ' + K + '/>' +
    '<path d="M40 92 C48 126 84 120 112 134 C140 148 146 176 178 172 C214 168 220 140 238 122 C250 110 258 98 270 90" fill="none" stroke="#22303c" stroke-width="15" stroke-linecap="round"/><path d="M40 92 C48 126 84 120 112 134 C140 148 146 176 178 172 C214 168 220 140 238 122 C250 110 258 98 270 90" fill="none" stroke="#ead9ac" stroke-width="11" stroke-linecap="round"/>' +
    D.casa(4, 84, 26, 20, '#ead3a2') + D.casa(26, 74, 22, 20, '#f1dcae') + D.casa(276, 80, 28, 24, '#ead3a2') + D.casa(300, 88, 24, 20, '#e3c894') + D.arvore(60, 178, .8) + D.arvore(296, 168, .85) + D.palmeira(126, 192, .6) + D.arbusto(214, 190, .8, '#8fa85a') + D.arbusto(20, 142, .8, '#8fa85a');

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: NAZARE() + g(70, 194, MARIA(1.6)) + g(74, 194, '<g transform="translate(-34 0) scale(.62)">' + COISAS[0][1].replace('translate(40 192)', 'translate(0 0)') + '</g>'),
        titulo: T('Uma jovem de Nazaré'), fala: T('Nazaré era uma aldeia pequena da Galileia. Ali morava Maria, uma jovem que ia se casar com José, da família do rei Davi. Um dia, Deus mandou o anjo Gabriel falar com ela.'), ref: 'Lucas 1:26-27', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const NC = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('A casa de Maria'), ref: 'Lucas 1:28', titulo: T('Conheça a casa'), total: NC,
        texto: T('A Bíblia não conta o que Maria fazia naquele dia. Mas sabemos como eram as casas do tempo dela. Toque em cada coisa para descobrir.'),
        fim: { titulo: T('Um dia comum'), texto: T('Moer o trigo, buscar água, fazer o pão: era um dia como os outros. Foi num lugar simples assim que Deus mandou a maior notícia.') },
        desenho: (n, feitos) => ({
          fundo: CASA(false) + g(166, 180, MARIA(1.45, n >= NC ? 'abertos' : 'baixo')) + feitos.map((i) => COISAS[i][1]).join('') + (feitos.length ? ROTULO(T(COISAS[feitos[feitos.length - 1]][0])) : ''),
          alvos: COISAS.slice(0, NC).map((k, i) => ({ i, nome: T(k[0]), area: [[16, 140, 48, 56], [72, 150, 64, 48], [240, 166, 64, 34], [250, 74, 58, 44], [184, 150, 60, 46]][i], svg: '<g opacity=".5">' + k[1] + '</g><circle cx="' + [40, 104, 272, 278, 212][i] + '" cy="' + [166, 170, 178, 98, 176][i] + '" r="8" fill="#ffc83a" ' + K + ' stroke-width="2"/>' })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CASA(true) + COISAS[0][1] + g(232, 186, GABRIEL(1.7, 'aponta', true)) + g(116, 192, MARIA(1.55, 'abertos')),
        sub: T('A visita do anjo'), pergunta: T('O anjo entrou e disse: "Alegre-se! O Senhor está com você." Maria ficou assustada e pensou no que aquilo queria dizer. Como o anjo a acalmou?'),
        opcoes: [T('"Não tenha medo, Maria. Deus se agradou de você."'), T('"Corra e se esconda depressa."'), T('"Não conte nada a Deus."')], certa: 0, ref: 'Lucas 1:28-30',
        explica: T('Deus conhecia Maria pelo nome. Ele também conhece você, e a presença dele tira o medo.') });
      if (!c.vivo()) return;
      const pares = [
        [T('O nome dele'), T('Jesus'), T('O nome Jesus quer dizer: o Senhor salva.'), 'Lucas 1:31'],
        [T('Ele será chamado'), T('Filho do Altíssimo'), T('Altíssimo é um nome de Deus. Jesus é o Filho de Deus.'), 'Lucas 1:32'],
        [T('Ele vai receber'), T('O trono de Davi'), T('Deus tinha prometido a Davi um Rei da sua família. A promessa ia se cumprir.'), 'Lucas 1:32'],
        [T('O seu reino'), T('Não terá fim'), T('Todos os reinos passam, mas o de Jesus dura para sempre.'), 'Lucas 1:33']];
      erros += await Painel.ligar(el, { arte: CASA(true) + g(92, 190, MARIA(1.6, 'ora')) + g(222, 186, GABRIEL(1.75, 'abertos')),
        sub: T('A maior notícia'), titulo: T('Ligue o que o anjo disse do bebê'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CASA(true) + g(238, 186, GABRIEL(1.65, 'aponta')) + g(92, 192, MARIA(1.6, 'abertos')),
        sub: T('Um sinal'), pergunta: T('Maria perguntou como isso ia acontecer. O anjo explicou que seria pelo poder do Espírito Santo e contou outra coisa que parecia impossível. O que era?'),
        opcoes: [T('Isabel, já idosa, também esperava um bebê'), T('O mar da Galileia tinha secado'), T('José já era o rei de Israel')], certa: 0, ref: 'Lucas 1:34-37',
        explica: T('Isabel era parente de Maria, e o bebê dela seria João Batista. O anjo disse: "Para Deus, nada é impossível."') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: CASA(true) + g(104, 192, MARIA(1.75, 'ora', false, 1)) + g(230, 186, GABRIEL(1.6, 'baixo')),
        sub: T('Maria responde'), titulo: T('Monte a resposta de Maria'), texto: T('Maria não entendia tudo, mas confiou em Deus. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Eis aqui a serva do Senhor;'), T('cumpra-se em mim'), T('segundo a tua palavra.')] : [T('Eis aqui'), T('a serva do Senhor;'), T('cumpra-se em mim'), T('segundo a tua palavra.')] });
      if (!c.vivo()) return;
      await Painel.tocar(el, { sub: T('A viagem'), ref: 'Lucas 1:39', titulo: T('Caminhe até as montanhas'), total: 4,
        texto: T('Maria foi depressa visitar Isabel nas montanhas de Judá. Era uma viagem de uns quatro dias a pé. A Bíblia não conta com quem ela foi, mas naquele tempo as pessoas viajavam em grupo. Toque no próximo lugar do caminho.'),
        fim: { titulo: T('Chegaram!'), texto: T('Lá estava a casa de Isabel e do sacerdote Zacarias. Maria entrou e a saudou.') },
        desenho: (n) => { const p = PARADAS[n], q = PARADAS[n + 1]; return {
          fundo: ESTRADA(n) + g(p[0] - 14, p[1] + 2, VIAJANTE(0, .74)) + g(p[0] + 16, p[1] + 3, VIAJANTE(1, .7)) + g(p[0] + 1, p[1] + 8, MARIA(.8, n >= 4 ? 'cima' : 'baixo')),
          alvos: q ? [{ i: n, nome: T('Dia {n}', { n: n + 1 }), area: [q[0] - 24, q[1] - 24, 48, 48], svg: D.an('an-pulsa', '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="13" fill="#ffc83a" ' + K + '/>') + '<text x="' + q[0] + '" y="' + (q[1] + 5) + '" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14" font-weight="800" fill="#22303c">' + (n + 1) + '</text>' }] : [] }; } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: JUDA('day') + g(122, 194, MARIA(1.6, 'abertos')) + g(206, 194, ISABEL(1.6, 'abertos', true)),
        sub: T('O encontro'), pergunta: T('Quando Isabel ouviu a voz de Maria, algo aconteceu com o bebê que ela esperava. O que foi?'),
        opcoes: [T('Ele pulou de alegria dentro dela'), T('Ele começou a falar'), T('Ele dormiu o dia todo')], certa: 0, ref: 'Lucas 1:41-45',
        explica: T('Isabel, cheia do Espírito Santo, disse: "Feliz é aquela que acreditou, porque o Senhor vai cumprir o que prometeu!"') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: JUDA('gold') + D.raios(130, 50, '#fff', .3) + g(120, 194, MARIA(1.75, 'cima')) + g(212, 194, ISABEL(1.5, 'ora', true)),
        sub: T('O cântico de Maria'), titulo: T('Monte o cântico'), texto: T('Maria ficou tão feliz que louvou a Deus com um cântico. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('A minha alma engrandece ao Senhor,'), T('e o meu espírito se alegra'), T('em Deus, meu Salvador.')] : [T('A minha alma engrandece ao Senhor,'), T('e o meu espírito se alegra'), T('em Deus, meu Salvador,'), T('porque o Poderoso'), T('fez grandes coisas por mim.')] });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('maria'); Progresso.lugar('Nazaré'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: NAZARE('gold') + D.raios(196, 50, '#fff', .3) + g(80, 194, MARIA(1.75, 'cima')),
        titulo: T('Maria disse sim'), texto: T('Maria ficou uns três meses com Isabel e voltou para casa. Tempos depois, em Belém, Jesus nasceu. Deus usa pessoas simples que confiam nele. Você também pode dizer sim a Deus!'),
        verso: T('Para Deus, nada é impossível.'), ref: 'Lucas 1:37', deNovo: () => iniciar(el, c) });
    })();
    function ROTULO(t) { const w = t.length * 7.2 + 22; return '<rect x="' + (166 - w / 2) + '" y="40" width="' + w + '" height="25" rx="10" fill="#fff" ' + K + '/><text x="166" y="57.500" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14" font-weight="800" fill="#22303c">' + c.esc(t) + '</text>'; }
  }
  return { iniciar, parar() { } };
})());
