const collections={'Guerra dos Tronos RPG':{work:'As Crônicas de Gelo e Fogo',originalTitle:'A Song of Ice and Fire Roleplaying (SIFRP)',workAuthor:'George R. R. Martin',designer:'Robert J. Schwalb',publisher:'Green Ronin Publishing',editionPublisher:'Jambô Editora',genres:['Fantasia medieval','Intriga política','Aventura','Guerra'],system:'D6',mechanics:'SIFRP — reserva de dados de seis faces',description:'RPG de fantasia medieval ambientado em Westeros. Os jogadores representam personagens ligados a casas nobres e enfrentam disputas políticas, conflitos armados e desafios de sobrevivência. O sistema inclui criação de casas, intriga, combate e guerra.',sourceNote:'Créditos e sumário do livro básico, edição brasileira de março de 2013.'}};
collections['O Som das Seis RPG']={"work":"O Som das Seis","originalTitle":"O Som das Seis","designer":"Ramon Mineiro","genres":["Faroeste","Aventura","Histórico"],"system":"D6","mechanics":"Testes de antecedentes e atributos com dados de seis faces","description":"RPG brasileiro de aventuras no Velho Oeste após a Guerra Civil americana, com personagens que exploram a fronteira e enfrentam conflitos, injustiças e desafios de sobrevivência.","sourceNote":"Créditos, apresentação e sumário do PDF original."};
collections['Ordem Paranormal RPG']={work:'Ordem Paranormal',abbreviation:'OP',designer:'Rafael Lange (Cellbit)',workAuthor:'Rafael Lange (Cellbit)',publisher:'Jambô Editora',genres:['Horror','Investigação','Sobrenatural'],system:'D20',mechanics:'Testes com dados de vinte faces',description:'RPG brasileiro de investigação e horror sobrenatural.'};
collections['Ordem Paranormal']={work:'Ordem Paranormal',abbreviation:'OP',workAuthor:'Rafael Lange (Cellbit)',publisher:'Jambô Editora',genres:['Horror','Investigação','Sobrenatural'],description:'Adaptações em quadrinhos de histórias do universo de Ordem Paranormal.'};
const details={
 'sds-basic':{authors:['Ramon Mineiro'],official:true,year:2022,description:'RPG de aventuras no Velho Oeste, com regras de criação de personagens, antecedentes, habilidades, cartas de sina, combate, duelos e exploração da fronteira. Inclui a aventura O Trem das Onze.'},
 'sds-homebrew':{authors:['Marcos','Tadeu'],official:false,publisher:'Publicação independente (fã)',description:'Material não oficial que acrescenta habilidades, profissões, itens e mecânicas opcionais para ampliar as possibilidades de personagens e campanhas.'},
 'got-basic':{authors:['Robert J. Schwalb'],official:true,year:2013,pages:288,description:'Livro básico com regras para criar personagens e casas nobres, resolver testes, conduzir intrigas, combater e administrar guerras em Westeros.'},
 'got-night':{authors:['Joseph Carriker','Lee Hammock','John Hay','Ian Ireland','Michelle Lyons','Brett Rebischke-Smith'],official:true,year:2017,pages:160,description:'Suplemento dedicado à Patrulha da Noite, à Muralha e às terras além dela. Inclui opções de personagens, regras para castelos e ideias de campanhas.'},
 'got-posses':{authors:['Khal Thiago'],official:false,publisher:'Publicação independente (fã)',editionPublisher:null,version:'1.0',description:'Suplemento opcional não oficial que amplia as posses de casas e terras, com fortificações, administração, tropas e outros recursos. O uso depende da aprovação do narrador.'},
 'got-porto':{authors:['Steve Kenson'],official:true,year:2013,pages:96,description:'Aventura de intriga e investigação que conduz os personagens a Porto do Rei durante um torneio, com disputas entre casas nobres e conspirações.'}
};
const readingDetails={"got-basic":{"size":11093634,"toc":[["Introdução",4],["Sobre Westeros",6],["Regras",29],["Criação de Personagens",56],["Habilidades & Especialidades",71],["Destino & Qualidades",93],["Casa & Terras",122],["Equipamento",156],["Intriga",175],["Combate",191],["Guerra",219],["O Narrador",242],["Índice Remissivo",278]],"description":"O RPG oficial de As Crônicas de Gelo e Fogo leva os jogadores a Westeros, cenário de reis, cavaleiros e dragões. As regras recriam o clima dos romances e da adaptação televisiva, permitindo narrar desde duelos e disputas de corte até grandes batalhas e rivalidades entre casas nobres. Crie histórias de aventura, guerra e intriga enquanto o inverno se aproxima e a disputa pelo Trono de Ferro se intensifica.","descriptionSource":"Sinopse adaptada da contracapa."},"got-night":{"size":4604857,"toc":[["Introdução",4],["A Patrulha da Noite",7],["A Muralha & o Presente",50],["Além da Muralha",91],["Os Senhores da Longa Noite",145]],"description":"A Patrulha da Noite protege os Sete Reinos de ameaças além da Muralha, mas a antiga irmandade enfrenta um futuro incerto. O suplemento oferece opções para criar patrulheiros e membros do Povo Livre, administrar castelos e tribos, além de encontros e personagens para o narrador, incluindo Mance Rayder e o Rei do Inverno.","descriptionSource":"Sinopse adaptada da contracapa."},"got-posses":{"size":3310455,"toc":[["Apresentação",2],["Posses de Defesa",3],["Posses de Lei",3],["Posses de Poder",4],["Posses de Riqueza",5]],"description":"Suplemento opcional de Khal Thiago para ampliar as posses de casas e terras. Apresenta novas fortificações, investimentos administrativos, usos de tropas estacionárias e recursos econômicos. Material criado por fã, sem caráter oficial; sua utilização depende da aprovação do narrador.","descriptionSource":"Sinopse adaptada da apresentação; o PDF não possui contracapa descritiva.","tocSource":"Índice elaborado a partir dos títulos das seções."},"got-porto":{"size":4512754,"toc":[["Introdução",5],["Prólogo: Convite para o Torneio",8],["Na Estrada Real",15],["Bem-Vindos a Porto do Rei",27],["O Torneio do Rei",40],["Palavras Venenosas",54],["Apêndice A: Um Guia Para Porto do Rei",67],["Apêndice B: Jogadores & Peões",83]],"description":"O rei Robert Baratheon convoca um torneio em Porto do Rei. Cavaleiros e membros de casas nobres chegam à capital em busca de fama, alianças e prestígio. Entre justas, banquetes e festividades, os personagens se veem envolvidos em uma conspiração capaz de ameaçar toda a sua casa. Aventura oficial para Guerra dos Tronos RPG.","descriptionSource":"Sinopse adaptada da contracapa."}};
Object.assign(readingDetails,{"sds-basic":{"size":20819001,"printedOffset":0,"toc":[["A guerra civil acabou",8],["Personagens",14],["Antecedentes",18],["Habilidades",22],["Tormento",28],["Equipamento",36],["Montaria",44],["Regras do jogo",49],["Testes de antecedente",50],["Cartas de sina",53],["Combate",59],["Duelo",68],["Outras regras",72],["Canalhas e patifes",80],["PDJs",85],["A fronteira",86],["Como domar o oeste",95],["O Trem das Onze",122]],"descriptionSource":"Sinopse adaptada da apresentação e do sumário; sem texto de contracapa extraível."},"sds-homebrew":{"size":25456645,"printedOffset":0,"toc":[["Sumário de habilidades",10],["Butches Jim Croce's Table",11],["Profissões",12],["Itens do Jimmy",21],["Créditos",25]],"tocSource":"Páginas conforme o índice do suplemento; a correspondência digital precisa de conferência.","descriptionSource":"Sinopse adaptada da apresentação dos autores."}});
Object.assign(collections,{"Tormenta20":{"work":"Tormenta20","publisher":"Jambô Editora","abbreviation":"T20","genres":["Fantasia medieval","Aventura"],"system":"D20","mechanics":"Testes com d20","description":"Fantasia heroica no mundo de Arton: livro básico, suplementos e introdução."},"3D&T":{"work":"3D&T","publisher":"Jambô Editora","abbreviation":"3DeT","genres":["Anime","Aventura","Multigênero"],"system":"D6","mechanics":"Testes com dados de seis faces","description":"Defensores de Tóquio: Alpha e Victory, edições distintas do sistema brasileiro."},"Pathfinder 2e":{"work":"Pathfinder","publisher":"Paizo","abbreviation":"PF2e","genres":["Fantasia medieval","Aventura"],"system":"D20","mechanics":"Testes com d20 e economia de três ações","description":"Segunda edição de Pathfinder, com o Livro Básico em português."},"Dungeons & Dragons":{"work":"Dungeons & Dragons","publisher":"Wizards of the Coast","abbreviation":"D&D","genres":["Fantasia medieval","Aventura"],"system":"D20","mechanics":"Testes com d20","description":"Livros principais de D&D em português: edição de 2024 e Manual dos Monstros da quinta edição original."}});
const openResources=[{"id":"t20-jda","collection":"Tormenta20","title":"Edição Jogo do Ano","type":"Livro de regras","externalUrl":"https://jamboeditora.com.br/produto/tormenta20-edicao-jogo-do-ano/","accessKind":"personal","description":"Livro principal da coleção, em português. Leitura de cópia pessoal adquirida pelo leitor.","language":"Português","category":"RPG","official":true,"keyRequired":true,"publisher":"Jambô Editora","abbreviation":"T20","keyScope":"t20-all","coverUrl":"https://livrariascuritiba.vteximg.com.br/arquivos/ids/2200499-525-525/LV527836.jpg?v=638907072879670000","topic":"Livro básico"},{"id":"3det-victory","collection":"3D&T","title":"3DeT Victory — Manual","type":"Livro de regras","externalUrl":"https://site.jamboeditora.com.br/3DeT/","accessKind":"personal","description":"Livro principal da coleção, em português. Leitura de cópia pessoal adquirida pelo leitor.","language":"Português","category":"RPG","official":true,"keyRequired":true,"publisher":"Jambô Editora","abbreviation":"3DeT","keyScope":"3det-all","coverUrl":"https://images.tcdn.com.br/img/img_prod/1152477/manual_3det_victory_economico_1_20250829152311_fd4272e0279f.jpg","topic":"Victory"},{"id":"3det-alpha","collection":"3D&T","title":"Manual 3D&T Alpha — Edição Revisada","type":"Livro de regras","externalUrl":"https://jamboeditora.com.br/wp-content/uploads/woocommerce_uploads/2018/03/jamboeditora-3det-manual-3det-alpha-ed-rev-g4thpf.pdf","accessKind":"personal","description":"Manual básico Alpha — edição revisada, gratuito na fonte oficial. Leia o PDF oficial ou importe sua cópia pessoal.","language":"Português","category":"RPG","official":true,"keyRequired":false,"publisher":"Jambô Editora","abbreviation":"3DeT","coverUrl":"https://jamboeditora.com.br/wp-content/uploads/2018/05/3D_T-Manual-3D_T-Alpha-2%C2%AA-edi%C3%A7%C3%A3o.png","topic":"Alpha","freeEdition":true},{"id":"pf2e-player-br","collection":"Pathfinder 2e","title":"Livro Básico — 2ª edição","language":"Português","externalUrl":"https://paizo.com/pathfinder","type":"Livro de regras","accessKind":"personal","category":"RPG","official":true,"publisher":"Paizo","abbreviation":"PF2e","keyRequired":true,"keyScope":"pf2e-all","description":"Livro principal da coleção, em português. Leitura de cópia pessoal adquirida pelo leitor.","coverUrl":"https://cdn.awsli.com.br/2500x2500/1379/1379338/produto/246764600/pathfinder-rpg-livro-b-sico---segunda-edi-o-wtu5k52tl1.png","topic":"Livro básico","editionPublisher":"New Order Editora"},{"id":"dnd-player-2024","collection":"Dungeons & Dragons","title":"Livro do Jogador — 2024","language":"Português","externalUrl":"https://www.dndbeyond.com/","type":"Livro de regras","accessKind":"personal","category":"RPG","official":true,"publisher":"Wizards of the Coast","abbreviation":"D&D","keyRequired":true,"keyScope":"dnd-all","description":"Livro principal da coleção, em português. Leitura de cópia pessoal adquirida pelo leitor.","coverUrl":"https://cdn.awsli.com.br/2500x2500/1379/1379338/produto/400548823/dungeons-dragons-players-handbook-livro-do-jogador-5-5e-knqf4vspxb.png","topic":"5.5e · 2024"},{"id":"dnd-dm-2024","collection":"Dungeons & Dragons","title":"Livro do Mestre — 2024","language":"Português","externalUrl":"https://www.dndbeyond.com/","type":"Livro de regras","accessKind":"personal","category":"RPG","official":true,"publisher":"Wizards of the Coast","abbreviation":"D&D","keyRequired":true,"keyScope":"dnd-all","description":"Livro principal da coleção, em português. Leitura de cópia pessoal adquirida pelo leitor.","coverUrl":"https://images.tcdn.com.br/img/img_prod/558884/dungeons_amp_dragons_livro_do_mestre_2024_dungeon_master_s_guide_888903270_1_f700c8a47c9a5de6eaeea3a9378ab1d5.jpeg","topic":"5.5e · 2024"},{"id":"dnd-monsters-2014","collection":"Dungeons & Dragons","title":"Manual dos Monstros — 5e (2014)","language":"Português","externalUrl":"https://www.dndbeyond.com/","type":"Livro de regras","accessKind":"personal","category":"RPG","official":true,"publisher":"Wizards of the Coast","abbreviation":"D&D","keyRequired":true,"keyScope":"dnd-all","description":"Livro principal da coleção, em português. Leitura de cópia pessoal adquirida pelo leitor.","coverUrl":"https://images.tcdn.com.br/img/img_prod/1002138/livro_dos_monstros_dungeons_amp_dragons_monster_manual_1835_1_08ba1ff1b1d4a7eedd9b80e5741754d5.jpg","topic":"5e · 2014"},{"id":"t20-ameacas","title":"Ameaças de Arton","collection":"Tormenta20","topic":"Suplementos","description":"Bestiário e ameaças para aventuras em Arton. Leitura de cópia pessoal.","language":"Português","category":"RPG","type":"Suplemento","accessKind":"personal","keyRequired":true,"keyScope":"t20-all","abbreviation":"T20","publisher":"Jambô Editora","official":true},{"id":"t20-atlas","title":"Atlas de Arton","collection":"Tormenta20","topic":"Suplementos","description":"Cenário, regiões e locais do mundo de Arton. Leitura de cópia pessoal.","language":"Português","category":"RPG","type":"Suplemento","accessKind":"personal","keyRequired":true,"keyScope":"t20-all","abbreviation":"T20","publisher":"Jambô Editora","official":true},{"id":"t20-herois","title":"Heróis de Arton","collection":"Tormenta20","topic":"Suplementos","description":"Opções de personagens e regras avançadas. Leitura de cópia pessoal.","language":"Português","category":"RPG","type":"Suplemento","accessKind":"personal","keyRequired":true,"keyScope":"t20-all","abbreviation":"T20","publisher":"Jambô Editora","official":true},{"id":"t20-deuses","title":"Deuses de Arton","collection":"Tormenta20","topic":"Suplementos","description":"Divindades e devotos de Arton. Leitura de cópia pessoal.","language":"Português","category":"RPG","type":"Suplemento","accessKind":"personal","keyRequired":true,"keyScope":"t20-all","abbreviation":"T20","publisher":"Jambô Editora","official":true},{"id":"t20-deuses-menores","title":"Guia de Deuses Menores","collection":"Tormenta20","topic":"Suplementos","description":"Divindades menores de Arton. Leitura de cópia pessoal.","language":"Português","category":"RPG","type":"Suplemento","accessKind":"personal","keyRequired":true,"keyScope":"t20-all","abbreviation":"T20","publisher":"Jambô Editora","official":true},{"id":"t20-npcs","title":"Guia de NPCs","collection":"Tormenta20","topic":"Suplementos","description":"Personagens não jogadores para aventuras. Leitura de cópia pessoal.","language":"Português","category":"RPG","type":"Suplemento","accessKind":"personal","keyRequired":true,"keyScope":"t20-all","abbreviation":"T20","publisher":"Jambô Editora","official":true},{"id":"t20-distincoes","title":"Distinções para Tormenta20","collection":"Tormenta20","topic":"Materiais gratuitos","description":"Suplemento de distinções de Tormenta20, disponibilizado gratuitamente pela Jambô. Consulte a versão oficial ou leia sua cópia pessoal.","language":"Português","category":"RPG","type":"Suplemento","accessKind":"personal","keyRequired":false,"abbreviation":"T20","publisher":"Jambô Editora","official":true,"freeEdition":true,"externalUrl":"https://jamboeditora.com.br/wp-content/uploads/woocommerce_uploads/2022/09/jamboeditora-distincoes-para-tormenta20-0.3-fue0nr.pdf"},{"id":"3det-alpha-monstros","title":"Tormenta Alpha — Manual dos Monstros","collection":"3D&T","topic":"Alpha · Suplementos","description":"Criaturas para Tormenta Alpha. Leitura de cópia pessoal.","language":"Português","category":"RPG","type":"Suplemento","accessKind":"personal","keyRequired":true,"keyScope":"3det-all","abbreviation":"3DeT","publisher":"Jambô Editora","official":true,"externalUrl":"https://jamboeditora.com.br/produto/manual-dos-monstros-criaturas-fantasticas/"},{"id":"3det-alpha-tormenta","title":"Tormenta Alpha","collection":"3D&T","topic":"Alpha · Suplementos","description":"Cenário de Tormenta para 3D&T Alpha. Leitura de cópia pessoal.","language":"Português","category":"RPG","type":"Suplemento","accessKind":"personal","keyRequired":true,"keyScope":"3det-all","abbreviation":"3DeT","publisher":"Jambô Editora","official":true,"externalUrl":"https://jamboeditora.com.br/produto/tormenta-alpha-digital/"},{"id":"3det-victory-grid","title":"Grids para 3DeT Victory — v1.0","collection":"3D&T","topic":"Victory · Suplementos","description":"Material de apoio para combate em grid. Leitura de cópia pessoal.","language":"Português","category":"RPG","type":"Suplemento","accessKind":"personal","keyRequired":true,"keyScope":"3det-all","abbreviation":"3DeT"},{"id":"3det-victory-conversao","title":"Regras de conversão de Alpha para Victory","collection":"3D&T","topic":"Victory · Suplementos","description":"Material de conversão entre edições. Leitura de cópia pessoal.","language":"Português","category":"RPG","type":"Suplemento","accessKind":"personal","keyRequired":true,"keyScope":"3det-all","abbreviation":"3DeT"},{"id":"3det-victory-pelucias","title":"Pelúcias & Pavores — Prévia","collection":"3D&T","topic":"Victory · Suplementos","description":"Prévia de RPG de mascot horror. Leitura de cópia pessoal.","language":"Português","category":"RPG","type":"Prévia","accessKind":"personal","keyRequired":true,"keyScope":"3det-all","abbreviation":"3DeT"},{"id":"t20-kit","title":"Kit Introdutório — edição gratuita","collection":"Tormenta20","topic":"Introdução","description":"Kit introdutório oficial gratuito, com aventura e recursos para começar. Obtenha os PDFs na editora.","category":"RPG","type":"Kit introdutório","language":"Português","official":true,"publisher":"Jambô Editora","keyRequired":false,"accessKind":"free","externalUrl":"https://jamboeditora.com.br/produto/tormenta20-kit-introdutorio/","coverUrl":"https://storage.googleapis.com/ludopedia-imagens-jogo/86075_263077.jpg"},{"id":"sheet-t20","collection":"Tormenta20","title":"Ficha de personagem — Jogo do Ano","type":"Ficha","category":"RPG","official":true,"keyRequired":false,"sheetNote":"PDF oficial · português","sheetUrl":"https://jamboeditora.com.br/wp-content/uploads/2023/07/Tormenta20-Jogo-do-Ano-Ficha.pdf","language":"Português"},{"id":"sheet-3det-victory","collection":"3D&T","title":"Ficha de personagem — Victory","type":"Ficha","category":"RPG","official":true,"keyRequired":false,"sheetNote":"PDF oficial · português","sheetUrl":"https://jamboeditora.com.br/wp-content/uploads/2024/06/3DeT_ficha.pdf","language":"Português"},{"id":"sheet-3det-alpha","collection":"3D&T","title":"Ficha de personagem — Alpha","type":"Ficha","category":"RPG","official":true,"keyRequired":false,"sheetNote":"No manual gratuito, página impressa 143 · português","sheetUrl":"https://jamboeditora.com.br/wp-content/uploads/woocommerce_uploads/2018/03/jamboeditora-3det-manual-3det-alpha-ed-rev-g4thpf.pdf","language":"Português"},{"id":"sheet-dnd-2024","collection":"Dungeons & Dragons","title":"Ficha de personagem — 2024","type":"Ficha","category":"RPG","official":true,"keyRequired":false,"sheetNote":"PDF oficial · inglês","sheetUrl":"https://media.dndbeyond.com/compendium-images/free-rules/downloads/2024-character-sheet.pdf","language":"Inglês"},{"id":"sheet-op","collection":"Ordem Paranormal RPG","title":"Ficha de personagem editável","type":"Ficha","category":"RPG","official":true,"keyRequired":false,"sheetNote":"PDF oficial · português","sheetUrl":"https://jamboeditora.com.br/wp-content/uploads/2023/07/Ordem-Paranormal-Ficha-de-Personagem-Editavel.pdf","language":"Português"},{"id":"sheet-pf2e","collection":"Pathfinder 2e","title":"Ficha de personagem — Remaster","type":"Ficha","category":"RPG","official":true,"keyRequired":false,"sheetNote":"Recursos oficiais Paizo · inglês","sheetUrl":"https://paizo.com/pathfinder/2e/freeresources","language":"Inglês"}];

