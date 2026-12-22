/* Robô das referências bíblicas (Fase 8, parte 1).
   Uso, na pasta do site:  node ferramentas/teste/referencias.js [--citacoes] [--todas]
   1. Procura toda referência "Livro capítulo:versículo" nos arquivos do site (js/ e páginas .html)
      e confere se o livro, o capítulo e o versículo existem (pela Bíblia Livre em js/biblia.js).
      Também avisa quando o nome do livro não é o do js/livros.js (ex.: "Salmo 23"): o botão
      "ler na Bíblia" só aparece com o nome exato.
   2. Com --citacoes: na mesma linha de uma referência com versículo, compara o texto citado
      (verso:, fala:, ou a frase mais longa) com o texto da Bíblia e lista as que se parecem pouco.
      As citações do site são em linguagem simples, então a lista é para conferir à mão, não erro certo.
   Sai com código 1 se houver referência impossível. Não precisa de internet nem de pacotes. */
const fs = require('fs'), path = require('path');
const RAIZ = path.resolve(__dirname, '..', '..');
const ler = (f) => fs.readFileSync(path.join(RAIZ, f), 'utf8');
const global_ = {};
new Function('g', ler('js/livros.js') + '\n;g.LIVROS = LIVROS;')(global_);
new Function('g', ler('js/biblia.js') + '\n;g.BIBLIA = BIBLIA;')(global_);
const { LIVROS, BIBLIA } = global_;
/* as Bíblias das outras línguas: o botão "ler na Bíblia" abre o mesmo livro, capítulo e versículo nelas */
/* numeração já tratada pelo site (NUMERACAO em js/idioma.js e o leitor em js/app.js) */
const NUMERACAO = new Function('return ' + ler('js/idioma.js').match(/var NUMERACAO = (\{.*\});/)[1])();
const OUTRAS = ['en', 'es', 'fr'].map((l) => { const g = {}; new Function('g', ler('js/biblia-' + l + '.js') + '\n;g.B = BIBLIA;')(g); return [l, g.B]; });
const args = process.argv.slice(2), CIT = args.includes('--citacoes'), TODAS = args.includes('--todas');

/* nomes exatos e apelidos comuns (o apelido é aceito, mas vira aviso) */
const NOMES = {}; LIVROS.forEach((l, i) => { NOMES[l[0]] = i; });
/* abreviações (Gn, Mt, Jo...), usadas nos comentários do código */
const ABREV = {}; LIVROS.forEach((l, i) => { if (NOMES[l[1]] === undefined) { NOMES[l[1]] = i; ABREV[l[1]] = 1; } });
const APELIDOS = { 'Salmo': 'Salmos', 'Cânticos': 'Cantares', 'Cântico dos Cânticos': 'Cantares', 'Apocalipse de João': 'Apocalipse', 'Atos dos Apóstolos': 'Atos' };
Object.keys(APELIDOS).forEach((a) => { if (NOMES[APELIDOS[a]] !== undefined) NOMES[a] = NOMES[APELIDOS[a]]; });
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const lista = Object.keys(NOMES).sort((a, b) => b.length - a.length).map(esc).join('|');
const RE = new RegExp('(?<![\\p{L}\\d])(' + lista + ')\\s+(\\d{1,3})(?::(\\d{1,3})(?:\\s*[-–]\\s*(\\d{1,3})(?!\\s*:))?)?(?:\\s*[-–]\\s*(\\d{1,3})(?::(\\d{1,3}))?)?(?![\\d])', 'gu');

/* arquivos: tudo em js/ menos as Bíblias, a playlist e as traduções (as chaves em português repetem o código) */
function arquivos(dir) {
  return fs.readdirSync(path.join(RAIZ, dir), { withFileTypes: true }).flatMap((e) => {
    const f = dir + '/' + e.name;
    if (e.isDirectory()) return e.name === 'i18n' ? [] : arquivos(f);
    return /\.js$/.test(e.name) && !/^biblia|^gospel\.js$/.test(e.name) ? [f] : [];
  });
}
const ARQ = arquivos('js').concat(fs.readdirSync(RAIZ).filter((f) => /\.html$/.test(f)));

const nCap = (b) => BIBLIA[b].length, nVers = (b, c) => (BIBLIA[b][c - 1] || []).length;
const erros = [], avisos = [], cits = [];
let total = 0;

/* texto → palavras para comparar (sem acento, só as de 4+ letras, cortadas em 5 letras) */
const tira = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const palavras = (s) => new Set((tira(s).match(/[a-z]{4,}/g) || []).map((w) => w.slice(0, 5)));
function parecido(cit, texto) {
  const a = palavras(cit), b = palavras(texto); if (!a.size) return 1;
  let n = 0; a.forEach((w) => { if (b.has(w)) n++; }); return n / a.size;
}

