/* Louvores do YouTube. Todos conferidos: existem e o dono do vídeo permite incorporar.
   Os direitos de cada música pertencem aos artistas, compositores e gravadoras.
   [id do vídeo, música, artista, canal que publicou, endereço do canal] */
var LOUVORES = [
  ["LYsaKn8FRhc", "Ninguém Explica Deus", "Preto no Branco e Gabriela Rocha", "PretoNoBrancoVEVO", "https://www.youtube.com/@PretoNoBrancoVEVO"],
  ["9YC8iDNpyYU", "Galileu", "Fernandinho", "Fernandinho", "https://www.youtube.com/@fernandinho"],
  ["mZ9yZYo9Mmk", "Bondade de Deus", "Isaías Saad", "Isaias Saad", "https://www.youtube.com/@IsaiasSaadOfficial"],
  ["eccOPPUTPsE", "Deus é Deus", "Delino Marçal", "MK MUSIC", "https://www.youtube.com/@mkmusic"],
  ["rNA8QlQI_dI", "Oceanos", "Ana Nóbrega", "Ana Nóbrega", "https://www.youtube.com/@AnaN%C3%B3brega"],
  ["dc6oADkbQSw", "Ressuscita-me", "Aline Barros", "MK MUSIC", "https://www.youtube.com/@mkmusic"],
  ["WWrU6LC_4ho", "Atos 2", "Gabriela Rocha", "GabrielaRochaVEVO", "https://www.youtube.com/@GabrielaRochaVEVO"],
  ["4QXnF_yv5KQ", "Raridade", "Anderson Freire", "Anderson Freire - Topic", "https://www.youtube.com/channel/UCuBoUMctcWhmu5P1xpQm6cw"],
  ["5MncwGRig18", "Getsêmani", "Leonardo Gonçalves", "LeoGoncalvesVEVO", "https://www.youtube.com/@LeoGoncalvesVEVO"],
  ["SzD79GkKniU", "Me Atraiu", "Gabriela Rocha", "Gabriela Rocha - Topic", "https://www.youtube.com/channel/UCtilVkO8eHizeFSs5s5vvCA"],
  ["KCDt968Fles", "Ousado Amor", "Isaías Saad", "Isaias Saad - Topic", "https://www.youtube.com/channel/UCTfwO4EKaOtcgGi55oUZZVg"],
  ["scnBd3lAO0I", "Faz Chover", "Fernandinho", "Fernandinho", "https://www.youtube.com/@fernandinho"],
  ["ePdRgBWhvog", "É Tudo Sobre Você", "Morada", "MORADA", "https://www.youtube.com/@MoradaOficial"],
  ["1McZiORjlzg", "Sonda-me, Usa-me", "Aline Barros", "AlineBarrosVEVO", "https://www.youtube.com/@AlineBarrosVEVO"],
  ["eroRtxOdg-o", "Deus Está Aqui", "Eli Soares", "Eli Soares - Topic", "https://www.youtube.com/channel/UCPBJHiAQhnD2jHwLweFdEYA"],
  ["SdkWBHLHTgg", "Uma Nova História", "Fernandinho", "Fernandinho", "https://www.youtube.com/@fernandinho"],
  ["zXWlVWR_9JY", "Aclame ao Senhor", "Diante do Trono", "Diante do Trono - Topic", "https://www.youtube.com/channel/UCOajFLbHBSI0U0oNs3lB-ng"],
  ["rWN3OtpmiIM", "Acalma o Meu Coração", "Anderson Freire", "MK MUSIC", "https://www.youtube.com/@mkmusic"],
  ["DLylnuD6iDc", "Sou Humano", "Bruna Karla", "Bruna Karla", "https://www.youtube.com/@BrunaKarlaOficial"],
  ["ozBlvwVizXI", "Enche-me", "Isaías Saad e Gabriela Rocha", "Isaias Saad", "https://www.youtube.com/@IsaiasSaadOfficial"],
  ["o6bSuclgy5w", "Arde Outra Vez", "Thalles Roberto", "Thalles Roberto - Topic", "https://www.youtube.com/channel/UCNkc05W0_P8f30KBuGqs98Q"],
  ["mN-oQiBHjwk", "500 Graus", "Cassiane e Shirley Carvalhaes", "MK MUSIC", "https://www.youtube.com/@mkmusic"],
  ["Sbon3bHJC2g", "Aquieta Minh'alma", "Ministério Zoe", "Ministério Zoe Vida de Deus", "https://www.youtube.com/@Minist%C3%A9rioZoeVidadeDeusOficial"],
  ["LQPYaPNGa38", "Ele Continua Sendo Bom", "Paulo César Baruk e Marcela Taís", "Baruk TV", "https://www.youtube.com/@BarukTV"],
  ["CVl4JeHUN4o", "Deus de Promessas", "Davi Sacer", "Davi Sacer - Topic", "https://www.youtube.com/channel/UCN4QgEUYyQ_DedQ91pBSiYg"],
  ["wKqVJYWmQ6c", "Nada Além do Sangue", "Theo Rubia", "Theo Rubia - Topic", "https://www.youtube.com/channel/UChM4A_RhPs_gbDmZDJ0IgEw"],
  ["od4trd2rOkU", "Reina Sobre Mim", "Nívea Soares", "Nívea Soares - Topic", "https://www.youtube.com/channel/UCSAm-SyAHDUFMYUew6Iuw-w"],
  ["HrdDc0no4Jw", "Todas as Coisas", "Fernandinho", "Fernandinho", "https://www.youtube.com/@fernandinho"],
  ["SX6eLfd9rRk", "Cura-me", "Fernanda Brum", "MK NEWS", "https://www.youtube.com/@MKNEWSoficial"],
  ["gy3e3wz8ah4", "Restitui", "Toque no Altar", "Trazendo a Arca - Topic", "https://www.youtube.com/channel/UCM5l-BIKqKMHUEuKQNTZnWQ"],
  ["p6TlpzHFOIk", "Lugar Secreto", "Gabriela Rocha", "Troféu Gerando Salvação", "https://www.youtube.com/@trofeugerandosalvacao"]
];

