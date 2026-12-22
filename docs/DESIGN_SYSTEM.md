# Identidade visual e componentes

As páginas e a vitrine usam `css/estilo.css`. O estilo **dos jogos** fica em `css/jogos.css`, que só carrega quando um jogo abre (desde a v84): o CSS de um jogo novo vai no fim do `jogos.css`, nunca no `estilo.css`. Jogo novo **não cria estilo próprio para o que já existe**: usa as variáveis e as classes abaixo.

## Cores (variáveis CSS)

O tema segue o aparelho (claro ou escuro) com `light-dark()`.

| Variável | Claro | Escuro | Uso |
|---|---|---|---|
| `--bg` | `#fffaf0` | `#0f1b26` | fundo |
| `--card` | `#ffffff` | `#1a2b3b` | cartões e painéis |
| `--ink` | `#22303c` | `#f3ead8` | texto |
| `--soft` | `#56636e` | `#b4c0ca` | texto secundário |
| `--line` | `#22303c` | | contorno grosso (marca do site) |
| `--sky` / `--sky-d` | `#2f9be0` | | detalhes (não usar com texto branco: contraste 3:1). O cabeçalho usa `#1f78b8` |
| `--gold` | `#ffc83a` | | destaque, botão principal, barras de rolagem |
| `--coral` | `#e8503a` | | alerta, "novo" (fundo de desenho, borda) |
| `--coral-t` | `#c4381f` | `#ff7a63` | **texto** em coral (contraste 4.5:1 nos dois temas) |
| `--sand` | `#f4c66a` | | areia, cartões quentes |
| `--sombra` | `#22303c` | `#05090d` | sombra sólida embaixo (`0 6px 0 var(--sombra)`) |
| `--r` | `22px` | | raio dos cantos |

**Contraste (v85).** Texto branco só vai sobre fundo escuro o bastante:
- os botões usam `#cf3f2b` (o padrão), `#1f78b8` (`.azul`) e `#2b8044` (`.verde`), e não `--coral`, `--sky` ou o verde claro;
- etiquetas sobre a cor de uma categoria levam uma camada escura por cima: `linear-gradient(rgba(0,0,0,.25), rgba(0,0,0,.25)), var(--c)`.

**Nunca pôr `color: #fff` em texto solto na página** (títulos, dicas, legendas). No tema claro o fundo da página é creme, e o texto some. Use `var(--ink)` ou `var(--soft)`. O branco fica só dentro de um cartão ou de uma barra com fundo escuro próprio.

Faixas (`section.band`) têm cor própria. Quando a faixa é clara e o cartão é escuro (ou o contrário), o cartão define a própria cor de texto (`color: var(--ink)`).

## Tipografia

- Títulos: **"Baloo 2"** (peso 800).
- Texto: **Nunito**.
- Tamanhos fluidos com `clamp()`; nada menor que 13 px.

## Forma

- Contorno de 3 px em `--line`, cantos arredondados, sombra sólida embaixo: é o "jeito desenho" do site.
- Ilustrações: SVG da biblioteca `desenhos.js`, com o mesmo contorno escuro.

## Componentes

| Classe | O que é |
|---|---|
| `.btn` | botão grande; `.btn.sol` (dourado, ação principal), `.btn.clara` (secundário) |
| `.chip` | botão pequeno arredondado (opções, filtros) |
| `.btns` | fila de botões que quebra a linha |
| `.band` + `.in` | faixa de seção com largura máxima e margens laterais |
| `.painel-jogo .corpo` | caixa de um jogo |
| `.jogo-app` | área onde o jogo é montado |
| `.av-painel` / `.av-caixa` | diálogo sobre o jogo (aventura, tabuleiro) |
| `.av-ops` | lista de opções de pergunta |
| `.av-pecas` / `.av-resp` | peças para montar e a resposta sendo montada |
| `.aba` / `.aba-nova` | aba de atividade, com a etiqueta "novo" |
| `.dev-cartao` / `.dev-passos` | cartão com passos numerados (devocional, mini EBD) |

## Regras

- **Margem dos lados sempre**, e funcionar de 320 px a TV.
- **Texto longo quebra a linha** dentro do botão ou chip; nunca vaza.
- Caixas que rolam usam a **barra de rolagem dourada**: `scrollbar-width: thin; scrollbar-color: var(--gold) transparent`.
- Elementos fixos embaixo ficam acima da barrinha do louvor (`html.com-barra`, `var(--mb-h)`).
- Alvo de toque com pelo menos 44 px.
- Animações curtas e suaves; nada piscando mais de 3 vezes por segundo; respeitar `prefers-reduced-motion` e o ajuste "reduzir animações".
- Ícones: emoji ou SVG inline simples com o mesmo contorno; sem pacotes de ícones.
- Visual amigável sem infantilizar tudo: os jogos para jovens e adultos usam a mesma identidade, com menos confete e mais texto.