// Manhwa: official reading link. The Drive fan-translation is indexed for private inventory only,
// and its image pages are deliberately not mirrored or exposed by the public catalog.
collections['I Love Amy']={
 work:'I Love Amy',originalTitle:'나는 에이미를 사랑해',workAuthor:'UNNI',
 publisher:'A.Tempo Media',editionPublisher:'Tappytoon / Ize Press',
 genres:['Romance','Drama','Yuri','Suspense psicológico'],
 description:'Bibi é apaixonada por Peter e fica incomodada ao vê-lo conversando com Amy. Um convite com segundas intenções acaba se transformando em uma aproximação inesperada entre as duas garotas. O manhwa de UNNI combina romance yuri, humor, drama e suspense psicológico ao explorar afeto, inseguranças e relações complicadas.',
 sourceNote:'Organização consultada no Drive: 46 capítulos principais, 2 pastas de notas e extras e 6 histórias secundárias. Leitura pública direcionada à edição oficial, em inglês.'
};
openResources.push({
 id:'amy-manhwa',collection:'I Love Amy',title:'I Love Amy',type:'Manhwa',
 category:'Mangá',topic:'História principal',official:true,
 authors:['UNNI'],language:'Inglês',publisher:'A.Tempo Media',editionPublisher:'Tappytoon / Ize Press',
 coverUrl:'https://images.yenpress.com/imgs/9798400904226.jpg?h=612&s=af1c42e1539bf3b5640b17e46c277a91&type=books&w=408',
 externalUrl:'https://www.tappytoon.com/en/chapters/573965272',
 accessKind:'licensed',keyRequired:false,onlineOnly:true,
 archiveIndex:{mainChapters:46,notesFolders:2,sideStories:6},
 description:'Manhwa de UNNI sobre a aproximação entre Bibi e Amy. Leitura online pela plataforma oficial Tappytoon, sem PDF. A edição oficial vinculada é em inglês; capítulos adicionais podem exigir desbloqueio na plataforma.'
});
const editorialSynopses={
  "got-basic": "Em Westeros, o poder é disputado tanto com palavras quanto com espadas. Este manual permite criar aventureiros e suas próprias casas nobres, administrar terras e recursos, negociar alianças e enfrentar conflitos. Reúne regras de personagens, habilidades, qualidades, equipamentos, intriga, combate e guerra, além de orientações para narrar histórias no universo de As Crônicas de Gelo e Fogo.",
  "got-night": "Na fronteira gelada dos Sete Reinos, a Patrulha da Noite guarda a Muralha contra os perigos do norte. O suplemento explora a irmandade, seus castelos e as terras do Povo Livre. Traz opções de personagens, administração de fortalezas e tribos, encontros e figuras importantes para campanhas de sobrevivência e intriga.",
  "got-posses": "Expanda os recursos de uma casa nobre com novas opções de defesa, lei, poder e riqueza. Este suplemento de fã apresenta fortificações, investimentos administrativos, tropas estacionárias e recursos econômicos para enriquecer a gestão de domínios. Material opcional, sujeito à aprovação do narrador.",
  "got-porto": "Um torneio convocado por Robert Baratheon atrai nobres e cavaleiros à capital. A busca por prestígio e alianças coloca os personagens diante de uma conspiração que ameaça sua casa. A aventura combina investigação, rivalidades, intrigas e competições, com um guia de Porto do Rei e personagens para o narrador.",
  "sds-basic": "Após a Guerra Civil americana, a fronteira do Velho Oeste é palco de conflitos, duelos e jornadas perigosas. Crie personagens por meio de antecedentes, habilidades e tormentos; utilize regras de equipamentos, montarias, cartas de sina, combate e exploração. O manual também oferece ameaças, orientações para o narrador e a aventura O Trem das Onze.",
  "sds-homebrew": "Suplemento independente para ampliar as possibilidades de O Som das Seis. Reúne habilidades adicionais, profissões, itens e tabelas de apoio para personalizar personagens e aventuras na fronteira. As opções são não oficiais e podem ser adotadas conforme a proposta da mesa.",
  "op-basic": "A realidade esconde manifestações de uma dimensão conhecida como Outro Lado. Como agentes, os personagens investigam ocorrências inexplicáveis e enfrentam criaturas, cultos e fenômenos sobrenaturais. O manual apresenta criação de personagens, origens, classes, perícias, poderes, rituais, equipamentos, combate, investigação e ameaças para o mestre.",
  "op-horror": "Nem toda ameaça paranormal pode ser vencida pela força. Este suplemento amplia o horror e a sobrevivência com opções de personagens, poderes, trilhas, ameaças e regras voltadas à tensão e à vulnerabilidade. Oferece recursos e missões para narrar histórias em que escapar e compreender o perigo podem ser tão importantes quanto enfrentá-lo.",
  "op-casos": "Uma coletânea de investigações prontas para levar agentes a cenários de mistério e terror. Cada caso oferece material para conduzir a missão, apresentar pistas e personagens e desenvolver encontros com ameaças paranormais. Indicado para mestres que desejam aventuras preparadas para Ordem Paranormal RPG.",
  "op-vendeta": "Um grupo de civis é envolvido em acontecimentos que revelam as consequências da Calamidade. A série apresenta quatro missões interligadas, com progressão do NEX 0% ao 35%, investigações e perigos sobrenaturais. Pode ser utilizada com o livro básico ou com Sobrevivendo ao Horror.",
  "op-vendeta2": "Continuação de Vendeta Oculta, com três missões que ampliam a investigação para diferentes regiões do mundo. Os agentes encontram novos cenários, mistérios e ameaças enquanto seguem os desdobramentos da série anterior.",
  "op-jujutsu": "Homebrew inspirado em Jujutsu Kaisen, que adapta a temática das técnicas sobrenaturais para os rituais de Ordem Paranormal RPG. Material de fã para mesas que desejam experimentar possibilidades adicionais de poderes, mediante aprovação do mestre.",
  "op-hq-01": "Uma investigação aparentemente comum coloca um grupo de agentes diante de acontecimentos que desafiam a realidade. A primeira HQ adapta o início de Ordem Paranormal, apresentando o universo do Outro Lado por meio de suspense, pistas e encontros sobrenaturais.",
  "op-hq-02": "Um novo caso conduz os investigadores a uma região cercada por florestas e segredos. Desaparecimentos, pistas inquietantes e acontecimentos inexplicáveis dão início a uma investigação que ameaça ir muito além do esperado. Primeira parte da adaptação da segunda temporada.",
  "op-hq-03": "A investigação iniciada na floresta se aproxima de respostas perigosas. Os agentes precisam lidar com as consequências de suas descobertas e os mistérios que cercam a região. Segunda e última parte da adaptação de O Segredo na Floresta, com suspense, horror e ação.",
  "op-hq-04": "Novos e antigos agentes se envolvem em uma investigação marcada por memórias, ocultismo e segredos sobre o Outro Lado. A primeira parte de Desconjuração apresenta o início de uma trama de mistério e horror que amplia o universo de Ordem Paranormal.",
  "t20-jda": "Arton é um mundo de magia, deuses, reinos em conflito e ameaças da Tormenta. Crie heróis escolhendo raças, classes, origens e poderes, equipe seu grupo e explore aventuras de fantasia. O manual reúne perícias, magias, equipamentos, combate, evolução, ameaças e orientações para o mestre.",
  "t20-ameacas": "Um bestiário para povoar Arton com adversários de diferentes patamares. Reúne criaturas, monstros e inimigos organizados por temas, com fichas de jogo e informações para criar encontros. Também oferece recursos relacionados às ameaças para ampliar as possibilidades de aventuras.",
  "t20-atlas": "Uma viagem pelas regiões de Arton, seus povos, cidades e reinos. O guia explora geografia, história, culturas, organizações e conflitos do cenário, servindo como referência para criar personagens ligados ao mundo e planejar campanhas em suas diferentes regiões.",
  "t20-herois": "Amplie a criação e evolução dos aventureiros de Tormenta20 com opções avançadas de personagens. O suplemento reúne novas possibilidades de raças, classes, poderes, distinções e outros recursos para personalizar estilos de jogo e desenvolver heróis ao longo das campanhas.",
  "t20-deuses": "Conheça o Panteão de Arton, suas divindades, crenças e servos. O suplemento aprofunda religiões e cultos, oferecendo opções para personagens devotos e recursos para aventuras envolvendo fé, milagres e conflitos divinos.",
  "t20-deuses-menores": "Em Arton, a fé pode elevar mortais e outras entidades à condição divina. Este guia explora deuses menores, suas histórias, áreas de influência e relações com os devotos, oferecendo inspiração para personagens religiosos e aventuras ligadas a divindades locais.",
  "t20-npcs": "Uma referência para o mestre povoar Arton com personagens não jogadores. Apresenta figuras famosas do cenário e NPCs genéricos com fichas e informações para utilizar como aliados, rivais, contatos ou adversários em diferentes aventuras.",
  "t20-distincoes": "Material de regras voltado a distinções, especializações ligadas a tradições, organizações e feitos de Arton. Apresenta caminhos para desenvolver personagens além de suas classes, com requisitos e poderes próprios. Consulte a versão do material para sua mesa.",
  "t20-kit": "Uma introdução gratuita a Tormenta20 para conhecer o mundo de Arton e experimentar o sistema. Reúne recursos iniciais e uma aventura para apresentar a dinâmica de testes, exploração e combate a novos jogadores e mestres.",
  "3det-victory": "Inspirado em animes, mangás e videogames, 3DeT Victory permite criar histórias em diferentes gêneros com regras baseadas em dados de seis faces. O manual aborda atributos, perícias, vantagens, desvantagens, técnicas, testes, combate, equipamentos e evolução de personagens, com orientações para aventuras.",
  "3det-alpha": "Manual revisado de 3D&T Alpha, sistema brasileiro inspirado em animes e jogos eletrônicos. Apresenta características, vantagens, desvantagens, perícias, magia, combate e criação de personagens para aventuras de fantasia, ficção científica e outros gêneros.",
  "3det-alpha-monstros": "Material de criaturas para aventuras de fantasia com 3D&T Alpha. Reúne adversários e seres fantásticos que podem servir de ameaças, encontros e inspiração para o mestre construir desafios em suas campanhas.",
  "3det-alpha-tormenta": "Adaptação do universo de Arton para 3D&T Alpha. Apresenta recursos para criar personagens e aventuras de fantasia no cenário de Tormenta, conectando as regras de Alpha aos povos, perigos e elementos desse mundo.",
  "3det-victory-grid": "Suplemento de apoio para utilizar mapas quadriculados em 3DeT Victory. Voltado à representação espacial de personagens e encontros, auxilia mesas que preferem visualizar deslocamentos, distâncias e posicionamento durante o combate.",
  "3det-victory-conversao": "Material de apoio para adaptar personagens e conceitos de 3D&T Alpha ao sistema Victory. Orienta a transição entre edições e ajuda a reaproveitar ideias de campanhas, considerando as diferenças entre suas mecânicas.",
  "3det-victory-pelucias": "Prévia de material de mascot horror para 3DeT Victory, gênero que contrasta personagens e ambientes aparentemente adoráveis com situações assustadoras. Uma proposta para explorar suspense e perigo em aventuras de horror.",
  "pf2e-player-br": "Manual básico da segunda edição de Pathfinder para aventuras de fantasia heroica. Reúne ancestralidades, antecedentes, classes, talentos, perícias, equipamentos e magias, além das regras de exploração e combate com economia de três ações por turno.",
  "dnd-player-2024": "Manual para criar e evoluir aventureiros na revisão de 2024 de Dungeons & Dragons. Apresenta espécies, antecedentes, classes, subclasses, talentos, equipamentos, magias e regras de jogo para explorar mundos fantásticos e enfrentar desafios em grupo.",
  "dnd-dm-2024": "Guia para mestres de Dungeons & Dragons na revisão de 2024. Oferece orientações para conduzir sessões, criar aventuras e campanhas, construir mundos, administrar encontros e distribuir recompensas, incluindo itens mágicos e recursos de referência.",
  "dnd-monsters-2014": "Bestiário da quinta edição original de Dungeons & Dragons. Apresenta criaturas de fantasia, mortos-vivos, dragões e outros adversários com descrições, estatísticas e habilidades para preparar encontros. Este volume segue as regras da edição de 2014.",
  "amy-manhwa": "Bibi é apaixonada por Peter e fica incomodada ao vê-lo conversando com Amy. Um convite com segundas intenções acaba se transformando em uma aproximação inesperada entre as duas garotas. O manhwa de UNNI combina romance yuri, humor, drama e suspense psicológico ao explorar afeto, inseguranças e relações complicadas."
};
const rpgReferenceToc={
  "t20-jda": [
    [
      "Prefácio",
      4
    ],
    [
      "Introdução",
      6
    ],
    [
      "Construção de Personagem",
      14
    ],
    [
      "Atributos Básicos",
      17
    ],
    [
      "Raças",
      18
    ],
    [
      "Classes",
      32
    ],
    [
      "Origens",
      85
    ],
    [
      "Deuses",
      96
    ],
    [
      "Perícias & Poderes",
      112
    ],
    [
      "Perícias",
      114
    ],
    [
      "Poderes Gerais",
      124
    ],
    [
      "Equipamento",
      138
    ],
    [
      "Armas",
      142
    ],
    [
      "Armaduras & Escudos",
      152
    ],
    [
      "Itens Gerais",
      155
    ],
    [
      "Itens Superiores",
      164
    ],
    [
      "Magia",
      168
    ],
    [
      "Lista de Magias Arcanas",
      174
    ],
    [
      "Lista de Magias Divinas",
      176
    ],
    [
      "Descrição das Magias",
      178
    ],
    [
      "Jogando",
      212
    ],
    [
      "Regras do Jogo",
      220
    ],
    [
      "Combate",
      230
    ],
    [
      "O Mestre",
      240
    ],
    [
      "Ambientes de Aventura",
      263
    ],
    [
      "Ameaças",
      280
    ],
    [
      "Perigos",
      317
    ],
    [
      "Recompensas",
      324
    ],
    [
      "Itens Mágicos",
      333
    ],
    [
      "Mundo de Arton",
      350
    ],
    [
      "Lista de Condições",
      394
    ],
    [
      "Índice Remissivo",
      396
    ],
    [
      "Ficha de Personagem",
      400
    ]
  ],
  "op-basic": [
    [
      "Introdução",
      6
    ],
    [
      "Criação de Personagem",
      12
    ],
    [
      "Atributos",
      14
    ],
    [
      "Origens",
      16
    ],
    [
      "Classes",
      22
    ],
    [
      "Combatente",
      24
    ],
    [
      "Especialista",
      28
    ],
    [
      "Ocultista",
      32
    ],
    [
      "Perícias",
      38
    ],
    [
      "Equipamento",
      50
    ],
    [
      "Armas",
      54
    ],
    [
      "Proteções",
      62
    ],
    [
      "Regras",
      68
    ],
    [
      "Testes & Habilidades",
      75
    ],
    [
      "Investigação",
      79
    ],
    [
      "Combate",
      82
    ],
    [
      "Interlúdio",
      92
    ],
    [
      "O Outro Lado",
      94
    ],
    [
      "Entidades do Outro Lado",
      98
    ],
    [
      "Sanidade",
      111
    ],
    [
      "Poderes Paranormais",
      114
    ],
    [
      "Rituais",
      117
    ],
    [
      "Lista de Rituais",
      122
    ],
    [
      "Itens Amaldiçoados",
      144
    ],
    [
      "O Mestre",
      152
    ],
    [
      "Ameaças",
      176
    ],
    [
      "Criaturas de Sangue",
      182
    ],
    [
      "Criaturas de Morte",
      208
    ],
    [
      "Criaturas de Conhecimento",
      232
    ],
    [
      "Criaturas de Energia",
      254
    ],
    [
      "Ameaças da Realidade",
      282
    ],
    [
      "Perigos",
      290
    ],
    [
      "O Mundo de Ordem Paranormal",
      294
    ],
    [
      "Apêndice",
      310
    ],
    [
      "Índice Remissivo",
      314
    ],
    [
      "Ficha de Personagem",
      319
    ]
  ],
  "op-horror": [
    [
      "Prefácio",
      4
    ],
    [
      "Sobreviventes",
      6
    ],
    [
      "Novas Origens",
      7
    ],
    [
      "O Combatente Sobrevivente",
      14
    ],
    [
      "O Especialista Sobrevivente",
      22
    ],
    [
      "O Ocultista Sobrevivente",
      26
    ],
    [
      "O Sobrevivente",
      30
    ],
    [
      "Poderes Gerais",
      33
    ],
    [
      "Equipamentos",
      37
    ],
    [
      "Poderes Paranormais",
      46
    ],
    [
      "Novos Rituais",
      48
    ],
    [
      "Novos Itens Amaldiçoados",
      57
    ],
    [
      "O Horror",
      62
    ],
    [
      "Mestrando Terror",
      63
    ],
    [
      "Novas Regras",
      81
    ],
    [
      "Medo em Jogo",
      87
    ],
    [
      "Perseguições",
      90
    ],
    [
      "Furtividade",
      92
    ],
    [
      "Novas Regras Opcionais",
      98
    ],
    [
      "NEX & Experiência",
      98
    ],
    [
      "Combate Narrativo",
      119
    ],
    [
      "Novas Ameaças",
      124
    ],
    [
      "Novas Ameaças da Realidade",
      158
    ],
    [
      "Missões",
      166
    ],
    [
      "Noite de Compras",
      168
    ],
    [
      "O Terminal",
      194
    ],
    [
      "Apêndices",
      222
    ]
  ],
  "op-vendeta": [
    [
      "Introdução",
      4
    ],
    [
      "Sessão Zero",
      6
    ],
    [
      "Guia da Série",
      8
    ],
    [
      "Fumaça Púrpura",
      14
    ],
    [
      "A Canção do Mar",
      34
    ],
    [
      "Distúrbio Selvagem",
      66
    ],
    [
      "Insanidade",
      118
    ]
  ],
  "op-vendeta2": [
    [
      "Introdução",
      4
    ],
    [
      "Guia da Série",
      6
    ],
    [
      "Perseguição Mortal",
      8
    ],
    [
      "Herança Perversa",
      44
    ],
    [
      "Vingança Final",
      120
    ]
  ],
  "t20-ameacas": [
    [
      "Introdução",
      6
    ],
    [
      "Ameaças",
      10
    ],
    [
      "Fichas de Criaturas",
      12
    ],
    [
      "Tipos de Criaturas",
      13
    ],
    [
      "Habilidades Gerais",
      14
    ],
    [
      "Áreas de Tormenta",
      18
    ],
    [
      "Brutos & Indomáveis",
      30
    ],
    [
      "Capangas & Bandoleiros",
      42
    ],
    [
      "Culto de Aharadak",
      52
    ],
    [
      "Dragões",
      64
    ],
    [
      "Duyshidakk",
      78
    ],
    [
      "Elementais",
      88
    ],
    [
      "Ermos",
      102
    ],
    [
      "Gnolls",
      114
    ],
    [
      "Regras Avançadas de Ameaças",
      372
    ],
    [
      "Bazar Monstruoso",
      390
    ],
    [
      "Novas Magias",
      404
    ],
    [
      "Apêndices",
      415
    ],
    [
      "Raças e Parceiros",
      416
    ],
    [
      "Criaturas por ND",
      420
    ]
  ],
  "t20-atlas": [
    [
      "A Primeira Lição",
      8
    ],
    [
      "Boas-vindas a Arton",
      10
    ],
    [
      "Uma Breve História de Arton",
      12
    ],
    [
      "Tempo & Calendário",
      30
    ],
    [
      "Linha do Tempo",
      34
    ],
    [
      "O Reinado",
      44
    ],
    [
      "Deheon",
      52
    ],
    [
      "Valkaria",
      68
    ],
    [
      "Bielefeld",
      78
    ],
    [
      "Namalkah",
      94
    ],
    [
      "Wynlla",
      106
    ],
    [
      "Ahlen",
      118
    ],
    [
      "Zakharov",
      134
    ],
    [
      "Pondsmânia",
      146
    ],
    [
      "Academia Arcana",
      160
    ],
    [
      "Vectora",
      165
    ],
    [
      "Além do Reinado",
      170
    ],
    [
      "Supremacia Purista",
      174
    ],
    [
      "Aslothia",
      192
    ],
    [
      "Repúblicas Livres",
      206
    ],
    [
      "Salistick",
      218
    ],
    [
      "Svalas",
      230
    ],
    [
      "Feudos de Trebuck",
      234
    ],
    [
      "Triunphus",
      246
    ],
    [
      "Sckharshantallas",
      250
    ],
    [
      "Montanhas Sanguinárias",
      262
    ],
    [
      "Montanhas Uivantes",
      267
    ],
    [
      "Ermos Púrpuras",
      272
    ],
    [
      "Floresta de Tollon",
      277
    ],
    [
      "Império de Tauron",
      282
    ],
    [
      "Nova Malpetrim",
      300
    ],
    [
      "Smokestone",
      306
    ],
    [
      "Ruínas de Tyrondir",
      312
    ],
    [
      "Catacumbas de Leverick",
      317
    ],
    [
      "Além de Arton",
      322
    ],
    [
      "Lamnor",
      326
    ],
    [
      "Khalifor",
      338
    ],
    [
      "Khubar",
      342
    ],
    [
      "Galrasia",
      350
    ],
    [
      "Os Três Mares",
      355
    ],
    [
      "Ubani",
      362
    ],
    [
      "Deserto da Perdição",
      372
    ],
    [
      "Tamu-ra",
      384
    ],
    [
      "Moreania",
      394
    ],
    [
      "Doherimm",
      406
    ],
    [
      "Éter Divino",
      418
    ],
    [
      "Organizações",
      422
    ],
    [
      "Vida em Arton",
      446
    ],
    [
      "Origens Regionais",
      470
    ]
  ],
  "t20-herois": [
    [
      "Prefácio",
      4
    ],
    [
      "Campeões de Arton",
      6
    ],
    [
      "Novas Raças",
      8
    ],
    [
      "Nova Classe: Treinador",
      16
    ],
    [
      "Classes Variantes",
      22
    ],
    [
      "Novas Origens",
      46
    ],
    [
      "Novos Poderes de Classe",
      54
    ],
    [
      "Novos Poderes Gerais",
      78
    ],
    [
      "Tabelas para Personagens",
      96
    ],
    [
      "Distinções",
      102
    ],
    [
      "Arsenal dos Heróis",
      214
    ],
    [
      "Novos Equipamentos",
      216
    ],
    [
      "Bases",
      244
    ],
    [
      "Novas Magias Arcanas",
      252
    ],
    [
      "Regras Opcionais",
      278
    ],
    [
      "Idades Variadas",
      288
    ],
    [
      "Objetivos Heroicos",
      292
    ],
    [
      "Papéis no Grupo",
      294
    ],
    [
      "Combate Avançado",
      296
    ],
    [
      "Culinária Avançada",
      305
    ],
    [
      "Exploração de Masmorras",
      310
    ],
    [
      "Domínios",
      314
    ]
  ],
  "t20-deuses": [
    [
      "Introdução",
      4
    ],
    [
      "O Panteão",
      5
    ],
    [
      "Campeões dos Deuses",
      8
    ],
    [
      "Ser Devoto",
      10
    ],
    [
      "Classes Divinas",
      11
    ],
    [
      "Clérigos & Frades",
      12
    ],
    [
      "Druidas",
      24
    ],
    [
      "Paladinos",
      28
    ],
    [
      "Nova Classe: Frade",
      38
    ],
    [
      "Novos Poderes Concedidos",
      42
    ],
    [
      "Equipamentos Religiosos",
      48
    ],
    [
      "Itens Litúrgicos",
      55
    ],
    [
      "Magias Divinas",
      60
    ],
    [
      "Distinções",
      66
    ],
    [
      "Deuses e Avatares",
      142
    ],
    [
      "História do Panteão",
      144
    ],
    [
      "Deuses Menores",
      228
    ],
    [
      "Os Antigos Deuses",
      238
    ],
    [
      "Artefatos Divinos",
      246
    ],
    [
      "Ameaças Divinas",
      250
    ],
    [
      "Abissais",
      252
    ],
    [
      "Aspectos dos Deuses",
      264
    ],
    [
      "Celestiais",
      274
    ],
    [
      "Fadas",
      286
    ],
    [
      "Gênios",
      298
    ],
    [
      "Gigantes",
      306
    ],
    [
      "Perigos Complexos",
      316
    ]
  ],
  "t20-deuses-menores": [
    [
      "Introdução",
      2
    ],
    [
      "Deuses Menores de Arton",
      5
    ]
  ],
  "t20-npcs": [
    [
      "Introdução",
      3
    ],
    [
      "Lendas de Arton",
      4
    ],
    [
      "Povo de Arton",
      66
    ],
    [
      "A Plebe",
      66
    ],
    [
      "O Templo",
      68
    ],
    [
      "A Corte",
      70
    ],
    [
      "A Lei",
      72
    ],
    [
      "O Crime",
      74
    ],
    [
      "Mercenários",
      76
    ]
  ],
  "t20-distincoes": [
    [
      "Introdução",
      4
    ],
    [
      "Usando Distinções",
      5
    ],
    [
      "Aeronauta Goblin",
      7
    ],
    [
      "Andarilho do Horizonte",
      12
    ],
    [
      "Arqueiro Arcano",
      14
    ],
    [
      "Cavaleiro do Corvo",
      17
    ],
    [
      "Chapéu Preto",
      20
    ],
    [
      "Gigante Furioso",
      22
    ],
    [
      "Guardião da Realidade",
      24
    ],
    [
      "Inquisidor de Wynna",
      26
    ],
    [
      "Médico de Salistick",
      28
    ],
    [
      "Vigilante Mascarado",
      30
    ],
    [
      "Xerife de Azgher",
      33
    ],
    [
      "Arcano de Guerra",
      36
    ],
    [
      "Menestrel Maldito",
      38
    ],
    [
      "Presa de Coral",
      40
    ]
  ],
  "3det-victory": [
    [
      "Todo Mundo Vive",
      19
    ],
    [
      "Personagens",
      31
    ],
    [
      "Pontos",
      36
    ],
    [
      "Atributos",
      38
    ],
    [
      "Recursos",
      40
    ],
    [
      "Perícias",
      40
    ],
    [
      "Vantagens",
      42
    ],
    [
      "Desvantagens",
      64
    ],
    [
      "Arquétipos",
      75
    ],
    [
      "Jogando",
      103
    ],
    [
      "Ganho e Perda",
      106
    ],
    [
      "Pontos de Ação",
      109
    ],
    [
      "Rodada de Combate",
      111
    ],
    [
      "Distâncias",
      122
    ],
    [
      "Escalas de Poder",
      123
    ],
    [
      "Recompensas",
      127
    ],
    [
      "Consumíveis e Inventário",
      132
    ],
    [
      "Artefatos",
      137
    ],
    [
      "Técnicas",
      141
    ],
    [
      "Truques",
      143
    ],
    [
      "Técnicas Comuns",
      151
    ],
    [
      "Técnicas Lendárias",
      159
    ],
    [
      "+Regras",
      167
    ],
    [
      "Especializações",
      168
    ],
    [
      "+Manobras de Combate",
      171
    ],
    [
      "+Magia",
      179
    ],
    [
      "O Mestre",
      185
    ],
    [
      "Aventuras",
      195
    ],
    [
      "Campanhas",
      202
    ],
    [
      "O Fantástico Compêndio de NPCs",
      211
    ],
    [
      "O Mundo de 3DeT Victory",
      225
    ],
    [
      "Era das Arcas",
      225
    ],
    [
      "Guerra da Galáxia",
      240
    ],
    [
      "UniPotência",
      250
    ],
    [
      "Operação ARSENAL",
      261
    ],
    [
      "Tormenta ALPHA",
      268
    ],
    [
      "Outros Núcleos",
      276
    ]
  ],
  "3det-alpha": [
    [
      "Alpha?!",
      5
    ],
    [
      "O Herói",
      12
    ],
    [
      "Os Números",
      22
    ],
    [
      "Vantagens",
      28
    ],
    [
      "Vantagens Únicas",
      47
    ],
    [
      "Perícias",
      62
    ],
    [
      "Combate",
      67
    ],
    [
      "Magos e Magia",
      78
    ],
    [
      "Objetos Mágicos",
      117
    ],
    [
      "Escalas de Poder",
      125
    ],
    [
      "O Mestre",
      130
    ]
  ],
  "3det-alpha-monstros": [
    [
      "Criaturas Fantásticas",
      5
    ],
    [
      "Tesouros e Experiência",
      6
    ],
    [
      "Grupos de Criaturas",
      8
    ],
    [
      "Equilibrando Combates",
      8
    ],
    [
      "Caçador",
      10
    ],
    [
      "Golem de Entulho",
      14
    ],
    [
      "Abelha Feral",
      19
    ],
    [
      "Aranha Brutal",
      21
    ],
    [
      "Grifo",
      39
    ],
    [
      "Lobo",
      40
    ],
    [
      "Urso-Coruja",
      50
    ],
    [
      "Kobold",
      59
    ]
  ],
  "3det-alpha-tormenta": [
    [
      "Inextricável Mundo Novo",
      5
    ],
    [
      "Defensores de Arton",
      6
    ]
  ],
  "dnd-player-2024": [
    [
      "Bem-vindo à Aventura",
      4
    ],
    [
      "Jogando o Jogo",
      6
    ],
    [
      "Testes de D20",
      10
    ],
    [
      "Interação Social",
      15
    ],
    [
      "Exploração",
      19
    ],
    [
      "Combate",
      23
    ],
    [
      "Criação de Personagens",
      32
    ],
    [
      "Avanço de Nível",
      41
    ],
    [
      "Multiclasse",
      44
    ],
    [
      "Classes de Personagem",
      48
    ],
    [
      "Bárbaro",
      51
    ],
    [
      "Bardo",
      59
    ],
    [
      "Bruxo",
      69
    ],
    [
      "Clérigo",
      81
    ],
    [
      "Druida",
      91
    ],
    [
      "Feiticeiro",
      103
    ],
    [
      "Guardião",
      117
    ],
    [
      "Guerreiro",
      127
    ],
    [
      "Talentos",
      198
    ],
    [
      "Equipamento",
      212
    ],
    [
      "Magias",
      234
    ],
    [
      "O Multiverso",
      344
    ],
    [
      "Estatísticas de Criaturas",
      346
    ],
    [
      "Glossário de Regras",
      360
    ],
    [
      "Índice",
      378
    ]
  ],
  "dnd-dm-2024": [
    [
      "Conduzindo o Jogo",
      20
    ],
    [
      "Conduzindo o Combate",
      42
    ],
    [
      "Criando Aventuras",
      104
    ],
    [
      "Criando Campanhas",
      126
    ],
    [
      "Cosmologia",
      172
    ],
    [
      "Tesouro",
      212
    ]
  ],
  "dnd-monsters-2014": [
    [
      "Introdução",
      4
    ],
    [
      "Anjos",
      16
    ],
    [
      "Demônios",
      48
    ],
    [
      "Diabos",
      67
    ],
    [
      "Dinossauros",
      80
    ],
    [
      "Dragões",
      85
    ],
    [
      "Elementais",
      123
    ],
    [
      "Elfos: Drow",
      126
    ],
    [
      "Gigantes",
      157
    ],
    [
      "Goblins",
      172
    ],
    [
      "Golens",
      174
    ],
    [
      "Licantropos",
      205
    ],
    [
      "Lich",
      211
    ],
    [
      "Mímico",
      229
    ],
    [
      "Observadores",
      243
    ],
    [
      "Orcs",
      251
    ],
    [
      "Tarrasque",
      286
    ],
    [
      "Vampiros",
      296
    ],
    [
      "Wyvern",
      302
    ]
  ],
  "pf2e-player-br": [
    [
      "Criação de Personagens",
      17
    ],
    [
      "Avançando de Nível",
      29
    ],
    [
      "Golarion e o Mar Interior",
      30
    ],
    [
      "Religião",
      35
    ],
    [
      "Heranças Versáteis",
      74
    ],
    [
      "Biografias",
      84
    ],
    [
      "Idiomas",
      89
    ],
    [
      "Bardo",
      94
    ],
    [
      "Clérigo",
      108
    ],
    [
      "Druida",
      122
    ],
    [
      "Guerreiro",
      136
    ],
    [
      "Patrulheiro",
      152
    ],
    [
      "Ladino",
      164
    ],
    [
      "Bruxo",
      178
    ],
    [
      "Mago",
      192
    ],
    [
      "Companheiros",
      206
    ],
    [
      "Arquétipos",
      215
    ],
    [
      "Perícias",
      233
    ],
    [
      "Talentos",
      252
    ],
    [
      "Armaduras",
      271
    ],
    [
      "Escudos",
      274
    ],
    [
      "Armas",
      275
    ],
    [
      "Equipamentos",
      287
    ],
    [
      "Listas de Magias",
      304
    ],
    [
      "Magias",
      314
    ],
    [
      "Magias de Foco",
      370
    ],
    [
      "Rituais",
      389
    ],
    [
      "Visão Geral das Regras",
      398
    ],
    [
      "Testes",
      400
    ],
    [
      "Ações",
      414
    ],
    [
      "Movimento",
      420
    ],
    [
      "Modo de Encontro",
      435
    ],
    [
      "Modo de Exploração",
      438
    ],
    [
      "Modo de Recesso",
      440
    ]
  ],
  "3det-victory-grid": [
    [
      "Grids e Arcas",
      2
    ],
    [
      "Distâncias",
      3
    ],
    [
      "Exemplos de Movimentação",
      4
    ],
    [
      "Ataques a Distância",
      7
    ]
  ]
};

