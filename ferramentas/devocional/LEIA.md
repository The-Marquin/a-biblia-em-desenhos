# Vídeo do devocional: voz e Libras

- `textos.json`: texto do site e texto falado de cada parte. `gerar_voz.py` gera `midia/devocional/voz` e `js/devocional-midia.js`.
- `glosas.json`: os sinais escolhidos, em ordem, para os 82 versículos, 30 perguntas e 30 orações. Foram escritos à mão com os nomes do dicionário do VLibras (`https://dicionario2.vlibras.gov.br/bundles`), porque a tradução automática errava o sentido. `PALAVRA&SENTIDO` escolhe o sinal certo.
- `gravar_libras.js`: grava os clipes em `midia/devocional/libras`.
- `revisao-libras.html`: página para quem usa Libras conferir cada clipe e mandar as respostas.

## Como ligar Libras no vídeo

1. Receber as respostas da revisão.
2. Corrigir a glosa, apagar o clipe e gravar de novo os que precisam mudar. Mostrar outra vez a quem revisou.
3. Rodar `python ferramentas/devocional/ligar_libras.py v-joao-3-16 p-0 o-0 ...` com os códigos aprovados. Ele põe a duração e a conta do texto em `DEVOCIONAL_MIDIA.L`.

A opção Libras só aparece no vídeo quando o versículo, a pergunta e a oração do dia estão aprovados.
