// gera js/i18n/<l>-atividades.js: conteúdo dos jogos e das leituras no idioma
// uso (na raiz do projeto): node ferramentas/traducao/gen_ativ.js en es fr
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const T = path.join('ferramentas', 'traducao');
global.window = global;
eval(fs.readFileSync('js/atividades-dados.js', 'utf8').replace(/^var (\w+)/mg, 'global.$1'));
eval(fs.readFileSync('js/leituras-dados.js', 'utf8').replace(/^var (\w+)/mg, 'global.$1'));
eval(fs.readFileSync('js/livros.js', 'utf8').replace(/^var LIVROS/m, 'global.LIVROS').replace(/^var GRUPOS/m, 'global.GRUPOS'));
const NOMES_PT = LIVROS.map((l) => l[0]);
const reVers = (p) => new RegExp('(^|[^\\p{L}])(' + p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?=[^\\p{L}]|$)', 'u');
for (const lg of process.argv.slice(2)) {
  const a = JSON.parse(execFileSync('python', ['-c', 'import json,sys; sys.path.insert(0, sys.argv[1]); m=__import__("ativ_' + lg + '"); print(json.dumps({k:getattr(m,k) for k in ["QUIZ","CRUZ","QUEM","VERS","PARES","VF","PLANOS","REFL","INICIO"] if hasattr(m,k)}, ensure_ascii=False))', T], { encoding: 'utf8', env: Object.assign({}, process.env, { PYTHONIOENCODING: 'utf-8' }) }));
  const B = (() => { eval(fs.readFileSync('js/biblia-' + lg + '.js', 'utf8').replace(/^var BIBLIA/m, 'global.BB')); return BB; })();
  const erros = [];
  const igual = (nome, x, y) => { if (x.length !== y.length) erros.push(nome + ': ' + x.length + ' em português, ' + y.length + ' traduzidos'); };
  igual('QUIZ', QUIZ, a.QUIZ); igual('QUEM', QUEM_SOU, a.QUEM); igual('VERS', VERSICULOS, a.VERS); igual('PARES', PARES, a.PARES); igual('VF', VF, a.VF); igual('REFL', REFLEXOES, a.REFL);
  const texto = (r) => {
    const m = r.match(/^(.+?)\s+(\d+):(\d+)(?:-(\d+))?$/); const l = NOMES_PT.indexOf(m[1]);
    const vs = []; for (let v = +m[3]; v <= +(m[4] || m[3]); v++) vs.push(B[l][+m[2] - 1][v - 1]);
    return vs.join(' ').replace(/\[([^\]]*)\]/g, '$1').replace(/\s+/g, ' ').trim().replace(/^[A-ZÁÉÍÓÚÑ]{2,}\.\s+/, '');
  };
  const ativ = {
    QUIZ: QUIZ.map((q, i) => { const t = a.QUIZ[i]; if (t[1].length !== q[1].length) erros.push('QUIZ ' + i + ': opções'); return [t[0], t[1], q[2], t[2], q[4], q[5], q[6]]; }),
    CRUZADINHAS: CRUZADINHAS.map((c) => { const t = a.CRUZ[c.id]; if (t[1].length !== c.palavras.length) erros.push('CRUZ ' + c.id);
      return { id: c.id, n: t[0], palavras: c.palavras.map((p, i) => { const w = t[1][i][0]; if (!/^[A-Z]+$/.test(w)) erros.push('palavra com acento ou espaço: ' + w); return [w, t[1][i][1], p[2]]; }) }; }),
    QUEM_SOU: QUEM_SOU.map((q, i) => [a.QUEM[i][0], a.QUEM[i][1], q[2], q[3]]),
    VERSICULOS: VERSICULOS.map((v, i) => { const [w, ops, outra] = a.VERS[i], rf = outra || v[0]; let tx = texto(rf); const ini = (a.INICIO || {})[rf]; if (ini) { if (tx.indexOf(ini) < 0) erros.push('INICIO ' + rf); else tx = tx.slice(tx.indexOf(ini)); } if (!reVers(w).test(tx)) erros.push('VERS ' + v[0] + ': "' + w + '" não está em: ' + tx); return [rf, tx, w, ops]; }),
    PARES: PARES.map((p, i) => [a.PARES[i][0], a.PARES[i][1], p[2]]),
    VF: VF.map((p, i) => [a.VF[i][0], p[1], a.VF[i][1], p[3]]),
    PLANOS: a.PLANOS,
    REFLEXOES: REFLEXOES.map((r, i) => { const t = a.REFL[i]; return { t: t[0], r: r.r, p: t[1], q: t[2], o: t[3] }; })
  };
  // as referências (Gênesis 2:2 etc.) ficam em português aqui: o site troca o nome do livro ao carregar
  fs.writeFileSync(path.join('js', 'i18n', lg + '-atividades.js'), '/* Jogos e leituras (' + lg + '). Gerado por ferramentas/traducao/gen_ativ.js. */\nwindow.TRAD = window.TRAD || {};\nTRAD.' + lg + ' = TRAD.' + lg + ' || {};\nTRAD.' + lg + '.ativ = ' + JSON.stringify(ativ) + ';\n');
  console.log(lg, erros.length ? 'PROBLEMAS:\n  ' + erros.join('\n  ') : 'ok');
}
