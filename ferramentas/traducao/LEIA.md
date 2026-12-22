# Ferramentas de tradução

Os arquivos `js/i18n/<idioma>.js`, `js/i18n/<idioma>-jogos.js`, `js/i18n/<idioma>-biblia.js` e `js/i18n/<idioma>-atividades.js` são gerados por estas ferramentas. As histórias (`js/i18n/<idioma>-historia.js`) são escritas à mão.

- `ui.py`: textos da interface (português, inglês, espanhol, francês), regras com números, grupos e exemplos de busca.
- `livros_tr.py`: nomes, abreviações e resumos dos 66 livros.
- `converte2.py`: converte uma Bíblia do eBible.org (formato VPL) em `js/biblia-<idioma>.js`.
- `ui_ativ.py`: textos fixos das atividades e da página de créditos (e os parágrafos com negrito ou link, em `HTML`).
- `ativ_en.py`, `ativ_es.py`, `ativ_fr.py`: perguntas, cruzadinhas, dicas, pares, frases e reflexões dos jogos em cada idioma.
- `gen.js`: junta tudo e gera os arquivos de `js/i18n`. Separa sozinho os textos iniciais (`<idioma>.js`) dos que só aparecem nos jogos (`<idioma>-jogos.js`), procurando cada texto no código. Por isso, gere depois de escrever o código, e de novo se um texto mudar de arquivo.
- `gen_ativ.js`: gera `js/i18n/<idioma>-atividades.js` e confere se a palavra que falta em cada versículo está mesmo no texto daquela Bíblia.

Para gerar de novo, na raiz do projeto:

    cd ferramentas/traducao && python -c "import json, ui, ui_ativ as A, ui_extras as E, livros_tr as L; json.dump({'ui':ui.UI+A.UI+E.UI,'html':A.HTML,'padroes':{k:ui.PADROES[k]+A.PADROES[k] for k in ui.PADROES},'grupos':ui.GRUPOS,'exemplos':ui.EXEMPLOS,'nomes':L.NOMES,'en':L.EN,'es':L.ES,'fr':L.FR}, open('tr.json','w',encoding='utf-8'), ensure_ascii=False)" && cd ../.. && node ferramentas/traducao/gen.js ferramentas/traducao && node ferramentas/traducao/gen_ativ.js en es fr

Depois, aumente o `V` em `js/idioma.js`, o `?v=` das páginas e a `VERSAO` do `sw.js`.
