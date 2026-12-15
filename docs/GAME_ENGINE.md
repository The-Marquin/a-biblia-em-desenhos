# Padrão de desenvolvimento de jogos

Como criar um jogo novo sem começar do zero. Vale para todo jogo novo e para os antigos, quando forem migrados.

## 1. Mecânicas: o catálogo cabe em poucos motores

Os ~150 itens do catálogo usam poucas mecânicas. Cada uma vira **um motor** no núcleo, e cada jogo é sobretudo **dados + desenhos** em cima dele.

| Motor | Mecânica | Já existe em | Jogos que usam |
|---|---|---|---|
| `escolha` | pergunta com opções, tempo opcional | Quiz, Relâmpago, V ou F, Quem sou eu | E01–E04, E07, E13, E14, E17–E19, I02, F10 |
| `montar` | tocar peças na ordem (palavras, cenas, dias) | Monte o versículo, Ordem da história | C06, C07, E05, E08, E12, E15 |
| `pares` | ligar ou virar cartas iguais | Memória, Ligue os pares | C09, C10, C14, C15, B06, E10, E11 |
| `mundo` | andar pelo mapa, falar com guias, provas, itens | Aventura no tempo de Jesus | A01–A15, F02–F07 |
| `cena-busca` | achar objetos escondidos numa ilustração | — | B03, B08, B19, C04, C08, F01–F07 |
| `arcade` | pegar o que cai, desviar, conduzir | — (Balões e Relâmpago são parecidos) | B01, B02, B04, B05, B07, B12–B14, B16 |
| `labirinto` | grade com caminho | Labirinto da ovelhinha | C02, C03, B16 |
| `construir` | arrastar peças para o lugar certo, por etapas | Quebra-cabeça (parcial) | E09, G01–G10, D04, B10 |
| `pintar` | pincel, cores, carimbos, salvar e imprimir | Colorir | D01, D06–D10, D12 |
| `sequencia-som` | repetir sequência de notas ou sons | — | C13, H01–H05, H07 |
| `tabuleiro` | dado, casas, vez de cada jogador | Tabuleiro bíblico | I01, I15 |
| `sorteio` | roleta, mímica, bingo, cartelas | — | I03–I07 |
| `gerador` | montar folhas e provas e imprimir | Professores (aulas) | I08–I10, I12, I13 |

Regra: **antes de escrever um jogo, veja se um motor já faz 80% dele**. Se não fizer, o jogo novo cria o motor no núcleo, e não dentro do próprio arquivo.

## 2. Manifesto do jogo

Cada jogo tem uma entrada em `js/nucleo/catalogo.js`:

```js
{
  id: 'missao-noe',                 // único, vira o endereço atividades#missao-noe
  nome: 'A missão de Noé',          // pt; traduzido por T()
  desc: 'Junte os animais aos pares, guarde comida e entre na arca antes da chuva.',
  cat: 'aventuras',                 // aventuras | arcade | raciocinio | criar | conhecimento | explorar | construir | musica | familia
  motor: 'mundo',
  capa: "ceu('day')+morros()+arca(160,120)", // desenho da capa (SVG gerado, sem imagem)
  idades: ['criancas', 'jovens'],   // pequenos | criancas | jovens | adultos
  dificuldades: ['facil', 'normal'],
  refs: ['Gênesis 6–9'],
  arquivo: 'js/jogos/missao-noe.js',
  offline: true,
  versao: 1,
  conquistas: ['amigo-dos-animais', 'construtor-da-arca'],
  lugares: ['Monte Ararate'],       // passaporte
  personagens: ['Noé'],             // álbum
  estado: 'pronto',                 // ideia | fazendo | teste | pronto
  novo: '2027-01'                   // aparece em "Novidades" até 60 dias depois
}
```

A vitrine, os filtros, a busca, o passaporte, o álbum e as conquistas são montados **só** a partir dessas entradas. Jogo com `estado` diferente de `pronto` não aparece para o público (aparece com `?dev=1`).

## 3. Arquivo do jogo

```js
/* A missão de Noé (Gênesis 6–9): … uma linha sobre o jogo … */
Jogos.registrar('missao-noe', {
  iniciar(el, ctx) {
    // el: o <div> do jogo. ctx: { T, esc, idade, dificuldade, progresso, painel, som, salvo }
    // ctx.salvo traz a partida salva (ou null) para "continuar".
  },
  salvar() { return { /* estado para continuar depois */ }; },
  parar() { /* tirar listeners, cancelar requestAnimationFrame, parar narração */ }
});
```

Ao terminar, o jogo chama:

```js
ctx.progresso.concluir('missao-noe', { estrelas: 3, pontos: 120, refs: ['Gênesis 7:1'] });
```

Isso grava estrelas e XP, confere conquistas e mostra a **tela final padrão**: o que aconteceu na Bíblia, a referência (com link para ler), estrelas, "jogar de novo" e "próximo jogo".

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
