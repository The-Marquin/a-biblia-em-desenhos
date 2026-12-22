# Padrão de desenvolvimento de jogos

Como criar um jogo novo sem começar do zero. Vale para todo jogo novo e para os antigos, quando forem migrados.

## 1. Mecânicas: o catálogo cabe em poucos motores

Os ~150 itens do catálogo usam poucas mecânicas. Cada uma vira **um motor** no núcleo, e cada jogo é sobretudo **dados + desenhos** em cima dele.

| Motor | Mecânica | Já existe em | Jogos que usam |
|---|---|---|---|
| `escolha` | pergunta com opções, tempo opcional | Quiz, Relâmpago, V ou F, Quem sou eu | E01–E04, E07, E13, E14, E17–E19, I02, F10 |
| `montar` | tocar peças na ordem (palavras, cenas, dias) | Monte o versículo, Ordem da história | C06, C07, E05, E08, E12, E15 |
| `pares` | ligar ou virar cartas iguais | Memória, Ligue os pares; `Painel.ligar` (v77) para ligar colunas dentro de um jogo | C09, C10, C14, C15, B06, E10, E11 |
| `mundo` | andar pelo mapa, falar com guias, provas, itens | Aventura no tempo de Jesus | A01–A15, F02–F07 |
| `cena-busca` (`js/nucleo/cena-busca.js`) | achar objetos escondidos numa ilustração | Ovelha perdida, Diferenças, Encontre no Éden, Objetos em Jerusalém, Escape room | B03, B08, B19, C04, C08, F01–F07 |
| `arcade` | pegar o que cai, desviar, conduzir | — (Balões e Relâmpago são parecidos) | B01, B02, B04, B05, B07, B12–B14, B16 |
| `labirinto` | grade com caminho | Labirinto da ovelhinha | C02, C03, B16 |
| `construir` | arrastar peças para o lugar certo, por etapas | Quebra-cabeça (parcial) | E09, G01–G10, B10 |
| `palco` (`js/nucleo/palco.js`) | fundo + figuras livres para arrastar, aumentar, virar; balões; salvar e imprimir | Monte seu cenário, Estúdio de quadrinhos | D02, D04, D11, D12 |
| `pintar` | pincel, cores, carimbos, salvar e imprimir | Colorir | D01, D06–D10, D12 |
| `sequencia-som` | repetir sequência de notas ou sons | — | C13, H01–H05, H07 |
| `tabuleiro` | dado, casas, vez de cada jogador | Tabuleiro bíblico | I01, I15 |
| `sorteio` (`js/nucleo/sorteio.js`) | equipes e placar, roleta, relógio, cartas sem repetir, provas (pergunta, V ou F, quem sou eu, versículo, mímica, desenho, desafio, bônus) | Quiz em equipes, Roleta, Mímica, Gincana | I02, I03, I05–I07 |
| `gerador` (`js/professor-ferramentas.js`) | montar folhas, provas, planos e certificados e imprimir | Professores (aulas e ferramentas) | I08–I10, I12, I13, I15 |

Regra: **antes de escrever um jogo, veja se um motor já faz 80% dele**. Se não fizer, o jogo novo cria o motor no núcleo, e não dentro do próprio arquivo.

## 2. Manifesto do jogo

Cada jogo tem uma entrada em `js/nucleo/catalogo.js` (exemplo real, da Pesca milagrosa):

```js
{
  id: 'pesca',                       // único, vira o endereço atividades#pesca
  nome: 'Pesca milagrosa',           // em pt; a vitrine traduz com T()
  cat: 'agilidade',                  // aventuras | conhecimento | raciocinio | agilidade | criar | familia | leitura
  idades: 'pct',                     // p pequenos, c crianças, t jovens e adultos
  novo: '2026-12', destaque: true,   // "novo" some da etiqueta ~75 dias depois
  desc: 'Pedro não pegou nada a noite toda…',
  refs: 'Lucas 5:1-11',
  arquivo: 'js/jogos/pesca.js',      // o jogo
  motores: ['js/nucleo/arcade.js'],  // motores que ele usa (carregados antes dele)
  // a capa (desenho SVG 320×200, sem imagem) vai em js/nucleo/capas.js, com o mesmo id:
  //   'meu-jogo': function () { return d.ceu('day') + d.mar(90) + … },
}
```

Ao abrir `atividades#pesca`, a vitrine carrega, uma vez só: os dados comuns, `nucleo/jogos.js`, `nucleo/painel.js`, os `motores` e o `arquivo`. A seção da página é criada sozinha (não precisa mexer no HTML). As conquistas, o passaporte (`LUGARES`) e o álbum (`ALBUM` no catálogo, fichas em `nucleo/meu-progresso.js`) são listas à parte.

## 3. Arquivo do jogo

```js
/* Pesca milagrosa (Lucas 5:1-11): … uma linha sobre o jogo … */
Jogos.registrar('pesca', (() => {
  let jogo = null;
  function iniciar(el, c) {
    // el: o <div> do jogo. c (contexto): T, esc, D, som, voz, biblia(ref), embaralhar, sortear,
    //   idade(), nivel() (0 pequenos, 1 crianças, 2 jovens e adultos), ref(r), vivo(), final({...})
    // c.vivo() fica falso quando a pessoa sai do jogo: confira depois de cada await.
  }
  return { iniciar, parar() { if (jogo) jogo.parar(); } };   // parar: laços, listeners, sons
})());
```