/* Playlist "Gospel" do YouTube, mantida pelo autor do site.
   O player toca direto dela; título e canal de cada vídeo vêm do próprio YouTube. */
var PLAYLIST_GOSPEL = 'PLc9cY0ZBAKtEMiozTuTHD9xrLWu0asVs-';

/* Vídeos da playlist Gospel que o site pula.
   Revise e apague daqui os que forem louvores cristãos, ou tire-os da playlist no YouTube.
   [id, título, canal, motivo] */
var PULAR = [
  ['tTaz0Kw1sXE', 'Quase Morri', 'The music lawyer', 'revisar: canal desconhecido'],
  ['bjFTu_T-pDg', 'QUERO QUE VALORIZE.wmv', 'Bem casado Santos', 'revisar: canal pessoal, título genérico'],
  ['0TnvrwZx3Gw', 'Musica meu Barquinho', 'SysAdmin dos Investimentos', 'revisar: canal não é de música'],
  ['wg60GVaNuZk', 'A Festa Começou', 'Gálbano', 'revisar: artista desconhecido'],
  ['LX5gH6YqOCs', 'Tudo Tão Igual', 'Fred Arrais', 'revisar: artista desconhecido'],
  ['3Ucbfd48KfE', 'Apollo 8', 'djmatheuslazaretti', 'revisar: título não indica louvor'],
  ['xWkinkBvAKI', 'Bons Momentos', 'djmatheuslazaretti', 'revisar: título não indica louvor'],
  ['nG5oJU56zxE', 'Bom Dia', 'djmatheuslazaretti', 'revisar: título não indica louvor'],
  ['Zbf0UUkPD7w', 'O Que Passou, Passou', 'djmatheuslazaretti', 'revisar: título não indica louvor'],
  ['3m5C4uFqSCM', 'Bruna Karla - Sou humano', 'karinepps', 'não toca fora do YouTube'],
  ['b5f4wfMzIOs', 'Vou seguir - Cassiane', 'Girlsonhadora', 'não toca fora do YouTube'],
  ['G9kKYe_Jm3c', 'Ninguém Te Ama Como Eu', 'Arménio Rodrigues', 'não toca fora do YouTube'],
  ['wWU1Bn6wy9o', 'Kemuel - Algo Novo (Ao Vivo)', 'Kemuel', 'não toca fora do YouTube']
];

/* Playlists infantis, todas dos canais oficiais e conferidas (tocam fora do YouTube).
   [id da playlist, nome, canal oficial] */
var PLAYLISTS_INFANTIS = [
  ['PLpoW9xiINn3QSNBEuA79thuiNTZgrxPEv', '3 Palavrinhas', '3Palavrinhas'],
  ['PLiZjOtulp-StLM9eDrGMLdDalBQDY8Wo6', 'Crianças Diante do Trono', 'Crianças Diante do Trono OFICIAL'],
  ['PLKBmhbZS5cEaUqA4xEntjEbclcfhy8kW_', 'Smilingüido', 'Smilingüido'],
  ['PLd_bvJ1v60tA2Zp6L66r7M1p_QlCO9JVm', 'A Casa Voadora (histórias da Bíblia)', 'Superbook Brasil'],
  ['PLd_bvJ1v60tDqCpfJ4eg8NIpROig_CBBM', 'Personagens da Bíblia', 'Superbook Brasil']
];
