// gera js/i18n/<l>.js e <l>-biblia.js a partir de tr.json e das Bíblias
const fs = require('fs'), path = require('path');
const S = process.argv[2], P = process.cwd();
global.window = global;
const tr = JSON.parse(fs.readFileSync(path.join(S, 'tr.json'), 'utf8'));
eval(fs.readFileSync('js/livros.js', 'utf8').replace(/^var LIVROS/m, 'global.LIVROS').replace(/^var GRUPOS/m, 'global.GRUPOS'));
eval(fs.readFileSync('js/desenhos.js', 'utf8') + ';global.D=D');
eval(fs.readFileSync('js/historia.js', 'utf8').replace(/^(var|const|let) PARTES/m, 'global.PARTES'));
eval(fs.readFileSync('js/versiculo-dia.js', 'utf8').replace(/^var VERSICULOS_DIA/m, 'global.VERSICULOS_DIA'));
const NOMES_PT = LIVROS.map((l) => l[0]);
const NOMEBIB = { en: 'World English Bible', es: 'Reina-Valera 1909', fr: 'Louis Segond 1910' };
const IDX = { en: [0, 1], es: [2, 3], fr: [4, 5] };
const COL = { en: 1, es: 2, fr: 3 };
function parse(r) {
  const m = String(r).match(/^(.+?)\s+(\d+):(\d+)(?:-(\d+))?/);
  if (!m) return null;
  const l = NOMES_PT.indexOf(m[1]);
  return l < 0 ? null : { l, c: +m[2], v1: +m[3], v2: +(m[4] || m[3]) };
}
const limpa = (t) => t.replace(/\[([^\]]*)\]/g, '$1').replace(/\s+/g, ' ').trim().replace(/^[A-ZÁÉÍÓÚÑ]{2,}\.\s+/, '');
/* ---------- quais textos podem esperar ----------
   Os textos que só aparecem em arquivos carregados ao abrir um jogo ou "Meu progresso" vão para <l>-jogos.js.
   Na dúvida (texto achado numa página, num arquivo inicial ou em lugar nenhum), fica no <l>.js. */
const plano = (s) => s.replace(/\\(['"])/g, '$1').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
const paginas = fs.readdirSync('.').filter((f) => /\.html$/.test(f)).map((f) => fs.readFileSync(f, 'utf8'));
const iniciais = new Set(['js/nucleo/conquistas.js', 'js/nucleo/capas.js', 'js/nucleo/explorador.js', 'js/atividades-dados.js', 'js/historia-criancas.js', 'js/devocional-video.js']);
paginas.forEach((h) => (h.match(/src="js\/[^"?]+/g) || []).forEach((x) => iniciais.add(x.slice(5))));
const listar = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? (e.name === 'i18n' ? [] : listar(d + '/' + e.name)) : /\.js$/.test(e.name) && !/^biblia/.test(e.name) ? [d + '/' + e.name] : []);
const cedo = paginas.concat([...iniciais].map((f) => fs.readFileSync(f, 'utf8'))).map(plano).join('\n');
const tarde = listar('js').filter((f) => !iniciais.has(f)).map((f) => plano(fs.readFileSync(f, 'utf8'))).join('\n');
const jaVisto = new Map(); /* a resposta é a mesma nos três idiomas: procura uma vez só */
const espera = (k) => { if (!jaVisto.has(k)) jaVisto.set(k, !cedo.includes(k) && tarde.includes(k)); return jaVisto.get(k); };
const TITULO = { en: 'English', es: 'Español', fr: 'Français' };

const NUMERACAO = new Function('return ' + fs.readFileSync('js/idioma.js', 'utf8').match(/var NUMERACAO = (\{.*\});/)[1])();
for (const lg of ['en', 'es', 'fr']) {
  const B = (() => { eval(fs.readFileSync('js/biblia-' + lg + '.js', 'utf8').replace(/^var BIBLIA/m, 'global.BB')); return BB; })();
  const nome = (l) => tr.nomes[l][IDX[lg][0]];
  /* versículos com outra numeração nesta Bíblia (NUMERACAO, em js/idioma.js) */
  const num = (r) => { const x = (NUMERACAO[lg] || []).find((y) => y[0] === r); return x ? x[1] : r; };
  const ref = (r) => { const p = parse(num(r)); return p ? nome(p.l) + ' ' + p.c + ':' + p.v1 + (p.v2 !== p.v1 ? '-' + p.v2 : '') : r; };
  const texto = (r) => { const p = parse(num(r)); if (!p) return null; const vs = []; for (let v = p.v1; v <= p.v2; v++) { const t = (B[p.l][p.c - 1] || [])[v - 1]; if (t) vs.push(limpa(t)); } return vs.join(' ') || null; };
  const textos = {}, textosJogos = {};
  tr.ui.forEach((row) => { const k = row[0].replace(/\s+/g, ' ').trim(); (espera(k) ? textosJogos : textos)[k] = row[COL[lg]]; });
  fs.writeFileSync('js/i18n/' + lg + '-jogos.js', '/* ' + TITULO[lg] + ': textos que só aparecem dentro dos jogos e em "Meu progresso" (carregado ao abrir um deles). Gerado. */\nwindow.TRAD = window.TRAD || {};\nTRAD.' + lg + ' = TRAD.' + lg + ' || {};\nTRAD.' + lg + '.textos = Object.assign(TRAD.' + lg + '.textos || {}, ' + JSON.stringify(textosJogos, null, 1) + ');\n');
  const html = {};
  (tr.html || []).forEach((row) => { html[row[0].replace(/\s+/g, ' ').trim()] = row[COL[lg]]; });
  const livros = LIVROS.map((l, i) => [nome(i), tr.nomes[i][IDX[lg][1]], tr[lg][i], '']);
  let js = '/* ' + TITULO[lg] + ': textos do site. Gerado; a chave é o texto em português. */\nwindow.TRAD = window.TRAD || {};\nTRAD.' + lg + ' = TRAD.' + lg + ' || {};\nObject.assign(TRAD.' + lg + ', ' + JSON.stringify({ textos, html, padroes: tr.padroes[lg], grupos: tr.grupos[lg], livros, exemplosBusca: tr.exemplos[lg] }, null, 1) + ');\n';
  fs.writeFileSync('js/i18n/' + lg + '.js', js);
  // Bíblia: versos das cenas e versículo do dia
  const versos = {}; let falta = [];
  PARTES.forEach((p) => p.cenas.forEach((c) => { const t = texto(c.vr); if (t) versos[c.vr] = t; else falta.push(c.vr); }));
  const vd = VERSICULOS_DIA.map(([r]) => { const t = texto(r); if (!t) falta.push(r); return [ref(r), t || '']; }).filter((x) => x[1]);
  fs.writeFileSync('js/i18n/' + lg + '-biblia.js', '/* ' + NOMEBIB[lg] + ' (domínio público): versículos das cenas e do dia. Gerado. */\nwindow.TRAD = window.TRAD || {};\nTRAD.' + lg + ' = TRAD.' + lg + ' || {};\nObject.assign(TRAD.' + lg + ', ' + JSON.stringify({ biblia: NOMEBIB[lg], versos, versiculosDia: vd }) + ');\n');
  console.log(lg, Object.keys(textos).length, 'textos iniciais;', Object.keys(textosJogos).length, 'dos jogos;', Object.keys(versos).length, 'versos;', vd.length, 'do dia; sem texto:', falta.join(', ') || 'nenhum');
}
