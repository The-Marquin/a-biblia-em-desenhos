/* Diário de oração (I14): pedidos, agradecimentos e louvores escritos pela própria pessoa.
   Fica SÓ neste aparelho (bd-diario), nunca é enviado, e não entra na cópia de segurança do progresso.
   Dá para marcar "Deus respondeu", baixar tudo num arquivo de texto e apagar. */
Jogos.registrar('diario', (() => {
  const TIPOS = [['pedido', '🙏', 'Pedido'], ['obrigado', '💛', 'Agradecimento'], ['louvor', '🎵', 'Louvor'], ['outros', '🤝', 'Por outras pessoas']];
  /* ideias para orar: [texto, referência] */
  const IDEIAS = [
    ['Não fiquem preocupados com nada. Em tudo, apresentem seus pedidos a Deus em oração, com gratidão.', 'Filipenses 4:6'],
    ['Agradeça a Deus por três coisas boas de hoje.', '1 Tessalonicenses 5:18'],
    ['Entreguem a Deus todas as suas preocupações, porque ele cuida de vocês.', '1 Pedro 5:7'],
    ['Ore por alguém da sua família, por um amigo ou pelo seu professor.', 'Tiago 5:16'],
    ['Louve a Deus por quem ele é: bom, fiel e cheio de amor.', 'Salmos 100:4-5'],
    ['Ore como Jesus ensinou: Pai nosso, que estás nos céus...', 'Mateus 6:9-13'],
    ['Peça perdão pelo que fez de errado. Deus é fiel para perdoar.', '1 João 1:9'],
    ['Ore pelas pessoas que ainda não conhecem Jesus.', '1 Timóteo 2:1-4']
  ];
  const MAX = 300;

  function iniciar(el, c) {
    const { T, esc } = c;
    const ler = () => { const d = c.guarda.ler('diario', []); return Array.isArray(d) ? d.filter((x) => x && typeof x.t === 'string') : []; };
    let lista = ler(), tipo = 'pedido', filtro = 'todas', ideia = Math.floor(Math.random() * IDEIAS.length);
    const salvar = () => c.guarda.por('diario', lista);
    const lingua = window.I18N && I18N.lingua ? I18N.lingua() : 'pt';
    const loc = { pt: 'pt-BR', en: 'en', es: 'es', fr: 'fr' }[lingua] || 'pt-BR';
    const data = (ms) => { try { return new Date(ms).toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return new Date(ms).toDateString(); } };
    const nomeTipo = (k) => { const x = TIPOS.find((t) => t[0] === k) || TIPOS[0]; return x[1] + ' ' + T(x[2]); };

    el.innerHTML = '<div class="dr">' +
      '<div class="dr-aviso">🔒 ' + esc(T('Este diário fica só neste aparelho. Nada do que você escreve é enviado pela internet. Não escreva endereço, telefone ou senha.')) + '</div>' +
      '<div class="dr-ideia"><p class="dr-rot">💡 ' + esc(T('Ideia para orar')) + '</p><p class="dr-ideia-t"></p><div class="btns"><span class="dr-ideia-ref"></span><button class="chip" type="button" data-outra>🔄 ' + esc(T('Outra ideia')) + '</button></div></div>' +
      '<form class="dr-novo" autocomplete="off"><p class="dr-rot">' + esc(T('Escrever uma oração')) + '</p>' +
      '<div class="dr-tipos" role="radiogroup" aria-label="' + esc(T('Tipo de oração')) + '">' + TIPOS.map((t) => '<button type="button" class="chip" role="radio" data-tipo="' + t[0] + '">' + t[1] + ' ' + esc(T(t[2])) + '</button>').join('') + '</div>' +
      '<label class="dr-campo"><span class="sr-only">' + esc(T('Sua oração')) + '</span><textarea id="dr-texto" maxlength="' + MAX + '" rows="4" placeholder="' + esc(T('Senhor, hoje eu quero...')) + '"></textarea></label>' +
      '<div class="dr-linha"><small class="dr-conta">0/' + MAX + '</small><button class="btn sol" type="submit">✍️ ' + esc(T('Guardar no diário')) + '</button></div></form>' +
      '<div class="dr-filtros" role="tablist">' + [['todas', 'Todas'], ['esperando', 'Esperando resposta'], ['respondidas', 'Respondidas']].map((f) => '<button type="button" class="chip" role="tab" data-filtro="' + f[0] + '">' + esc(T(f[1])) + '</button>').join('') + '</div>' +
      '<div class="dr-lista" aria-live="polite"></div>' +
      '<details class="dr-mais"><summary>⚙️ ' + esc(T('Guardar ou apagar o diário')) + '</summary><p>' + esc(T('O diário não vai junto na cópia de segurança do progresso. Para guardar as suas orações, baixe o arquivo de texto.')) + '</p>' +
      '<div class="btns"><button class="btn azul mini" type="button" data-baixar>⬇️ ' + esc(T('Baixar o diário')) + '</button><button class="btn clara mini" type="button" data-imprimir>🖨️ ' + esc(T('Imprimir')) + '</button><button class="btn mini" type="button" data-apagar-tudo>🗑️ ' + esc(T('Apagar o diário inteiro')) + '</button></div></details>' +
      '<p class="dr-verso">“' + esc(T('Orem sem cessar. Deem graças em todas as circunstâncias.')) + '” ' + c.biblia('1 Tessalonicenses 5:17-18') + '</p></div>';
    const $ = (s) => el.querySelector(s);
    const texto = $('#dr-texto');

    function mostrarIdeia() {
      $('.dr-ideia-t').textContent = T(IDEIAS[ideia][0]);
      $('.dr-ideia-ref').innerHTML = c.biblia(IDEIAS[ideia][1]);
    }
    function marcarTipo() { el.querySelectorAll('[data-tipo]').forEach((b) => b.setAttribute('aria-checked', b.dataset.tipo === tipo)); }
    function desenhar() {
      el.querySelectorAll('[data-filtro]').forEach((b) => b.setAttribute('aria-selected', b.dataset.filtro === filtro));
      const ver = lista.filter((x) => filtro === 'todas' || (filtro === 'respondidas' ? x.r : !x.r && x.k !== 'obrigado' && x.k !== 'louvor')).slice().sort((a, b) => b.d - a.d);
      const respondidas = lista.filter((x) => x.r).length;
      $('.dr-lista').innerHTML = (lista.length ? '<p class="dr-resumo">' + esc(T('Orações no diário: {n} · respondidas: {r}', { n: lista.length, r: respondidas })) + '</p>' : '') +
        (ver.length ? ver.map((x) => '<article class="dr-item' + (x.r ? ' respondida' : '') + '" data-id="' + x.d + '">' +
          '<header><span class="dr-tipo">' + esc(nomeTipo(x.k)) + '</span><time>' + esc(data(x.d)) + '</time></header>' +
          '<p class="dr-t" data-sem-traducao>' + esc(x.t) + '</p>' +
          (x.r ? '<p class="dr-resp" data-sem-traducao>✔ ' + esc(T('Deus respondeu em {d}', { d: data(x.r) })) + (x.n ? ': ' + esc(x.n) : '') + '</p>' : '') +
          '<div class="btns">' + (!x.r && x.k !== 'obrigado' && x.k !== 'louvor' ? '<button class="chip" type="button" data-respondeu>✔ ' + esc(T('Deus respondeu')) + '</button>' : '') +
          (x.r ? '<button class="chip" type="button" data-desfaz>↩️ ' + esc(T('Ainda esperando')) + '</button>' : '') +
          '<button class="chip" type="button" data-apagar>🗑️ ' + esc(T('Apagar')) + '</button></div></article>').join('')
          : '<p class="dr-vazio">' + esc(lista.length ? T('Nenhuma oração aqui.') : T('O seu diário ainda está vazio. Escreva a sua primeira oração!')) + '</p>');
    }
    function arquivo() {
      const linhas = [T('Diário de oração'), T('A Bíblia em Desenhos'), ''];
      lista.slice().sort((a, b) => a.d - b.d).forEach((x) => {
        linhas.push(data(x.d) + ' · ' + nomeTipo(x.k).replace(/^\S+\s/, ''));
        linhas.push(x.t);
        if (x.r) linhas.push('✔ ' + T('Deus respondeu em {d}', { d: data(x.r) }) + (x.n ? ': ' + x.n : ''));
        linhas.push('');
      });
      return linhas.join('\n');
    }
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.tipo) { tipo = b.dataset.tipo; marcarTipo(); return; }
      if (b.dataset.filtro) { filtro = b.dataset.filtro; desenhar(); return; }
      if (b.hasAttribute('data-outra')) { ideia = (ideia + 1) % IDEIAS.length; mostrarIdeia(); return; }
      const it = b.closest('.dr-item'), x = it && lista.find((y) => String(y.d) === it.dataset.id);
      if (b.hasAttribute('data-respondeu') && x) {
        const nota = prompt(T('Quer escrever como Deus respondeu? (pode deixar em branco)'), '');
        if (nota === null) return;
        x.r = Date.now(); x.n = nota.trim().slice(0, 160); salvar(); c.som('vitoria'); desenhar(); return;
      }
      if (b.hasAttribute('data-desfaz') && x) { delete x.r; delete x.n; salvar(); desenhar(); return; }
      if (b.hasAttribute('data-apagar') && x) { if (confirm(T('Apagar esta oração do diário?'))) { lista = lista.filter((y) => y !== x); salvar(); desenhar(); } return; }
      if (b.hasAttribute('data-baixar')) {
        if (!lista.length) { alert(T('O diário está vazio.')); return; }
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + arquivo()], { type: 'text/plain;charset=utf-8' }));
        a.download = 'diario-de-oracao.txt'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); return;
      }
      if (b.hasAttribute('data-imprimir')) {
        if (!lista.length) { alert(T('O diário está vazio.')); return; }
        const w = window.open('', '_blank'); if (!w) { alert(T('O navegador bloqueou a janela de impressão. Permita janelas deste site e tente de novo.')); return; }
        w.document.write('<!DOCTYPE html><html><head><meta charset="utf-8"><title>' + esc(T('Diário de oração')) + '</title><style>body{font:16px/1.5 Georgia,serif;margin:16mm;color:#22303c;white-space:pre-wrap}</style></head><body>' + esc(arquivo()) + '<script>onload=function(){setTimeout(function(){print()},300)}<\/script></body></html>');
        w.document.close(); return;
      }
      if (b.hasAttribute('data-apagar-tudo')) {
        if (!lista.length) return;
        if (confirm(T('Apagar TODAS as orações deste diário? Isso não pode ser desfeito. Se quiser guardar, baixe o diário antes.'))) { lista = []; salvar(); desenhar(); }
      }
    });
    texto.addEventListener('input', () => { $('.dr-conta').textContent = texto.value.length + '/' + MAX; });
    $('.dr-novo').addEventListener('submit', (e) => {
      e.preventDefault();
      const t = texto.value.trim().slice(0, MAX);
      if (!t) { texto.focus(); return; }
      let d = Date.now(); while (lista.some((x) => x.d === d)) d++;
      lista.push({ d, k: tipo, t }); salvar();
      texto.value = ''; $('.dr-conta').textContent = '0/' + MAX;
      filtro = 'todas'; desenhar(); c.som('brilho');
      if (window.Progresso) Progresso.concluir('diario', { estrelas: 3 });
    });
    mostrarIdeia(); marcarTipo(); desenhar();
  }
  return { iniciar, parar() { } };
})());
