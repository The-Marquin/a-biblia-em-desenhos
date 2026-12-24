/* As muralhas de Jericó (Josué 1–6). Aventura em etapas:
   1. "Seja forte e corajoso" (1:9). 2. Raabe esconde os espias no terraço, debaixo dos talos de linho (2:6), desce-os por
   uma corda pela janela da casa que ficava na muralha (2:15) e recebe o sinal: o cordão vermelho na janela (2:18).
   3. Os sacerdotes levam a arca, as águas do Jordão param e o povo passa em terra seca; doze pedras do meio do rio
   viram um memorial em Gilgal (3:15-17; 4:3, 20). 4. A marcha: seis dias, uma volta por dia; no sétimo, sete voltas.
   Homens armados à frente, sete sacerdotes com trombetas de chifre de carneiro, a arca e a retaguarda; o povo em silêncio
   até a ordem de gritar (6:3-16). 5. As muralhas caem e Raabe e a sua família são salvas (6:20-25; Hebreus 11:30). */
Jogos.registrar('jerico', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const JOSUE = (s, a, f) => R.veste(D.P(0, 0, { c: '#6a7a5a', b: '#7a3a24', k: 1, h: 1, d: true, u: '#d9c8a0', a: a || 'baixo', s: s || .6, f }), R.LISTRAS + R.barra('#8a3a2a', '#f2cf5b') + '<path d="M-10 -21 L-16 -4" stroke="#22303c" stroke-width="5" stroke-linecap="round"/><path d="M-10 -21 L-16 -4" stroke="#a8703c" stroke-width="2.8" stroke-linecap="round"/><path d="M-13 -21 L-6 -18" stroke="#e3b23c" stroke-width="2.6" stroke-linecap="round"/>');
  const RAABE = (s, a, f) => R.veste(D.P(0, 0, { c: '#b5562a', m: 1, v: '#e9d8b4', k: 1, h: 1, a: a || 'baixo', s: s || .6, f }), R.barra('#7a2f1a', '#f2cf5b'));
  const POVO = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#c57b8f', '#5f8f6a', '#d9a441', '#5a86b0', '#a8623c'][i % 5], b: '#6b4423', m: i % 2 ? 0 : 1, v: i % 2 ? undefined : '#efe3c8', u: i % 2 ? '#e8dcc0' : undefined, d: i % 4 === 1, k: 1 + i % 2, h: 1, a: a || 'baixo', s: s || .5, f }), R.LISTRAS + R.barra('#5a3a24', '#e8dcc0'));
  const ESPIA = (s, a, f) => R.veste(D.P(0, 0, { c: '#8a7a5a', b: '#5a3a24', u: '#6f6248', d: true, k: 2, h: 1, a: a || 'baixo', s, f }), R.LISTRAS);
  /* sacerdote de linho branco com a trombeta de chifre de carneiro (shofar) */
  const SACERDOTE = (s, toca, chifre) => R.veste(D.P(0, 0, { c: '#f7f3e8', b: '#3a6aa0', k: 1, h: 1, d: true, a: toca ? 'aponta' : chifre === false ? 'cima' : 'segura', s: s || .5, u: '#fbf8ef' }), R.barra('#3a6aa0', '#f2cf5b') +
    (toca ? '<path d="M3 -43 Q14 -42 20 -48 Q26 -54 26 -64 L34 -62 Q33 -49 25 -43 Q15 -36 4 -39.500Z" fill="#e8d6a8" stroke="#22303c" stroke-width="1.6"/><path d="M33 -70 q5 -3 9 -1 M36 -64 q6 0 9 3" stroke="#ffc83a" stroke-width="2" fill="none" stroke-linecap="round"/>' :
      chifre === false ? '' : '<path d="M-12 -22 Q2 -18 10 -26 Q15 -31 14 -39 L21 -37 Q21 -26 14 -20 Q3 -12 -12 -19Z" fill="#e8d6a8" stroke="#22303c" stroke-width="1.6"/>'));
  const SOLDADO = (s, f) => R.veste(D.P(0, 0, { c: '#8a5f3a', b: '#4a2f1a', k: 2, h: 1, d: true, u: '#b8a27a', a: 'segura', s: s || .5, f }), R.LISTRAS + '<path d="M12 -70 V0" stroke="#22303c" stroke-width="4.4"/><path d="M12 -70 V0" stroke="#8a5a32" stroke-width="2.4"/><path d="M12 -81 l3.500 11 h-7Z" fill="#c9924a" stroke="#22303c" stroke-width="1.4"/><circle cx="-11" cy="-21" r="10" fill="#a8703c" stroke="#22303c" stroke-width="2"/><circle cx="-11" cy="-21" r="6" fill="none" stroke="#6b4423" stroke-width="1.5"/><circle cx="-11" cy="-21" r="2.400" fill="#d9a441" stroke="#22303c" stroke-width="1"/>');
  /* a arca da aliança: caixa coberta de ouro, tampa com dois querubins, argolas e varas nos ombros (Êxodo 25:10-22) */
  const ARCA = (s) => g(0, 0, s, '<path d="M-52 -39 H52" stroke="#22303c" stroke-width="5.500" stroke-linecap="round"/><path d="M-52 -39 H52" stroke="#d9a441" stroke-width="3" stroke-linecap="round"/><rect x="-21" y="-60" width="42" height="24" fill="#efb93a" ' + K + ' stroke-width="2"/><path d="M-17 -56 H17 V-41 H-17Z" fill="none" stroke="#b5801e" stroke-width="1.500"/><path d="M-10 -56 v15 M0 -56 v15 M10 -56 v15" stroke="#b5801e" stroke-width="1.200"/><rect x="-24" y="-65" width="48" height="5.500" fill="#ffd54a" ' + K + ' stroke-width="1.800"/>' +
    '<path d="M-19 -65 Q-21 -75 -14 -77 Q-4 -84 2 -76 Q-5 -76 -8 -65Z M19 -65 Q21 -75 14 -77 Q4 -84 -2 -76 Q5 -76 8 -65Z" fill="#ffe07a" ' + K + ' stroke-width="1.500"/><circle cx="-14" cy="-75" r="3" fill="#ffd54a" stroke="#22303c" stroke-width="1.200"/><circle cx="14" cy="-75" r="3" fill="#ffd54a" stroke="#22303c" stroke-width="1.200"/><circle cx="-19" cy="-39" r="2.600" fill="none" stroke="#22303c" stroke-width="1.600"/><circle cx="19" cy="-39" r="2.600" fill="none" stroke="#22303c" stroke-width="1.600"/>');
  const LEVITA = (s, f) => R.veste(D.P(0, 0, { c: '#f7f3e8', b: '#3a6aa0', k: 1, h: 1, d: true, a: 'aponta', s, u: '#fbf8ef', f }), R.barra('#3a6aa0', '#f2cf5b'));
  const CARREGAM = (s) => g(-40 * s, 0, 1, R.anda(LEVITA(s), 1)) + ARCA(s) + g(40 * s, 0, 1, R.anda(LEVITA(s, true), 3));
  const JERICO = R.jerico, RUINAS = R.jericoCaida;
  /* a casa de Raabe vista de perto: talos de linho no terraço e a janela na muralha (Josué 2:6, 15) */
  const DE_PERTO = (dentro, frente) => {
    let linho = '';
    for (let i = 0; i < 15; i++) linho += '<path d="M' + (150 + i * 8) + ' 46 q' + (i % 3 - 1) * 3 + ' -12 ' + (i % 2 ? 4 : -2) + ' -' + (15 + i % 4 * 3) + '" stroke="#b89a4a" stroke-width="3" fill="none"/>';
    return R.muro(-4, 186, 330, 86, '#d8b478', true) + '<path d="M-4 200 V170 H326 V200Z" fill="#b5a78a" ' + K + '/><path d="M-4 184 H326 M30 170 v14 M80 170 v14 M130 170 v14 M185 170 v14 M240 170 v14 M290 170 v14" stroke="#8c7f64" stroke-width="1.6"/>' + linho +
      '<rect x="146" y="52" width="124" height="118" fill="#e2c48c" ' + K + '/><path d="M138 46 H278 V56 H138Z" fill="#c9a66a" ' + K + '/><path d="M152 80 q8 3 16 0 M244 74 q8 3 16 0 M156 140 q8 3 16 0 M240 150 q8 3 16 0" stroke="#b8965c" stroke-width="1.8" fill="none"/>' +
      '<rect x="182" y="76" width="50" height="46" fill="#3e2c1e" ' + K + '/><clipPath id="jr-jan"><rect x="182" y="70" width="50" height="51"/></clipPath><g clip-path="url(#jr-jan)">' + dentro + '</g><path d="M178 122 H236" stroke="#22303c" stroke-width="7"/><path d="M178 122 H236" stroke="#8a5a32" stroke-width="4"/>' + (frente || '');
  };
  let atual = null, laco = 0;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    const TENDAS = [[34, 150, .8], [100, 146, .7], [166, 144, .66], [232, 146, .72], [292, 151, .8]].map((p, i) => E.tenda(p[0], p[1], p[2], ['#5e4434', '#7a5a42', '#4e3a30'][i % 3])).join('');
    const ACAMPAMENTO = D.ceu('day') + D.sol(280, 30, 13) + D.nuvem(60, 34, .8) + D.morros(110, '#c9b98a', '#b3a06e') + D.chao(140, '#d9c08a') + TENDAS;
    (async () => {
      await Painel.conversa(el, { arte: ACAMPAMENTO + E.luz(160, .28) + g(160, 196, 1, JOSUE(1.75, 'ora')) + g(62, 192, 1, POVO(1, 1.15)) + g(94, 194, 1, POVO(0, 1.1)) + g(262, 193, 1, POVO(3, 1.15, 'baixo', true)),
        titulo: T('As muralhas de Jericó'), quem: T('Deus'), fala: T('Seja forte e corajoso! Não tenha medo, pois o Senhor, o seu Deus, estará com você por onde você andar.'), ref: 'Josué 1:9', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* Raabe e os espias */
      const NOITE = D.ceu('night') + D.estrelas(26, 5, 90) + D.lua(100, 34);
      await Painel.conversa(el, { arte: NOITE + DE_PERTO(g(207, 152, 1, RAABE(1.15, 'baixo')), '<path d="M207 118 V198" stroke="#22303c" stroke-width="4.6"/><path d="M207 118 V198" stroke="#d9b878" stroke-width="2.6" stroke-dasharray="4 1.500"/>' + g(207, 194, 1, ESPIA(1.05, 'cima'))) + g(96, 196, 1, ESPIA(1.3, 'aponta')),
        titulo: T('Raabe e os espias'), fala: T('Josué mandou dois espias a Jericó. Raabe os escondeu no terraço, debaixo dos talos de linho, e depois os desceu por uma corda pela janela, porque a casa dela ficava na muralha.'), ref: 'Josué 2:6, 15', botao: T('Continuar') });
      if (!c.vivo()) return;
      const opsR = [T('Um cordão vermelho'), T('Um lenço branco'), T('Uma lamparina acesa')];
      erros += await Painel.escolha(el, { arte: D.ceu('day') + DE_PERTO(g(207, 152, 1, RAABE(1.15, 'baixo')), '<path d="M194 122 H220" stroke="#d62f2f" stroke-width="4"/><g class="an-vento"><path d="M207 122 Q200 142 209 158 Q214 168 205 180" stroke="#22303c" stroke-width="6.500" fill="none" stroke-linecap="round"/><path d="M207 122 Q200 142 209 158 Q214 168 205 180" stroke="#d62f2f" stroke-width="4" fill="none" stroke-linecap="round"/></g>') + D.palmeira(60, 196, 1.3), sub: T('Raabe e os espias'), pergunta: T('Que sinal Raabe devia amarrar na janela para a família dela ser salva?'),
        opcoes: nv === 0 ? opsR.slice(0, 2) : opsR, certa: 0, ref: 'Josué 2:18', explica: T('Os espias prometeram: quem estivesse na casa com o cordão vermelho na janela seria salvo.') });
      if (!c.vivo()) return;
      /* o Jordão */
      /* o leito seco; as águas pararam de longe, como um muro (Josué 3:16) */
      const RIO = D.ceu('day') + D.morros(92, '#c9b98a', '#a9c27c') + '<path d="M0 116 Q160 108 320 118 V130 H0Z" fill="#8fae5a" ' + K + '/><path d="M0 124 Q160 116 320 126 V200 H0Z" fill="#c8ae76"/><path d="M0 124 Q160 116 320 126" fill="none" stroke="#a08850" stroke-width="3"/>' +
        [[96, 140], [130, 178], [170, 146], [210, 190], [250, 140], [290, 172], [304, 194], [110, 196]].map(([x, y], i) => D.pedra(x, y, 5 + i % 3 * 2, ['#b8ad96', '#a39a8a'][i % 2])).join('') + '<path d="M230 160 q20 -5 40 0 q-20 5 -40 0Z M120 160 q14 -4 28 0 q-14 4 -28 0Z" fill="#7fb8dc" opacity=".7"/>' +
        '<path d="M-6 200 V84 Q10 66 30 74 Q52 78 58 98 Q50 110 58 126 Q48 146 60 164 Q54 184 64 200Z" fill="#4a97cc" ' + K + '/><path d="M4 92 Q14 78 28 84 Q42 88 46 102 M8 122 q14 -10 30 2 M6 150 q16 -10 34 2 M8 178 q16 -10 36 2" stroke="#d8eefa" stroke-width="2.4" fill="none"/>' + E.papiro(306, 130, .7) + E.papiro(284, 126, .5);
      await Painel.conversa(el, { arte: RIO + [0, 1, 2, 3, 4].map((i) => g(112 + i * 44, 152 + i % 2 * 3, 1, R.anda(POVO(i, .92, i % 2 ? 'cajado' : 'segura'), i))).join('') + g(190, 197, 1, CARREGAM(1.25)),
        titulo: T('O rio Jordão se abre'), fala: T('Quando os sacerdotes que levavam a arca molharam os pés no Jordão, as águas pararam. Eles ficaram firmes no meio do rio, e todo o povo passou em terra seca.'), ref: 'Josué 3:15-17', botao: T('Continuar') });
      if (!c.vivo()) return;
      const opsP = [T('Doze pedras, uma para cada tribo'), T('Uma pedra só, bem grande'), T('Nenhuma: só olharam')];
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.morros(112, '#c9b98a', '#a9b46e') + D.chao(138, '#d9c08a') + E.tenda(44, 152, .8) + E.tenda(284, 150, .75, '#7a5a42') +
          [[0, 5], [1, 4], [2, 3]].map(([f, n]) => [...Array(n)].map((_, i) => D.pedra(150 + (i - (n - 1) / 2) * 27, 188 - f * 17, 14.5, ['#b8ad96', '#a39a8a', '#c9bfa8'][(i + f) % 3])).join('')).join('') + g(244, 195, 1, R.veste(D.P(0, 0, { c: '#5a86b0', b: '#6b4423', u: '#e8dcc0', d: true, k: 1, h: 1, a: 'aponta', s: 1.5, f: true }), R.barra('#2f5470', '#e8dcc0'))) + g(280, 195, 1, R.veste(D.P(0, 0, { c: '#d9a441', b: '#6b4423', k: 1, h: 1, s: .95, f: true }), R.barra('#8a5a24', '#fff3d0'))),
        sub: T('O memorial em Gilgal'), pergunta: T('O que o povo tirou do meio do Jordão para lembrar o que Deus fez?'),
        opcoes: nv === 0 ? opsP.slice(0, 2) : opsP, certa: 0, ref: 'Josué 4:20-22', explica: T('Josué levantou em Gilgal as doze pedras do meio do rio. Quando os filhos perguntassem o que elas significavam, os pais contariam como Deus secou o Jordão.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.nuvem(40, 36, .8) + D.chao(148, '#d9c08a') + g(20, 0, 1, JERICO(146, true)) + E.luz(48, .2) + g(46, 197, 1, JOSUE(1.6, 'aponta')),
        titulo: T('O plano de Deus'), quem: T('Deus'), fala: T('Rodeiem a cidade uma vez por dia, durante seis dias. No sétimo dia, rodeiem sete vezes, com os sacerdotes tocando as trombetas. Quando ouvirem o toque longo, todo o povo dará um grande grito.'), ref: 'Josué 6:3-5', botao: T('Começar a marcha') });
      if (!c.vivo()) return;
      erros += await marcha();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.chao(150, '#d9c08a') + RUINAS(132) + g(92, 196, 1, RAABE(1.5, 'abertos')) + g(136, 195, 1, POVO(1, 1.3)) + g(170, 195, 1, POVO(2, 1.25)) + g(200, 195, 1, POVO(3, .95)) + g(258, 196, 1, JOSUE(1.55, 'abertos', true)),
        titulo: T('Raabe foi salva'), fala: T('Os dois espias tiraram da cidade Raabe, o pai, a mãe, os irmãos e todos os da sua casa. Raabe passou a viver no meio do povo de Israel.'), ref: 'Josué 6:23, 25', botao: T('Continuar') });
      if (!c.vivo()) return;
      const ops = [T('Pela fé: o povo obedeceu a Deus e rodeou a cidade durante sete dias'), T('Porque os soldados empurraram as muralhas'), T('Porque houve um terremoto por acaso')];
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.chao(150, '#d9c08a') + RUINAS(150), sub: T('Para pensar'), pergunta: T('Como as muralhas de Jericó caíram?'),
        opcoes: nv === 0 ? ops.slice(0, 2) : ops, certa: 0, ref: 'Hebreus 11:30', explica: T('A Bíblia diz: pela fé caíram as muralhas de Jericó, depois de serem rodeadas durante sete dias. A vitória veio de Deus.') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('josue'); Progresso.lugar('Jericó'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 3 ? 2 : 1, arte: D.ceu('day') + D.raios(160, 60, '#fff', .3) + D.chao(150, '#d9c08a') + RUINAS(136) + [0, 1, 2, 3].map((i) => g([40, 84, 240, 284][i], 194, 1, POVO(i, 1.2, i % 2 ? 'abertos' : 'cima'))).join('') + g(162, 196, 1, JOSUE(1.6, 'cima')),
        titulo: T('As muralhas caíram!'), texto: T('O povo obedeceu a Deus mesmo sem entender o plano, e Deus deu a vitória. Raabe confiou no Deus de Israel, e a sua família foi salva.'),
        verso: T('Seja forte e corajoso! Não tenha medo, pois o Senhor, o seu Deus, estará com você por onde você andar.'), ref: 'Josué 1:9', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- a marcha: seis dias com uma volta; no sétimo, sete voltas e o grito ---------- */
    function marcha() {
      return new Promise((pronto) => {
        let dia = 1, voltas = 0, andando = false, errosM = 0, fim = false;
        const calmo = window.Interacao && Interacao.calmo && Interacao.calmo();
        /* quem anda para a direita: na frente os homens armados, depois os sete sacerdotes, a arca e a retaguarda (Josué 6:6-9) */
        const FILA = [0, 1].map((i) => g(i * 21, 0, 1, R.anda(SOLDADO(.62), i))).join('') + g(74, 0, 1, CARREGAM(.62)) + [0, 1, 2, 3, 4, 5, 6].map((i) => g(124 + i * 21, 0, 1, R.anda(SACERDOTE(.62, true), i))).join('') + [0, 1].map((i) => g(276 + i * 22, 0, 1, R.anda(SOLDADO(.62), i + 2))).join('');
        el.innerHTML = '<div class="jr"><p class="jg-sub">' + c.esc(T('Os homens armados vão à frente, depois os sacerdotes com as trombetas e a arca. O povo marcha em silêncio.')) + ' ' + c.biblia('Josué 6:9-10') + '</p>' +
          '<div class="contador"><span>📅 <b class="jr-dia"></b></span><span>🔄 <b class="jr-voltas"></b></span></div>' +
          '<div class="jr-palco"><svg class="jr-svg" viewBox="0 0 320 200" role="img" aria-label="' + c.esc(T('A marcha ao redor de Jericó')) + '">' + D.ceu('day') + D.morros(100, '#c9b98a', '#b3a06e') +
          '<path d="M0 120 H320 V200 H0Z" fill="#d9c08a"/><g class="jr-cidade">' + JERICO(136, true) + '</g>' +
          '<path d="M-10 190 Q160 184 330 190" stroke="#c9b27a" stroke-width="16" fill="none" opacity=".6"/><g class="jr-fila">' + FILA + '</g></svg></div>' +
          '<p class="jr-msg" role="status" aria-live="polite"></p><div class="btns jr-bts"></div></div>';
        const fila = el.querySelector('.jr-fila'), msg = el.querySelector('.jr-msg'), bts = el.querySelector('.jr-bts');
        const pos = (x) => fila.setAttribute('transform', 'translate(' + x.toFixed(1) + ' 193)');
        pos(-320);
        function placar() {
          el.querySelector('.jr-dia').textContent = T('Dia {n} de 7', { n: dia });
          el.querySelector('.jr-voltas').textContent = T('Voltas hoje: {n} de {t}', { n: voltas, t: dia === 7 ? 7 : 1 });
        }
        function botoes() {
          placar();
          const meta = dia === 7 ? 7 : 1;
          let h = '';
          if (voltas < meta) h += '<button class="btn sol" type="button" data-volta>🚶 ' + c.esc(T('Rodear a cidade')) + '</button>';
          else if (dia < 7) h += '<button class="btn azul" type="button" data-dia>🌅 ' + c.esc(T('Voltar ao acampamento e esperar o próximo dia')) + '</button>';
          if (dia === 7) h += '<button class="btn' + (voltas >= 7 ? ' sol pisca' : ' clara') + '" type="button" data-grito>📣 ' + c.esc(T('Tocar as trombetas e gritar!')) + '</button>';
          bts.innerHTML = h;
          const b = bts.querySelector('button'); if (b) b.focus({ preventScroll: true });
        }
        function volta() {
          if (andando) return;
          andando = true; bts.querySelectorAll('button').forEach((b) => { b.disabled = true; });
          msg.textContent = T('Os sacerdotes tocam as trombetas enquanto todos rodeiam a cidade...');
          c.som('trombeta');
          const dur = calmo ? 300 : nv === 0 ? 2600 : 2000, t0 = performance.now();
          const passo = (t) => {
            if (!c.vivo() || fim) return;
            const k = Math.min(1, (t - t0) / dur);
            pos(-320 + k * 670);
            if (k < 1) { laco = requestAnimationFrame(passo); return; }
            pos(-320); andando = false; voltas++;
            msg.textContent = dia < 7 ? T('Uma volta, e todos voltaram ao acampamento. Ninguém disse uma palavra.') :
              voltas < 7 ? T('Volta {n} de 7. Continuem em silêncio!', { n: voltas }) : T('Sete voltas! Agora os sacerdotes vão dar o toque longo.');
            c.som(voltas >= (dia === 7 ? 7 : 1) && dia === 7 ? 'trombeta' : 'toque');
            botoes();
          };
          laco = requestAnimationFrame(passo);
        }
        function grito() {
          if (andando) return;
          if (voltas < 7) {
            errosM++; c.som('erro');
            msg.textContent = T('Ainda não! Josué disse: não gritem até o dia em que eu mandar. Faltam {n} voltas.', { n: 7 - voltas });
            return;
          }
          fim = true; bts.innerHTML = '';
          msg.textContent = T('Os sacerdotes tocaram as trombetas, o povo deu um grande grito, e as muralhas desabaram!');
          c.som('trombeta');
          const svg = el.querySelector('.jr-svg'); svg.classList.add('jr-treme');
          setTimeout(() => {
            if (!c.vivo()) return;
            el.querySelector('.jr-cidade').innerHTML = RUINAS(136); pos(10); c.som('acerto');
            if (c.voz && c.voz.confete) c.voz.confete(60);
            bts.innerHTML = '<button class="btn sol" type="button" data-fim>' + c.esc(T('Continuar')) + '</button>';
            bts.querySelector('button').focus({ preventScroll: true });
          }, calmo ? 100 : 900);
        }
        bts.onclick = (e) => {
          const b = e.target.closest('button'); if (!b || b.disabled) return;
          if (b.hasAttribute('data-volta')) volta();
          else if (b.hasAttribute('data-dia')) { dia++; voltas = 0; c.som('pessoa'); msg.textContent = dia === 7 ? T('Sétimo dia! Levantaram-se de madrugada: hoje são sete voltas.') : T('Novo dia: mais uma volta ao redor da cidade.'); botoes(); }
          else if (b.hasAttribute('data-grito')) grito();
          else if (b.hasAttribute('data-fim')) pronto(errosM);
        };
        botoes();
        msg.textContent = T('Primeiro dia: uma volta ao redor da cidade.');
      });
    }
  }
  return { iniciar, parar() { cancelAnimationFrame(laco); if (atual) atual.parar(); } };
})());
