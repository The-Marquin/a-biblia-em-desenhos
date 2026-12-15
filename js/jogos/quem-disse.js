/* Quem disse isso? Frases conhecidas da Bíblia: descubra quem falou. Usa Painel.escolha. */
Jogos.registrar('quem-disse', (() => {
  /* [frase, quem disse, referência, o que estava acontecendo] */
  const FRASES = [
    ['Eis-me aqui, envia-me a mim.', 'Isaías', 'Isaías 6:8', 'Isaías respondeu quando ouviu Deus perguntar: “A quem enviarei?”'],
    ['Eu e a minha casa serviremos ao Senhor.', 'Josué', 'Josué 24:15', 'Josué disse isso ao povo de Israel, já na terra prometida.'],
    ['O teu povo é o meu povo, e o teu Deus é o meu Deus.', 'Rute', 'Rute 1:16', 'Rute decidiu ficar com Noemi, sua sogra, e seguir o Deus de Israel.'],
    ['Fala, porque o teu servo ouve.', 'Samuel', '1 Samuel 3:10', 'O menino Samuel respondeu quando Deus o chamou de noite, no templo.'],
    ['O Senhor é o meu pastor; nada me faltará.', 'Davi', 'Salmos 23:1', 'Davi, que tinha sido pastor de ovelhas, escreveu este salmo.'],
    ['Tu és o Cristo, o Filho do Deus vivo.', 'Pedro', 'Mateus 16:16', 'Jesus perguntou aos discípulos quem ele era, e Pedro respondeu.'],
    ['Senhor meu e Deus meu!', 'Tomé', 'João 20:28', 'Tomé disse isso quando viu Jesus ressuscitado e as marcas dos cravos.'],
    ['Eis aqui a serva do Senhor; cumpra-se em mim segundo a tua palavra.', 'Maria', 'Lucas 1:38', 'Maria respondeu ao anjo Gabriel, que anunciou o nascimento de Jesus.'],
    ['Eis o Cordeiro de Deus, que tira o pecado do mundo!', 'João Batista', 'João 1:29', 'João Batista viu Jesus chegando perto do rio Jordão.'],
    ['Eu sou o caminho, a verdade e a vida.', 'Jesus', 'João 14:6', 'Jesus ensinou que só por meio dele chegamos ao Pai.'],
    ['Tudo posso naquele que me fortalece.', 'Paulo', 'Filipenses 4:13', 'Paulo escreveu isso aos cristãos de Filipos, enquanto estava preso.'],
    ['Deus proverá para si o cordeiro.', 'Abraão', 'Gênesis 22:8', 'Abraão respondeu a Isaque, seu filho, no caminho para o monte.'],
    ['Deixa ir o meu povo.', 'Moisés', 'Êxodo 5:1', 'Moisés levou ao faraó do Egito o recado de Deus.'],
    ['Vocês planejaram o mal contra mim, mas Deus o tornou em bem.', 'José', 'Gênesis 50:20', 'José perdoou os irmãos que o tinham vendido como escravo.'],
    ['Se eu morrer, morri.', 'Ester', 'Ester 4:16', 'A rainha Ester decidiu falar com o rei para salvar o seu povo.'],
    ['Não tenho prata nem ouro, mas o que tenho, isso te dou.', 'Pedro', 'Atos 3:6', 'Pedro falou com um homem que não andava, na porta do templo. Ele foi curado!'],
    ['O meu Deus enviou o seu anjo e fechou a boca dos leões.', 'Daniel', 'Daniel 6:22', 'Daniel respondeu ao rei Dario de dentro da cova dos leões.'],
    ['Eu era cego e agora vejo.', 'O cego curado', 'João 9:25', 'O homem que nasceu cego contou o que Jesus tinha feito por ele.'],
    ['Quem é este, que até o vento e o mar lhe obedecem?', 'Os discípulos', 'Marcos 4:41', 'Os discípulos se espantaram quando Jesus acalmou a tempestade.'],
    ['Jesus, lembra-te de mim quando entrares no teu Reino.', 'O ladrão na cruz', 'Lucas 23:42', 'Um dos homens crucificados ao lado de Jesus pediu isso, e Jesus o perdoou.'],
    ['Vinde a mim, todos os que estais cansados, e eu vos aliviarei.', 'Jesus', 'Mateus 11:28', 'Jesus convidou todas as pessoas a descansarem nele.'],
    ['O Senhor o deu e o Senhor o tomou; bendito seja o nome do Senhor.', 'Jó', 'Jó 1:21', 'Jó continuou louvando a Deus mesmo depois de perder tudo.'],
    ['Senhor, salva-me!', 'Pedro', 'Mateus 14:30', 'Pedro andou sobre as águas, mas teve medo do vento e começou a afundar.'],
    ['Hoje veio a salvação a esta casa.', 'Jesus', 'Lucas 19:9', 'Jesus disse isso na casa de Zaqueu, que mudou de vida.']
  ];
  const QUEM = [...new Set(FRASES.map((f) => f[1]).concat(['Noé', 'Elias', 'Salomão', 'Jonas', 'Marta', 'Gideão']))];
  const RODADA = 8;

  function iniciar(el, c) {
    const { T } = c;
    const nOps = [3, 4, 4][c.nivel()];
    const lista = c.sortear(FRASES, RODADA);
    let acertos = 0;
    (async () => {
      for (let i = 0; i < lista.length; i++) {
        if (!c.vivo()) return;
        const [frase, quem, ref, ctx] = lista[i];
        const outros = c.sortear(QUEM.filter((q) => q !== quem), nOps - 1);
        const erros = await Painel.escolha(el, {
          topo: Painel.placar([[T('Frase'), (i + 1) + '/' + lista.length], [T('Acertos'), acertos]]),
          pergunta: T('Quem disse isso?'), citacao: T(frase),
          opcoes: [quem].concat(outros).map((q) => T(q)), certa: 0,
          explica: T(ctx), ref, seguir: i < lista.length - 1 ? T('Próxima frase') : T('Ver resultado'),
          aoAcertar: (e) => { if (!e) acertos++; }
        });
        if (!c.vivo()) return;
      }
      c.final({ estrelas: acertos >= 7 ? 3 : acertos >= 5 ? 2 : 1, pontos: acertos * 10,
        texto: T('Você acertou {n} de {t} de primeira.', { n: acertos, t: lista.length }),
        verso: T('Toda a Escritura é inspirada por Deus e útil para ensinar.'), ref: '2 Timóteo 3:16', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar };
})());