ARQ.forEach((f) => {
  const linhas = ler(f).split(/\r?\n/);
  linhas.forEach((ln, i) => {
    let m; RE.lastIndex = 0;
    const refsDaLinha = [];
    while ((m = RE.exec(ln))) {
      /* abreviação só conta com capítulo:versículo ("Os 66 livros" não é Oseias) */
      if (ABREV[m[1]] && !m[3]) continue;
      total++;
      const nome = m[1], b = NOMES[nome], c = +m[2], v = m[3] ? +m[3] : 0, v2 = m[4] ? +m[4] : 0, c2 = m[5] ? +m[5] : 0, v3 = m[6] ? +m[6] : 0;
      const onde = f + ':' + (i + 1), ref = m[0];
      const ruim = (msg) => erros.push([onde, ref, msg]);
      if (APELIDOS[nome] && !/(?:^|[^\p{L}])(?:o|O|do|no|ao|um)\s+$/u.test(ln.slice(0, m.index))) avisos.push([onde, ref, 'nome do livro: use "' + APELIDOS[nome] + '"']);
      if (c < 1 || c > nCap(b)) { ruim(LIVROS[b][0] + ' tem ' + nCap(b) + ' capítulos'); continue; }
      if (v && (v < 1 || v > nVers(b, c))) { ruim(LIVROS[b][0] + ' ' + c + ' tem ' + nVers(b, c) + ' versículos'); continue; }
      if (v2 && (v2 < v || v2 > nVers(b, c))) { ruim('fim do trecho fora do capítulo (' + nVers(b, c) + ' versículos) ou antes do começo'); continue; }
      if (c2 && !v3 && v && !v2) { if (c2 > nVers(b, c) || c2 < v) ruim('fim do trecho fora do capítulo (' + nVers(b, c) + ' versículos)'); else if (CIT) refsDaLinha.push([b, c, v, c2]); continue; }
      if (c2 && (c2 < c || c2 > nCap(b))) { ruim('capítulo final fora do livro (' + nCap(b) + ' capítulos)'); continue; }
      if (c2 && v3 && v3 > nVers(b, c2)) { ruim(LIVROS[b][0] + ' ' + c2 + ' tem ' + nVers(b, c2) + ' versículos'); continue; }
      const falta = OUTRAS.filter(([, B]) => !B[b] || !B[b][c - 1] || (v && !B[b][c - 1][(v2 || v) - 1]) || (c2 && !v3 && v && !B[b][c - 1][c2 - 1])).map(([l]) => l);
      const tratada = (l) => (NUMERACAO[l] || []).some((x) => x[0] === LIVROS[b][0] + ' ' + c + ':' + v);
      if (falta.filter((l) => !tratada(l)).length) avisos.push([onde, ref, 'não existe na Bíblia em ' + falta.join(', ') + ' (numeração diferente)']);
      if (v && CIT) refsDaLinha.push([b, c, v, v2 || v]);
    }
    /* uma referência com versículo na linha: compara a citação */
    if (CIT && refsDaLinha.length === 1) {
      const [b, c, v, vf] = refsDaLinha[0];
      const texto = BIBLIA[b][c - 1].slice(Math.max(0, v - 2), vf + 1).join(' ');
      const lits = [...ln.matchAll(/'((?:[^'\\]|\\.){25,})'|"((?:[^"\\]|\\.){25,})"|`((?:[^`\\]|\\.){25,})`/g)].map((x) => x[1] || x[2] || x[3]).filter((s) => !/[<>{}=]|https?:/.test(s));
      const verso = ln.match(/verso:\s*(?:T\()?'((?:[^'\\]|\\.)+)'/);
      const cit = verso ? verso[1] : lits.sort((a, b2) => b2.length - a.length)[0];
      if (cit) { const p = parecido(cit, texto); cits.push([p, f + ':' + (i + 1), LIVROS[b][0] + ' ' + c + ':' + v + (vf > v ? '-' + vf : ''), cit, texto]); }
    }
  });
});

console.log('Referências encontradas: ' + total + ' em ' + ARQ.length + ' arquivos.');
console.log('\nImpossíveis (' + erros.length + '):'); erros.forEach((e) => console.log('  ' + e.join('  |  ')));
console.log('\nAvisos: nome do livro diferente do js/livros.js ou versículo que falta nas outras línguas (' + avisos.length + '):'); avisos.forEach((e) => console.log('  ' + e.join('  |  ')));
if (CIT) {
  cits.sort((a, b) => a[0] - b[0]);
  const baixas = cits.filter((x) => TODAS || x[0] < 0.25);
  console.log('\nCitações comparadas: ' + cits.length + '. Pouco parecidas com a Bíblia Livre (' + baixas.length + '), para conferir à mão:');
  baixas.forEach((x) => console.log('  ' + Math.round(x[0] * 100) + '%  ' + x[1] + '  ' + x[2] + '\n      site:   ' + x[3].slice(0, 160) + '\n      bíblia: ' + x[4].slice(0, 220)));
}
process.exitCode = erros.length ? 1 : 0;
