# Orçamento de desempenho

## Limites do GitHub Pages

- Site publicado: até 1 GB. Hoje: ~18 MB (as 4 Bíblias completas são ~16 MB disso).
- Transferência: limite flexível de 100 GB por mês.
- Os dois estão longe, mas cada jogo deve ser leve porque muita gente acessa pelo celular, com dados móveis.

## Orçamento

| O quê | Limite | Hoje |
|---|---|---|
| JS da página de Atividades antes de abrir um jogo | 120 KB (arquivos sem compactar) | v100: ~113 KB. v97: ~111 KB (`explorador.js` só carrega para quem já criou um). v96: ~117 KB. v84: ~106 KB. `js/desenhos.js`, `js/nucleo/conquistas.js` e as capas carregam depois que a vitrine aparece. v83 tinha chegado a ~142 KB. v60: ~107 KB. As capas desenhadas (~12 KB) saíram do catálogo e carregam depois da vitrine aparecer (`js/nucleo/capas.js`); antes delas, cada capa mostra a cor da categoria. v58: ~115 KB. Antes da Fase 1: ~430 KB. "Meu progresso" e cada jogo carregam à parte. |
| Um minijogo (código + dados) | 60 KB | jogos atuais: 12–40 KB |
| Uma aventura (carga inicial) | 150 KB | Aventura no tempo de Jesus: 40 KB |
| Imagens por jogo | 0 (SVG gerado) | 0 |
| Áudio por jogo | 0 (som sintetizado) | 0 |
| Uma ferramenta criativa | 100 KB | Colorir: ~24 KB + desenhos |
| CSS da página (`css/estilo.css`) | 150 KB | v96: ~131 KB (~26 KB compactado). v84: ~127 KB. O estilo dos jogos (~75 KB) fica em `css/jogos.css` e carrega só quando um jogo ou "Meu progresso" abre (v83: 204 KB num arquivo só). |

Textos em outro idioma (v97): o arquivo inicial (`js/i18n/<l>.js`) tem de 179 a 191 KB (de 63 a 69 KB compactado); meta: até 220 KB. Os textos dos jogos (`<l>-jogos.js`, até ~411 KB) só chegam ao abrir um jogo ou "Meu progresso". Até a v96 era tudo num arquivo só (fr: ~605 KB, ~212 KB compactado).

As metas do plano original (minijogo < 2 MB, aventura < 5 MB) cabem com folga: o site trabalha com dezenas de KB, não de MB.

## Práticas

- Carregar o jogo só quando ele é aberto (`js/nucleo/carregador.js`).
- Ilustrações em SVG gerado e som sintetizado: não há arquivo de imagem nem de áudio para baixar.
- Se um dia for preciso usar imagem: WebP ou AVIF, `loading="lazy"`, até 80 KB por imagem.
- Laços de animação param quando o jogo sai da tela ou a aba fica escondida.
- Canvas com `devicePixelRatio` no máximo 2.
- Cache versionado no `sw.js` (`bd-N`), apagando caches antigos.
- "Baixar todas as atividades" é escolha da pessoa: cerca de 160 arquivos e 3 MB de internet (7 a 8 MB no aparelho).

## Como medir

```
git ls-files -z | xargs -0 du -ck | tail -1        # tamanho publicado
du -k js/jogos/*.js | sort -rn | head              # maiores jogos
```

No navegador: aba Rede, com cache desligado, abrindo `atividades` e depois um jogo; somar os KB transferidos.
