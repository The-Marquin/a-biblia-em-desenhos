# A Bíblia em Desenhos

Um site livre e gratuito que conta a Bíblia inteira, de Gênesis ao Apocalipse, em 102 cenas desenhadas e animadas.

**Acesse:** https://abibliaemdesenhos.com.br

- **A história completa** em 9 partes, com narração (voz feminina ou masculina) e desenhos que reagem ao toque
- **Vinda e volta de Jesus**: profecias cumpridas e as promessas da sua volta
- **A Bíblia inteira** para ler e buscar (Bíblia Livre, 66 livros, 31.102 versículos)
- **Quatro idiomas**: português, inglês, espanhol e francês, com escolha de idioma e país ao entrar (o site inteiro, inclusive os jogos, as leituras e os créditos)
- **Os 66 livros** explicados
- **Louvores**: playlist com vídeos do YouTube, que continua tocando ao abrir as Atividades ou os Créditos (com uma barrinha fixa embaixo para pausar, trocar de música ou fechar; o volume abaixa sozinho durante as leituras em voz alta), separada por temas e com o botão **Salvar playlist no YT Music**
- **Atividades**: Aventura no tempo de Jesus (mapa aberto com 6 fases e 15 provas), Tabuleiro bíblico (1 a 4 jogadores), quiz ilustrado (com modo contra o relógio), Monte o versículo, Labirinto da ovelhinha, Desafio relâmpago, Quem sou eu?, Complete o versículo, Livros da Bíblia, Verdadeiro ou falso, Ligue os pares, quebra-cabeça com os desenhos, Salve os balões, cruzadinhas, jogo da memória, caça-palavras, ordem da história, desenhos para colorir (pintar na tela, salvar imagem ou imprimir) e leituras (7 planos de leitura com progresso e 20 textos para refletir), com filtro de idade (pequenos, crianças, jovens e adultos)
- **Mini EBD de domingo**: história, versículo, conversa, atividade e oração, uma lição por semana
- **Devocional do dia** para jovens e adultos: versículo, capítulo para ler, louvor para ouvir e oração; muda todo dia
- **Filmes e séries cristãos** para crianças, jovens e família, com link gratuito ou para ver onde assistir
- **Para professores**: sugestões de aulas de escola bíblica, uma para cada parte da história, para imprimir ou mandar no WhatsApp
- **Compartilhar no WhatsApp** e **caixa de sugestões, melhorias e denúncias** (a mensagem vira um aviso num repositório privado, pelo serviço em `ferramentas/caixa-sugestoes`)
- **Histórias para os pequenos**: versão curta das 102 cenas e narração mais devagar quando a idade escolhida é 3 a 6 anos
- **Versículo do dia**: widget animado que muda com a hora do dia, para ouvir, copiar, compartilhar ou colocar em outro site
- **App**: o site pode ser instalado no celular ou no computador e abre mesmo sem internet
- **Leitor da Bíblia**: um versículo por linha, em páginas de 10, com ouvir, copiar, compartilhar e link de cada versículo; opção de texto corrido, letra maior ou menor e setas do teclado
- **Baixar a Bíblia**: cada capítulo ou livro inteiro em arquivo de texto
- **Extensão do navegador** (Chrome e Edge, pasta `extensao`): versículo do dia, busca na Bíblia e atalhos; ver `extensao/LEIA.md`

## Como abrir no computador

Dê dois cliques em `Abrir o site.bat` (precisa do Python instalado). Abrir o `index.html` direto também funciona, mas o YouTube pode recusar tocar os louvores assim.

## Licença e créditos

Uso livre e gratuito, **venda proibida**. Pode copiar e adaptar sem fins comerciais, citando a fonte.
Texto bíblico: Bíblia Livre © 2018 Diego Santos, Mario Sérgio e Marco Teles, CC BY 3.0 BR. Nos outros idiomas: World English Bible, Reina-Valera 1909 e Louis Segond 1910, todas em domínio público (eBible.org).
Os louvores pertencem aos seus artistas e são apenas incorporados do YouTube.
Detalhes em [creditos](https://abibliaemdesenhos.com.br/creditos).

## Documentação para quem desenvolve

O plano da plataforma de jogos, a arquitetura e as regras de trabalho estão em [`docs/`](docs/) (comece por [`docs/HANDOFF.md`](docs/HANDOFF.md) e [`docs/ROADMAP.md`](docs/ROADMAP.md)). O histórico de versões está em [`CHANGELOG.md`](CHANGELOG.md).
