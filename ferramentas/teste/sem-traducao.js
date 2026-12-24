/* Lista todo T('texto') escrito no código que não tem tradução em inglês, espanhol ou francês.
   Uso, na raiz do projeto: node ferramentas/teste/sem-traducao.js  (termina com erro se faltar algum) */
const fs = require('fs');
const dic = {};
for (const l of ['en', 'es', 'fr']) dic[l] = [l + '.js', l + '-jogos.js'].map((f) => fs.readFileSync('js/i18n/' + f, 'utf8')).join('\n');
const falta = new Set();
for (const pasta of ['js', 'js/jogos', 'js/nucleo']) for (const f of fs.readdirSync(pasta)) {
  if (!f.endsWith('.js')) continue;
  for (const m of fs.readFileSync(pasta + '/' + f, 'utf8').matchAll(/\bT\('((?:[^'\\]|\\.)*)'/g)) {
    const t = m[1].replace(/\\'/g, "'").replace(/\s+/g, ' ').trim();
    if (!/[a-zà-ú]{2}/i.test(t)) continue;
    const l = Object.keys(dic).filter((k) => !dic[k].includes(JSON.stringify(t) + ':'));
    if (l.length) falta.add(pasta + '/' + f + '  |  ' + t.slice(0, 120) + '  |  ' + l.join(', '));
  }
}
console.log('Textos sem tradução: ' + falta.size + (falta.size ? '\n' + [...falta].join('\n') : ''));
process.exit(falta.size ? 1 : 0);
