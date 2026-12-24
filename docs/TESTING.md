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

## Sem internet

Em `localhost` o service worker só liga com `localStorage['bd-sw-teste'] = '1'`. Visitar a página, abrir alguns jogos, cortar a rede (ferramentas do navegador, aba Rede, "Offline"; vale também para o service worker) e recarregar. O que já foi aberto precisa funcionar; um jogo nunca aberto mostra o aviso "Confira a internet". Apagar a chave no fim.

## Robô de revisão dos jogos (v85)

Para ver todos os desenhos de um jogo feito com o Painel lado a lado, use `ferramentas/teste/galeria.js` (o modo de usar está no começo do arquivo). Para jogar uma aventura inteira sozinho e conferir cada tela, use `ferramentas/teste/jogador.js`: ele joga também os jogos de mapa, de pegar, de construir e de procurar, e avisa se o mapa não tem caminho até o próximo lugar. Ao abrir o Edge sem janela para estes testes, use `--disable-extensions` e `--disable-sync`: sem isso ele instala as extensões da conta, uma delas pode abrir uma aba por cima, e os jogos de pegar e a marcha de Jericó ficam em pausa.

Antes de publicar, rode também `node ferramentas/teste/sem-traducao.js`: ele lista todo `T('texto')` do código que ficou sem inglês, espanhol ou francês.

O arquivo `ferramentas/teste/revisao.js` abre cada jogo da vitrine e olha a primeira tela e mais dois passos. Ele procura:
- quebras (algo saindo da tela) e texto cortado;
- texto em português nos outros idiomas;
- botão sem nome e campo sem rótulo;
- alvo de toque menor que 24 px;
- contraste abaixo de 4.5:1 (ou 3:1 em letra grande);
- coisas clicáveis que não chegam pelo teclado.

No console de `http://localhost:8765/atividades`:

```
await BD.script('ferramentas/teste/revisao.js'); const r = await Revisao.rodar({ tema: 'light' }); r.resumo
```

- Rode nas larguras 360, 768 e 1280 e nos dois temas (`tema: 'light'` e `tema: 'dark'`). Para os outros idiomas, troque `bd-lingua` e recarregue.
- As outras páginas (início, professores, créditos, Meu progresso) também podem ser olhadas: carregue `revisao.js` e chame `Revisao.olhar(document.body, innerWidth, 'fr', lista, 'inicio', 0)`. Na abertura da página inicial, o aviso de contraste é falso: o robô não enxerga o desenho atrás do texto.
- Uma rodada leva uns 2 minutos e meio. Use `{ so: ['id'] }` para um jogo só.
- O robô grava progresso de teste: faça uma cópia do `localStorage` antes e devolva depois.
- Falsos alarmes conhecidos:
  - `.btn` em que o texto encosta no espaçamento de dentro;
  - nomes próprios parecidos com português;
  - letras do caça-palavras com exatamente 24 px.

## Robô das referências bíblicas (v89)

Roda no computador, sem servidor e sem internet, na pasta do site:

```
node ferramentas/teste/referencias.js
node ferramentas/teste/referencias.js --citacoes
```

- Procura toda referência ("Lucas 2:7", "Mateus 5–7", "Gn 2:8") em `js/` e nas páginas `.html` e confere na Bíblia Livre se o livro, o capítulo e o versículo existem. Se houver referência impossível, sai com erro.
- Também avisa sobre:
  - nome de livro diferente do `js/livros.js` (o botão "ler na Bíblia" só aparece com o nome exato; "o Salmo 23" no meio de uma frase está certo);
  - versículo que não existe na Bíblia em inglês, espanhol ou francês, por numeração diferente. Nesse caso, ponha o par em `NUMERACAO` (`js/idioma.js`) para a referência aparecer certa naquela língua. O leitor da Bíblia (`abrirCap` em `js/app.js`) já passa para o capítulo seguinte quando o versículo passa do fim.
- `--citacoes` compara o texto citado na mesma linha com o versículo e lista os pouco parecidos, para conferir à mão. As citações do site são em linguagem simples, e muitas linhas são perguntas ou dicas, então a lista não é de erros certos.
- Rode antes de publicar um jogo novo. Deve terminar com "Impossíveis (0)" e "Avisos (0)".

## Ganchos de teste

Jogos com mapa ou laço de animação expõem um objeto de teste **só em localhost** (ex.: `window.__av`, `window.__tb`), para completar provas sem precisar andar pelo mapa. Nunca expor fora de `location.hostname === 'localhost'`.

## Teste em aparelho real

Toda versão com jogo novo deve ser aberta num celular de verdade antes de ser anunciada (toque, rolagem, som e tela apagada). Esse teste é do dono do site. Quando ele ainda não foi feito, isso é dito claramente no relato da versão.