// Catalog metadata only: personal imports, no Drive IDs or shared PDFs.
const jojoSeries="JoJo's Bizarre Adventure";
collections[jojoSeries]={work:jojoSeries,workAuthor:'Hirohiko Araki',publisher:'Shueisha',genres:['Aventura','Sobrenatural','Ação','Mistério'],readingFormat:'volumes',description:'Uma saga de aventura sobrenatural que acompanha diferentes gerações e continuidades da família Joestar. Cada parte tem protagonistas, cenários e conflitos próprios, passando pelo horror gótico, viagens internacionais, mistérios urbanos e faroeste. Nesta coleção, os mangás são organizados por partes e volumes, com sumário dentro de cada volume e duas novels complementares.'};
const jojoParts=[[1,"Phantom Blood",5,"Na Inglaterra do século XIX, Jonathan Joestar vê sua família e seu futuro ameaçados pela chegada de Dio Brando. Uma misteriosa máscara de pedra liga a rivalidade dos dois a forças sobrenaturais. A primeira parte estabelece a origem da saga dos Joestar, combinando horror gótico, aventura, artes marciais e conflitos familiares."],[2,"Battle Tendency",7,"Décadas depois, Joseph Joestar é levado a investigar antigas criaturas conhecidas como Homens do Pilar. Com sua inteligência, improvisação e técnicas de Hamon, enfrenta perigos que atravessam continentes. A história mistura ação, estratégia, humor e mistérios arqueológicos."],[3,"Stardust Crusaders",16,"Jotaro Kujo descobre um poder chamado Stand e parte com seus companheiros em uma viagem do Japão ao Egito para salvar sua mãe. O grupo enfrenta adversários dotados de habilidades singulares. A aventura apresenta batalhas estratégicas, amizade e a ligação entre gerações da família Joestar."],[4,"Diamond Is Unbreakable",18,"Na pequena cidade japonesa de Morioh, Josuke Higashikata e seus amigos descobrem que a vida cotidiana esconde acontecimentos sobrenaturais. Usuários de Stand, encontros inusitados e uma investigação perigosa transformam a cidade no centro de um mistério. Combina humor, suspense e fantasia urbana."],[5,"Vento Áureo",17,"Giorno Giovanna tem o objetivo de transformar o submundo criminoso italiano. Sua entrada em uma organização mafiosa o coloca ao lado de companheiros com poderes de Stand, em uma jornada de escolhas difíceis, alianças e confrontos estratégicos. A parte explora ambição, lealdade e justiça."],[6,"Stone Ocean",16,"Injustamente encarcerada na Flórida, Jolyne Cujoh descobre uma habilidade sobrenatural e precisa compreender uma conspiração relacionada à sua família. Dentro de um ambiente hostil, ela encontra aliados e luta pela liberdade. A história reúne suspense, ação e temas de destino e autonomia."],[7,"Steel Ball Run",24,"Nos Estados Unidos de 1890, uma corrida transcontinental de cavalos reúne competidores de várias origens. Johnny Joestar e Gyro Zeppeli formam uma parceria em meio a perigos, técnicas misteriosas e interesses ocultos. A parte inaugura uma continuidade alternativa com elementos de faroeste, aventura e sobrenatural."],[8,"JoJolion",27,"Após uma catástrofe em Morioh, um jovem sem memória é encontrado em circunstâncias inexplicáveis. Sua procura por identidade o aproxima da família Higashikata e dos segredos da cidade. A narrativa combina investigação, mistério familiar, identidade e fenômenos sobrenaturais."],[9,"The JoJoLands",3,"No Havaí, Jodio Joestar e seus companheiros realizam trabalhos arriscados em busca de riqueza. Uma missão aparentemente simples os aproxima de fenômenos misteriosos e de usuários de Stand. A saga combina crime, aventura e relações familiares em uma ambientação contemporânea."]];
const jojoPhantomRanges=[[1,8],[9,17],[18,26],[27,35],[36,44]];
for(const [part,name,count,description] of jojoParts){openResources.push({id:'jojo-part-'+part,collection:jojoSeries,category:'Mangá',type:'Mangá',readingFormat:'volumes',title:'Parte '+part+' — '+name,topic:'Partes',part,volumeCount:count,jojoPart:true,authors:['Hirohiko Araki'],official:true,language:'Idioma da cópia pessoal',publisher:'Shueisha',description,accessKind:'collection',keyRequired:false,externalUrl:'https://www.viz.com/jojo-s-bizarre-adventure'});for(let volume=1;volume<=count;volume++){const chapterRange=part===1?jojoPhantomRanges[volume-1]:null;openResources.push({id:'jojo-p'+part+'-v'+String(volume).padStart(2,'0'),collection:jojoSeries,category:'Mangá',type:'Mangá',readingFormat:'volumes',title:name+' — Vol. '+String(volume).padStart(2,'0'),topic:'Parte '+part+' · '+name,part,volume,jojoVolume:true,parentPart:'jojo-part-'+part,authors:['Hirohiko Araki'],official:true,language:'Idioma da cópia pessoal',publisher:'Shueisha',description:'Volume '+volume+' de '+name+'. '+(chapterRange?'Capítulos '+chapterRange[0]+' a '+chapterRange[1]+' na edição de referência. ':'')+description,chapterRange,accessKind:'personal',personalImportOnly:true,keyRequired:false,externalUrl:'https://www.viz.com/jojo-s-bizarre-adventure'});}}
for(const [id,title,author,description] of [['purple-haze','Purple Haze Feedback','Kouhei Kadono','Novel derivada de Vento Áureo, centrada em Fugo e nos desdobramentos de sua trajetória.'],['over-heaven','Over Heaven','Nisio Isin','Novel derivada que explora a perspectiva de Dio e suas reflexões sobre acontecimentos da saga.']])openResources.push({id:'jojo-novel-'+id,collection:jojoSeries,category:'Mangá',type:'Novel',title,topic:'Extras · Novels',authors:[author],official:true,language:'Idioma da cópia pessoal',publisher:'Shueisha',description,accessKind:'personal',personalImportOnly:true,keyRequired:false,externalUrl:'https://www.viz.com/jojo-s-bizarre-adventure'});

