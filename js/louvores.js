/* Louvores do YouTube. Todos conferidos: existem e o dono do vídeo permite incorporar.
   Sempre o videoclipe ou a gravação ao vivo do canal oficial, e não a "música tema" (canais " - Topic", só áudio com imagem parada).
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
  ["Tqdi6BZUWr4", "Raridade", "Anderson Freire", "MK MUSIC", "https://www.youtube.com/@mkmusic"],
  ["5MncwGRig18", "Getsêmani", "Leonardo Gonçalves", "LeoGoncalvesVEVO", "https://www.youtube.com/@LeoGoncalvesVEVO"],
  ["Z6cONvRUFZQ", "Me Atraiu", "Gabriela Rocha", "Gabriela Rocha", "https://www.youtube.com/@GabrielaRochaOficial"],
  ["wSKKEAnLTDw", "Ousado Amor", "Isaías Saad", "Isaias Saad", "https://www.youtube.com/@IsaiasSaadOfficial"],
  ["scnBd3lAO0I", "Faz Chover", "Fernandinho", "Fernandinho", "https://www.youtube.com/@fernandinho"],
  ["ePdRgBWhvog", "É Tudo Sobre Você", "Morada", "MORADA", "https://www.youtube.com/@MoradaOficial"],
  ["1McZiORjlzg", "Sonda-me, Usa-me", "Aline Barros", "AlineBarrosVEVO", "https://www.youtube.com/@AlineBarrosVEVO"],
  ["zB4MctMDETI", "Deus Está Aqui", "Eli Soares", "EliSoaresVEVO", "https://www.youtube.com/@EliSoaresVEVO"],
  ["SdkWBHLHTgg", "Uma Nova História", "Fernandinho", "Fernandinho", "https://www.youtube.com/@fernandinho"],
  ["U4l40DvaeGw", "Aclame ao Senhor", "Diante do Trono", "Diante do Trono", "https://www.youtube.com/@DTOFICIAL"],
  ["rWN3OtpmiIM", "Acalma o Meu Coração", "Anderson Freire", "MK MUSIC", "https://www.youtube.com/@mkmusic"],
  ["DLylnuD6iDc", "Sou Humano", "Bruna Karla", "Bruna Karla", "https://www.youtube.com/@BrunaKarlaOficial"],
  ["ozBlvwVizXI", "Enche-me", "Isaías Saad e Gabriela Rocha", "Isaias Saad", "https://www.youtube.com/@IsaiasSaadOfficial"],
  ["_pnAJPnp_Jw", "Arde Outra Vez", "Thalles Roberto", "Thalles Roberto", "https://www.youtube.com/@thallesrobertoo"],
  ["mN-oQiBHjwk", "500 Graus", "Cassiane e Shirley Carvalhaes", "MK MUSIC", "https://www.youtube.com/@mkmusic"],
  ["Sbon3bHJC2g", "Aquieta Minh'alma", "Ministério Zoe", "Ministério Zoe Vida de Deus", "https://www.youtube.com/@Minist%C3%A9rioZoeVidadeDeusOficial"],
  ["LQPYaPNGa38", "Ele Continua Sendo Bom", "Paulo César Baruk e Marcela Taís", "Baruk TV", "https://www.youtube.com/@BarukTV"],
  ["meiqsELWxNs", "Deus de Promessas", "Davi Sacer e Simone Mendes", "Você Adora (Filtr Gospel)", "https://www.youtube.com/@voceadora"],
  ["8JOvwxAZ-zo", "Nada Além do Sangue", "Fernandinho", "Fernandinho", "https://www.youtube.com/@fernandinho"],
  ["RU9LhvUavb4", "Reina Sobre Mim", "Nívea Soares", "Nívea Soares", "https://www.youtube.com/@NiveaSoaresOfficial"],
  ["HrdDc0no4Jw", "Todas as Coisas", "Fernandinho", "Fernandinho", "https://www.youtube.com/@fernandinho"],
  ["SX6eLfd9rRk", "Cura-me", "Fernanda Brum", "MK NEWS", "https://www.youtube.com/@MKNEWSoficial"],
  ["qscGGCnyc2w", "Restitui", "Trazendo a Arca", "Trazendo a Arca", "https://www.youtube.com/@TrazendoaArca"],
  ["YnrN0o0lubM", "Lugar Secreto", "Gabriela Rocha", "Gabriela Rocha", "https://www.youtube.com/@GabrielaRochaOficial"]
];

/* A playlist Gospel (os videoclipes de cada louvor) fica em js/gospel.js. */

/* Playlists infantis, todas dos canais oficiais e conferidas (tocam fora do YouTube).
   [id da playlist, nome, canal oficial] */
var PLAYLISTS_INFANTIS = [
  ['PLpoW9xiINn3QSNBEuA79thuiNTZgrxPEv', '3 Palavrinhas', '3Palavrinhas'],
  ['PLiZjOtulp-StLM9eDrGMLdDalBQDY8Wo6', 'Crianças Diante do Trono', 'Crianças Diante do Trono OFICIAL'],
  ['PLKBmhbZS5cEaUqA4xEntjEbclcfhy8kW_', 'Smilingüido', 'Smilingüido'],
  ['PLd_bvJ1v60tA2Zp6L66r7M1p_QlCO9JVm', 'A Casa Voadora (histórias da Bíblia)', 'Superbook Brasil'],
  ['PLd_bvJ1v60tDqCpfJ4eg8NIpROig_CBBM', 'Personagens da Bíblia', 'Superbook Brasil']
];
