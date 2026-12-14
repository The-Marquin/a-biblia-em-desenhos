# Ferramentas de tradução

Os arquivos `js/i18n/<idioma>.js` e `js/i18n/<idioma>-biblia.js` são gerados por estas ferramentas. As histórias (`js/i18n/<idioma>-historia.js`) são escritas à mão.

- `ui.py`: textos da interface (português, inglês, espanhol, francês), regras com números, grupos e exemplos de busca.
- `livros_tr.py`: nomes, abreviações e resumos dos 66 livros.
- `converte2.py`: converte uma Bíblia do eBible.org (formato VPL) em `js/biblia-<idioma>.js`.
- `gen.js`: junta tudo e gera os arquivos de `js/i18n`.

Para gerar de novo, na raiz do projeto:

    cd ferramentas/traducao && python -c "import json, ui, livros_tr as L; json.dump({'ui':ui.UI,'padroes':ui.PADROES,'grupos':ui.GRUPOS,'exemplos':ui.EXEMPLOS,'nomes':L.NOMES,'en':L.EN,'es':L.ES,'fr':L.FR}, open('tr.json','w',encoding='utf-8'), ensure_ascii=False)" && cd ../.. && node ferramentas/traducao/gen.js ferramentas/traducao

Depois, aumente o `V` em `js/idioma.js`, o `?v=` das páginas e a `VERSAO` do `sw.js`.