// Volumes reader uses the legacy jojoPart/jojoVolume flags for compatibility.
const berserkDescription="Guts, um mercenário marcado por um passado violento, atravessa um mundo medieval dominado por guerras, ambição e forças sobrenaturais. Sua jornada de sobrevivência e busca por um propósito o aproxima de aliados e inimigos, enquanto questiona o destino, a amizade e o preço do poder. Fantasia sombria para adultos, com violência intensa, horror e temas sensíveis.";
const berserkIsbn=["9781593070205","9781593070212","9781593070229","9781593072032","9781593072513","9781593072520","9781593073282","9781593073299","9781593073305","9781593073312","9781593074708","9781593074845","9781593075002","9781593075019","9781593075774","9781593077068","9781593077426","9781593077433","9781593077440","9781593077457","9781593077464","9781593078638","9781593078645","9781593078652","9781593079215","9781593079222","9781593079239","9781595822093","9781595822109","9781595822116","9781595823663","9781595823670","9781595823724","9781595825322","9781595826954","9781595829429","9781616552053","9781506703985","9781506707082","9781506714981","9781506733777","9781506746418"];
collections['Berserk']={work:'Berserk',workAuthor:'Kentaro Miura',publisher:'Hakusensha',genres:['Fantasia sombria','Horror','Ação','Drama','Seinen'],readingFormat:'volumes',description:berserkDescription};
const berserkBase={collection:'Berserk',category:'Mangá',type:'Mangá',readingFormat:'volumes',authors:['Kentaro Miura'],official:true,language:'Idioma da cópia pessoal',publisher:'Hakusensha',ageRating:'18+',externalUrl:'https://www.penguinrandomhouse.com/books/244496/berserk-volume-1-by-kentaro-miura/'};
const berserkCover=n=>'https://images.penguinrandomhouse.com/cover/'+berserkIsbn[n-1];
openResources.push({...berserkBase,id:'berserk-main',title:'Berserk',topic:'Volumes',jojoPart:true,volumeCount:42,description:berserkDescription,coverUrl:berserkCover(1),accessKind:'collection',keyRequired:false});
for(let v=1;v<=42;v++){let arc=v<=2?'Espadachim Negro':v===3?'Espadachim Negro / Era de Ouro':v<=13?'Era de Ouro':v===14?'Era de Ouro / Convicção':v<=21?'Convicção':v<=34?'Falcão do Império Milenar':v===35?'Falcão do Império Milenar / Fantasia':'Fantasia';openResources.push({...berserkBase,id:'berserk-v'+String(v).padStart(2,'0'),title:'Berserk — Volume '+String(v).padStart(2,'0'),topic:'Volumes',volume:v,jojoVolume:true,parentPart:'berserk-main',authors:v>=42?['Kentaro Miura (obra original)','Studio Gaga','Kouji Mori (supervisão)']:['Kentaro Miura'],description:'Volume '+v+' · Arco: '+arc+'. '+berserkDescription,coverUrl:berserkCover(v),coverEdition:'Dark Horse — edição de referência',accessKind:'personal',personalImportOnly:true,keyRequired:false});}

