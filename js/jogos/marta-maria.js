/* Marta e Maria (Lucas 10:38-42; João 11:5, 27; 12:1-3). Aventura em etapas:
   1. Marta recebe Jesus em casa (10:38). 2. O trabalho de Marta (10:40), com Painel.tocar. 3. Maria aos pés de Jesus (10:39).
   4. Marta reclama (10:40). 5. A resposta de Jesus (10:41-42), com Painel.montar. 6. O que Jesus quis dizer.
   7. Deixar as preocupações (1 Pedro 5:7), com Painel.tocar. 8. Outro jantar em Betânia (João 12:1-3). 9. O que aprendemos, com Painel.ligar.
   Cuidado: Jesus não diz que servir é ruim; ele ama Marta (João 11:5), e depois ela aparece servindo de novo (João 12:2).
   Lugar: Lucas fala de "uma aldeia"; João 11:1 diz que as irmãs moravam em Betânia. Época: casa de barro e pedra, forno de barro,
   vassoura de galhos, comida servida numa esteira baixa. */
Jogos.registrar('marta-maria', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const JESUS = (s, a, f) => D.J(0, 0, { a: a || 'baixo', s: s || 1, f });
  const MARTA = (s, a, f, o) => D.P(0, 0, { c: '#5a8a7a', b: '#8a5a32', m: 1, v: '#efe0bc', k: 1, h: 1, a: a || 'baixo', s: s || 1, f, o });
  const MARIA = (s, a, f, o) => D.P(0, 0, { c: '#8b5aa8', b: '#d9c08a', m: 1, v: '#e0c8ec', k: 1, h: 0, a: a || 'baixo', s: s || 1, f, o });
  const LAZARO = (s, a, f) => D.P(0, 0, { c: '#e9dfc6', b: '#8a6a4a', k: 1, h: 0, d: true, a: a || 'baixo', s: s || 1, f });
  const DISC = (i, s, a, f) => D.P(0, 0, { c: ['#6c8fb3', '#8a6a4a', '#5a8a5a'][i % 3], b: '#d9b97a', d: i < 2, k: 1 + i % 2, h: [3, 0, 1][i % 3], a: a || 'baixo', s: s || 1, f });
  /* sentado: a parte de cima da pessoa sobre as pernas cruzadas */
  const SENTADO = (fig, cor, s) => '<clipPath id="mm-sent"><rect x="-60" y="-120" width="120" height="103"/></clipPath><g transform="scale(' + s + ')"><ellipse cy="1" rx="25" ry="4" opacity=".2"/><g transform="translate(0 7)"><g clip-path="url(#mm-sent)">' + fig + '</g></g><path d="M-23 -1 Q-25 -11 -11 -13 H11 Q25 -11 23 -1 Q0 5 -23 -1Z" fill="' + cor + '" ' + K + '/><path d="M-13 -5 Q0 -11 13 -5" fill="none" stroke="#22303c" stroke-width="1.6" opacity=".5"/></g>';
  const JSENTA = (s, a, f) => SENTADO(JESUS(1, a || 'abertos', f), '#fbfbf5', s);
  const MSENTA = (s, a, f, o) => SENTADO(MARIA(1, a || 'ora', f, o), '#8b5aa8', s);
  const BETANIA = (ceu) => D.ceu(ceu || 'day') + D.nuvem(120, 26, .8) + D.morros(112, '#cfd3a0', '#aebf7c') + '<rect x="196" y="38" width="132" height="110" fill="#ead3a2" ' + K + '/><rect x="188" y="30" width="144" height="10" fill="#c9a66a" ' + K + '/><path d="M226 148 V92 Q246 72 266 92 V148Z" fill="#6b4a2c" ' + K + '/><rect x="284" y="66" width="22" height="20" fill="#4a3826" ' + K + '/>' + D.chao(146, '#d3bd86') + D.arvore(30, 150, 1.3);
  /* sala da casa: parede de barro, prateleira, janela, forno */
  const SALA = (ceu) => '<rect width="320" height="200" fill="#e3cb9e"/><path d="M0 40 q80 6 160 0 t160 0 M0 92 q80 6 160 0 t160 0" stroke="#d3b884" stroke-width="2" fill="none"/><path d="M0 12 H320" stroke="#22303c" stroke-width="15"/><path d="M0 12 H320" stroke="#8a5a32" stroke-width="11"/>' + [40, 120, 200, 280].map((x) => '<circle cx="' + x + '" cy="12" r="6" fill="#a8743f" ' + K + ' stroke-width="1.8"/>').join('') + '<rect x="136" y="38" width="44" height="38" fill="' + (ceu || '#aee0f5') + '" ' + K + '/><path d="M158 38 V76" stroke="#8a5a32" stroke-width="3"/><rect y="140" width="320" height="60" fill="#b8905e"/><path d="M0 140 H320" ' + K + '/>';
  const FORNO = (x, y, s, aceso) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-34 0 V-22 Q-32 -52 0 -54 Q32 -52 34 -22 V0Z" fill="#b5673a" ' + K + '/><path d="M-30 -30 Q0 -38 30 -30" stroke="#8a4a26" stroke-width="2" fill="none"/><path d="M-17 0 V-16 Q-15 -29 0 -29 Q15 -29 17 -16 V0Z" fill="#2f2018" ' + K + '/>' + (aceso ? g(0, -1, '<g transform="scale(.62)">' + D.fogo(0, 0, 1) + '</g>') : '') + '</g>';
  const TAPETE = (x, y, w) => '<path d="M' + (x - w) + ' ' + (y - 16) + ' H' + (x + w) + ' L' + (x + w + 14) + ' ' + y + ' H' + (x - w - 14) + 'Z" fill="#a8432f" ' + K + '/><path d="M' + (x - w - 3) + ' ' + (y - 11) + ' H' + (x + w + 3) + ' M' + (x - w - 9) + ' ' + (y - 5) + ' H' + (x + w + 9) + '" stroke="#f4c66a" stroke-width="2"/>';
  /* tarefas: [nome, por fazer, feito], cada uma no seu lugar da sala */
  const TAREFA = [
    ['Varrer o chão', '<g fill="#8a6a42" ' + K + ' stroke-width="1.6"><ellipse cx="118" cy="184" rx="13" ry="4"/><circle cx="102" cy="190" r="2.6"/><circle cx="134" cy="191" r="2.6"/></g><g transform="translate(118 178) rotate(16)"><path d="M0 -56 V-16" stroke="#22303c" stroke-width="6"/><path d="M0 -56 V-16" stroke="#a8743f" stroke-width="3"/><path d="M-6 -18 H6 L12 2 H-12Z" fill="#d9b45a" ' + K + '/><path d="M-5 -10 L-7 1 M0 -12 V1 M5 -10 L7 1" stroke="#8a6a2a" stroke-width="1.6"/></g>', '<path d="M118 172 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3Z" fill="#fff8dc" stroke="#e8b23a" stroke-width="1.6"/>', [92, 118, 56, 78]],
    ['Assar o pão', FORNO(272, 142, 1.02, false), FORNO(272, 142, 1.02, true) + '<path d="M250 160 Q250 149 266 149 Q282 149 282 160Z M272 164 Q272 153 288 153 Q304 153 304 164Z" fill="#d9a560" ' + K + '/><path d="M260 154 l5 -2 M282 158 l5 -2" stroke="#9a6a34" stroke-width="1.8"/>', [234, 84, 76, 82]],
    ['Buscar água', '<g transform="translate(30 192) rotate(-14)"><path d="M-12 0 Q-22 -16 -12 -32 Q-7 -37 -7 -46 H7 Q7 -37 12 -32 Q22 -16 12 0Z" fill="#c27c4a" ' + K + '/><ellipse cy="-46" rx="7.400" ry="3" fill="#4a2f1c" ' + K + '/></g>', '<g transform="translate(30 194)"><path d="M-12 0 Q-22 -16 -12 -32 Q-7 -37 -7 -46 H7 Q7 -37 12 -32 Q22 -16 12 0Z" fill="#c27c4a" ' + K + '/><path d="M-15 -22 Q0 -16 15 -22" stroke="#8a5230" stroke-width="2" fill="none"/><ellipse cy="-46" rx="7.400" ry="3" fill="#6fb7e0" ' + K + '/><path d="M-22 -40 q3 -5 0 -9 M22 -40 q-3 -5 0 -9" stroke="#6fb7e0" stroke-width="2.4" fill="none"/></g>', [6, 140, 48, 58]],
    ['Pôr a comida', '<path d="M160 176 H262 L272 196 H150Z" fill="#a8763f" ' + K + '/><path d="M157 182 H266 M153 189 H269" stroke="#8a5a2a" stroke-width="1.6"/>', '<path d="M160 176 H262 L272 196 H150Z" fill="#a8763f" ' + K + '/><path d="M157 182 H266 M153 189 H269" stroke="#8a5a2a" stroke-width="1.6"/><ellipse cx="184" cy="185" rx="15" ry="5" fill="#d9a560" ' + K + ' stroke-width="1.8"/><path d="M206 178 h22 q-2 11 -11 11 q-9 0 -11 -11Z" fill="#b5673a" ' + K + ' stroke-width="1.8"/><path d="M208 178 q3 -7 6 0 q3 -8 6 0 q3 -6 5 0Z" fill="#6a3f6a" ' + K + ' stroke-width="1.4"/><path d="M238 176 h12 l-2 14 q-4 2 -8 0Z" fill="#c9774a" ' + K + ' stroke-width="1.8"/>', [148, 168, 126, 30]],
    ['Acender a lamparina', '<rect x="30" y="76" width="52" height="7" fill="#8a5a32" ' + K + '/><path d="M40 76 q-4 -13 11 -13 q13 0 20 5 q-2 8 -8 8z" fill="#b5673a" ' + K + '/>', '<circle cx="74" cy="58" r="30" fill="#ffd98a" opacity=".45"/><rect x="30" y="76" width="52" height="7" fill="#8a5a32" ' + K + '/><path d="M40 76 q-4 -13 11 -13 q13 0 20 5 q-2 8 -8 8z" fill="#b5673a" ' + K + '/><path d="M72 66 q-6 -9 0 -17 q7 8 0 17z" fill="#ffc83a" stroke="#e8703a" stroke-width="1.8"/>', [28, 44, 58, 42]]];
  /* preocupações em balões de pensamento */
  const PENSA = [
    ['O pão vai queimar?', '<path d="M-13 6 Q-14 -7 0 -8 Q14 -7 13 6Z" fill="#8a5a2a" ' + K + ' stroke-width="1.8"/><path d="M-6 -11 q-3 -4 0 -8 M4 -11 q-3 -4 0 -8" stroke="#6b7684" stroke-width="2.2" fill="none"/>'],
    ['A casa está limpa?', '<path d="M6 -16 L-3 2" stroke="#22303c" stroke-width="5"/><path d="M6 -16 L-3 2" stroke="#a8743f" stroke-width="2.4"/><path d="M-9 -1 L3 4 L-1 13 L-15 7Z" fill="#d9b45a" ' + K + ' stroke-width="1.8"/>'],
    ['A água vai dar?', '<path d="M-7 11 Q-14 1 -7 -8 Q-4 -11 -4 -15 H4 Q4 -11 7 -8 Q14 1 7 11Z" fill="#c27c4a" ' + K + ' stroke-width="1.8"/>'],
    ['Vai faltar comida?', '<path d="M-14 -3 H14 Q12 10 0 10 Q-12 10 -14 -3Z" fill="#b5673a" ' + K + ' stroke-width="1.8"/><path d="M-3 -8 q-1 -8 5 -7 q5 2 -1 6" stroke="#22303c" stroke-width="2.4" fill="none"/>'],
    ['Ninguém me ajuda!', D.P(0, 14, { c: '#8b5aa8', m: 1, v: '#e0c8ec', k: 1, h: 0, s: .46, a: 'baixo' })]];
  const BALAO = (x, y, s) => '<path d="M' + (x - 24) + ' ' + (y + 9) + ' a13 13 0 0 1 2 -24 a17 17 0 0 1 30 -5 a14 14 0 0 1 17 22 a12 12 0 0 1 -13 15 H' + (x - 14) + ' a10 10 0 0 1 -10 -8Z" fill="#fff" ' + K + '/>' + g(x + 1, y, s);

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: BETANIA() + g(210, 194, MARTA(1.6, 'abertos')) + g(270, 188, MARIA(1.45, 'cima', true)) + g(124, 194, JESUS(1.7, 'baixo')) + g(72, 190, DISC(0, 1.35)) + g(32, 194, DISC(1, 1.35)),
        titulo: T('Bem-vindo à nossa casa!'), fala: T('Jesus e os discípulos estavam viajando e entraram numa aldeia. Uma mulher chamada Marta recebeu Jesus em casa. Ela morava com a irmã, Maria.'), ref: 'Lucas 10:38', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const NT = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('Tanta coisa para fazer!'), ref: 'Lucas 10:40', titulo: T('Ajude Marta com o trabalho'), total: NT,
        texto: T('Receber visitas dava muito trabalho naquele tempo. Marta queria deixar tudo bonito para Jesus. Toque em cada tarefa para fazer.'),
        fim: { titulo: T('Ufa!'), texto: T('Marta trabalhou muito, e fez isso por amor. Mas, com tanta correria, ela foi ficando cansada e aborrecida.') },
        desenho: (n, feitos) => ({
          fundo: SALA() + TAREFA.map((t, i) => feitos.includes(i) || i >= NT ? t[2] : '').join('') + g(212, 166, MARTA(1.32, n >= NT ? 'ora' : ['segura', 'aponta', 'segura', 'abertos', 'segura'][n], n % 2 === 1)),
          alvos: TAREFA.slice(0, NT).map((t, i) => ({ i, nome: T(t[0]), area: t[3], svg: t[1] })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA() + TAPETE(150, 196, 112) + g(100, 192, JSENTA(1.75, 'aponta')) + g(206, 193, MSENTA(1.65, 'segura', true)) + FORNO(292, 146, .8, true),
        sub: T('Enquanto isso, na sala'), pergunta: T('Marta corria de um lado para o outro. E Maria, o que ela estava fazendo?'),
        opcoes: [T('Sentada aos pés de Jesus, ouvindo o que ele ensinava'), T('Dormindo no quarto'), T('Passeando na aldeia')], certa: 0, ref: 'Lucas 10:39',
        explica: T('Sentar-se aos pés de um mestre era o lugar de quem queria aprender com ele. Jesus recebeu Maria como aluna.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA() + TAPETE(116, 196, 88) + g(78, 192, JSENTA(1.65, 'segura')) + g(156, 193, MSENTA(1.5, 'ora', true)) + g(250, 194, MARTA(1.75, 'aponta', true)),
        sub: T('Marta perde a paciência'), pergunta: T('Marta foi até Jesus, bem chateada. O que ela pediu?'),
        opcoes: [T('"Diga à minha irmã que me ajude!"'), T('"Vá embora, por favor"'), T('"Quero ganhar um presente"')], certa: 0, ref: 'Lucas 10:40',
        explica: T('Marta contou a Jesus o que sentia. Podemos fazer isso também: ele escuta até as nossas reclamações.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: SALA() + TAPETE(116, 196, 88) + g(96, 192, JSENTA(1.8, 'abertos')) + g(230, 194, MARTA(1.75, 'segura', true)),
        sub: T('Jesus responde com carinho'), titulo: T('Monte a resposta de Jesus'), texto: T('Jesus chamou Marta pelo nome duas vezes, com carinho. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Marta, Marta,'), T('você está preocupada com muitas coisas.'), T('Maria escolheu a boa parte.')] : [T('Marta, Marta,'), T('você está preocupada com muitas coisas,'), T('mas uma só é necessária.'), T('Maria escolheu a boa parte,'), T('e ela não lhe será tirada.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: SALA('#ffd9a0') + TAPETE(160, 196, 122) + g(160, 191, JSENTA(1.75, 'abertos')) + g(66, 193, MSENTA(1.5, 'ora')) + g(262, 194, MARTA(1.6, 'ora', true)),
        sub: T('A boa parte'), pergunta: T('O que Jesus quis ensinar a Marta?'),
        opcoes: [T('Que ouvir a palavra dele vem em primeiro lugar'), T('Que trabalhar e ajudar é errado'), T('Que ele gostava mais de Maria')], certa: 0, ref: 'Lucas 10:41-42',
        explica: T('Servir é muito bom, e a Bíblia diz que Jesus amava Marta. Ele só não queria que a correria tirasse dela o melhor: estar com ele.') });
      if (!c.vivo()) return;
      const NP = [3, 4, 5][nv], bx = (i) => NP === 3 ? [66, 160, 254][i] : NP === 4 ? [46, 122, 198, 274][i] : [36, 98, 160, 222, 284][i], by = (i) => i % 2 ? 40 : 58;
      await Painel.tocar(el, { sub: T('Um coração tranquilo'), ref: '1 Pedro 5:7', titulo: T('Entregue as preocupações'), total: NP,
        texto: T('A cabeça de Marta estava cheia de preocupações. A Bíblia diz que podemos entregar todas a Deus, porque ele cuida de nós. Toque em cada uma para entregar.'),
        fim: { titulo: T('Que paz!'), texto: T('A Bíblia não conta o que Marta fez depois. Mas o convite de Jesus é para todos nós: parar um pouco e ficar com ele.') },
        desenho: (n, feitos) => ({
          fundo: SALA(n >= NP ? '#ffd9a0' : '') + TAPETE(160, 196, 122) + (n >= NP ? D.raios(160, 70, '#fff', .28) : '') + g(72, 192, JSENTA(1.5, 'abertos')) + g(160, 194, n >= NP ? SENTADO(MARTA(1, 'ora', false, 1), '#5a8a7a', 1.6) : MARTA(1.35, 'segura')) + g(248, 193, MSENTA(1.4, 'ora', true)),
          alvos: Array.from({ length: NP }, (_, i) => ({ i, nome: T(PENSA[i][0]), area: [bx(i) - 28, by(i) - 28, 56, 54], svg: BALAO(bx(i), by(i), PENSA[i][1]) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: SALA('#3a4a7a') + '<circle cx="160" cy="90" r="120" fill="#ffd98a" opacity=".22"/>' + g(160, 158, JESUS(1.35, 'abertos')) + g(108, 158, LAZARO(1.3, 'segura')) + g(212, 158, DISC(0, 1.3, 'segura', true)) + '<path d="M84 158 H236 L252 178 H68Z" fill="#a8763f" ' + K + '/><path d="M80 164 H240 M74 171 H246" stroke="#8a5a2a" stroke-width="1.6"/>' + [[112, 168], [160, 170], [206, 168]].map(([x, y]) => '<ellipse cx="' + x + '" cy="' + y + '" rx="14" ry="4.6" fill="#d9a560" ' + K + ' stroke-width="1.8"/>').join('') + g(38, 194, MARTA(1.5, 'segura')) + g(38, 194, '<g transform="translate(0 -36)">' + D.cesto(0, 8, .82, true) + '</g>') + g(282, 194, SENTADO(MARIA(1, 'segura', true), '#8b5aa8', 1.4)) + g(256, 190, '<path d="M-6 0 Q-10 -9 -4 -13 V-19 H4 V-13 Q10 -9 6 0Z" fill="#f4ead0" ' + K + ' stroke-width="1.8"/>'),
        titulo: T('Outro jantar em Betânia'), fala: T('Tempos depois, Jesus voltou a jantar com os amigos em Betânia. Marta servia, Lázaro estava à mesa, e Maria derramou um perfume muito caro nos pés de Jesus. Cada um mostrou o seu amor de um jeito, e a casa ficou toda perfumada.'), ref: 'João 12:1-3' });
      if (!c.vivo()) return;
      const pares = [
        [T('Marta recebeu Jesus em casa'), T('Posso receber bem as pessoas'), T('Abrir a porta e servir também é amar.'), 'Lucas 10:38'],
        [T('Maria parou para ouvir Jesus'), T('Posso separar um tempo para a Bíblia'), T('É assim que nos sentamos aos pés de Jesus hoje.'), 'Lucas 10:39'],
        [T('Marta estava preocupada'), T('Posso contar tudo a Deus em oração'), T('A Bíblia diz para lançar sobre ele toda a nossa ansiedade.'), '1 Pedro 5:7'],
        [T('Marta disse: "Eu creio!"'), T('Posso crer que Jesus é o Filho de Deus'), T('Marta também aprendeu com Jesus e disse isso num dia muito triste.'), 'João 11:27']];
      erros += await Painel.ligar(el, { arte: BETANIA('gold') + g(74, 194, MARTA(1.55, 'segura')) + g(134, 194, MARIA(1.5, 'ora')) + g(196, 194, JESUS(1.65, 'abertos')),
        sub: T('Para guardar no coração'), titulo: T('Ligue a história à nossa vida'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('marta-maria'); Progresso.lugar('Betânia'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: SALA('#ffd9a0') + D.raios(160, 80, '#fff', .28) + TAPETE(160, 196, 124) + g(160, 191, JSENTA(1.85, 'abertos')) + g(62, 193, SENTADO(MARTA(1, 'ora'), '#5a8a7a', 1.6)) + g(258, 193, MSENTA(1.6, 'ora', true)),
        titulo: T('Um tempo com Jesus'), texto: T('Que tal parar uns minutos hoje? Desligue o barulho, leia um pedacinho da Bíblia e converse com Jesus. As outras coisas podem esperar um pouco.'),
        verso: T('Maria escolheu a boa parte, que não lhe será tirada.'), ref: 'Lucas 10:42', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
