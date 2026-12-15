# Testes e critérios de aceitação

Não há testes automáticos com framework (o site não tem build). Os testes são **roteiros no navegador**, a maioria feita por script no console do servidor local.

## Servidor local

```
python ferramentas/servidor.py 8765
```

Abra `http://localhost:8765`. Para garantir arquivos novos: recarregar cada arquivo com `fetch(url, { cache: 'reload' })`, tirar o service worker (`navigator.serviceWorker.getRegistrations()` → `unregister`) e recarregar a página.

## Antes de publicar qualquer mudança

1. `node --check` em todo arquivo JS alterado.
2. Console sem erros na página alterada.
3. **Varredura de quebras** em 360 px e 570 px (e 1280 px quando mexer em layout), nos 4 idiomas: carregar a página num `<iframe>` com essa largura e conferir:
   - `document.documentElement.scrollWidth` não passa da largura;
   - nenhum elemento com `getBoundingClientRect().right` além da largura ou `left` negativo;
   - nenhum texto vazando (`scrollWidth > clientWidth` com `overflow: visible`).
   O menu "baixar" fechado é falso positivo conhecido.
4. Modo escuro e modo claro (o tema segue o aparelho).
5. Voltar do navegador volta para onde a pessoa estava.

## Critérios de aceitação de um jogo

Um jogo só fica `estado: 'pronto'` quando:

- [ ] Dá para **jogar do começo ao fim** com toque (celular 375 px), com mouse e só com teclado (Tab, Enter, setas).
- [ ] Foi jogado até o fim por script, passando por todos os caminhos: acerto, erro, conclusão e recomeço.
- [ ] Sem quebras em 360 px, 570 px e 1280 px, em pt, en, es e fr.
- [ ] Todos os textos traduzidos (o gerador de traduções não acusa texto faltando).
- [ ] Toda informação bíblica tem referência, e a referência foi conferida.
- [ ] Mostra a tela final padrão (referência, estrelas, jogar de novo).
- [ ] Grava progresso e "continuar" funciona depois de recarregar a página.
- [ ] Funciona sem internet depois de aberto uma vez.
- [ ] Respeita "reduzir animações" e "sem sons".
- [ ] Ao trocar de jogo, nada continua rodando (sons, timers, `requestAnimationFrame`).
- [ ] Peso do arquivo dentro do orçamento ([PERFORMANCE.md](PERFORMANCE.md)).
- [ ] Leitor de tela anuncia os botões e o resultado (`aria-live` nas mensagens).

## Ganchos de teste

Jogos com mapa ou laço de animação expõem um objeto de teste **só em localhost** (ex.: `window.__av`, `window.__tb`), para completar provas sem precisar andar pelo mapa. Nunca expor fora de `location.hostname === 'localhost'`.

## Teste em aparelho real

Toda versão com jogo novo deve ser aberta num celular de verdade antes de ser anunciada (toque, rolagem, som e tela apagada). Esse teste é do dono do site. Quando ele ainda não foi feito, isso é dito claramente no relato da versão.
