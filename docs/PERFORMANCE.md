# Orçamento de desempenho

## Limites do GitHub Pages

- Site publicado: até 1 GB. Hoje: ~18 MB (as 4 Bíblias completas são ~16 MB disso).
- Transferência: limite flexível de 100 GB por mês.
- Os dois estão longe, mas cada jogo deve ser leve porque muita gente acessa pelo celular, com dados móveis.

## Orçamento

| O quê | Limite | Hoje |
|---|---|---|
| JS da página de Atividades antes de abrir um jogo | 120 KB (arquivos sem compactar) | v58: ~115 KB (~35 KB transferidos, compactados). Está perto do limite: o que mais pesa é o catálogo com as capas desenhadas; quando passar, levar as capas para um arquivo carregado depois da vitrine aparecer. Antes da Fase 1: ~430 KB. "Meu progresso" e cada jogo carregam à parte. |
| Um minijogo (código + dados) | 60 KB | jogos atuais: 12–40 KB |
| Uma aventura (carga inicial) | 150 KB | Aventura no tempo de Jesus: 40 KB |
| Imagens por jogo | 0 (SVG gerado) | 0 |
| Áudio por jogo | 0 (som sintetizado) | 0 |
| Uma ferramenta criativa | 100 KB | Colorir: ~24 KB + desenhos |
| CSS total | 150 KB | 116 KB |

As metas do plano original (minijogo < 2 MB, aventura < 5 MB) cabem com folga: o site trabalha com dezenas de KB, não de MB.

## Práticas

- Carregar o jogo só quando ele é aberto (`js/nucleo/carregador.js`).
- Ilustrações em SVG gerado e som sintetizado: não há arquivo de imagem nem de áudio para baixar.
- Se um dia for preciso usar imagem: WebP ou AVIF, `loading="lazy"`, até 80 KB por imagem.
- Laços de animação param quando o jogo sai da tela ou a aba fica escondida.
- Canvas com `devicePixelRatio` no máximo 2.
- Cache versionado no `sw.js` (`bd-N`), apagando caches antigos.
- "Baixar para usar sem internet" é escolha da pessoa, jogo a jogo.

## Como medir

```
git ls-files -z | xargs -0 du -ck | tail -1        # tamanho publicado
du -k js/jogos/*.js | sort -rn | head              # maiores jogos
```

No navegador: aba Rede, com cache desligado, abrindo `atividades` e depois um jogo; somar os KB transferidos.