collections["Fábula Última RPG"]={work:'Fabula Ultima',originalTitle:'Fabula Ultima TTJRPG',workAuthor:'Emanuele Galletto',publisher:'Need Games',editionPublisher:'Jambô Editora',genres:['Fantasia','JRPG','Aventura'],system:'Dados poliédricos',mechanics:'Testes com dois dados de atributos',description:'RPG de mesa inspirado em JRPGs, com criação colaborativa de mundos e personagens, aventuras heroicas e atlas temáticos.'};
collections['Cyberpunk RED']={work:'Cyberpunk RED',workAuthor:'Mike Pondsmith',publisher:'R. Talsorian Games',genres:['Cyberpunk','Ficção científica','Distopia','Ação'],system:'Interlock',description:'RPG do futuro sombrio, em uma sociedade marcada por megacorporações, tecnologia e conflitos urbanos.'};
openResources.push(...[{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-basic","title":"Livro Básico","type":"Livro de regras","topic":"Livro básico","description":"RPG de fantasia inspirado em JRPGs, com criação colaborativa de mundos, personagens e aventuras. Regras para testes, classes, conflitos e construção de histórias.","collection":"Fábula Última RPG","authors":["Emanuele Galletto"],"publisher":"Jambô Editora","externalUrl":"https://jamboeditora.com.br/selos-literarios/fabula-ultima/","coverUrl":"https://martinsfontespaulista.vteximg.com.br/arquivos/ids/1783518-600-600/1200095.jpg.jpg?v=639099740145900000","toc":[["Os Oito Pilares",14],["Material de Jogo",22],["Jogadores",24],["Mestre",26],["Cenas",30],["Testes",38],["Relógios",52],["Laços",56],["Cenas de Conflito",58],["Ações",66],["Pontos de Vida e Mana",84],["Dano",92],["Condições",94],["Pontos de Fabula",96],["Vilões",100],["Pontos de Inventário",104],["Jornadas e Viagens",106],["Masmorras",110],["Magia",112],["Economia e Itens",122],["Equipamento",126],["Projetos",134],["Criação de Mundo",148],["Criação de Grupo",152],["Criação de Personagem",154],["Personagens Clássicos",172],["Prólogos",220],["Experiência e Níveis",226],["Poderes Heroicos",232],["O Papel do Mestre",244],["A Arte dos Vilões",254],["Recompensas",264],["Como Criar Itens Raros",266],["Como Criar Batalhas",292],["Como Criar NPCs",302],["Exemplos de Chefes",312],["Estudando Fichas de NPCs",319],["Construtos",324],["Demônios",328],["Elementais",330],["Feras",334],["Humanoides",338],["Monstros",342],["Mortos-Vivos",346],["Plantas",350]],"tocReferenceOnly":true,"tocSource":"Seções selecionadas do sumário do PDF fornecido; numeração impressa."},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-estilo","title":"Guia de Estilo","type":"Guia","topic":"Materiais do mestre","description":"Diretrizes de terminologia, apresentação, formatação e design para criação de conteúdo compatível com Fabula Ultima.","collection":"Fábula Última RPG","authors":["Emanuele Galletto"],"publisher":"Jambô Editora","externalUrl":"https://jamboeditora.com.br/wp-content/uploads/2025/09/FU-Guia_de_Estilo.pdf","official":true},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-start","title":"Aperte Start","type":"Aventura","topic":"Aventuras e campanhas","description":"Aventura tutorial que ensina o sistema passo a passo com personagens prontos, cenas e regras introdutórias.","collection":"Fábula Última RPG","publisher":"Jambô Editora","externalUrl":"https://jamboeditora.com.br/wp-content/uploads/2026/01/FU-Aperte-Start.pdf","official":true,"toc":[["Introdução",2],["Cena 0: Preparação",4],["Fichas de personagem",6]],"tocReferenceOnly":true,"tocSource":"Seções selecionadas do sumário do PDF fornecido; numeração impressa."},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-supernova","title":"Herdeiros da Supernova","type":"Campanha","topic":"Aventuras e campanhas","description":"Campanha de fantasia inspirada em JRPGs, com viagens entre mundos, perigos e descobertas.","collection":"Fábula Última RPG","authors":["Karen Soarele"],"publisher":"Jambô Editora","externalUrl":"https://jamboeditora.com.br/selos-literarios/fabula-ultima/","toc":[["Começando",6],["Mestrando esta Campanha",8],["Resumo da Campanha",9],["Céu Estrelado — Histórico",12],["Segredo Ancestral — Histórico",41],["Jornada Estelar — Histórico",64],["Ecos da Guerra — Histórico",78],["Reino dos Dragões — Histórico",99],["Asteribol — Histórico",118],["Ferrovia sem Fim — Histórico",135],["Segredos de Libris — Histórico",163],["Cristal e Fogo — Histórico",186],["Filhos da Supernova — Histórico",200],["Apoiadores",218]],"tocReferenceOnly":true,"tocSource":"Seções selecionadas do sumário do PDF fornecido; numeração impressa."},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-ancioes","title":"O Segredo dos Anciões","type":"Campanha","topic":"Aventuras e campanhas","description":"Minicampanha de Fabula Ultima criada por Davide Di Benedetto e Guilherme Dei Svaldi.","collection":"Fábula Última RPG","authors":["Davide Di Benedetto","Guilherme Dei Svaldi"],"publisher":"Jambô Editora","externalUrl":"https://jamboeditora.com.br/selos-literarios/fabula-ultima/","toc":[["Começando",6],["Guia da Campanha",7],["Locais",8],["O Elenco",10],["Introduzindo o Grupo",12],["Sombra e Aço — Resumo da Aventura",14],["Nas Cavernas",21],["Vigília de Ferro — Resumo da Aventura",36],["Horda de Monstros — Resumo da Aventura",52]],"tocReferenceOnly":true,"tocSource":"Seções selecionadas do sumário do PDF fornecido; numeração impressa."},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-guia-mestre","title":"Guia do Mestre","type":"Guia","topic":"Materiais do mestre","description":"Orientações de preparação, NPCs, poderes especiais, tabelas e geradores de perigos e descobertas.","collection":"Fábula Última RPG","publisher":"Jambô Editora","externalUrl":"https://jamboeditora.com.br/selos-literarios/fabula-ultima/","toc":[["Informações secretas?",3],["Dicas",4],["Preparação adaptável",6],["Emoções e pensamentos",10],["Avaliação de desafios",12],["Campeões, elite e soldados",13],["Equipamento",15],["NPCs aliados",16],["Poderes especiais",18],["Tabelas e geradores",20],["Gerador de truques",22],["Gerador de poderes",24],["Gerador de perigos",26],["Gerador de descobertas",28],["Gerador de características",30],["Créditos",36]],"tocReferenceOnly":true,"tocSource":"Seções selecionadas do sumário do PDF fornecido; numeração impressa."},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-natural","title":"Atlas: Natural Fantasy","type":"Suplemento","topic":"Atlas e suplementos","description":"Atlas temático para aventuras de fantasia natural, com exploração e vínculos entre personagens.","collection":"Fábula Última RPG","authors":["Emanuele Galletto"],"publisher":"Jambô Editora","externalUrl":"https://jamboeditora.com.br/selos-literarios/fabula-ultima/","toc":[["Pilares Natural Fantasy",8],["Locais Natural Fantasy",16],["Mundos Verticais",18],["Conflitos",62],["Magia e Rituais",68],["Tecnologia",72],["Materiais e Fabricação",74],["Gerador de Materiais",78],["Itens Raros",82],["Artefatos",88],["Heróis Natural Fantasy",96],["Novas Opções",108],["Armas Personalizadas",112],["Novas Peculiaridades",120],["Atividades de Acampamento",130],["Novos Personagens Clássicos",134],["Floralista",138],["Gourmet",148],["Invocador",154],["Mercador",158],["Novos Poderes Heroicos",160],["Vilões Natural Fantasy",172]],"tocReferenceOnly":true,"tocSource":"Seções selecionadas do sumário do PDF fornecido; numeração impressa."},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-high","title":"Atlas: High Fantasy","type":"Suplemento","topic":"Atlas e suplementos","description":"Atlas voltado a jornadas épicas, grandes conflitos e destinos heroicos.","collection":"Fábula Última RPG","authors":["Emanuele Galletto"],"publisher":"Jambô Editora","externalUrl":"https://jamboeditora.com.br/selos-literarios/fabula-ultima/","toc":[["Pilares de Alta Fantasia",8],["Locais de Alta Fantasia",16],["Conflitos",60],["Magia e Rituais",66],["Tecnologia",74],["Itens Raros",76],["Artefatos",82],["Heróis de Alta Fantasia",90],["Novas Opções",102],["Armas Personalizadas",106],["Peculiaridades High Fantasy",114],["Poderes Zero",124],["Novos Personagens Clássicos",132],["Comandante",136],["Dançarino",138],["Simbolista",142],["Virtuoso",148],["Novos Poderes Heroicos",152],["Vilões High Fantasy",164]],"tocReferenceOnly":true,"tocSource":"Seções selecionadas do sumário do PDF fornecido; numeração impressa."},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-techno","title":"Atlas: Techno Fantasy","type":"Suplemento","topic":"Atlas e suplementos","description":"Atlas para histórias que combinam fantasia, tecnologia e conflitos pelo futuro.","collection":"Fábula Última RPG","authors":["Emanuele Galletto"],"publisher":"Jambô Editora","externalUrl":"https://jamboeditora.com.br/selos-literarios/fabula-ultima/","toc":[["Pilares Techno Fantasy",8],["Locais Techno Fantasy",16],["Conflitos",60],["Batalhas em Escala Veicular",65],["Veículo de Grupo",66],["Magia e Rituais",70],["A Rede de Almas",74],["Tecnologia",76],["Cibernéticos",77],["Viagem Espacial",78],["Itens raros",80],["Artefatos",88],["Heróis Techno Fantasy",96],["Novas Opções",108],["Armas Personalizadas",112],["Novas Peculiaridades",120],["Tecnosferas",130],["Novos Personagens Clássicos",146],["Esper",150],["Mutante",154],["Piloto",158],["Novos Poderes Heroicos",170],["Vilões Techno Fantasy",180]],"tocReferenceOnly":true,"tocSource":"Seções selecionadas do sumário do PDF fornecido; numeração impressa."},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-codex","title":"Codex Extra","type":"Suplemento","topic":"Atlas e suplementos","description":"Material complementar de Fabula Ultima, conforme o PDF da coleção.","collection":"Fábula Última RPG","authors":["Emanuele Galletto"],"publisher":"Jambô Editora","externalUrl":"https://jamboeditora.com.br/selos-literarios/fabula-ultima/","toc":[["Prefácio",4],["Introdução",5],["Novos Arcanos",8],["Novos Poderes Heroicos",15],["Novas Peculiaridades",26],["Novos Personagens Clássicos",36],["Astrólogo",40],["Bandoleiro",42],["Carteador",44],["Cavaleiro Mágico",48],["Forjador de Almas",52],["Lâmina Carmesim",56],["Malandro",58],["Necromante",60]],"tocReferenceOnly":true,"tocSource":"Seções selecionadas do sumário do PDF fornecido; numeração impressa."},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-ficha-pjlite","title":"Ficha editável — PJ Lite","type":"Ficha","topic":"Fichas","description":"Material de registro e apoio à mesa: Ficha editável — PJ Lite.","collection":"Fábula Última RPG","official":false,"sheetNote":"Cópia pessoal vinculada · acesso administrativo"},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-ficha-personagem","title":"Ficha de personagem V2","type":"Ficha","topic":"Fichas","description":"Material de registro e apoio à mesa: Ficha de personagem V2.","collection":"Fábula Última RPG","publisher":"Jambô Editora","sheetNote":"Cópia pessoal vinculada · acesso administrativo"},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-ficha-start","title":"Aperte Start — Fichas","type":"Ficha","topic":"Fichas","description":"Material de registro e apoio à mesa: Aperte Start — Fichas.","collection":"Fábula Última RPG","publisher":"Jambô Editora","sheetNote":"Cópia pessoal vinculada · acesso administrativo"},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-ficha-mundo","title":"Fichas de Mundo","type":"Ficha","topic":"Fichas","description":"Material de registro e apoio à mesa: Fichas de Mundo.","collection":"Fábula Última RPG","publisher":"Jambô Editora","sheetNote":"Cópia pessoal vinculada · acesso administrativo"},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-ficha-grupo","title":"Ficha de Grupo","type":"Ficha","topic":"Fichas","description":"Material de registro e apoio à mesa: Ficha de Grupo.","collection":"Fábula Última RPG","publisher":"Jambô Editora","sheetNote":"Cópia pessoal vinculada · acesso administrativo"},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-ficha-interplanetaria","title":"Fichas Interplanetárias","type":"Ficha","topic":"Fichas","description":"Material de registro e apoio à mesa: Fichas Interplanetárias.","collection":"Fábula Última RPG","publisher":"Jambô Editora","sheetNote":"Cópia pessoal vinculada · acesso administrativo"},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-ficha-mnemosfera","title":"Fichas de Mnemosfera","type":"Ficha","topic":"Fichas","description":"Material de registro e apoio à mesa: Fichas de Mnemosfera.","collection":"Fábula Última RPG","publisher":"Jambô Editora","sheetNote":"Cópia pessoal vinculada · acesso administrativo"},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-ficha-hoplosferas","title":"Fichas de Hoplosferas","type":"Ficha","topic":"Fichas","description":"Material de registro e apoio à mesa: Fichas de Hoplosferas.","collection":"Fábula Última RPG","publisher":"Jambô Editora","sheetNote":"Cópia pessoal vinculada · acesso administrativo"},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-ficha-abismo","title":"Fichas de Abismo","type":"Ficha","topic":"Fichas","description":"Material de registro e apoio à mesa: Fichas de Abismo.","collection":"Fábula Última RPG","publisher":"Jambô Editora","sheetNote":"Cópia pessoal vinculada · acesso administrativo"},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"fu-ficha-receitas","title":"Ficha de Receitas","type":"Ficha","topic":"Fichas","description":"Material de registro e apoio à mesa: Ficha de Receitas.","collection":"Fábula Última RPG","publisher":"Jambô Editora","sheetNote":"Cópia pessoal vinculada · acesso administrativo"},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":false,"id":"cyberpunk-red-basic","collection":"Cyberpunk RED","title":"Cyberpunk RED — Livro Básico (tradução de fãs)","type":"Livro de regras","topic":"Livro básico","official":false,"publisher":"R. Talsorian Games (obra original)","authors":["Mike Pondsmith","James Hutt","Cody Pondsmith","Jay Parker","J Gray","David Ackerman","Jaye Kovach"],"description":"RPG do futuro sombrio, com personagens à margem da sociedade, tecnologia, implantes, conflitos urbanos e aventuras em Night City. Esta versão em português é uma tradução de fãs, não uma edição oficial.","externalUrl":"https://rtalsoriangames.com/cyberpunk/","coverUrl":"https://i0.wp.com/rtalsoriangames.com/wp-content/uploads/2020/10/RTG-CPR-Core-Cover.jpg?resize=462%2C600&ssl=1","toc":[["Nunca desaparecer",5],["Vista da Borda",17],["Soul and the New Machine",27],["Funções",29],["Os três métodos de fazer um personagem",40],["Contos da rua",43],["Preparado para o futuro",71],["Habilidades",81],["Armas e armaduras",91],["Colocando o Cyber no Punk",107],["Cyberware",110],["A Queda das Torres",121],["Fazendo isso",125],["Resolvendo Ações com Habilidades",128],["Habilidades da função",142],["Friday Night Firefight",167],["Netrunning",195],["Equipe de Trauma",219],["Bem-vindo ao Dark Future",233],["O Tempo do Vermelho",257],["Bem-vindo a Night City",283],["Vida cotidiana",315],["The New Street Economy",333],["Executando Cyberpunk",387],["Melhorando",408],["Mooks e Grunts",412],["Encontros no Vermelho",417]],"tocReferenceOnly":true,"tocSource":"Seções selecionadas do sumário do PDF fornecido; numeração impressa."},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":true,"id":"op-abismo","title":"O Abismo sem Fim","description":"Missão de investigação e horror inspirada em O Segredo na Floresta. NEX adaptável de 10% a 20%, patente Operador.","collection":"Ordem Paranormal RPG","type":"Aventura","topic":"Missões e aventuras","official":false,"keyScope":"op-all"},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":true,"id":"op-contencao","title":"Contenção","description":"Missão de Ordem Paranormal RPG. Sinopse detalhada pendente de conferência do PDF digitalizado.","collection":"Ordem Paranormal RPG","type":"Aventura","topic":"Missões e aventuras","official":false,"keyScope":"op-all"},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":true,"id":"op-cabana","title":"Cabana na Floresta","description":"Material de aventura de Ordem Paranormal RPG. Sinopse detalhada pendente de conferência do PDF digitalizado.","collection":"Ordem Paranormal RPG","type":"Aventura","topic":"Missões e aventuras","official":false,"keyScope":"op-all"},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":true,"id":"op-jamais-pisque","title":"Jamais Pisque — V2","description":"Investigação na Mansão Wester, com desaparecimentos e uma mecânica especial de campo de visão. NEX 15%, duração estimada de 4 a 5 horas.","collection":"Ordem Paranormal RPG","type":"Aventura","topic":"Missões e aventuras","official":false,"keyScope":"op-all"},{"category":"RPG","language":"Português","accessKind":"personal","privateRpgCopy":true,"keyRequired":true,"id":"op-eu-sempre-volto","title":"Eu Sempre Volto","description":"Aventura de horror inspirada em Five Nights at Freddy’s, com criadores de conteúdo investigando uma pizzaria abandonada. Sobreviventes de NEX 0%, estágio 2; duração estimada de 3 a 4 horas.","collection":"Ordem Paranormal RPG","type":"Aventura","topic":"Missões e aventuras","official":false,"keyScope":"op-all"}]);

const mangaDec=(()=>{try{const v=JSON.parse(process.env.MBLITE_ADMIN_MANGA_DEC2026||'{}');return Object.fromEntries(Object.entries(v).filter(([id,x])=>/^(?:black-clover|bleach|dragon-ball|hunter-x-hunter)-(?:v\d{2}|c\d{3}|(?:novel|fan|special)-[a-z0-9-]+)$/.test(id)&&x&&typeof x.driveId==='string'&&/^[A-Za-z0-9_-]{10,200}$/.test(x.driveId)&&(typeof x.title==='string'||((x.kind==='volume'||x.kind==='chapter')&&Number.isInteger(x.number)))&&['volume','chapter','novel','fan','special'].includes(x.kind)))}catch{return {}}})();
const mangaDecLinks=Object.fromEntries(Object.entries(mangaDec).map(([id,x])=>[id,x.driveId]));
const mangaDecSeries=[
 ['black-clover','Black Clover','Yūki Tabata',['Fantasia','Ação','Aventura'],'Em um mundo onde a magia define o prestígio das pessoas, Asta nasce sem poder mágico e sonha em se tornar o Rei Mago. Ao lado de Yuno e dos Cavaleiros Mágicos, enfrenta desafios, rivalidades e segredos do reino.'],
 ['bleach','Bleach','Tite Kubo',['Ação','Sobrenatural','Aventura'],'Ichigo Kurosaki passa a atuar como substituto de um shinigami, protegendo os vivos de espíritos perigosos. A história explora a Sociedade das Almas, batalhas sobrenaturais e conflitos entre mundos. A coleção principal utiliza a edição Remix.'],
 ['dragon-ball','Dragon Ball','Akira Toriyama',['Ação','Aventura','Artes marciais'],'Goku e seus amigos viajam em busca das Esferas do Dragão. A aventura cresce de encontros e torneios de artes marciais a conflitos envolvendo guerreiros de outros mundos.'],
 ['hunter-x-hunter','Hunter × Hunter','Yoshihiro Togashi',['Aventura','Fantasia','Ação'],'Gon Freecss parte em busca do pai e decide tornar-se um Hunter. Ao lado de novos amigos, encara provas, sociedades secretas e adversários que dominam o Nen, em uma jornada cheia de estratégia e descobertas.']
];
for(const [slug,title,author,genres,description] of mangaDecSeries){
 const entries=Object.entries(mangaDec).filter(([id])=>id.startsWith(slug+'-'));
 const volumes=entries.filter(([,x])=>x.kind==='volume'&&Number.isInteger(x.number)).sort((a,b)=>a[1].number-b[1].number);
 if(!volumes.length)continue;
 collections[title]={work:title,originalTitle:title,workAuthor:author,publisher:'Shueisha',genres,description,sourceNote:'Sinopse geral da obra; volumes identificados pelos arquivos pessoais fornecidos.'};
 const base={collection:title,category:'Mangá',type:'Mangá',readingFormat:'volumes',authors:[author],language:'Idioma da cópia pessoal',publisher:'Shueisha',newManga:true};
 openResources.push({...base,id:slug+'-main',title,topic:slug==='bleach'?'Volumes — Remix':'Volumes',jojoPart:true,volumeCount:volumes.length,description,accessKind:'collection',keyRequired:false});
 for(const [id,x] of volumes)openResources.push({...base,id,title:title+' — Volume '+String(x.number).padStart(2,'0')+(slug==='bleach'?' (Remix)':''),topic:slug==='bleach'?'Volumes — Remix':'Volumes',volume:x.number,jojoVolume:true,parentPart:slug+'-main',description:'Volume '+x.number+(slug==='bleach'?' · Edição Remix':'')+'. '+description,accessKind:'personal',personalImportOnly:true,keyRequired:false});
 const extras=entries.filter(([,x])=>x.kind!=='volume').sort((a,b)=>(a[1].number||0)-(b[1].number||0)||String(a[1].title||'').localeCompare(String(b[1].title||''),'pt-BR'));
 for(const [id,x] of extras){const topics={novel:'Novels',fan:'Materiais de fãs',special:'Arco do Inferno',chapter:'Capítulos avulsos'};let name=x.kind==='chapter'?title+' — Capítulo '+x.number:x.title.replace(/^NOVEL PTBR\s*-\s*/i,'').trim();openResources.push({...base,id,title:name,type:x.kind==='novel'?'Novel':x.kind==='fan'?'Doujinshi':x.kind==='chapter'?'Capítulo':'Especial',topic:topics[x.kind],description:x.kind==='fan'?'Final alternativo criado por fãs, separado da história principal.':x.kind==='chapter'?'Capítulo avulso '+x.number+' da cópia fornecida.':x.kind==='novel'?'Material complementar em prosa vinculado a Bleach.':'Material complementar do arco do Inferno; versão identificada pelo arquivo fornecido.',...(x.kind==='fan'?{official:false}:{}),accessKind:'personal',personalImportOnly:true,keyRequired:false});}
}

const otherCatalog=require('../lib/other-catalog');
Object.assign(collections,otherCatalog.collections);openResources.push(...otherCatalog.books);const otherLinks=otherCatalog.links;

function enrich(b){const c=collections[b.collection]||{};const shared={work:c.work,originalTitle:c.originalTitle,workAuthor:c.workAuthor,genres:c.genres||[],system:c.system,mechanics:c.mechanics};return {...shared,...(details[b.id]?{publisher:c.publisher,editionPublisher:c.editionPublisher,...details[b.id],...readingDetails[b.id]}:{}),...b,...(editorialSynopses[b.id]?{description:editorialSynopses[b.id],descriptionSource:'Sinopse editorial do MyBookLite, baseada nas informações da obra.'}:{}),...(rpgReferenceToc[b.id]?{toc:rpgReferenceToc[b.id],tocSource:b.id==='3det-victory-grid'?'Índice de referência elaborado a partir das páginas do suplemento.':'Seleção de seções do PDF consultado; páginas conforme a edição de referência.',tocReferenceOnly:b.id!=='op-basic',...(b.id==='op-basic'?{printedOffset:10}:{})}:{})}}

module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','private, no-store');res.setHeader('X-Robots-Tag','noindex, nofollow');res.setHeader('X-Content-Type-Options','nosniff');
 const action=req.query?.action;
 const releasedRead=action==='released-pdf-meta'||action==='released-pdf-range';
 if(req.method!=='GET'&&!(req.method==='HEAD'&&['share','share-jojo-cover'].includes(action)))return res.status(405).json({error:'Método inválido.'});
 if(releasedRead||action==='private-test'||action==='admin-book-links'||action==='admin-pdf-meta'||action==='admin-pdf-range'||action==='admin-jojo-cover'){
  res.setHeader('Vary','Authorization');
  const auth=req.headers.authorization,base=process.env.MBLITE_SUPABASE_URL,key=process.env.MBLITE_SUPABASE_PUBLISHABLE_KEY;
  if(typeof auth!=='string'||!/^Bearer [A-Za-z0-9_.-]+$/.test(auth)||auth.length>8192||!base||!key)return res.status(403).json({error:'Acesso administrativo necessário.'});
  try{
   const r=await fetch(base.replace(/\/$/,'')+'/rest/v1/rpc/mblite_key_action',{method:'POST',headers:{apikey:key,Authorization:auth,'Content-Type':'application/json'},body:JSON.stringify({p_action:'state',p_data:{}}),signal:AbortSignal.timeout(5000),cache:'no-store'});
   if(!r.ok)return res.status(403).json({error:'Acesso administrativo necessário.'});
   const state=await r.json();if(state?.ok!==true||(!releasedRead&&state?.admin!==true))return res.status(403).json({error:'Acesso não autorizado.'});
   if(releasedRead){const id=req.query.id;if(typeof id!=='string'||!/^[a-z0-9][a-z0-9-]{0,180}$/.test(id))return res.status(404).json({error:'Material inválido.'});const b=[...JSON.parse(process.env.MBLITE_LINK_CATALOG||'[]'),...JSON.parse(process.env.MBLITE_SDS_CATALOG||'[]'),...JSON.parse(process.env.MBLITE_OP_CATALOG||'[]'),...openResources].find(x=>x.id===id);if(!b||b.keyRequired===true||id.startsWith('op-')||b.readingRestricted||b.jojoPart||b.type==='Ficha'||!(b.personalImportOnly||b.privateRpgCopy||b.accessKind==='personal'))return res.status(403).json({error:'Material não liberado para leitura automática.'});const rr=await fetch(base.replace(/\/$/,'')+'/rest/v1/mblite_reader_releases?'+new URLSearchParams({select:'book_id',book_id:'eq.'+id,limit:'1'}),{headers:{apikey:key,Authorization:auth},signal:AbortSignal.timeout(5000),cache:'no-store'});if(!rr.ok)return res.status(403).json({error:'Liberação indisponível.'});const rows=await rr.json();if(!Array.isArray(rows)||rows[0]?.book_id!==id)return res.status(403).json({error:'Material não liberado para esta conta.'})}
   if(releasedRead||action==='admin-jojo-cover'||action==='admin-pdf-meta'||action==='admin-pdf-range'){
    const map=({...JSON.parse(process.env.MBLITE_ADMIN_BOOK_MAP||'{}'),...JSON.parse(process.env.MBLITE_ADMIN_BOOK_EXTRA||'{}'),...JSON.parse(process.env.MBLITE_ADMIN_JOJO_MAP_A||'{}'),...JSON.parse(process.env.MBLITE_ADMIN_JOJO_MAP_B||'{}'),...JSON.parse(process.env.MBLITE_ADMIN_BERSERK_MAP||'{}'),...JSON.parse(process.env.MBLITE_ADMIN_RPG_NOV2026||'{}'),...mangaDecLinks,...otherLinks}),id=req.query.id;
    const driveId=typeof id==='string'&&Object.hasOwn(map,id)?map[id]:null;
    if(typeof driveId!=='string'||!/^[A-Za-z0-9_-]{10,200}$/.test(driveId))return res.status(404).json({error:'PDF pessoal não cadastrado.'});
    if(action==='admin-jojo-cover'){
      if(!Object.hasOwn(otherLinks,id)&&!/^(?:jojo-(?:p\d-v\d{2}|novel-[a-z-]+)|berserk-v\d{2}|(?:fu|cyberpunk|op|black-clover|bleach|dragon-ball|hunter-x-hunter)-[a-z0-9-]+)$/.test(id))return res.status(404).end();
      const response=await fetch('https://drive.google.com/thumbnail?id='+encodeURIComponent(driveId)+'&sz=w600',{signal:AbortSignal.timeout(9000),redirect:'follow'});
      if(!response.ok||!/^image\/(?:jpeg|png|webp)(?:;|$)/i.test(response.headers.get('content-type')||'')){await response.body?.cancel().catch(()=>{});return res.status(404).json({error:'Miniatura indisponível.'})}
      const reader=response.body.getReader(),chunks=[];let length=0;
      try{while(true){const {done,value}=await reader.read();if(done)break;length+=value.byteLength;if(length>1500000){await reader.cancel();return res.status(413).end()}chunks.push(Buffer.from(value))}}finally{reader.releaseLock()}
      const img=await require('sharp')(Buffer.concat(chunks),{limitInputPixels:20000000}).resize({width:400,height:600,fit:'inside',withoutEnlargement:true}).webp({quality:84}).toBuffer();
      res.setHeader('Content-Type','image/webp');return res.status(200).send(img);
    }
    const meta=action==='admin-pdf-meta'||action==='released-pdf-meta',start=meta?0:Number(req.query.start),end=meta?65535:Number(req.query.end);
    if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||end<start||end>=512*1024*1024||end-start+1>2097152)return res.status(416).json({error:'Intervalo inválido.'});
    const u='https://drive.usercontent.google.com/download?id='+encodeURIComponent(driveId)+'&export=download&confirm=t';
    const upstream=await fetch(u,{headers:{Range:'bytes='+start+'-'+end,'Accept-Encoding':'identity'},signal:AbortSignal.timeout(20000),redirect:'follow'});
    const type=(upstream.headers.get('content-type')||'').toLowerCase();
    if(!upstream.ok||(!type.includes('pdf')&&!type.includes('octet-stream'))){await upstream.body?.cancel().catch(()=>{});return res.status(502).json({error:'Drive não disponibilizou o PDF diretamente. Importe sua cópia neste aparelho.'})}
    let total,actualEnd,data;
    if(upstream.status===206){
      const m=/^bytes (\d+)-(\d+)\/(\d+)$/.exec(upstream.headers.get('content-range')||'');
      if(!m||Number(m[1])!==start){await upstream.body?.cancel().catch(()=>{});throw Error('range')}
      total=Number(m[3]);actualEnd=Number(m[2]);
      if(!Number.isSafeInteger(total)||total<5||total>512*1024*1024||actualEnd!==Math.min(end,total-1)||actualEnd<start){await upstream.body?.cancel().catch(()=>{});throw Error('range')}
      data=Buffer.from(await upstream.arrayBuffer());
      if(data.length!==actualEnd-start+1)throw Error('bytes');
    }else if(upstream.status===200){
      total=Number(upstream.headers.get('content-length'));
      if(!Number.isSafeInteger(total)||total<5||total>3*1024*1024||start>=total){await upstream.body?.cancel().catch(()=>{});return res.status(502).json({error:'Drive não aceitou leitura por partes. Importe sua cópia.'})}
      const all=Buffer.from(await upstream.arrayBuffer());
      if(all.length!==total||all.subarray(0,5).toString()!=='%PDF-')throw Error('pdf');
      data=all.subarray(start,Math.min(end+1,total));
    }else throw Error('status');
    if(start===0&&data.subarray(0,5).toString()!=='%PDF-')throw Error('pdf');
    if(meta)return res.status(200).json({size:total});
    res.setHeader('Content-Type','application/octet-stream');
    return res.status(200).send(data);
   }
   if(action==='admin-book-links'){
    const map=({...JSON.parse(process.env.MBLITE_ADMIN_BOOK_MAP||'{}'),...JSON.parse(process.env.MBLITE_ADMIN_BOOK_EXTRA||'{}'),...JSON.parse(process.env.MBLITE_ADMIN_JOJO_MAP_A||'{}'),...JSON.parse(process.env.MBLITE_ADMIN_JOJO_MAP_B||'{}'),...JSON.parse(process.env.MBLITE_ADMIN_BERSERK_MAP||'{}'),...JSON.parse(process.env.MBLITE_ADMIN_RPG_NOV2026||'{}'),...mangaDecLinks,...otherLinks});
    const links=Object.create(null);
    for(const [id,driveId] of Object.entries(map)){
     if((!Object.hasOwn(otherLinks,id)&&!/^(?:t20|3det|pf2e|dnd|op|jojo|berserk|fu|cyberpunk|black-clover|bleach|dragon-ball|hunter-x-hunter)-[a-z0-9-]+$/.test(id))||typeof driveId!=='string'||!/^[A-Za-z0-9_-]{10,200}$/.test(driveId))continue;
     links[id]={view:'https://drive.google.com/file/d/'+encodeURIComponent(driveId)+'/view',download:'https://drive.google.com/uc?export=download&id='+encodeURIComponent(driveId)};
    }
    return res.status(200).json({links});
   }
   const files=JSON.parse(process.env.MBLITE_PRIVATE_TEST_CATALOG||'[]');
   if(!Array.isArray(files))throw Error('catalog');
   return res.status(200).json({files:files.filter(x=>typeof x.title==='string'&&typeof x.system==='string'&&/^[A-Za-z0-9_-]{10,200}$/.test(x.driveId)).map(x=>({title:x.title,system:x.system,section:x.section||'',url:'https://drive.google.com/file/d/'+encodeURIComponent(x.driveId)+'/view'}))});
  }catch{return res.status(503).json({error:'Catálogo privado temporariamente indisponível.'})}
 }

 if(action==='config')return res.status(200).json({supabaseUrl:process.env.MBLITE_SUPABASE_URL||null,publishableKey:process.env.MBLITE_SUPABASE_PUBLISHABLE_KEY||null});
 if(action==='auth-check'){
  const base=process.env.MBLITE_SUPABASE_URL,key=process.env.MBLITE_SUPABASE_PUBLISHABLE_KEY;
  if(!base||!key)return res.status(503).json({configured:false});
  try{
   const settings=await fetch(base.replace(/\/$/,'')+'/auth/v1/settings',{headers:{apikey:key},signal:AbortSignal.timeout(6000)});
   if(!settings.ok)return res.status(502).json({configured:true,settingsStatus:settings.status});
   const j=await settings.json();
   return res.status(200).json({configured:true,googleEnabled:j.external?.google===true,emailEnabled:j.external?.email===true});
  }catch{return res.status(502).json({configured:true,error:'Não foi possível consultar os provedores.'})}
 }
 let catalog;try{catalog=[...JSON.parse(process.env.MBLITE_LINK_CATALOG||'[]'),...JSON.parse(process.env.MBLITE_SDS_CATALOG||'[]'),...JSON.parse(process.env.MBLITE_OP_CATALOG||'[]'),...openResources]}catch{return res.status(503).json({error:'Catálogo indisponível.'})}
 let privateImagePacks={};try{privateImagePacks=JSON.parse(process.env.MBLITE_PRIVATE_IMAGE_PACKS||'{}')}catch{};try{privateImagePacks={...privateImagePacks,...JSON.parse(process.env.MBLITE_PRIVATE_PNG_PACKS||'{}'),...JSON.parse(process.env.MBLITE_PRIVATE_MANGA_WEBP_PACKS||'{}')}}catch{};try{privateImagePacks={...privateImagePacks,...JSON.parse(process.env.MBLITE_PRIVATE_MANGA_WEBP_DEC2026_PACKS||'{}')}}catch{}
 const shareOrigin='https://mblite.vercel.app';
 const shareCategories={
  rpg:{title:'RPG',description:'Alguns livros de RPG de vários gêneros: fantasia, horror, investigação, faroeste e aventura. Explore sistemas, suplementos e aventuras.',lines:['Fantasia, horror, investigação','e aventuras para sua mesa.'],ids:['t20-jda','dnd-player-2024','3det-victory'],accent:'#74d6a3'},
  manga:{title:'Mangás',description:'Descubra mangás de vários gêneros, organizados por volumes ou capítulos. Explore Berserk, JoJo e I Love Amy.',lines:['Histórias em volumes','e capítulos.'],ids:['jojo-part-7','berserk-main','amy-manhwa'],accent:'#e2a9eb'},
  hq:{title:'HQs',description:'Explore histórias em quadrinhos e graphic novels de diferentes gêneros, com mistério, aventura, horror e outros universos.',lines:['Histórias em quadrinhos,','mistério e aventura.'],ids:['op-hq-01','op-hq-02','op-hq-04'],accent:'#efa6a6'}
 };
 const escShare=v=>String(v).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 function shareContext(){
  const id=typeof req.query.id==='string'?req.query.id:'',name=req.query.collection==='jojo'?jojoSeries:typeof req.query.nome==='string'?req.query.nome:'',category=typeof req.query.category==='string'?req.query.category:'';
  const b=catalog.find(x=>x.id===id&&x.type!=='Ficha'),c=Object.hasOwn(collections,name)&&catalog.some(x=>x.collection===name)?collections[name]:null,section=Object.hasOwn(shareCategories,category)?shareCategories[category]:null;
  const entry=b?enrich(b):null;
  const title=entry?((entry.collection&&entry.category==='RPG'&&!entry.title.startsWith(entry.collection)?entry.collection+' · ':'')+entry.title+' — MBLite'):c?name+' — MBLite':section?section.title+' — MBLite':'MBLite — My Book';
  const description=String(entry?.description||c?.description||section?.description||'Sua estante virtual de RPG, mangás, HQs e livros. Descubra obras, organize favoritos e participe da comunidade.').slice(0,230);
  const isJojo=!!c&&!entry&&name===jojoSeries;
  const url=shareOrigin+(entry?'/obra/'+encodeURIComponent(entry.id):isJojo?'/jojo':c?'/colecao?nome='+encodeURIComponent(name):section?'/'+category:'/');
  const image=isJojo?shareOrigin+'/share/jojo-v3.jpg':entry||c||section?shareOrigin+'/api/library?action=share-image&v=2&'+(entry?'id='+encodeURIComponent(entry.id):c?'nome='+encodeURIComponent(name):'category='+category):null;
  return {entry,c,section,name,category,title,description,url,image,isJojo};
 }
 if(action==='share'){
  const x=shareContext(),esc=escShare;if(x.isJojo)res.setHeader('X-Robots-Tag','noindex, follow');
  const tags='<title>'+esc(x.title)+'</title><meta name="description" content="'+esc(x.description)+'"><meta property="og:type" content="'+(x.entry?'book':'website')+'"><meta property="og:site_name" content="MyBookLite"><meta property="og:title" content="'+esc(x.title)+'"><meta property="og:description" content="'+esc(x.description)+'"><meta property="og:url" content="'+esc(x.url)+'"><meta name="twitter:card" content="'+(x.image?'summary_large_image':'summary')+'"><meta name="twitter:title" content="'+esc(x.title)+'"><meta name="twitter:description" content="'+esc(x.description)+'">'+(x.image?'<meta property="og:image" content="'+esc(x.image)+'"><meta property="og:image:secure_url" content="'+esc(x.image)+'"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="'+(x.isJojo?600:1200)+'"><meta property="og:image:height" content="'+(x.isJojo?600:630)+'"><meta property="og:image:alt" content="'+esc(x.title)+'"><meta name="twitter:image" content="'+esc(x.image)+'">':'');
  try{let html=require('fs').readFileSync(require('path').join(process.cwd(),'index.html'),'utf8');html=html.replace(/<!-- MBLITE_SHARE_START -->[\s\S]*?<!-- MBLITE_SHARE_END -->|<title>[^<]*<\/title>/,tags);res.setHeader('Content-Type','text/html; charset=utf-8');return res.status(200).send(html)}catch{return res.status(503).send('Página temporariamente indisponível.')}
 }
 if(action==='share-jojo-cover'){
  try{const sharp=require('sharp'),data=Buffer.from(require('../assets/jojo-share-cover.js'),'base64');
   const jpg=await sharp(data,{limitInputPixels:25000000}).resize(600,600,{fit:'contain',background:'#20232c'}).flatten({background:'#20232c'}).jpeg({quality:88,mozjpeg:true}).toBuffer();
   res.removeHeader('X-Robots-Tag');res.setHeader('Content-Type','image/jpeg');res.setHeader('Content-Length',String(jpg.length));res.setHeader('Cache-Control','public, max-age=86400, s-maxage=604800');return res.status(200).send(jpg)
  }catch{return res.status(503).end()}
 }
 if(action==='share-image'){
  const x=shareContext();if(!x.image)return res.status(404).end();
  const sharp=require('sharp'),esc=escShare;
  const special={'op-basic':'https://livrariascuritiba.vteximg.com.br/arquivos/ids/2180092-1000-1000/LV517751.jpg?v=638510254349100000','op-horror':'https://acdn-us.mitiendanube.com/stores/002/474/783/products/op_sobrevivendo-ao-horror_capa-site01-8d42035056ffc9bb2d17267046663912-1024-1024.webp','op-vendeta':'https://martinsfontespaulista.vteximg.com.br/arquivos/ids/1749032-1000-1000/1177136.jpg?v=638973643409100000'};
  const primary={'Tormenta20':'t20-jda','3D&T':'3det-victory','Pathfinder 2e':'pf2e-player-br','Dungeons & Dragons':'dnd-player-2024','Berserk':'berserk-main'};
  async function fetchCover(url){try{const r=await fetch(url,{signal:AbortSignal.timeout(4500),redirect:'follow',headers:{Accept:'image/jpeg,image/png,image/webp','User-Agent':'Mozilla/5.0'}});if(!r.ok||!/^image\/(?:jpeg|png|webp)(?:;|$)/i.test(r.headers.get('content-type')||'')){await r.body?.cancel().catch(()=>{});return null}if(Number(r.headers.get('content-length'))>5000000){await r.body?.cancel();return null}let chunks=[],size=0,reader=r.body.getReader();try{while(true){let {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>5000000){await reader.cancel();return null}chunks.push(Buffer.from(value))}}finally{reader.releaseLock()}let bytes=Buffer.concat(chunks);return await sharp(bytes,{limitInputPixels:25000000}).resize({width:480,height:550,fit:'inside'}).png().toBuffer()}catch{return null}}
  async function bookCover(id){const b=catalog.find(v=>v.id===id);if(!b)return null;let routes=[];if(/^jojo-part-[1-9]$/.test(id))id='jojo-p'+b.part+'-v01';if(/^jojo-p[1-9]-v\d{2}$/.test(id))routes.push(shareOrigin+'/api/library?action=jojo-reference-cover&id='+encodeURIComponent(id));else{if(Object.hasOwn(special,id))routes.push(special[id]);routes.push(shareOrigin+'/api/library?action=cover&id='+encodeURIComponent(id));if(id.startsWith('op-hq-'))routes.push(shareOrigin+'/api/pages?action=cover&id='+encodeURIComponent(id))}const matches=await Promise.all(routes.map(fetchCover));return matches.find(Boolean)||null}
  try{
   let covers=[],headline='',lines=[],accent='#83dca9',eyebrow='MYBOOKLITE · SUA ESTANTE';
   if(x.section){headline=x.section.title;lines=x.section.lines;accent=x.section.accent;covers=(await Promise.all(x.section.ids.map(bookCover))).filter(Boolean)}
   else if(x.c&&x.name===jojoSeries){headline="JoJo's Bizarre";lines=['Adventure','Nove partes · volumes e capítulos'];accent='#f0a9d6';const data=Buffer.from(require('../assets/jojo-share-cover.js'),'base64');if(require('crypto').createHash('sha256').update(data).digest('hex')!=='df12e7f7754a36411cff89ca2280c267c9874063b0caf26958b6c5f3bd485733')throw Error('cover integrity');covers=[await sharp(data).png().toBuffer()]}
   else{let b=x.entry||catalog.find(v=>v.id===primary[x.name])||catalog.find(v=>v.collection===x.name&&v.type==='Livro de regras')||catalog.find(v=>v.collection===x.name&&v.type!=='Ficha');headline=x.entry?.title||x.name;eyebrow=x.entry?.collection||'MYBOOKLITE · COLEÇÃO';let cover=b?await bookCover(b.id):null;if(cover)covers=[cover];else if(b?.collection===jojoSeries){covers=[await sharp(Buffer.from(require('../assets/jojo-share-cover.js'),'base64')).png().toBuffer()]}lines=[b?.category==='RPG'?'RPG · Biblioteca e referências':b?.category==='HQ'?'HQ · Histórias em quadrinhos':'Explore a obra no MyBookLite'];}
   function wrap(value,max){let out=[],line='';for(let w of String(value).split(/\s+/)){if(line&&line.length+w.length+1>max){out.push(line);line=w}else line+=(line?' ':'')+w}if(line)out.push(line);return out.slice(0,4)}
   const heading=wrap(headline,covers.length>1?19:24),font=heading.length>2?48:60,baseY=205,step=font+9;
   const textSvg='<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="bg"><stop stop-color="#111827"/><stop offset="1" stop-color="#283c39"/></linearGradient></defs><rect width="1200" height="630" fill="url(#bg)"/><rect x="48" y="48" width="1104" height="534" rx="26" fill="none" stroke="#ffffff" stroke-opacity=".14"/><rect x="82" y="104" width="54" height="5" rx="2" fill="'+accent+'"/><text x="82" y="86" font-family="sans-serif" font-size="25" fill="'+accent+'" font-weight="bold">'+esc(eyebrow.slice(0,45))+'</text>'+heading.map((line,i)=>'<text x="82" y="'+(baseY+i*step)+'" font-family="sans-serif" font-size="'+font+'" font-weight="bold" fill="#ffffff">'+esc(line)+'</text>').join('')+lines.map((line,i)=>'<text x="84" y="'+(baseY+heading.length*step+18+i*37)+'" font-family="sans-serif" font-size="26" fill="#d6dedf">'+esc(line)+'</text>').join('')+'<text x="84" y="543" font-family="sans-serif" font-size="22" fill="'+accent+'">mblite.vercel.app</text></svg>';
   let overlays=[];for(let i=0;i<covers.length;i++){let width=covers.length===1?365:165,height=covers.length===1?480:330;let data=await sharp(covers[i]).resize({width,height,fit:'contain',background:'#172029'}).png().toBuffer();overlays.push({input:data,left:covers.length===1?742:675+i*166,top:covers.length===1?75:155+(i%2?0:28)})}
   const jpg=await sharp(Buffer.from(textSvg)).composite(overlays).jpeg({quality:88,mozjpeg:true}).toBuffer();res.setHeader('Content-Type','image/jpeg');res.setHeader('Cache-Control','public, max-age=3600, s-maxage=86400');return res.status(200).send(jpg)
  }catch{return res.status(503).end()}
 }
 if(action==='catalog'&&req.headers?.origin==='https://pjlite.vercel.app'){res.setHeader('Access-Control-Allow-Origin','https://pjlite.vercel.app');res.setHeader('Vary','Origin');}
 if(action==='catalog')return res.status(200).json({books:catalog.map(({driveId,...b})=>enrich({...b,keyRequired:b.keyRequired===true||b.id.startsWith('op-'),...(Object.hasOwn(privateImagePacks,b.id)?{imagePack:true,imageFormat:privateImagePacks[b.id].format==='png'?'png':'webp',pages:privateImagePacks[b.id].count,printedOffset:0}:{} )})),collections:Object.fromEntries(Object.entries(collections).filter(([name])=>catalog.some(b=>b.collection===name)))});
 if(action==='jojo-reference-cover'){
 const match=/^jojo-p([1-9])-v(\d{2})$/.exec(String(req.query.id||''));
 const part=Number(match?.[1]),volume=Number(match?.[2]),starts=[0,1,6,13,29,47,64,81,105,132],counts=[0,5,7,16,18,17,16,24,27,3];
 if(!match||volume<1||volume>counts[part])return res.status(404).end();
 const number=starts[part]+volume-1,crypto=require('crypto'),names=number===1?['Volume_1.png','Volume_1.jpg']:['Volume_'+number+'.jpg','Volume_'+number+'.png'];
 const urls=[];
 for(const name of names){const hash=crypto.createHash('md5').update(name).digest('hex');urls.push('https://static.jojowiki.com/images/thumb/'+hash[0]+'/'+hash.slice(0,2)+'/'+name+'/400px-'+name,'https://static.jojowiki.com/images/'+hash[0]+'/'+hash.slice(0,2)+'/'+name,'https://jojowiki.com/Special:Redirect/file/'+name+'?width=400');}
 if(number===1)urls.unshift('https://www.famitsu.com/images/000/304/583/z_64781683ce2f8.jpg');
 for(const url of urls){try{const r=await fetch(url,{signal:AbortSignal.timeout(3500),redirect:'follow',headers:{Accept:'image/jpeg,image/png,image/webp','User-Agent':'MBLite catalogue cover/1.0'}});if(!r.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(r.headers.get('content-type')||'')){await r.body?.cancel().catch(()=>{});continue}let chunks=[],size=0,reader=r.body.getReader();try{while(true){let {done,value}=await reader.read();if(done)break;size+=value.length;if(size>8*1024*1024){await reader.cancel();throw Error('size')}chunks.push(Buffer.from(value))}}finally{reader.releaseLock()}let img=await require('sharp')(Buffer.concat(chunks),{limitInputPixels:25000000}).resize({width:400,height:600,fit:'inside',withoutEnlargement:true}).webp({quality:84}).toBuffer();res.setHeader('Content-Type','image/webp');res.setHeader('Cache-Control','public, max-age=86400, s-maxage=604800');return res.status(200).send(img)}catch{}}
 return res.status(404).end();
 }
 if(action==='cover'){
 const b=catalog.find(x=>x.id===req.query.id);
 const mangaCoverSlug=typeof req.query.id==='string'?/^(black-clover|bleach|dragon-ball|hunter-x-hunter)-(?:main|v0[1-4])$/.test(req.query.id)?req.query.id.replace(/-(main|v01)$/,''):null:null;
 if(mangaCoverSlug&&b){try{const data=Buffer.from(require('../assets/manga-collection-covers.js')[mangaCoverSlug],'base64');if(data.length<1000||data.length>200000||data.toString('ascii',8,12)!=='WEBP')throw Error('cover');res.setHeader('Content-Type','image/webp');res.setHeader('Content-Length',String(data.length));res.setHeader('Cache-Control','public, max-age=86400, s-maxage=604800');return res.status(200).send(data)}catch{return res.status(503).end()}}

 const packedCover=b&&Object.hasOwn(privateImagePacks,b.id)?privateImagePacks[b.id].cover:null;
 if(typeof packedCover==='string'&&/^[A-Za-z0-9_-]{10,200}$/.test(packedCover)){try{const r=await fetch('https://drive.usercontent.google.com/download?id='+encodeURIComponent(packedCover)+'&export=download&confirm=t',{signal:AbortSignal.timeout(9000),redirect:'follow'});if(!r.ok)throw Error('cover');let len=Number(r.headers.get('content-length'));if(len>1500000){await r.body?.cancel();throw Error('size')}let data=Buffer.from(await r.arrayBuffer());if(data.length<1000||data.length>1500000)throw Error('size');let img=await require('sharp')(data,{limitInputPixels:25000000}).webp({quality:86}).toBuffer();res.setHeader('Content-Type','image/webp');res.setHeader('Cache-Control','public, max-age=3600, s-maxage=86400');return res.status(200).send(img)}catch{if(!b.coverUrl)return res.status(404).end()}}

 if(b?.coverUrl){try{const r=await fetch(b.coverUrl,{signal:AbortSignal.timeout(9000),redirect:'follow',headers:{Accept:'image/jpeg,image/png,image/webp','User-Agent':'Mozilla/5.0'}});const type=(r.headers.get('content-type')||'').split(';')[0].toLowerCase();if(!r.ok||!['image/jpeg','image/png','image/webp'].includes(type))return res.status(404).end();const len=Number(r.headers.get('content-length'));if(len>8*1024*1024){await r.body?.cancel().catch(()=>{});return res.status(404).end()}const data=Buffer.from(await r.arrayBuffer());if(data.length<1000||data.length>8*1024*1024)return res.status(404).end();const image=await require('sharp')(data,{limitInputPixels:25000000}).trim({threshold:15}).resize({width:720,withoutEnlargement:true}).webp({quality:86}).toBuffer();res.setHeader('Content-Type','image/webp');res.setHeader('Cache-Control','public, max-age=86400, s-maxage=604800');return res.status(200).send(image)}catch{return res.status(404).end()}}

 if(!b||b.readingRestricted||b.type==='Ficha'||!/^[\w-]{10,200}$/.test(b.driveId))return res.status(404).end();
 try{
 const u='https://drive.google.com/thumbnail?id='+encodeURIComponent(b.driveId)+'&sz=w640';
 const r=await fetch(u,{signal:AbortSignal.timeout(8000),redirect:'follow',headers:{Accept:'image/jpeg,image/png,image/webp'}});
 const type=(r.headers.get('content-type')||'').split(';')[0].toLowerCase();
 if(!r.ok||!['image/jpeg','image/png','image/webp'].includes(type))return res.status(404).end();
 const data=Buffer.from(await r.arrayBuffer());
 if(data.length<1000||data.length>1500000)return res.status(404).end();
 res.setHeader('Content-Type',type);res.setHeader('Cache-Control','public, max-age=3600, s-maxage=86400');return res.status(200).send(data);
 }catch{return res.status(502).end()}
 }
 if(action==='chunk'){
 if(typeof req.query.id==='string'&&req.query.id.startsWith('op-'))return res.status(403).json({error:'Use o leitor protegido para este material.'});
 const b=catalog.find(x=>x.id===req.query.id&&x.type!=='Ficha'),size=b&&readingDetails[b.id]?.size;
 const start=Number(req.query.start),end=Number(req.query.end);
 if(!size||!/^[\w-]{10,200}$/.test(b.driveId))return res.status(404).json({error:'PDF não disponível no leitor.'});
 if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||end<start||end>=size||end-start+1>2097152)return res.status(416).json({error:'Intervalo inválido.'});
 try{
 const u='https://drive.usercontent.google.com/download?id='+encodeURIComponent(b.driveId)+'&export=download&confirm=t';
 const r=await fetch(u,{headers:{Range:'bytes='+start+'-'+end},signal:AbortSignal.timeout(22000),redirect:'follow'});
 const type=(r.headers.get('content-type')||'').toLowerCase();
 if(!r.ok||(!type.includes('pdf')&&!type.includes('octet-stream')))throw Error('not pdf');
 let data;
 if(r.status===206){if(r.headers.get('content-range')!=='bytes '+start+'-'+end+'/'+size)throw Error('range');data=Buffer.from(await r.arrayBuffer())}
 else if(r.status===200){const length=Number(r.headers.get('content-length'));if(length!==size||size>16000000)throw Error('size');const all=Buffer.from(await r.arrayBuffer());if(all.length!==size||all.subarray(0,5).toString()!=='%PDF-')throw Error('invalid');data=all.subarray(start,end+1)}
 else throw Error('status');
 if(data.length!==end-start+1||(start===0&&data.subarray(0,5).toString()!=='%PDF-'))throw Error('invalid bytes');
 res.setHeader('Content-Type','application/octet-stream');return res.status(200).send(data);
 }catch{return res.status(502).json({error:'Não foi possível carregar o PDF diretamente do Drive.'})}
 }
 if(!['read','sheets','original'].includes(action))return res.status(404).json({error:'Operação inválida.'});
 if(action==='sheets'){
 const b=catalog.find(b=>b.id===req.query.id&&b.type==='Ficha');
 let folders;try{folders=JSON.parse(process.env.MBLITE_SHEET_FOLDERS||'{}')}catch{return res.status(503).json({error:'Pasta indisponível.'})}
 if(b?.collection==='O Som das Seis RPG'&&/^[\w-]{10,200}$/.test(b.driveId))return res.status(200).json({fileId:b.driveId});
 const folderId=b&&Object.prototype.hasOwnProperty.call(folders,b.collection)?folders[b.collection]:null;
 if(typeof folderId!=='string'||!/^[\w-]{10,200}$/.test(folderId))return res.status(404).json({error:'Pasta de fichas não cadastrada.'});
 return res.status(200).json({folderId});
 }
 const b=catalog.find(b=>b.id===req.query.id);
 if(b?.id?.startsWith('op-'))return res.status(403).json({error:'Use o leitor protegido para este material; link original não é compartilhado.'});
 if(b?.readingRestricted)return res.status(403).json({error:'Material aguardando versão apropriada para leitura pública.'});
 if(!b||!/^[\w-]{10,200}$/.test(b.driveId))return res.status(404).json({error:'Livro não encontrado.'});
 if(action==='original'){res.setHeader('Location','https://drive.google.com/file/d/'+encodeURIComponent(b.driveId)+'/view');return res.status(302).end()}return res.status(200).json({driveId:b.driveId});
};
// Preview catalog uses the same configured collection metadata as production.
