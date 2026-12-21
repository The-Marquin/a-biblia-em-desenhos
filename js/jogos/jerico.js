/* As muralhas de Jericó (Josué 1–6). Aventura em etapas:
   1. "Seja forte e corajoso" (1:9). 2. Raabe esconde os espias no terraço, debaixo dos talos de linho (2:6), desce-os por
   uma corda pela janela da casa que ficava na muralha (2:15) e recebe o sinal: o cordão vermelho na janela (2:18).
   3. Os sacerdotes levam a arca, as águas do Jordão param e o povo passa em terra seca; doze pedras do meio do rio
   viram um memorial em Gilgal (3:15-17; 4:3, 20). 4. A marcha: seis dias, uma volta por dia; no sétimo, sete voltas.
   Homens armados à frente, sete sacerdotes com trombetas de chifre de carneiro, a arca e a retaguarda; o povo em silêncio
   até a ordem de gritar (6:3-16). 5. As muralhas caem e Raabe e a sua família são salvas (6:20-25; Hebreus 11:30). */
Jogos.registrar('jerico', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.5" stroke-linejoin="round"';
  const JOSUE = (s, a, f) => D.P(0, 0, { c: '#6a7a5a', b: '#c94f4f', k: 1, h: 1, d: true, a: a || 'baixo', s: s || .6, f });
  const RAABE = (s, a) => D.P(0, 0, { c: '#b5562a', m: 1, v: '#e9d8b4', k: 1, h: 1, a: a || 'baixo', s: s || .6 });
  /* sacerdote de linho branco com a trombeta de chifre de carneiro (shofar) */
  const SACERDOTE = (s, toca) => D.P(0, 0, { c: '#f3efe4', b: '#3a6aa0', k: 1, h: 1, d: true, s: s || .5, u: '#f3efe4' }) +
    '<g transform="scale(' + (s || .5) + ')"><path d="M8 -40 Q22 -44 28 -56 Q31 -52 28 -46 Q22 -38 10 -36Z" fill="#e8d6a8" stroke="#22303c" stroke-width="1.8"/>' +
    (toca ? '<path d="M32 -60 q6 -4 10 -2 M33 -54 q7 0 10 3" stroke="#ffc83a" stroke-width="2" fill="none" stroke-linecap="round"/>' : '') + '</g>';
  const SOLDADO = (s, f) => D.P(0, 0, { c: '#7a5a3a', b: '#5e3b1d', k: 2, h: 1, s: s || .5, f }) +
    '<g transform="scale(' + (f ? -1 : 1) * (s || .5) + ' ' + (s || .5) + ')"><path d="M16 -62 V2" stroke="#6b4423" stroke-width="3"/><path d="M16 -70 l3 8 h-6Z" fill="#9aa3ab" stroke="#22303c" stroke-width="1.4"/>' +
    '<ellipse cx="-12" cy="-26" rx="7" ry="11" fill="#a0702c" stroke="#22303c" stroke-width="1.8"/></g>';
  /* a arca da aliança: caixa coberta de ouro, tampa com dois querubins e as varas nos ombros (Êxodo 25:10-22) */
  const ARCA = (s) => '<g transform="scale(' + (s || 1) + ')"><path d="M-40 -36 H40" stroke="#8a6a2a" stroke-width="3.5" stroke-linecap="round"/>' +
    '<rect x="-20" y="-50" width="40" height="22" rx="2" fill="#e8b23a" ' + K + ' stroke-width="2"/><rect x="-22" y="-53" width="44" height="5" fill="#ffd54a" stroke="#22303c" stroke-width="1.6"/>' +
    '<path d="M-17 -53 Q-20 -64 -10 -66 Q-6 -60 -4 -53Z M17 -53 Q20 -64 10 -66 Q6 -60 4 -53Z" fill="#ffd54a" stroke="#22303c" stroke-width="1.4"/>' +
    '<path d="M-14 -40 H14" stroke="#c9902a" stroke-width="1.5"/></g>';
  const CARREGAM = (s) => '<g transform="translate(-16 0)">' + SACERDOTE(s) + '</g><g transform="translate(16 0)">' + SACERDOTE(s) + '</g><g transform="translate(0 ' + (-2 * s * 10) + ')">' + ARCA(s * 1.1) + '</g>';
  /* Jericó: muralha dupla, casas, e a casa de Raabe na muralha com o cordão vermelho na janela */
  const CASA_RAABE = (x, y, cordao) => '<g transform="translate(' + x + ' ' + y + ')"><rect x="0" y="-26" width="30" height="26" fill="#d9b87a" ' + K + ' stroke-width="2"/>' +
    '<rect x="11" y="-18" width="9" height="8" fill="#3a2a1a" stroke="#22303c" stroke-width="1.5"/>' + (cordao ? '<path d="M15 -10 Q13 10 17 34" stroke="#d62f2f" stroke-width="2.6" fill="none"/>' : '') +
    '<path d="M-2 -28 H32" stroke="#c9a66a" stroke-width="4"/><path d="M3 -30 v-3 M8 -30 v-4 M13 -30 v-3" stroke="#c9a54a" stroke-width="2"/></g>';
  const JERICO = (y, cordao) => {
    let casas = '';
    [[100, '#e7d2a0'], [126, '#d9c08a'], [150, '#e9dcb8'], [178, '#d9b87a'], [204, '#e7d2a0']].forEach(([x, c], i) => { casas += D.casa(x, y - 30 - (i % 2) * 6, 22, 18 + (i % 3) * 4, c); });
    return '<path d="M60 ' + (y + 6) + ' Q160 ' + (y - 40) + ' 260 ' + (y + 6) + 'Z" fill="#c9b27a"/>' + casas +
      D.muralha(80, y - 14, 160, 22, '#cfae72') + D.muralha(70, y, 180, 30, '#d9b77a') + CASA_RAABE(214, y - 30, cordao) +
      D.palmeira(40, y + 12, .6) + D.palmeira(284, y + 10, .55);
  };
  const RUINAS = (y) => '<path d="M60 ' + (y + 6) + ' Q160 ' + (y - 40) + ' 260 ' + (y + 6) + 'Z" fill="#c9b27a"/>' +
    [...Array(18)].map((_, i) => '<rect x="' + (66 + i * 10 + (i % 3) * 2) + '" y="' + (y - 4 - (i % 4) * 5) + '" width="13" height="8" rx="1.5" fill="#d9b77a" stroke="#22303c" stroke-width="1.6" transform="rotate(' + ((i * 37) % 50 - 25) + ' ' + (72 + i * 10) + ' ' + (y - i % 4 * 5) + ')"/>').join('') +
    D.palmeira(40, y + 12, .6) + D.palmeira(284, y + 10, .55);
  let atual = null, laco = 0;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    const ACAMPAMENTO = D.ceu('day') + D.morros(110, '#c9b98a', '#b3a06e') + D.chao(140, '#d9c08a') +
      [0, 1, 2, 3, 4, 5].map((i) => D.tenda(20 + i * 52, 150 + (i % 2) * 6, .55, i % 2 ? '#c9a46a' : '#9a6a4a')).join('');
    (async () => {
      await Painel.conversa(el, { arte: ACAMPAMENTO + '<g transform="translate(160 192)">' + JOSUE(1, 'ora') + '</g>',
        titulo: T('As muralhas de Jericó'), quem: T('Deus'), fala: T('Seja forte e corajoso! Não tenha medo, pois o Senhor, o seu Deus, estará com você por onde você andar.'), ref: 'Josué 1:9', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* Raabe e os espias */
      const NOITE = D.ceu('night') + D.estrelas(26, 5, 90) + D.lua(270, 34);
      await Painel.conversa(el, { arte: NOITE + JERICO(150, false) + '<path d="M229 140 Q232 160 228 186" stroke="#c9a46a" stroke-width="2" fill="none"/>' +
          '<g transform="translate(222 196)">' + D.P(0, 0, { c: '#8a7a5a', k: 2, h: 1, s: .45, a: 'cima' }) + '</g><g transform="translate(232 166)">' + RAABE(.45) + '</g>',
        titulo: T('Raabe e os espias'), fala: T('Josué mandou dois espias a Jericó. Raabe os escondeu no terraço, debaixo dos talos de linho, e depois os desceu por uma corda pela janela, porque a casa dela ficava na muralha.'), ref: 'Josué 2:6, 15', botao: T('Continuar') });
      if (!c.vivo()) return;
      const opsR = [T('Um cordão vermelho'), T('Um lenço branco'), T('Uma lamparina acesa')];
      erros += await Painel.escolha(el, { arte: D.ceu('day') + JERICO(150, true), sub: T('Raabe e os espias'), pergunta: T('Que sinal Raabe devia amarrar na janela para a família dela ser salva?'),
        opcoes: nv === 0 ? opsR.slice(0, 2) : opsR, certa: 0, ref: 'Josué 2:18', explica: T('Os espias prometeram: quem estivesse na casa com o cordão vermelho na janela seria salvo.') });
      if (!c.vivo()) return;
      /* o Jordão */
      const RIO = D.ceu('day') + D.morros(96, '#c9b98a', '#a9c27c') + '<path d="M0 120 H320 V200 H0Z" fill="#cdbb86"/>' +
        '<path d="M-10 118 Q60 112 112 120 L118 200 H-10Z" fill="#5fa6d6" ' + K + '/><path d="M330 118 Q260 112 208 120 L202 200 H330Z" fill="#5fa6d6" ' + K + '/>' +
        '<path d="M120 124 Q160 130 200 124 L204 200 H116Z" fill="#c8b07a"/>' + [140, 158, 176, 150, 168].map((x, i) => D.pedra(x, 150 + i * 8, 4 + i % 2 * 2, '#b8ad96')).join('');
      await Painel.conversa(el, { arte: RIO + '<g transform="translate(160 150)">' + CARREGAM(.5) + '</g>' + [0, 1, 2].map((i) => '<g transform="translate(' + (136 + i * 22) + ' ' + (190 - i * 2) + ')">' + D.P(0, 0, { c: ['#b5562a', '#3aa6dd', '#7cc36b'][i], k: i, s: .4 }) + '</g>').join(''),
        titulo: T('O rio Jordão se abre'), fala: T('Quando os sacerdotes que levavam a arca molharam os pés no Jordão, as águas pararam. Eles ficaram firmes no meio do rio, e todo o povo passou em terra seca.'), ref: 'Josué 3:15-17', botao: T('Continuar') });
      if (!c.vivo()) return;
      const opsP = [T('Doze pedras, uma para cada tribo'), T('Uma pedra só, bem grande'), T('Nenhuma: só olharam')];
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.chao(130, '#d9c08a') + D.tenda(50, 150, .5) + D.tenda(270, 152, .5, '#9a6a4a') +
          [...Array(12)].map((_, i) => D.pedra(130 + (i % 4) * 20 + (i >= 8 ? 10 : 0), 186 - Math.floor(i / 4) * 12, 10, ['#b8ad96', '#a39a8a', '#c5baa2'][i % 3])).join(''),
        sub: T('O memorial em Gilgal'), pergunta: T('O que o povo tirou do meio do Jordão para lembrar o que Deus fez?'),
        opcoes: nv === 0 ? opsP.slice(0, 2) : opsP, certa: 0, ref: 'Josué 4:20-22', explica: T('Josué levantou em Gilgal as doze pedras do meio do rio. Quando os filhos perguntassem o que elas significavam, os pais contariam como Deus secou o Jordão.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.chao(150, '#d9c08a') + JERICO(150, true) + '<g transform="translate(60 194)">' + JOSUE(.9, 'aponta') + '</g>',
        titulo: T('O plano de Deus'), quem: T('Deus'), fala: T('Rodeiem a cidade uma vez por dia, durante seis dias. No sétimo dia, rodeiem sete vezes, com os sacerdotes tocando as trombetas. Quando ouvirem o toque longo, todo o povo dará um grande grito.'), ref: 'Josué 6:3-5', botao: T('Começar a marcha') });
      if (!c.vivo()) return;
      erros += await marcha();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.chao(150, '#d9c08a') + RUINAS(150) + '<g transform="translate(130 196)">' + RAABE(.8, 'abertos') + '</g>' +
          [0, 1, 2].map((i) => '<g transform="translate(' + (158 + i * 20) + ' 196)">' + D.P(0, 0, { c: ['#c57b8f', '#7cc36b', '#d9a441'][i], k: 1, s: .55 + (i === 2 ? -.15 : 0) }) + '</g>').join('') +
          '<g transform="translate(250 196)">' + JOSUE(.8, 'abertos', true) + '</g>',
        titulo: T('Raabe foi salva'), fala: T('Os dois espias tiraram da cidade Raabe, o pai, a mãe, os irmãos e todos os da sua casa. Raabe passou a viver no meio do povo de Israel.'), ref: 'Josué 6:23, 25', botao: T('Continuar') });
      if (!c.vivo()) return;
      const ops = [T('Pela fé: o povo obedeceu a Deus e rodeou a cidade durante sete dias'), T('Porque os soldados empurraram as muralhas'), T('Porque houve um terremoto por acaso')];
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.chao(150, '#d9c08a') + RUINAS(150), sub: T('Para pensar'), pergunta: T('Como as muralhas de Jericó caíram?'),
        opcoes: nv === 0 ? ops.slice(0, 2) : ops, certa: 0, ref: 'Hebreus 11:30', explica: T('A Bíblia diz: pela fé caíram as muralhas de Jericó, depois de serem rodeadas durante sete dias. A vitória veio de Deus.') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('josue'); Progresso.lugar('Jericó'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 3 ? 2 : 1, arte: D.ceu('day') + D.chao(150, '#d9c08a') + RUINAS(150) + '<g transform="translate(160 196)">' + JOSUE(.9, 'cima') + '</g>',
        titulo: T('As muralhas caíram!'), texto: T('O povo obedeceu a Deus mesmo sem entender o plano, e Deus deu a vitória. Raabe confiou no Deus de Israel, e a sua família foi salva.'),
        verso: T('Seja forte e corajoso! Não tenha medo, pois o Senhor, o seu Deus, estará com você por onde você andar.'), ref: 'Josué 1:9', deNovo: () => iniciar(el, c) });
    })();

    /* ---------- a marcha: seis dias com uma volta; no sétimo, sete voltas e o grito ---------- */
    function marcha() {
      return new Promise((pronto) => {
        let dia = 1, voltas = 0, andando = false, errosM = 0, fim = false;
        const calmo = window.Interacao && Interacao.calmo && Interacao.calmo();
        const FILA = '<g transform="translate(0 0)">' + SOLDADO(.42) + '</g><g transform="translate(22 0)">' + SOLDADO(.42) + '</g>' +
          [0, 1, 2].map((i) => '<g transform="translate(' + (48 + i * 20) + ' 0)">' + SACERDOTE(.42, true) + '</g>').join('') +
          '<g transform="translate(124 0)">' + CARREGAM(.42) + '</g><g transform="translate(162 0)">' + SOLDADO(.42) + '</g>';
        el.innerHTML = '<div class="jr"><p class="jg-sub">' + c.esc(T('Os homens armados vão à frente, depois os sacerdotes com as trombetas e a arca. O povo marcha em silêncio.')) + ' ' + c.biblia('Josué 6:9-10') + '</p>' +
          '<div class="contador"><span>📅 <b class="jr-dia"></b></span><span>🔄 <b class="jr-voltas"></b></span></div>' +
          '<div class="jr-palco"><svg class="jr-svg" viewBox="0 0 320 200" role="img" aria-label="' + c.esc(T('A marcha ao redor de Jericó')) + '">' + D.ceu('day') + D.morros(100, '#c9b98a', '#b3a06e') +
          '<path d="M0 120 H320 V200 H0Z" fill="#d9c08a"/><g class="jr-cidade">' + JERICO(150, true) + '</g>' +
          '<path d="M-10 186 Q160 176 330 186" stroke="#c9b27a" stroke-width="16" fill="none" opacity=".6"/><g class="jr-fila">' + FILA + '</g></svg></div>' +
          '<p class="jr-msg" role="status" aria-live="polite"></p><div class="btns jr-bts"></div></div>';
        const fila = el.querySelector('.jr-fila'), msg = el.querySelector('.jr-msg'), bts = el.querySelector('.jr-bts');
        const pos = (x) => fila.setAttribute('transform', 'translate(' + x.toFixed(1) + ' 186)');
        pos(-200);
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
            pos(-200 + k * 540);
            if (k < 1) { laco = requestAnimationFrame(passo); return; }
            pos(-200); andando = false; voltas++;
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
            el.querySelector('.jr-cidade').innerHTML = RUINAS(150); pos(60); c.som('acerto');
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
