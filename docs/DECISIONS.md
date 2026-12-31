# Decisões técnicas

Registro de decisões, com o motivo. Decisão nova entra no topo.

## D-012 · VLibras no site, exceção à regra de não usar serviço externo (dez/2026, v135)
O dono pediu Libras no site. O VLibras é livre (LGPL), gratuito e do governo federal, e não há como fazer o mesmo sem serviço externo. Condições: só carrega depois do toque da pessoa, com aviso de que é automático e de que o texto tocado sai do site; só em português.

## D-011 · Vídeo do devocional gravado no navegador, narração em arquivos prontos (dez/2026, v134)
O navegador não deixa gravar a voz do `speechSynthesis`, então as falas são geradas antes (Piper, voz Faber, CC0) e guardadas no site. O vídeo é gravado em tempo real com `MediaRecorder`, sem biblioteca. Libras por tradução automática foi recusada por mudar o sentido de versículos; além disso, o avatar do VLibras roda em outro domínio e o navegador não deixa copiar a imagem dele. Se houver sinais revisados, eles entram como clipes prontos.

## D-010 · Jogos atuais carregados sob demanda, sem separar os arquivos (dez/2026, v56)
A Fase 1 previa separar cada jogo atual em `js/jogos/<id>.js` com `Jogos.registrar`. Em vez disso, o catálogo diz quais arquivos cada atividade usa (`arquivos`), e a vitrine os carrega só quando a atividade é aberta; os jogos atuais continuam ouvindo o evento `abaAtividade`. Resultado: a página abre com ~115 KB de JS (antes, ~430 KB) sem reescrever jogos que funcionam. Cada jogo antigo é separado quando for mexido; os jogos novos já nascem com `Jogos.registrar`. O `painel.js` (diálogos e provas tirados da Aventura) também fica para a Fase 2, quando um jogo novo precisar dele.

## D-009 · Por enquanto, desenvolvimento só com o Claude (dez/2026)
O plano previa colaboração entre Claude e ChatGPT/Codex. O dono decidiu que, por enquanto, só o Claude trabalha no projeto. Por isso **não há `AGENTS.md`** ainda. `HANDOFF.md` continua existindo para a continuidade entre sessões. Se outro agente entrar, criar `AGENTS.md` a partir do `CLAUDE.md` e combinar branches separados.

## D-008 · PDF pelo próprio navegador
Folhas, provas e certificados são páginas com CSS de impressão (`@media print`), e a pessoa escolhe "Salvar como PDF" na janela de impressão. Nenhuma biblioteca de PDF (jsPDF e similares pesam de 300 KB a 1 MB). Imagens soltas (desenhos, cartões) são salvas em PNG pelo `canvas.toBlob`, como o Colorir e o widget já fazem.

## D-007 · Progresso em localStorage, criações em IndexedDB
Progresso, conquistas e preferências somam poucos KB: `localStorage` é síncrono, simples e já é usado pelo site. Uma chave única versionada (`bd-progresso`) com migração substitui as chaves soltas. IndexedDB fica para o que é grande (desenhos, quadrinhos, cartões). O plano original pedia IndexedDB para tudo; a mudança reduz código e risco sem perder recurso. Exportar e importar JSON continua.

## D-006 · Um jogo por arquivo, carregado sob demanda, sem módulos ES
Cada jogo vira `js/jogos/<id>.js` e é carregado por `<script>` injetado quando a pessoa abre o jogo. Não se usa `import()` de módulos ES porque os arquivos atuais são scripts comuns, com variáveis globais (`CENAS`, `I18N`, `D`, `Interacao`), e misturar os dois mundos complicaria a migração. Funciona em navegadores antigos de celulares simples.

## D-005 · Motores compartilhados por mecânica
Os 125 itens do catálogo cabem em 13 mecânicas ([GAME_ENGINE.md](GAME_ENGINE.md)). Cada mecânica é um motor no `js/nucleo/`, e o jogo é dados + desenhos. Evita escrever cada jogo do zero.

## D-004 · Sem Phaser, PixiJS nem Fabric.js
- O Phaser pesa ~1 MB minificado: mais do que todos os 19 jogos atuais juntos. A Aventura (mapa, câmera, colisão, guias, provas, 6 fases) tem 40 KB em Canvas puro.
- Os jogos do catálogo são 2D simples (andar, pegar, arrastar, tocar), sem física complexa.
- Fabric.js: as ferramentas criativas usam SVG e Canvas diretos, como o Colorir.
- Reavaliar só se algum jogo precisar de física ou de muitos sprites animados, e mesmo assim carregando a biblioteca só nesse jogo.

## D-003 · Sem TypeScript e sem build
O site é publicado como está, direto do repositório, e pode ser corrigido editando um arquivo. TypeScript ou bundler exigiriam um passo de build e uma pasta gerada. A checagem fica com `node --check` e os roteiros de [TESTING.md](TESTING.md).

## D-002 · Ilustrações em SVG gerado por código
Toda ilustração vem de `js/desenhos.js` (funções que desenham céu, morros, pessoas, Jesus, animais, construções). Isso permite trocar, animar e reaproveitar sem arquivos de imagem, e mantém os jogos leves. Elementos novos entram na biblioteca, não dentro do jogo.

## D-001 · Site estático no GitHub Pages, sem backend
Tudo roda no navegador. Nada de banco de dados, API paga, cadastro ou multiplayer online. A única peça externa (caixa de sugestões, Cloudflare Worker gratuito) é opcional e não guarda dados de crianças.
