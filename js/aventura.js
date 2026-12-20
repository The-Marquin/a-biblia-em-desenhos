/* Aventura no tempo de Jesus: um mini mundo aberto (Belém, Nazaré, rio Jordão, mar da Galileia,
   o monte e Jerusalém), com 6 fases. Cada fase tem um guia e provas diferentes: quiz, montar o versículo,
   pôr a história em ordem e juntar coisas pelo mapa. O progresso fica guardado no aparelho. */
{
  const T = window.I18N ? I18N.t : (s, v) => v ? s.replace(/\{(\w+)\}/g, (m, n) => v[n]) : s;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const app = document.getElementById('aventura-app');
  if (app && window.PARTES) iniciar();

  function iniciar() {
    if (window.I18N) I18N.dados();
    const VOZ = window.Interacao;
    const som = (n) => { try { VOZ && VOZ.som[n] && VOZ.som[n](); } catch (e) { } };
    const embaralhar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const cenaPt = (t) => { let r = null; PARTES.forEach((p) => p.cenas.forEach((c) => { if ((c.tPt || c.t) === t) r = c; })); return r; };

    /* ---------- o mundo ---------- */
    const W = 1800, H = 1400;
    const LAGO = { x: 1480, y: 300, rx: 230, ry: 160 };
    const RIO = [[1480, 440], [1470, 600], [1500, 720], [1460, 840], [1500, 960], [1480, 1100], [1510, 1400]];
    const PONTE = { y: 900, h: 46 };
    const ESTRADAS = [
      [[600, 1230], [480, 1150], [700, 1080], [770, 1000]],
      [[900, 905], [860, 700], [760, 520], [690, 340]],
      [[690, 340], [850, 420], [1000, 520], [1200, 420]],
      [[1200, 420], [1300, 520], [1390, 650], [1400, 800], [1420, 900], [1560, 900], [1620, 980]],
      [[1420, 900], [1150, 950], [1040, 990]]
    ];
    const AREIA = [[520, 1150, 300, 220], [930, 1020, 330, 230], [1650, 1150, 200, 300]];
    const CASAS = [
      [600, 230, 60, 44, '#f1dcae'], [690, 210, 54, 50, '#e9cf9e'], [760, 300, 58, 40, '#f1dcae'], [560, 330, 50, 40, '#e9cf9e'],
      [1150, 330, 60, 44, '#f1dcae'], [1210, 300, 50, 50, '#e9cf9e'], [1120, 400, 56, 40, '#e9cf9e'],
      [400, 1090, 56, 44, '#f1dcae'], [560, 1060, 50, 40, '#e9cf9e'],
      [800, 940, 56, 50, '#f1dcae'], [990, 950, 50, 46, '#e9cf9e'], [820, 1040, 60, 40, '#e9cf9e'], [960, 1050, 54, 44, '#f1dcae']
    ];
    const OLIVEIRAS = [[300, 300], [380, 220], [880, 300], [960, 380], [320, 700], [420, 800], [600, 640], [1240, 700], [1300, 1000], [700, 860], [1180, 1250], [300, 1300], [820, 1300], [1650, 640], [1700, 760], [1100, 760], [520, 520]];
    const PALMEIRAS = [[350, 1180], [640, 1180], [1340, 760], [1560, 820], [1185, 525], [1720, 520], [1060, 1180]];
    const ARBUSTOS = [[740, 690], [780, 720], [720, 740], [800, 680], [1160, 640], [880, 470]];
    const MONTE = { x: 1000, y: 540, rx: 170, ry: 110 };
    const NOMES = [['Nazaré', 680, 170], ['Cafarnaum', 1170, 270], ['Mar da Galileia', 1480, 300], ['Rio Jordão', 1555, 1060], ['Belém', 480, 1010], ['Jerusalém', 900, 870], ['O monte', 1000, 405]];

    /* ---------- as fases ---------- */
    const FASES = [
      { id: 'belem', nome: 'Belém: Jesus nasce', ref: 'Lucas 2 · Mateus 2', guia: { nome: 'O anjo', x: 300, y: 1220, roupa: '#fffaf0', asas: 1, fala: 'Não tenham medo! Trago boas notícias de grande alegria: hoje, na cidade de Davi, nasceu o Salvador, Cristo, o Senhor. Vocês vão achar o menino envolto em panos e deitado numa manjedoura.' },
        provas: [
          { id: 'rebanho', tipo: 'coleta', titulo: 'O rebanho dos pastores', itens: [['ovelha', 150, 1185], ['ovelha', 110, 1330], ['ovelha', 230, 1350], ['ovelha', 380, 1300]], fim: 'Os pastores foram depressa a Belém e acharam Maria, José e o menino deitado na manjedoura!' },
          { id: 'manjedoura', tipo: 'quiz', x: 500, y: 1225, p: 'Onde Maria colocou o menino Jesus quando ele nasceu?', o: ['Numa manjedoura', 'Num palácio', 'Num barco'], ref: 'Lucas 2:7' },
          { id: 'nasceu', tipo: 'verso', x: 590, y: 1300, cena: 'Nasce Jesus', titulo: 'Monte o versículo' },
          { id: 'magos', tipo: 'ordem', x: 400, y: 1130, titulo: 'A viagem dos magos', itens: ['Os magos veem a estrela no Oriente', 'Em Jerusalém, perguntam ao rei Herodes onde nasceu o rei', 'A estrela vai à frente deles até Belém', 'Entram na casa e adoram o menino', 'Avisados em sonho, voltam por outro caminho'] },
          { id: 'presentes', tipo: 'coleta', titulo: 'Os presentes dos magos', itens: [['ouro', 205, 1040], ['incenso', 160, 1100], ['mirra', 250, 1110]], fim: 'Ouro, incenso e mirra para o Rei que nasceu!' }
        ] },
      { id: 'nazare', nome: 'Nazaré: o menino cresce', ref: 'Lucas 2', guia: { nome: 'José', x: 720, y: 360, roupa: '#c98a52', barba: 1, fala: 'Jesus cresceu aqui em Nazaré, me ajudando na carpintaria. Ele crescia em sabedoria e todos se admiravam dele. Venha aprender!' },
        provas: [
          { id: 'cresce', tipo: 'verso', x: 560, y: 400, cena: 'Jesus no templo aos doze anos', titulo: 'Monte o versículo' },
          { id: 'templo', tipo: 'quiz', x: 800, y: 260, p: 'Quando Jesus tinha 12 anos, onde Maria e José o encontraram?', o: ['No templo, com os mestres', 'No mercado', 'Na beira do mar'], ref: 'Lucas 2:46' }
        ] },
      { id: 'jordao', nome: 'Rio Jordão: o batismo', ref: 'Mateus 3', guia: { nome: 'João Batista', x: 1380, y: 780, roupa: '#8a6a4a', barba: 1, fala: 'Preparem o caminho do Senhor! Eu batizo com água, mas vem alguém mais poderoso do que eu. Olhem, é Jesus!' },
        provas: [
          { id: 'batismo', tipo: 'ordem', x: 1330, y: 690, titulo: 'O batismo de Jesus', itens: ['Jesus chega ao rio Jordão', 'João batiza Jesus no rio', 'O Espírito desce como uma pomba', 'Uma voz do céu diz: Este é o meu Filho amado'] },
          { id: 'pomba', tipo: 'quiz', x: 1380, y: 880, p: 'O que desceu sobre Jesus quando ele saiu da água?', o: ['O Espírito Santo, como uma pomba', 'Uma águia', 'Uma chuva forte'], ref: 'Mateus 3:16' }
        ] },
      { id: 'galileia', nome: 'Mar da Galileia: pescadores de gente', ref: 'Lucas 5', guia: { nome: 'Pedro', x: 1270, y: 460, roupa: '#4f7a9a', barba: 1, fala: 'Pescamos a noite toda e não pegamos nada... Mas Jesus mandou lançar a rede de novo, e veio peixe demais! Ajude a juntar os peixes.' },
        provas: [
          { id: 'peixes', tipo: 'coleta', titulo: 'A pesca maravilhosa', itens: [['peixe', 1228, 300], ['peixe', 1232, 380], ['peixe', 1290, 472], ['peixe', 1380, 484], ['peixe', 1418, 486]], fim: 'Jesus disse: de agora em diante você vai pescar gente!' },
          { id: 'sigam', tipo: 'verso', x: 1130, y: 480, cena: 'Venham, sigam-me', titulo: 'Monte o versículo' },
          { id: 'tempestade', tipo: 'quiz', x: 1340, y: 540, p: 'O que Jesus fez quando veio uma tempestade no mar?', o: ['Mandou o vento e o mar se acalmarem', 'Pulou na água', 'Voltou para casa'], ref: 'Marcos 4:39' }
        ] },
      { id: 'monte', nome: 'O monte: pães e peixes', ref: 'João 6', guia: { nome: 'O menino do lanche', x: 1000, y: 668, roupa: '#f4c66a', crianca: 1, fala: 'Tem muita gente com fome aqui! Eu tenho cinco pães e dois peixes. Junte tudo e leve para Jesus: ele vai multiplicar!' },
        provas: [
          { id: 'lanche', tipo: 'coleta', titulo: 'Cinco pães e dois peixes', itens: [['pao', 880, 510], ['pao', 1080, 490], ['pao', 1130, 610], ['pao', 900, 665], ['pao', 1010, 445], ['peixe', 845, 600], ['peixe', 1160, 545]], fim: 'Mais de cinco mil pessoas comeram, e ainda sobraram doze cestos!' },
          { id: 'ovelha', tipo: 'coleta', titulo: 'A ovelha perdida', itens: [['ovelha', 760, 712]], fim: 'Jesus é o bom pastor: ele procura cada ovelha até achar!' },
          { id: 'samaritano', tipo: 'quiz', x: 1130, y: 700, p: 'Na história que Jesus contou, quem ajudou o homem ferido na estrada?', o: ['Um samaritano', 'Um sacerdote', 'Ninguém'], ref: 'Lucas 10:33' }
        ] },
      { id: 'jerusalem', nome: 'Jerusalém: a cruz e o túmulo vazio', ref: 'Mateus 21–28', guia: { nome: 'Maria Madalena', x: 1090, y: 1060, roupa: '#9fc7e0', mulher: 1, fala: 'Jesus entrou em Jerusalém, morreu na cruz por nós e foi sepultado... Mas venha ver o túmulo!' },
        provas: [
          { id: 'hosana', tipo: 'quiz', x: 840, y: 1000, p: 'Como o povo recebeu Jesus quando ele entrou em Jerusalém?', o: ['Com ramos, gritando Hosana!', 'Com espadas', 'Em silêncio'], ref: 'Mateus 21:9' },
          { id: 'amor', tipo: 'verso', x: 1000, y: 1110, cena: 'Nicodemos visita Jesus à noite', titulo: 'Monte o versículo' },
          { id: 'tumulo', tipo: 'final', x: 1215, y: 1100, titulo: 'O túmulo vazio' }
        ] }
    ];
    const LUGAR = [['Belém', 'pastores', 'magos'], ['Nazaré', 'jose'], ['Rio Jordão', 'joao-batista'], ['Mar da Galileia', 'pedro'], ['O monte', 'menino'], ['Jerusalém', 'maria-madalena']];
    const TOTAL = FASES.reduce((n, f) => n + f.provas.length, 0);

    /* ---------- progresso ---------- */
    const CHAVE = 'bd-aventura';
    const novo = () => ({ feitas: [], pegos: {}, falou: [], x: 640, y: 1250 });
    let est = novo();
    try { est = Object.assign(novo(), JSON.parse(localStorage.getItem(CHAVE)) || {}); } catch (e) { }
    const guardar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(est)); } catch (e) { } };
    const feita = (p) => est.feitas.includes(p.id);
    const faseCompleta = (f) => f.provas.every(feita);
    const faseAtual = () => { const i = FASES.findIndex((f) => !faseCompleta(f)); return i < 0 ? FASES.length : i; };
    /* quem já tinha jogado antes de Belém ganhar provas novas continua com as fases seguintes abertas */
    const liberada = (i) => i <= faseAtual() || est.falou.includes(FASES[i].id) || FASES[i].provas.some(feita);

    /* ---------- tela ---------- */
    app.innerHTML = `<div class="av">
      <div class="av-hud"><div><b id="av-fase"></b><small id="av-prog"></small></div>
        <div class="av-bts"><button class="chip" type="button" id="av-ajuda">${esc(T('Como jogar'))}</button><button class="chip" type="button" id="av-reset">${esc(T('Recomeçar'))}</button></div></div>
      <div class="av-palco"><canvas id="av-tela" aria-label="${esc(T('Mapa da aventura'))}"></canvas>
        <div class="av-coleta" id="av-coleta" hidden></div>
        <div class="av-painel" id="av-painel" hidden></div></div>
      <div class="dpad" role="group" aria-label="${esc(T('Andar'))}">${[['c', '▲', 'Para cima'], ['e', '◀', 'Para a esquerda'], ['d', '▶', 'Para a direita'], ['b', '▼', 'Para baixo']].map((b) => `<button class="btn clara dpad-${b[0]}" type="button" data-k="${b[0]}" aria-label="${esc(T(b[2]))}">${b[1]}</button>`).join('')}</div>
      <p class="av-dica">${esc(T('Toque no mapa (ou use as setas do teclado) para andar. Chegue perto das pessoas e das estrelas.'))}</p>
    </div>`;
    const cv = app.querySelector('#av-tela'), ctx = cv.getContext('2d');
    const painel = app.querySelector('#av-painel'), hudColeta = app.querySelector('#av-coleta');
    let cw = 0, ch = 0, zoom = 1, dpr = 1;
    function medir() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = cv.parentElement.clientWidth;
      ch = Math.round(cw < 600 ? Math.min(cw * 1.2, innerHeight * .68) : Math.min(cw * .6, innerHeight * .72));
      cv.style.height = ch + 'px';
      cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
      zoom = cw / (cw < 600 ? 430 : 760);
    }
    medir();
    addEventListener('resize', medir);

    /* ---------- jogador e câmera ---------- */
    const jog = { x: est.x, y: est.y, dir: 1, passo: 0, alvo: null };
    const cam = { x: jog.x, y: jog.y };
    const teclas = {};
    addEventListener('keydown', (e) => {
      if (app.closest('section').hidden || !painel.hidden) return;
      const k = { ArrowLeft: 'e', ArrowRight: 'd', ArrowUp: 'c', ArrowDown: 'b', a: 'e', d: 'd', w: 'c', s: 'b', A: 'e', D: 'd', W: 'c', S: 'b' }[e.key];
      if (k) { teclas[k] = true; jog.alvo = null; e.preventDefault(); }
    });
    /* botões em cruz na tela (aparecem só em telas de toque) */
    app.querySelectorAll('.dpad button').forEach((b) => {
      const k = b.dataset.k;
      b.addEventListener('pointerdown', (e) => { if (!painel.hidden) return; teclas[k] = true; jog.alvo = null; e.preventDefault(); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => b.addEventListener(ev, () => { teclas[k] = false; }));
    });
    addEventListener('keyup', (e) => { const k = { ArrowLeft: 'e', ArrowRight: 'd', ArrowUp: 'c', ArrowDown: 'b', a: 'e', d: 'd', w: 'c', s: 'b', A: 'e', D: 'd', W: 'c', S: 'b' }[e.key]; if (k) teclas[k] = false; });
    let segurando = false;
    const paraMundo = (e) => { const r = cv.getBoundingClientRect(); return { x: cam.x + (e.clientX - r.left - cw / 2) / zoom, y: cam.y + (e.clientY - r.top - ch / 2) / zoom }; };
    cv.addEventListener('pointerdown', (e) => { segurando = true; jog.alvo = paraMundo(e); try { cv.setPointerCapture(e.pointerId); } catch (er) { } });
    cv.addEventListener('pointermove', (e) => { if (segurando) jog.alvo = paraMundo(e); });
    const solta = () => { segurando = false; };
    cv.addEventListener('pointerup', solta); cv.addEventListener('pointercancel', solta);

    /* água: o lago e o rio só se atravessam pela ponte */
    function rioX(y) {
      for (let i = 0; i < RIO.length - 1; i++) { const a = RIO[i], b = RIO[i + 1]; if (y >= a[1] && y <= b[1]) return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); }
      return -999;
    }
    function bloqueado(x, y) {
      if (x < 20 || y < 20 || x > W - 20 || y > H - 20) return true;
      const lx = (x - LAGO.x) / (LAGO.rx + 8), ly = (y - LAGO.y) / (LAGO.ry + 8);
      if (lx * lx + ly * ly < 1) return true;
      if (y > RIO[0][1] && Math.abs(x - rioX(y)) < 30 && Math.abs(y - PONTE.y) > PONTE.h / 2) return true;
      return false;
    }

    /* ---------- itens para juntar ---------- */
    function itensAtivos() {
      const out = [];
      FASES.forEach((f, fi) => {
        if (!liberada(fi)) return;
        f.provas.forEach((p) => {
          if (p.tipo !== 'coleta' || feita(p)) return;
          const pegos = est.pegos[p.id] || [];
          p.itens.forEach((it, k) => { if (!pegos.includes(k)) out.push({ p, k, tipo: it[0], x: it[1], y: it[2] }); });
        });
      });
      return out;
    }
    function coletaEmAndamento() {
      const f = FASES[faseAtual()]; if (!f) return null;
      return f.provas.find((p) => p.tipo === 'coleta' && !feita(p) && (est.pegos[p.id] || []).length) || null;
    }

    /* ---------- o que fazer agora (para a seta) ---------- */
    function objetivo() {
      const fi = faseAtual(), f = FASES[fi]; if (!f) return null;
      if (!est.falou.includes(f.id)) return { x: f.guia.x, y: f.guia.y, n: f.guia.nome };
      const p = f.provas.find((q) => !feita(q));
      if (!p) return null;
      if (p.tipo === 'coleta') { const pegos = est.pegos[p.id] || []; const k = p.itens.findIndex((_, i) => !pegos.includes(i)); return { x: p.itens[k][1], y: p.itens[k][2], n: p.titulo }; }
      return { x: p.x, y: p.y, n: p.titulo || T('Prova') };
    }

    /* ---------- desenho ---------- */
    const t0 = performance.now();
    function caminho(pts) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; ctx.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); }
    function pessoa(x, y, o, t) {
      const s = o.crianca ? .78 : 1, bob = Math.sin(t * 3 + x) * 1.2;
      ctx.save(); ctx.translate(x, y + bob); ctx.scale(s, s);
      ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(0, 2, 13, 4, 0, 0, 7); ctx.fill();
      ctx.lineWidth = 2.2; ctx.strokeStyle = '#22303c'; ctx.lineJoin = 'round';
      if (o.asas) { ctx.fillStyle = '#fff'; [-1, 1].forEach((l) => { ctx.beginPath(); ctx.moveTo(l * 5, -30); ctx.quadraticCurveTo(l * 30, -50, l * 26, -12); ctx.quadraticCurveTo(l * 16, -20, l * 5, -22); ctx.closePath(); ctx.fill(); ctx.stroke(); }); }
      ctx.fillStyle = o.roupa; ctx.beginPath(); ctx.moveTo(-8, -32); ctx.quadraticCurveTo(0, -36, 8, -32); ctx.lineTo(12, 0); ctx.lineTo(-12, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (o.faixa) { ctx.strokeStyle = o.faixa; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(-9, -18); ctx.lineTo(9, -20); ctx.stroke(); ctx.strokeStyle = '#22303c'; ctx.lineWidth = 2.2; }
      ctx.fillStyle = o.pele || '#c98d62'; ctx.beginPath(); ctx.arc(0, -41, 8.5, 0, 7); ctx.fill(); ctx.stroke();
      if (o.mulher) { ctx.fillStyle = o.veu || '#7a3a8a'; ctx.beginPath(); ctx.arc(0, -43, 9.5, Math.PI, 0); ctx.lineTo(10, -30); ctx.lineTo(-10, -30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = o.pele || '#c98d62'; ctx.beginPath(); ctx.arc(0, -40, 6.5, 0, 7); ctx.fill(); }
      else { ctx.fillStyle = '#3a2414'; ctx.beginPath(); ctx.arc(0, -43, 8.6, Math.PI * 1.05, Math.PI * 1.95); ctx.fill(); }
      if (o.turbante) { ctx.fillStyle = o.turbante; ctx.beginPath(); ctx.ellipse(0, -48, 10.5, 6.5, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ffc83a'; ctx.beginPath(); ctx.arc(0, -50, 2.2, 0, 7); ctx.fill(); }
      if (o.cajado) { ctx.strokeStyle = '#7a4a24'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(14, 2); ctx.lineTo(14, -50); ctx.arc(9, -50, 5, 0, Math.PI, true); ctx.stroke(); ctx.strokeStyle = '#22303c'; ctx.lineWidth = 2.2; }
      if (o.barba) { ctx.fillStyle = o.barbaCor || '#3a2414'; ctx.beginPath(); ctx.moveTo(-7, -40); ctx.quadraticCurveTo(0, -27, 7, -40); ctx.quadraticCurveTo(0, -35, -7, -40); ctx.fill(); }
      ctx.fillStyle = '#22303c'; ctx.beginPath(); ctx.arc(-3 * (o.dir || 1), -42, 1.3, 0, 7); ctx.arc(3 * (o.dir || 1) + (o.dir ? 2 : 0), -42, 1.3, 0, 7); ctx.fill();
      ctx.restore();
    }
    function estrela(x, y, r, cor) {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
      ctx.closePath(); ctx.fillStyle = cor; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#22303c'; ctx.stroke();
    }
    function item(tipo, x, y, t) {
      const b = Math.sin(t * 4 + x) * 3;
      ctx.save(); ctx.translate(x, y + b); ctx.lineWidth = 2; ctx.strokeStyle = '#22303c';
      ctx.fillStyle = 'rgba(255,240,150,.45)'; ctx.beginPath(); ctx.arc(0, -8, 18 + Math.sin(t * 5) * 2, 0, 7); ctx.fill();
      if (tipo === 'presente') { ctx.fillStyle = '#e8503a'; ctx.fillRect(-10, -18, 20, 16); ctx.strokeRect(-10, -18, 20, 16); ctx.fillStyle = '#ffc83a'; ctx.fillRect(-2, -18, 4, 16); ctx.fillRect(-10, -12, 20, 4); }
      else if (tipo === 'peixe') { ctx.fillStyle = '#7fb4e0'; ctx.beginPath(); ctx.ellipse(0, -9, 12, 6, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(11, -9); ctx.lineTo(19, -15); ctx.lineTo(19, -3); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#22303c'; ctx.beginPath(); ctx.arc(-6, -10, 1.4, 0, 7); ctx.fill(); }
      else if (tipo === 'pao') { ctx.fillStyle = '#e0a85a'; ctx.beginPath(); ctx.ellipse(0, -9, 12, 7, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-5, -14); ctx.lineTo(-3, -5); ctx.moveTo(1, -15); ctx.lineTo(3, -5); ctx.stroke(); }
      else if (tipo === 'ouro') { ctx.fillStyle = '#ffc83a'; ctx.fillRect(-11, -16, 22, 13); ctx.strokeRect(-11, -16, 22, 13); ctx.fillStyle = '#e0a52a'; ctx.beginPath(); ctx.moveTo(-12, -16); ctx.quadraticCurveTo(0, -26, 12, -16); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff3b0'; ctx.fillRect(-2, -14, 4, 5); }
      else if (tipo === 'incenso') { ctx.fillStyle = '#b98a5a'; ctx.beginPath(); ctx.moveTo(-9, -14); ctx.lineTo(9, -14); ctx.lineTo(6, -2); ctx.lineTo(-6, -2); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f3e6c8'; ctx.beginPath(); ctx.ellipse(0, -15, 7, 3, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(120,120,140,.7)'; ctx.beginPath(); ctx.moveTo(0, -18); ctx.quadraticCurveTo(-5 + Math.sin(t * 3) * 2, -24, 0, -30); ctx.quadraticCurveTo(5, -35, 1, -40); ctx.stroke(); }
      else if (tipo === 'mirra') { ctx.fillStyle = '#c98a52'; ctx.beginPath(); ctx.moveTo(-3, -26); ctx.lineTo(3, -26); ctx.lineTo(3, -20); ctx.quadraticCurveTo(10, -16, 8, -6); ctx.quadraticCurveTo(0, 0, -8, -6); ctx.quadraticCurveTo(-10, -16, -3, -20); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#7a4a24'; ctx.fillRect(-4, -30, 8, 4); }
      else if (tipo === 'ovelha') { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(0, -10, 13, 9, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#22303c'; ctx.beginPath(); ctx.ellipse(12, -13, 5, 4, 0, 0, 7); ctx.fill(); ctx.fillRect(-7, -3, 3, 6); ctx.fillRect(5, -3, 3, 6); }
      ctx.restore();
    }
    function camelo(x, y, d, t) {
      const b = Math.sin(t * 1.2 + x) * 1;
      ctx.save(); ctx.translate(x, y); ctx.scale(d, 1);
      ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.beginPath(); ctx.ellipse(0, 2, 30, 5, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = '#22303c'; ctx.lineWidth = 2.2; ctx.fillStyle = '#c9a06a';
      [-18, -10, 12, 20].forEach((lx) => { ctx.fillRect(lx - 2.5, -22, 5, 24); ctx.strokeRect(lx - 2.5, -22, 5, 24); });
      ctx.beginPath(); ctx.moveTo(-26, -22); ctx.quadraticCurveTo(-24, -40, -10, -40); ctx.quadraticCurveTo(0, -56, 10, -40); ctx.quadraticCurveTo(24, -40, 26, -24); ctx.quadraticCurveTo(0, -16, -26, -22); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(22, -32); ctx.quadraticCurveTo(34, -36, 34, -52 + b); ctx.lineTo(42, -54 + b); ctx.quadraticCurveTo(46, -50 + b, 40, -47 + b); ctx.quadraticCurveTo(42, -32, 26, -24); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#b2402e'; ctx.fillRect(-14, -46, 20, 8); ctx.strokeRect(-14, -46, 20, 8); ctx.fillStyle = '#ffc83a'; ctx.fillRect(-14, -40, 20, 2);
      ctx.fillStyle = '#22303c'; ctx.beginPath(); ctx.arc(39, -51 + b, 1.3, 0, 7); ctx.fill();
      ctx.restore();
    }
    function casa(c) {
      const [x, y, w, h, cor] = c;
      ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.fillRect(x - w / 2 + 6, y - 2, w, 8);
      ctx.fillStyle = cor; ctx.strokeStyle = '#22303c'; ctx.lineWidth = 2.5; ctx.fillRect(x - w / 2, y - h, w, h); ctx.strokeRect(x - w / 2, y - h, w, h);
      ctx.fillStyle = '#d9b77a'; ctx.fillRect(x - w / 2 - 3, y - h - 6, w + 6, 7); ctx.strokeRect(x - w / 2 - 3, y - h - 6, w + 6, 7);
      ctx.fillStyle = '#7a4a24'; ctx.fillRect(x - 7, y - 20, 14, 20); ctx.strokeRect(x - 7, y - 20, 14, 20);
      ctx.fillStyle = '#3a4a5c'; ctx.fillRect(x + w / 2 - 18, y - h + 10, 9, 9);
    }
    function arvore(x, y, t) {
      ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.beginPath(); ctx.ellipse(x + 4, y, 20, 5, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#8a5a33'; ctx.strokeStyle = '#22303c'; ctx.lineWidth = 2.2; ctx.fillRect(x - 4, y - 22, 8, 22); ctx.strokeRect(x - 4, y - 22, 8, 22);
      const s = Math.sin(t * 1.5 + x) * 1.5;
      ctx.fillStyle = '#6f9c4f'; ctx.beginPath(); ctx.arc(x - 10 + s, y - 32, 14, 0, 7); ctx.arc(x + 10 + s, y - 34, 14, 0, 7); ctx.arc(x + s, y - 46, 15, 0, 7); ctx.fill();
      ctx.fillStyle = '#8fbf6a'; ctx.beginPath(); ctx.arc(x - 6 + s, y - 48, 6, 0, 7); ctx.fill();
    }
    function palmeira(x, y, t) {
      const s = Math.sin(t * 1.4 + x) * 2;
      ctx.strokeStyle = '#a0703f'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 4, y - 30, x + 2 + s, y - 56); ctx.stroke();
      ctx.fillStyle = '#4f9a45'; ctx.strokeStyle = '#22303c'; ctx.lineWidth = 2;
      [[-30, -46], [32, -46], [-20, -74], [24, -74]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.moveTo(x + 2 + s, y - 56); ctx.quadraticCurveTo(x + dx * .5 + s, y + dy - 10, x + dx + s, y + dy); ctx.quadraticCurveTo(x + dx * .4 + s, y + dy + 4, x + 2 + s, y - 54); ctx.fill(); ctx.stroke(); });
    }

    function desenhar(t) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#9fd08a'; ctx.fillRect(0, 0, cw, ch);
      ctx.save(); ctx.translate(cw / 2, ch / 2); ctx.scale(zoom, zoom); ctx.translate(-cam.x, -cam.y);
      ctx.fillStyle = '#a9d692'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#93c47c'; for (let x = 40; x < W; x += 90) for (let y = 40; y < H; y += 80) { ctx.beginPath(); ctx.arc(x + (y % 160 ? 30 : 0), y, 3, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#ecd8a4'; AREIA.forEach(([x, y, rx, ry]) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); });
      /* o monte */
      ctx.fillStyle = '#86bb6c'; ctx.strokeStyle = '#5f9a4c'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(MONTE.x, MONTE.y, MONTE.rx, MONTE.ry, 0, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#76ad5d'; ctx.beginPath(); ctx.ellipse(MONTE.x, MONTE.y - 14, MONTE.rx * .55, MONTE.ry * .5, 0, 0, 7); ctx.fill();
      /* estradas */
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ESTRADAS.forEach((e) => { caminho(e); ctx.strokeStyle = '#d8bf86'; ctx.lineWidth = 30; ctx.stroke(); caminho(e); ctx.strokeStyle = '#ecd9a8'; ctx.lineWidth = 22; ctx.stroke(); });
      /* lago e rio */
      ctx.fillStyle = '#3d8fd1'; ctx.strokeStyle = '#22303c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(LAGO.x, LAGO.y, LAGO.rx, LAGO.ry, 0, 0, 7); ctx.fill(); ctx.stroke();
      caminho(RIO); ctx.strokeStyle = '#22303c'; ctx.lineWidth = 50; ctx.stroke(); caminho(RIO); ctx.strokeStyle = '#3d8fd1'; ctx.lineWidth = 44; ctx.stroke();
      ctx.strokeStyle = '#a7dcf6'; ctx.lineWidth = 2.5;
      for (let i = 0; i < 12; i++) { const ox = LAGO.x - 150 + (i * 97) % 300, oy = LAGO.y - 90 + (i * 53) % 180, m = Math.sin(t * 2 + i) * 4; ctx.beginPath(); ctx.moveTo(ox + m, oy); ctx.quadraticCurveTo(ox + 8 + m, oy - 5, ox + 16 + m, oy); ctx.stroke(); }
      /* ponte */
      const px = rioX(PONTE.y);
      ctx.fillStyle = '#a66a3a'; ctx.strokeStyle = '#22303c'; ctx.lineWidth = 2.5; ctx.fillRect(px - 40, PONTE.y - PONTE.h / 2, 80, PONTE.h); ctx.strokeRect(px - 40, PONTE.y - PONTE.h / 2, 80, PONTE.h);
      ctx.beginPath(); for (let k = -30; k <= 30; k += 12) { ctx.moveTo(px + k, PONTE.y - PONTE.h / 2); ctx.lineTo(px + k, PONTE.y + PONTE.h / 2); } ctx.stroke();
      /* barcos */
      [[1330, 360], [1560, 250]].forEach(([x, y], i) => { const b = Math.sin(t * 2 + i) * 3; ctx.fillStyle = '#a66a3a'; ctx.beginPath(); ctx.moveTo(x - 30, y + b); ctx.lineTo(x + 30, y + b); ctx.lineTo(x + 20, y + 14 + b); ctx.lineTo(x - 20, y + 14 + b); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y + b); ctx.lineTo(x, y - 40 + b); ctx.stroke(); ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.moveTo(x + 2, y - 38 + b); ctx.lineTo(x + 24, y - 6 + b); ctx.lineTo(x + 2, y - 6 + b); ctx.closePath(); ctx.fill(); ctx.stroke(); });
      /* Jerusalém: muralha e templo */
      ctx.strokeStyle = '#b8955a'; ctx.lineWidth = 12; ctx.strokeRect(760, 900, 280, 180); ctx.strokeStyle = '#22303c'; ctx.lineWidth = 2; ctx.strokeRect(754, 894, 292, 192); ctx.strokeRect(766, 906, 268, 168);
      ctx.fillStyle = '#a9d692'; ctx.fillRect(880, 880, 40, 30); ctx.fillRect(740, 985, 30, 40); ctx.fillRect(1030, 970, 30, 40);
      ctx.fillStyle = '#f3e6c8'; ctx.strokeStyle = '#22303c'; ctx.lineWidth = 2.5; ctx.fillRect(860, 930, 80, 50); ctx.strokeRect(860, 930, 80, 50);
      ctx.fillStyle = '#ffc83a'; ctx.beginPath(); ctx.moveTo(850, 930); ctx.lineTo(900, 905); ctx.lineTo(950, 930); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fffaf0'; for (let k = 0; k < 4; k++) { ctx.fillRect(868 + k * 18, 938, 7, 42); ctx.strokeRect(868 + k * 18, 938, 7, 42); }
      /* Gólgota e o túmulo */
      ctx.fillStyle = '#c9b27a'; ctx.beginPath(); ctx.ellipse(1150, 975, 70, 34, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#22303c'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.strokeStyle = '#7a4a24'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1150, 975); ctx.lineTo(1150, 925); ctx.moveTo(1136, 940); ctx.lineTo(1164, 940); ctx.stroke();
      ctx.fillStyle = '#a39a8a'; ctx.strokeStyle = '#22303c'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(1215, 1090, 40, Math.PI, 0); ctx.lineTo(1255, 1100); ctx.lineTo(1175, 1100); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#22303c'; ctx.beginPath(); ctx.arc(1215, 1094, 15, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#b8ad9a'; ctx.beginPath(); ctx.arc(1262, 1086, 15, 0, 7); ctx.fill(); ctx.stroke();
      /* Belém: estrebaria, manjedoura e a estrela */
      ctx.fillStyle = '#c98a52'; ctx.fillRect(470, 1090, 80, 50); ctx.strokeRect(470, 1090, 80, 50);
      ctx.fillStyle = '#a0652a'; ctx.beginPath(); ctx.moveTo(460, 1092); ctx.lineTo(510, 1062); ctx.lineTo(560, 1092); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e7c27a'; ctx.fillRect(492, 1118, 36, 14); ctx.strokeRect(492, 1118, 36, 14);
      ctx.fillStyle = '#f2c9a2'; ctx.beginPath(); ctx.arc(510, 1116, 6, 0, 7); ctx.fill(); ctx.stroke();
      estrela(510, 1020 + Math.sin(t * 2) * 4, 14, '#ffe27a');
      /* o campo dos pastores: a fogueira */
      ctx.fillStyle = '#7a7268'; [[-12, 0], [12, 0], [0, 6], [-6, -5], [7, -5]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.arc(255 + dx, 1290 + dy, 4, 0, 7); ctx.fill(); });
      const fg = Math.sin(t * 9) * 2; ctx.fillStyle = '#f08a2a'; ctx.beginPath(); ctx.moveTo(245, 1290); ctx.quadraticCurveTo(250, 1272 + fg, 255, 1262 + fg); ctx.quadraticCurveTo(262, 1274 - fg, 265, 1290); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#ffd35a'; ctx.beginPath(); ctx.moveTo(250, 1290); ctx.quadraticCurveTo(255, 1278 - fg, 260, 1290); ctx.closePath(); ctx.fill();
      /* casas, árvores */
      CASAS.forEach(casa);
      /* carpintaria de José */
      ctx.fillStyle = '#a66a3a'; ctx.fillRect(740, 350, 40, 8); ctx.strokeRect(740, 350, 40, 8);
      ARBUSTOS.forEach(([x, y]) => { ctx.fillStyle = '#5aa64b'; ctx.strokeStyle = '#22303c'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x - 10, y, 13, 0, 7); ctx.arc(x + 10, y, 13, 0, 7); ctx.arc(x, y - 10, 14, 0, 7); ctx.fill(); });
      /* a multidão no monte */
      for (let k = 0; k < 14; k++) { const x = 885 + (k % 5) * 52 + (Math.floor(k / 5) % 2) * 24, y = 495 + Math.floor(k / 5) * 42; pessoa(x, y, { roupa: ['#e8503a', '#3aa6dd', '#f4c66a', '#7cc36b', '#8b5aa8'][k % 5], crianca: k % 4 === 0, mulher: k % 3 === 0, veu: '#c94f7c', pele: ['#e8b48a', '#c98d62', '#a06b45'][k % 3] }, t); }
      /* nomes dos lugares */
      ctx.font = '800 22px "Baloo 2", sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.fillStyle = '#22303c';
      NOMES.forEach(([n, x, y]) => { ctx.strokeText(T(n), x, y); ctx.fillText(T(n), x, y); });

      /* coisas que se movem, de cima para baixo */
      const objs = [];
      OLIVEIRAS.forEach(([x, y]) => objs.push({ y, f: () => arvore(x, y, t) }));
      PALMEIRAS.forEach(([x, y]) => objs.push({ y, f: () => palmeira(x, y, t) }));
      /* os pastores e os magos com os camelos */
      [[215, 1275, '#a08a6a'], [290, 1340, '#8a6a4a']].forEach(([x, y, c]) => objs.push({ y, f: () => pessoa(x, y, { roupa: c, barba: 1, cajado: 1, faixa: '#e9d7b0' }, t) }));
      [[215, 1075, 1], [150, 1135, -1]].forEach(([x, y, d]) => objs.push({ y, f: () => camelo(x, y, d, t) }));
      [[290, 1100, '#7a3a8a', '#ffc83a', '#e8e0d0'], [325, 1120, '#2f6f8f', '#fffaf0', '#3a2414'], [270, 1135, '#b2402e', '#4f7a9a', '#3a2414']].forEach(([x, y, c, tu, bc]) => objs.push({ y, f: () => pessoa(x, y, { roupa: c, turbante: tu, barba: 1, barbaCor: bc, faixa: '#ffc83a', pele: x === 325 ? '#8a5a3a' : '#c98d62' }, t) }));
      FASES.forEach((f, fi) => {
        const lib = liberada(fi), g = f.guia;
        objs.push({ y: g.y, f: () => {
          pessoa(g.x, g.y, Object.assign({ faixa: g.asas ? '#ffc83a' : null }, g), t);
          ctx.font = '800 13px Nunito, sans-serif'; ctx.textAlign = 'center';
          const nm = T(g.nome), w = ctx.measureText(nm).width + 14;
          ctx.fillStyle = 'rgba(34,48,60,.85)'; ctx.fillRect(g.x - w / 2, g.y - 74, w, 18); ctx.fillStyle = '#fff'; ctx.fillText(nm, g.x, g.y - 61);
          if (!lib) { ctx.font = '18px sans-serif'; ctx.fillText('🔒', g.x + w / 2 + 8, g.y - 58); }
          else if (!est.falou.includes(f.id)) { ctx.fillStyle = '#ffc83a'; ctx.beginPath(); ctx.arc(g.x, g.y - 92 + Math.sin(t * 5) * 3, 10, 0, 7); ctx.fill(); ctx.strokeStyle = '#22303c'; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = '#22303c'; ctx.font = '900 14px Nunito'; ctx.fillText('!', g.x, g.y - 87 + Math.sin(t * 5) * 3); }
        } });
        f.provas.forEach((p) => {
          if (p.tipo === 'coleta') return;
          objs.push({ y: p.y, f: () => {
            const ok = feita(p), r = 15 + (ok || !lib ? 0 : Math.sin(t * 4) * 2);
            ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.beginPath(); ctx.ellipse(p.x, p.y + 2, 14, 4, 0, 0, 7); ctx.fill();
            estrela(p.x, p.y - 18, r, ok ? '#7cc36b' : lib ? '#ffc83a' : '#cfc8b8');
            if (ok) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(p.x - 6, p.y - 18); ctx.lineTo(p.x - 1, p.y - 13); ctx.lineTo(p.x + 7, p.y - 23); ctx.stroke(); }
          } });
        });
      });
      itensAtivos().forEach((it) => objs.push({ y: it.y, f: () => item(it.tipo, it.x, it.y, t) }));
      objs.push({ y: jog.y, f: () => pessoa(jog.x, jog.y, { roupa: '#e8503a', faixa: '#ffc83a', crianca: 1, pele: '#e8b48a', dir: jog.dir }, jog.anda ? t * 3 : 0) });
      objs.sort((a, b) => a.y - b.y).forEach((o) => o.f());
      ctx.restore();

      /* seta para o próximo objetivo, quando ele está fora da tela */
      const ob = objetivo();
      if (ob) {
        const sx = (ob.x - cam.x) * zoom + cw / 2, sy = (ob.y - 30 - cam.y) * zoom + ch / 2;
        if (sx < 0 || sy < 0 || sx > cw || sy > ch) {
          const a = Math.atan2(sy - ch / 2, sx - cw / 2), m = 30;
          const ex = Math.max(m, Math.min(cw - m, cw / 2 + Math.cos(a) * cw)), ey = Math.max(m, Math.min(ch - m, ch / 2 + Math.sin(a) * ch));
          ctx.save(); ctx.translate(ex, ey); ctx.rotate(a);
          ctx.fillStyle = '#ffc83a'; ctx.strokeStyle = '#22303c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(-10, -14); ctx.lineTo(-4, 0); ctx.lineTo(-10, 14); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
        }
      }
    }

    /* ---------- painel (conversas e provas) ---------- */
    function abrir(html) { painel.innerHTML = `<div class="av-caixa">${html}</div>`; painel.hidden = false; jog.alvo = null; Object.keys(teclas).forEach((k) => { teclas[k] = false; }); const b = painel.querySelector('button'); if (b) b.focus({ preventScroll: true }); }
    function fechar() { painel.hidden = true; painel.innerHTML = ''; atualizarHud(); }
    painel.addEventListener('click', (e) => { if (e.target.closest('[data-fechar]')) { if (VOZ) VOZ.parar(); fechar(); } });

    function conversar(fi) {
      const f = FASES[fi], g = f.guia;
      if (!liberada(fi)) {
        abrir(`<h3>${esc(T(g.nome))}</h3><p>${esc(T('Primeiro termine a fase: {f}', { f: T(FASES[faseAtual()].nome) }))}</p><div class="btns"><button class="btn" type="button" data-fechar>${esc(T('Ok'))}</button></div>`);
        return;
      }
      if (!est.falou.includes(f.id)) { est.falou.push(f.id); guardar(); }
      const lista = f.provas.map((p) => `<li class="${feita(p) ? 'ok' : ''}">${feita(p) ? '✓' : '★'} ${esc(T(p.titulo || ({ quiz: 'Pergunta', verso: 'Monte o versículo', ordem: 'Ponha em ordem', final: 'O túmulo vazio' }[p.tipo])))}</li>`).join('');
      abrir(`<p class="av-sub">${esc(T('Fase {n} de {t}', { n: fi + 1, t: FASES.length }))} · ${esc(window.I18N ? I18N.ref(f.ref) : f.ref)}</p><h3>${esc(T(f.nome))}</h3>
        <p class="av-fala"><b>${esc(T(g.nome))}:</b> ${esc(T(g.fala))}</p>
        <p><b>${esc(T('Provas desta fase'))}:</b></p><ul class="av-lista">${lista}</ul>
        <p class="av-sub">${esc(T('As estrelas no mapa são as provas. Os objetos brilhando são para juntar.'))}</p>
        <div class="btns"><button class="btn sol" type="button" data-fechar>${esc(T('Vamos!'))}</button><button class="btn clara" type="button" id="av-ouvir">🔊 ${esc(T('Ouvir'))}</button></div>`);
      const o = painel.querySelector('#av-ouvir'); if (o && VOZ) o.onclick = () => VOZ.narrar([T(g.nome) + '.', T(g.fala)]);
      som('pessoa');
    }

    function concluir(p, msg) {
      if (!est.feitas.includes(p.id)) est.feitas.push(p.id);
      guardar(); som('acerto');
      const fi = FASES.findIndex((f) => f.provas.includes(p)), fimFase = faseCompleta(FASES[fi]);
      /* passaporte e álbum (js/nucleo/progresso.js) */
      if (fimFase && window.Progresso) { Progresso.lugar(LUGAR[fi][0]); LUGAR[fi].slice(1).forEach((q) => Progresso.personagem(q)); }
      let extra = '';
      if (fimFase && fi < FASES.length - 1) { extra = `<p class="av-fase-ok">🎉 ${esc(T('Fase completa!'))} ${esc(T('Agora siga a seta até: {f}', { f: T(FASES[fi + 1].nome) }))}</p>`; if (VOZ) VOZ.confete(70); som('vitoria'); }
      abrir(`<h3>✓ ${esc(T('Muito bem!'))}</h3>${msg ? `<p>${esc(msg)}</p>` : ''}${extra}<div class="btns"><button class="btn sol" type="button" data-fechar>${esc(T('Continuar'))}</button></div>`);
    }

    function prova(p, fi) {
      if (!liberada(fi)) { abrir(`<p>${esc(T('Esta prova ainda está fechada. Primeiro termine a fase: {f}', { f: T(FASES[faseAtual()].nome) }))}</p><div class="btns"><button class="btn" type="button" data-fechar>${esc(T('Ok'))}</button></div>`); return; }
      if (feita(p)) { abrir(`<p>✓ ${esc(T('Você já fez esta prova.'))}</p><div class="btns"><button class="btn" type="button" data-fechar>${esc(T('Ok'))}</button></div>`); return; }
      if (!est.falou.includes(FASES[fi].id)) { conversar(fi); return; }
      if (p.tipo === 'quiz') {
        const certa = T(p.o[0]);
        const ops = embaralhar(p.o.map((x) => T(x)));
        abrir(`<p class="av-sub">${esc(T('Pergunta'))} · ${esc(window.I18N && I18N.ref ? I18N.ref(p.ref) : p.ref)}</p><h3>${esc(T(p.p))}</h3><div class="av-ops">${ops.map((o) => `<button class="btn clara" type="button" data-op="${esc(o)}">${esc(o)}</button>`).join('')}</div>
          <div class="btns"><button class="chip" type="button" data-fechar>${esc(T('Depois'))}</button></div>`);
        painel.querySelector('.av-ops').addEventListener('click', (e) => {
          const b = e.target.closest('[data-op]'); if (!b) return;
          if (b.dataset.op === certa) concluir(p);
          else { som('erro'); b.disabled = true; b.classList.add('av-errou'); }
        });
      } else if (p.tipo === 'verso' || p.tipo === 'ordem') {
        let partes, ref = '';
        if (p.tipo === 'verso') {
          const c = cenaPt(p.cena);
          ref = c.vr;
          const ws = c.v.replace(/[“”"]/g, '').split(/\s+/);
          const n = Math.min(6, Math.max(3, Math.ceil(ws.length / 4))), tam = Math.ceil(ws.length / n);
          partes = []; for (let i = 0; i < ws.length; i += tam) partes.push(ws.slice(i, i + tam).join(' '));
        } else partes = p.itens.map((x) => T(x));
        let pos = 0;
        const desenhaPeca = () => {
          painel.querySelector('.av-resp').innerHTML = partes.slice(0, pos).map((x, i) => `<span class="av-peca ok">${p.tipo === 'ordem' ? (i + 1) + '. ' : ''}${esc(x)}</span>`).join('') + (pos < partes.length ? '<span class="av-vaga">?</span>' : '');
        };
        abrir(`<p class="av-sub">${esc(T(p.tipo === 'verso' ? 'Monte o versículo' : 'Ponha em ordem'))}${ref ? ' · ' + esc(ref) : ''}</p>
          <h3>${esc(T(p.tipo === 'verso' ? 'Toque nas partes na ordem certa' : p.titulo))}</h3>
          ${p.tipo === 'ordem' ? `<p>${esc(T('Toque nos acontecimentos na ordem em que aconteceram.'))}</p>` : ''}
          <div class="av-resp"></div>
          <div class="av-pecas">${embaralhar(partes.map((x, i) => [x, i])).map(([x, i]) => `<button class="chip" type="button" data-i="${i}">${esc(x)}</button>`).join('')}</div>
          <div class="btns"><button class="chip" type="button" data-fechar>${esc(T('Depois'))}</button></div>`);
        desenhaPeca();
        painel.querySelector('.av-pecas').addEventListener('click', (e) => {
          const b = e.target.closest('[data-i]'); if (!b) return;
          if (+b.dataset.i === pos || partes[+b.dataset.i] === partes[pos]) {
            b.remove(); pos++; som('toque'); desenhaPeca();
            if (pos === partes.length) setTimeout(() => concluir(p, p.tipo === 'verso' ? '“' + partes.join(' ') + '” (' + ref + ')' : T('A história está na ordem certa!')), 450);
          } else { som('erro'); b.classList.add('av-errou'); setTimeout(() => b.classList.remove('av-errou'), 500); }
        });
      } else if (p.tipo === 'final') {
        if (!FASES[fi].provas.filter((q) => q !== p).every(feita)) { abrir(`<p>${esc(T('Antes de ir ao túmulo, termine as outras provas de Jerusalém.'))}</p><div class="btns"><button class="btn" type="button" data-fechar>${esc(T('Ok'))}</button></div>`); return; }
        est.feitas.push(p.id); guardar();
        const c = cenaPt('Ele ressuscitou!');
        abrir(`<div class="av-final"><div class="av-arte">${window.D ? D.cena(c.s, c.t).replace('class="cena"', 'class="cena ativa"') : ''}</div>
          <h3>${esc(c.t)}</h3><p class="av-fala">“${esc(c.v)}” (${esc(c.vr)})</p>
          <p>${esc(T('Você completou a aventura no tempo de Jesus! Ele nasceu, cresceu, ensinou, curou, morreu na cruz por nós e venceu a morte. E ele está vivo hoje!'))}</p>
          <div class="btns"><a class="btn sol" href="./#parte-8">${esc(T('Ler a história de Jesus'))}</a><button class="btn clara" type="button" data-fechar>${esc(T('Passear pelo mapa'))}</button></div></div>`);
        if (window.Progresso) { Progresso.lugar('Jerusalém'); Progresso.personagem('maria-madalena'); Progresso.personagem('jesus'); }
        som('vitoria'); if (VOZ) VOZ.confete(160);
      }
    }

    /* ---------- HUD ---------- */
    function atualizarHud() {
      const fi = faseAtual();
      app.querySelector('#av-fase').textContent = fi < FASES.length ? T('Fase {n}: {f}', { n: fi + 1, f: T(FASES[fi].nome) }) : T('Aventura completa!');
      app.querySelector('#av-prog').textContent = T('{n} de {t} provas', { n: est.feitas.length, t: TOTAL });
      const c = coletaEmAndamento();
      if (c) { const n = (est.pegos[c.id] || []).length; hudColeta.textContent = T(c.titulo) + ': ' + n + '/' + c.itens.length; hudColeta.hidden = false; }
      else hudColeta.hidden = true;
    }
    atualizarHud();
    app.querySelector('#av-ajuda').onclick = () => abrir(`<h3>${esc(T('Como jogar'))}</h3><ul class="av-lista">
      <li>${esc(T('Toque e segure no mapa, ou use os botões, para andar (no computador, setas ou W A S D).'))}</li>
      <li>${esc(T('Fale com o guia de cada lugar: ele tem um ponto de exclamação.'))}</li>
      <li>${esc(T('As estrelas amarelas são provas. Os objetos brilhando são para juntar.'))}</li>
      <li>${esc(T('A seta amarela na borda mostra para onde ir.'))}</li>
      <li>${esc(T('Complete as 6 fases, de Belém até o túmulo vazio em Jerusalém!'))}</li></ul>
      <div class="btns"><button class="btn sol" type="button" data-fechar>${esc(T('Ok'))}</button></div>`);
    app.querySelector('#av-reset').onclick = () => abrir(`<h3>${esc(T('Recomeçar a aventura?'))}</h3><p>${esc(T('Todo o progresso desta aventura será apagado.'))}</p>
      <div class="btns"><button class="btn" type="button" id="av-sim">${esc(T('Recomeçar'))}</button><button class="btn clara" type="button" data-fechar>${esc(T('Cancelar'))}</button></div>`) || (painel.querySelector('#av-sim').onclick = () => { est = novo(); guardar(); jog.x = est.x; jog.y = est.y; fechar(); });

    /* ---------- ciclo do jogo ---------- */
    const perto = {};
    function aproximou(id, x, y, r) {
      const d = Math.hypot(jog.x - x, jog.y - y) < r;
      const antes = perto[id]; perto[id] = d;
      return d && !antes;
    }
    let ultimo = performance.now(), guardaEm = 0;
    function passo(agora) {
      const dt = Math.min(.05, (agora - ultimo) / 1000); ultimo = agora;
      const t = (agora - t0) / 1000;
      const visivel = !app.closest('section').hidden && cw > 0;
      if (visivel && painel.hidden) {
        let vx = (teclas.d ? 1 : 0) - (teclas.e ? 1 : 0), vy = (teclas.b ? 1 : 0) - (teclas.c ? 1 : 0);
        if (jog.alvo) { const dx = jog.alvo.x - jog.x, dy = jog.alvo.y - jog.y, d = Math.hypot(dx, dy); if (d > 6) { vx = dx / d; vy = dy / d; } else if (!segurando) jog.alvo = null; }
        const m = Math.hypot(vx, vy);
        jog.anda = m > 0;
        if (m) {
          const v = 170 * dt / m, nx = jog.x + vx * v, ny = jog.y + vy * v;
          if (!bloqueado(nx, ny)) { jog.x = nx; jog.y = ny; }
          else if (!bloqueado(nx, jog.y)) jog.x = nx;
          else if (!bloqueado(jog.x, ny)) jog.y = ny;
          else jog.alvo = null;
          if (Math.abs(vx) > .2) jog.dir = vx > 0 ? 1 : -1;
          if (agora > guardaEm) { est.x = Math.round(jog.x); est.y = Math.round(jog.y); guardar(); guardaEm = agora + 2000; }
        }
        /* encontros */
        FASES.forEach((f, fi) => {
          if (aproximou('g' + fi, f.guia.x, f.guia.y, 44) && (!est.falou.includes(f.id) || !liberada(fi))) conversar(fi);
          f.provas.forEach((p) => { if (p.tipo !== 'coleta' && aproximou(p.id, p.x, p.y, 34)) prova(p, fi); });
        });
        itensAtivos().forEach((it) => {
          if (Math.hypot(jog.x - it.x, jog.y - it.y) < 30) {
            const fi = FASES.findIndex((f) => f.provas.includes(it.p));
            if (!est.falou.includes(FASES[fi].id)) { if (aproximou('i' + it.p.id, it.x, it.y, 30)) conversar(fi); return; }
            (est.pegos[it.p.id] = est.pegos[it.p.id] || []).push(it.k); som('brilho');
            if (est.pegos[it.p.id].length === it.p.itens.length) concluir(it.p, T(it.p.fim));
            else { guardar(); atualizarHud(); }
          }
        });
        cam.x += (Math.max(cw / zoom / 2, Math.min(W - cw / zoom / 2, jog.x)) - cam.x) * Math.min(1, dt * 6);
        cam.y += (Math.max(ch / zoom / 2, Math.min(H - ch / zoom / 2, jog.y)) - cam.y) * Math.min(1, dt * 6);
      }
      if (visivel) desenhar(t);
      requestAnimationFrame(passo);
    }
    /* quando a aba aparece, o tamanho do palco muda */
    window.addEventListener('abaAtividade', () => setTimeout(medir, 30));
    cam.x = Math.max(cw / zoom / 2, Math.min(W - cw / zoom / 2, jog.x)); cam.y = Math.max(ch / zoom / 2, Math.min(H - ch / zoom / 2, jog.y));
    requestAnimationFrame(passo);
    /* só para testes no computador do desenvolvedor */
    if (location.hostname === 'localhost') window.__av = { get est() { return est; }, FASES, jog, prova, conversar, atualizarHud, painel };
  }
}