Telas prontas em `nucleo/painel.js` (todas devolvem promessa, para usar com `await`):

- `Painel.conversa(el, { arte, titulo, quem, fala, ref, botao })`
- `Painel.escolha(el, { pergunta, citacao, opcoes, certa, explica, ref, topo })` → número de erros
- `Painel.montar(el, { titulo, texto, partes })` → número de erros
- `Painel.tocar(el, { sub, ref, titulo, texto, total, fim: { titulo, texto }, desenho(n, feitos) })` (v95): tocar em partes do desenho; `desenho` devolve `{ fundo, alvos: [{ i, nome, area, svg }], frente }`. Devolve 0.
- `Painel.final(el, …)`, chamada por `c.final({ estrelas, pontos, titulo, texto, verso, ref, arte, deNovo })`: grava estrelas e XP (`Progresso.concluir`), confere conquistas e mostra estrelas, o versículo, "ler na Bíblia", "jogar de novo" e "todas as atividades".

Motores prontos: `Arcade.criar(el, { fundo, jogador, nasce, intervalo, tempo, vidas, acabou, aoPegar, aoFim })` e `Busca.criar(el, { cena, alvos, frente, cena2, alvos1, alvos2, aoAchar, aoFim })` (encontrar na cena e diferenças), `Construir.criar(el, { cena, pecas, emOrdem, pedido, aoEncaixar, aoFim })` (arrastar ou tocar peças até o lugar delas no desenho) e `Mundo.criar(el, { largura, altura, fundo, jogador, objetos, bloqueado, alvo, perto })` (mapa maior que a tela; `seguir(svg)` põe alguém andando atrás de quem joga `entrar(x, y)` leva a fila até um ponto e `vestir(svg)` troca o desenho de quem joga). No arcade, `jogador.cima`/`jogador.baixo` liberam subir e descer (setas, W A S D, toque e botões ◀ ▲ ▼ ▶); `jogador.topo` é um desenho que só anda para os lados (o barco) e `jogador.corda` liga os dois. Um item com `gira` gira enquanto cai, e o que a pessoa move inclina para o lado em que anda. Mapas mostram um controle em cruz (`.dpad`) em telas de toque. Ver o comentário no topo de cada arquivo.

Marcas de progresso para conquistas que não são "terminar um jogo": `Progresso.marcar('arca-construida')` e, na conquista, `p.marcou('arca-construida')`.

**Realismo (pedido do dono):** cada jogo segue o texto bíblico e a época nos detalhes (medidas, roupas, objetos, comida, plantas e animais da terra de Israel), com desenhos detalhados e movimento natural, sem sair do estilo de desenho do site nem pesar a página.

## 4. Regras que todo jogo segue

- **Texto**: tudo passa por `T()`. As traduções en/es/fr vão em `ferramentas/traducao/ui_extras.py` (ou num arquivo `ui_jogos.py`), e depois se regenera.
- **Desenhos**: biblioteca de `desenhos.js`. Se faltar um elemento (arca, harpa, tábua), ele é acrescentado à biblioteca e não desenhado dentro do jogo.
- **Controles**: toque, mouse e teclado. Alvos de toque com pelo menos 44 px. Nada depende de passar o mouse por cima. Atalhos de teclado são opcionais e aparecem em "Como jogar".
- **Tamanho**: funciona de 320 px até tela de TV. Nenhum elemento sai da tela. Ver [TESTING.md](TESTING.md).
- **Som**: só `Interacao.som` (efeitos) e `Interacao.narrar` (narração), respeitando os ajustes de efeitos, música, narração e "reduzir animações".
- **Fidelidade bíblica**: o que é mecânica de jogo fica claro como jogo. O fato bíblico vem com referência. Ver [CONTENT_GUIDELINES.md](CONTENT_GUIDELINES.md).
- **Sem pressão**: sem cronômetro obrigatório para os pequenos, sem "perdeu tudo", sem sequência diária que se quebra, sem nada pago.
- **Parar de verdade**: ao trocar de jogo, `parar()` encerra laços, sons e listeners.
- **Sem dependências**: nada de biblioteca externa ou CDN.

## 5. Passo a passo para um jogo novo

1. Escolher o item no [ROADMAP.md](ROADMAP.md) e conferir duplicidades no [GAME_CATALOG.md](GAME_CATALOG.md).
2. Escrever o conteúdo (perguntas, falas, referências) e conferir com a Bíblia.
3. Acrescentar a entrada no catálogo com `estado: 'fazendo'`.
4. Criar `js/jogos/<id>.js` usando um motor.
5. Traduções → regenerar.
6. Testes da [TESTING.md](TESTING.md) → `estado: 'pronto'`.
7. Atualizar `CHANGELOG.md`, `GAME_CATALOG.md` e `HANDOFF.md`, subir a versão e publicar.
