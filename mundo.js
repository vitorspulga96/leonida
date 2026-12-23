// Mundo: segredos, encontros, desafios, pesca, caça, golpes e como o jogo funciona. Texto próprio, fatos conferidos entre guias.
const lin4=(s,k)=>s.trim().split('\n').map(l=>{const v=l.split('|');return Object.fromEntries(k.map((n,i)=>[n,v[i]||'']))});
// nome|capítulo|onde|ponto no mapa|o que rende|passos (>)|referência|certeza (2 = mais de um guia, 1 = só um)
const EGGS=lin4(`
Portal para a Vice City de 2002|3|Começa na torre da Badger, em Key Lento|vice-city-portal-001|Camisa do Tommy Vercetti e a moto Angel|Na torre, ligue a chave e aperte o botão>Ative as subestações da LPL pelo mapa, sem viagem rápida no meio>As letras formam uma frase conhecida da série>Chega uma mensagem com o reator 2>Vá à usina Turtle Head entre 19h e 6h e entre no portal com o Jason|GTA Vice City|2
Apartamento do Dexter|1|Trinity Apartments, Washington Island|easter-egg-003|Uma faca, US$ 68 e um barco para levar|Suba pela escada lateral e depois pela espiral>No telhado está o kit do assassino>O barco fica no cais ao lado|Série Dexter|2
Chapéu do Arthur Morgan|2|Bazar de quintal ao sul de Port Gellhorn|chapéu do Arthur|Chapéu de cowboy por US$ 35|Ache a casa com balões na frente>O chapéu está no sofá branco, no fundo do quintal>No começo do capítulo só a Lucia pode usar|Red Dead Redemption 2|2
Casa da foto de San Andreas|3|Belville, casa de cerca branca com duas palmeiras|hidden-package-123|Só a história|Force a garagem>Leia as anotações do morador que acha que vive num videogame|GTA San Andreas|2
Carro verde de Paul Walker|1|Garagem de uma casa em Vespucci Island|Paul Walker|Um Eclipse bem mais rápido que o seu primeiro carro|Entre pela casa até a garagem>Use o Slim Jim ou quebre o vidro>Não estava lá? Volte outro dia>Leve antes de conhecer o Moses: ele registra de graça|Velozes e Furiosos|2
Cachorro no jet ski|1|Mar aberto em Gambit Bay|easter-egg-072|Carteira com US$ 1.200|Vá de barco e nade para longe de tudo>Espere uns cinco minutos até ouvir latidos>Suba no jet ski dele>Na ilha, jogue a bola e olhe o buraco que ele cavar||2
Hulk vermelho do Kyle|2|McKittrick Farm, em Kelly County|side-mission-041|US$ 5 mil em um dos finais. Conta para o troféu|Leia o cartaz de piloto no Starlet Motel>Faça as duas primeiras missões do Kyle>Espere a mensagem dele, que demora bastante>Escolha: ficar do lado dele ou da polícia|Hulk|2
Skunk Ape|1|Cottonmouth Lake, abaixo de Hamlet|side-mission-040|Rifle Mister Mangrove e possível bônus de US$ 10 mil|Leia os cartazes ou vá ao lago à noite>Espere a mensagem do Kirk>Inspecione as três efígies em Pelican Valley>A última é com a Lucia, à noite|Pé Grande da Flórida|2
OVNI de Kelly County|2|Estrada a noroeste do Starlet Motel|random-event-063|Troféu The Truth Is Out There e atributos permanentes|Vá sozinho, depois das 2h>Procure um carro com o pisca ligado e siga a trilha>Fale com a mulher e volte ao carro dela|Arquivo X|2
Ovo no alto da torre|1|Torre de rádio mais alta ao norte de Hamlet|hidden-package-076|Só a graça|Suba: são uns sete minutos>Pegue um ovo no ninho e jogue lá embaixo|Trocadilho com easter egg|2
Little Sam|3|Missão Boobie Time||Só a cena|Repare no porteiro careca de barba que quase não fala|Sam Houser, cofundador da Rockstar. Não confirmado|1
Bunker do Freddie Gibbs|1|Margem noroeste do Lake Leonida|random-event-110|De US$ 5 mil a 7.500, um Dubsta e furacões no mapa|Empurre o contêiner laranja com o trator e passe por baixo da cerca>Foco mostra as minas; derrube os drones>Espere a mensagem e volte pela caixa d'água>Dentro, escolha ficar ou sair||2
Metaleiros e a descida ao inferno|2|Norte de Port Gellhorn, à noite|easter-egg-005|Vida máxima permanente e uma tatuagem|Aceite o convite e entre na van>Olhe para o fogo quando o jogo pedir>Prepare-se para a luta||2
Navio fantasma|1|Farol Saint Lucia, em Little Hardin Island|easter-egg-073|Faca Amaldiçoada|À noite, olhe a luz do farol pelo binóculo>Na casa ao lado, leia o livro azul no chão>À 1h30, pegue o barco com equipamento de mergulho>Leve o detector de metais||1
Hotel Marbelle|3|Sul de Crosstown, perto da Nine1Nine|easter-egg-010|Cofre com dinheiro e relógio, uma carta e o troféu do OVNI se faltar|Entre pelos fundos e suba>O bilhete no telhado tem o código 955214>Abra o cofre do térreo para a neblina sumir|Silent Hill|2
Caçada em Hyde Island|1|Ilha sem estrada: vá de barco|easter-egg-043|Fuzil Island Poacher FF-50 e de US$ 20 mil a 30 mil|Explore sozinho até levar o dardo>Pegue armas e fique na cobertura>Derrube o caçador e chegue à casa de barcos>Não nade nem passe a cerca: o colar explode|Jogos Mortais e Manhunt|2
Caranguejo gigante|1|Posto de pesquisa a sudoeste de Pelican Valley|hidden-package-128|SMG Crabshack VF5 e dinheiro|Ligue o disjuntor do lado de fora>Senha do computador: CLEAVES>Cofre 0072, porta do cais 0212>Quando ele cair em você, siga os botões: não dá para matar||2
Cubo do Mario|2|Fábrica da Lawton Co., em Moreau|easter-egg-044|Dois bonés e US$ 400|Use o cachimbo no pano roxo>Suba nas ruínas e pule embaixo do cubo|Super Mario|1
Cogumelo de Tallaloko|2|Obra a sudeste do lago, perto de Millport|easter-egg-098|Vigor máximo permanente e uma tatuagem|Escolha antes quem vai comer: só ele ganha>Entre no contêiner laranja e use o item da bancada>No labirinto, puxe a alavanca no beco e nade pelo túnel|Control|2
No Flushers e o bunker|1|Pôsteres em banheiros; bunker nas Frampton Islands|easter-egg-064|Vigor permanente. Conta para o troféu|Escaneie o pôster e responda TRUTH>Encontre o Dr. Merle no Frank's Waffles>Termine The Final Flush>O bunker abre com 3612. Leve lanterna||2
Thrax grátis do Andrew Node|3|Etiquetas azuis perto dos bueiros de Vice Beach|Andrew Node|Um Truffade Thrax sem rastreador|Escaneie 10 das 15 etiquetas>Você recebe um endereço em Ocean Beach>O QG abre com 8554013>A pista leva a uma casa em Starfish Island||2
Casa do abacaxi|1|Cicada Avenue, perto de Bluegrass||Só a foto|É um ponto de ônibus: entre e sente|Bob Esponja|1
Sereio das Keys|1|Ilhota nas Shoeless Keys, a noroeste de Key Lento||Só a cena|Ele está gravando uma live>Derrubar o tripé deixa ele bravo||1
Árvore Old Goliath|2|Oeste de Ambrosia|easter-egg-049|O jeito mais rápido de subir o relacionamento|Leve uma faca>Deixe o parceiro a pé ao lado>Escolha entalhar as iniciais>Guarde para quando o relacionamento cair||2
Carro assombrado|2|Estradas em volta de Grayson, de 1h às 4h|easter-egg-042|Só o susto|Dirija sozinho até o motor morrer>Chame por ela>Depois disso o carro fica assombrado||2
Câmara de Tallaloko|3|Cabana na margem oeste do lago|unique-weapon-018|Faca Tallaloko e joias que valem até US$ 67 mil|Os quatro lugares do enigma dão 7, 3, 0 e 4>Digite 7304 no andar de cima||2
Bonecas robô|3|Depósito no Decor District, a nordeste da Stockyard Speedshop|easter-egg-008|Uma carta colecionável|Só à noite>Se agarrarem você, aperte o botão sem parar>A carta está na mesa perto da saída||2
Homem da fantasia de raposa|3|Miramar Drive, em Crosstown, das 21h às 4h|Furry raposa|SMG Furry DW-9 ou de US$ 12.500 a 15 mil|Chegue antes de a polícia atirar nele>Leve ele e despiste 3 estrelas>Prefira a arma: ela é única||2
Prisão particular de Capri|3|Perto do Beacon Circle, em Capri|random-event-319|Escopeta CPD Moreland 850|Deixe a polícia de Capri prender você, sem lutar>Pegue a chave pelas costas do guarda>A escopeta está no porta-malas da viatura: leve antes de sair||2
Turistas sumidos|2|Cartazes no Starlet Motel|random-event-035|Conta para o troféu Strangers & Freaks|Procure o carro rosa no ferro-velho, o chão de um trailer e um carro no pântano>Ligue para a linha de denúncia>Vá acompanhado para não ser drogado||2
Ritual de Capri|3|Galpão a oeste do Tortoise Lake|ritual de sacrif|Nada além da luta|Leve um corpo desmaiado ao pentagrama>Só fogo resolve: molotov ou galão||2
Papagaio do Three Sheets|1|Atrás da loja de bebidas, em Key Lento|liquor-store-002|Cerca de US$ 2 mil|Entre pelo vão da cerca>Fale com a arara vermelha>O dinheiro está num duto, atrás do gerador amarelo||2
Scarface no Sunlite Motel|3|Shore Drive, Ocean Beach, do meio-dia às 13h|easter-egg-039|Micro SMG Little Friend, dinheiro e drogas|Suba e veja a porta trancada>Desça para a frente e espere a cena>Volte ao quarto|Scarface|2
Palhaço do elevador|3|Prédio Haymarket, Ocean Beach|random-event-186|Talvez um ingresso de circo|Pegue o elevador sem o balão vermelho|It, a Coisa|2
Mini Arthur Morgan|3|Frontier Adventure Golf, em Waning Sands|easter-egg-213|Só a graça|Procure o chihuahua com um cowboy nas costas, perto do caixa|Red Dead Redemption 2|2
Vaca Tootsie|2|Campos de Kelly County|random-event-459|Você decide o destino dela|Siga o mugido>Faça carinho até ela falar>Solte ou leve ao caminhão||2
Homem imortal|1|Sul de Key Lento, perto da torre|easter-egg-050|Só o susto|Salve antes>Observe as pessoas pela luneta do alto da torre>Quando ele vier, pule de paraquedas||2
Cemitério de animais|2|Mata ao sul de Grayson|cemit|Conta na lista do WAiNK|Siga o som dos bichos>Escaneie os túmulos|Cemitério Maldito|2
Túnel pintado|3|Decor District, a sudeste da loja Fufu|L2265|Um para-choque amassado|É só tinta na parede: não acelere|Papa-Léguas|2
Ilha SOS|1|Ilhota no oeste de Leonida Bay|easter-egg-009|Só o vídeo no celular|Vá de barco e procure o SOS de lixo na areia||2
Charger do Toretto|2|Atrás da casa do Sid Thompson, em Grayson|DriveShaft Gauntlet|Um Gauntlet preparado, sem rastreador|Entre e saia dirigindo>Pinte de preto para ficar igual|Velozes e Furiosos|2
Assassina do condomínio|3|Condomínio ao sul de Waning Sands, depois da meia-noite|easter-egg-127|Só a investigação|Visite as quatro cenas>A casa dela é a do noroeste, com a porta lateral aberta>Pegar o livro começa a luta||2
Cavernas de Selkie Hole|2|Emerald Springs, Kelly County|waink-curiosity-015|Faca do Explorador e fragmentos de meteorito|Pegue o equipamento de mergulho na entrada>Siga a corda amarela com lanterna>Fique de olho no oxigênio||2
Navio espião encalhado|1|Permit Keys, perto de Mile Zero||Pistola silenciosa Assassin Nipper .38, grátis|Entre pela escotilha do convés||2
Bunkers do presidente Russo|3|Memorial Friends of Freedom, em Downtown|strangers-012|Foco permanente e muitas pistas|Pergunte ao Jose Bermudez o que houve>Reviste o apartamento dele em Little Cuba>Códigos: porta 010317, cofre 2975, escotilha 085355||2
Cheetah dos murais 1010|3|Cinco murais em Vice City|Mural 1010|Grotti Cheetah '95 grátis|Espere a postagem 1010 x Grotti no Snapmatic>Fotografe os cinco murais com o celular>Faça antes do capítulo 4||2
Emerus Purple Drank|2|Contêiner da Chatfield, em Waxman Island|gang-operation-027|Um Emerus sem chave nem rastreador|Pule a cerca sem arame farpado>Abra o portão pela cabine>O baú do galpão abre com 5800>Registre com o Moses, de graça na primeira vez||2
`,['name','ch','area','pin','rende','como','ref','ok']).map(x=>({...x,ch:+x.ch,como:x.como.split('>')}));
// nome|capítulo|onde|ponto|gatilho|rende
const EVENTOS=lin4(`
Tigre no Manatee Motel|1|Sul de Hamlet|gang-operation-003|Atire da porta ou deixe eles se resolverem|Rifle dos Kingfishers, cofre e drogas
Homem queimado da Sahara|3|Vice City, muda de lugar|random-event-269|Tire o motorista do fogo e ouça a proposta|US$ 10 mil na hora, ou mais se você ouvir a ligação e pressionar
Entregador por um dia|3|Vice City|entregador|Termine as três entregas dele|Cerca de US$ 400 e Foco
Caroneiro pelado|3|Perto de Ocean Beach, à noite|random-event-567|Leve para casa e escolha acobertar ou não|Um relógio de luxo se você acobertar
Urso polar solto|3|Rodovias de Vice City|random-event-160|Manifestantes param um caminhão. Abra as portas ou siga viagem|Nada certo
Tempesta para retomar|3|NE 3rd St, por volta das 13h||Ajude o cobrador e leve o carro ao Randy|US$ 16.300 mais bônus se inteiro
Passageiro misterioso|3|Vice City||Ele entra e manda dirigir, até no vermelho|Dinheiro e uma bolsa
Queda de avião|1|Ponte perto das Shoeless Keys|avião|Siga a fumaça|Drogas para vender. Saia rápido
Van atolada|1|Grassrivers|random-event-129|Cuidado: há um tigre dentro|As fontes divergem
Ladrões em fuga|2|Bancos e ruas de Vice City|fuga|Ajude ou siga atrás do dinheiro|Bolsas de dinheiro
Senhora da patinete|1|Área turística de Key Lento|random-event-170|Recupere a carteira do turista|Perfil melhor
Urso contra trilheiro|2|Matas de Lummox County|random-event-274|Espante o urso|Perfil melhor
Caçadores feridos|1|Pântano a sudoeste de Hamlet|caçador|Leve o ferido ao hospital|Hunter's Laird 350, arma única
Jimmy, o marinheiro|1|Bares de Key Lento|marinheiro|Ele perde o chapéu bêbado|Chapéu de capitão
Batida em Bayside|3|Mirimar Dr com NE 4th Ave|random-event-173|Entre depois da polícia|Bolsas de cerca de US$ 3 mil
Racha na rodovia|3|Rodovias de Vice City||Aceite o desafio|Um Annis Elegy preparado
Alan e a esposa|1|Bares de Key Lento|random-event-019|Procure a picape vermelha ao norte|US$ 300
Refém da Final Chapter|2|Pista ao norte de Kelly County||Solte o preso|Revela uma operação de gangue
`,['name','ch','area','pin','how','rende']).map(x=>({...x,ch:+x.ch}));
// 80 desafios: categoria > nome|o que fazer
const DESAFIOS=Object.entries({
Combate:`Speed Kills|Derrube 3 em 30 segundos
Melee Combat|Derrube 5 seguidos na mão, sem morrer
Explosive Combat|Acerte 3 com um explosivo só
Headshots|4 tiros na cabeça em um único Foco
Drive-Bys|5 baixas de dentro do carro em um minuto
Stealth Sniping|7 inimigos sem alerta, com luneta
Incendiary|Queime 5 em 15 segundos
Revolver Headshots|6 na cabeça com revólver, sem recarregar
Long-Range Sniping|3 em 10 segundos, a 90 metros
High Explosive|Acerte 8 com explosivos em 20 segundos, sem se ferir`,
Crime:`Mugging|Assalte 5 pedestres
Stick Ups|3 lojas no mesmo dia, sem morrer nem ser preso
Carjacking|Leve 3 carros roubados ao Pay 'n' Spray no mesmo dia
Mugging Spree|US$ 500 de pedestres em um dia
Cop Car Theft|5 minutos procurado, em viatura roubada
Cop Weapon Theft|Pegue armas no porta-malas de 5 viaturas
Stick Up Spree|2 lojas em cada um dos 5 condados, em 20 minutos
Cop Tow|Reboque uma viatura ocupada por 1,6 km
Carjacking Spree|Carros de 10 marcas no Pay 'n' Spray, em 30 minutos
Carjacking Pro|US$ 100 mil vendendo carros em um dia`,
Exploração:`WAiNK Locations|Escaneie 4 lugares
Skyscrapers|Suba nos 5 prédios mais altos de Vice-Dale
Collectible Cards|3 cartas em cada condado
Encyclopedia|100 bichos, veículos e armas somados
Underwater Discoveries|25 achados no fundo do mar
Rail Tour|1,6 km de trem em cada condado, no mesmo dia
Underwater Treasures|85 tesouros submersos
Black Hole Wrecks|Os 11 naufrágios
Road Trip|Todas as cidades de carro em um dia, só descendo para abastecer
Helipad Flyovers|41 helipontos a até 30 metros, em 10 minutos`,
Corpo:`Gym Member|Entre para uma academia
Foot Travel|8 km a pé em um dia
Pro Cyclist|24 km de bicicleta em um dia
Pro Swimmer|Quase 5 km nadando em um dia
Balanced Workout|Todos os aparelhos no mesmo dia
Strength Regime|Força 4 com os dois por 5 dias seguidos
Cardio Regime|Cardio 4 com os dois por 5 dias seguidos
Waning Sands Run|Do píer Tip a Waning Sands em 13 minutos, sem dano
Tequesta Swim|De Tequesta Retreat a Starfish Island a nado, em 15 minutos
Southwind Cycle|De Grayson a Southwind de bicicleta, em 22 minutos`,
Compras:`Vehicle Modder|5 modificações na oficina
Grocery Shopper|US$ 250 em mercado ou bebidas em um dia
Well Armed|Compre 3 pistolas e 3 armas longas
Well Groomed|US$ 1 mil em salão ou barbeiro
Stylishly Armed|Visual novo em 5 pistolas e 5 armas longas
Well Dressed|US$ 5 mil em roupas
Custom Ride|US$ 20 mil em uma visita à oficina
Heavily Armed|US$ 50 mil na Ammu-Nation
Serious Modder|US$ 125 mil em oficinas
Nest Egg|US$ 1,5 milhão na conta corrente BuckMe`,
Esporte:`Basketball Rookie|3 cestas diferentes no mesmo dia
Golf Rookie|18 buracos de minigolfe em 30 minutos, 3 abaixo do par
Basketball Streak|10 cestas seguidas em 2 minutos
Pool Streak|Vença sinuca em 3 bares em um dia
Basketball Tour|Uma cesta em cada condado
Golf Pro|Os dois campos no mesmo dia, no par
Triple Bank|Três tabelas antes da bola
Basketball Pro|As 100 cestas
8-Ball Break|Ganhe com a bola 8 na saída
Double Hole In One|Dois buracos em uma tacada, seguidos`,
Sobrevivência:`Alligator Kills|3 jacarés selvagens
Big Fish|Um peixe de 9 kg ou mais
Marksman|Medalha nos dois estandes no mesmo dia
Catch of the Day|3 peixes com cada isca em um dia
Zoologist|Estude 20 espécies
Angler|4 espécies de peixe em 6 minutos
Pro Marksman|3 ouros seguidos no nível Mestre
Hunting Spree|Javali, cascavel e pantera em 15 minutos, sem dano
Pro Angler|Todas as espécies de peixe
Legendary Hunter|Os 8 animais únicos`,
Veículos:`Vehicle Discovery|Examine 6 veículos
Wheelie|400 metros empinando
Winning Streak|Vença com um muscle, um esportivo e um supercarro
Throttled|Acima de 160 km/h por 2 minutos
Drawbridge Jump|3 saltos de 30 metros em ponte levadiça
Top Speed|Chegue a 280 km/h
Train Landing|Pouse um avião em um trem andando
Oceanarium Jump|Salte de 800 metros e caia no tanque do aquário
Rally Winner|3 vitórias seguidas em 3 pistas no mesmo dia
Train Jump|2 saltos de moto para um trem, em 20 minutos`}).flatMap(([cat,t])=>lin4(t,['name','how']).map(x=>({...x,cat,ch:1})));
const ISCAS={dp:'Água doce, pequena (grátis)',sp:'Água salgada, pequena (grátis)',dm:'Água doce, média (US$ 45)',sm:'Água salgada, média (US$ 56)',sg:'Água salgada, grande (US$ 125)',cc:'Candy Cane (grátis, sudoeste de Ambrosia)'};
const PEIXES=lin4(`
American Eel|dm|Cottonmouth Lake
Atlantic Spadefish|sm|Estreito ao sul de Key Lento
Atlantic Spanish Mackerel|sp|Cais do Jason e sul de Key Lento
Atlantic Tarpon|sg|Ponte de Draper Island, a noroeste de Port Gellhorn
Atlantic Thread Herring|sg|Mar a nordeste de Vice Beach
Black Drum|sg|Okchiloha Bay, em Lummox County
Black Grouper|sm|Leonida Bay, ao norte de Mile Zero
Bluegill|dp|Nehrling River
Bluestriped Grunt|sp|Em volta de Abismo Key
Candy Fish|cc|Lake Leonida, a nordeste de Ambrosia
Channel Catfish|dm|Buckskin Swamp
Cobia|sg|Mar a leste de Vice Beach
Common Snook|sm|Norte de Waxman e Starfish Island
Great Barracuda|sg|Estreito perto de Key Lento
Greater Amberjack|sp|Sudeste de Dalton Island
Green Moray Eel|sg|Millport Basin
Hogfish|sm|Leste de Gambit Bay
Lake Chubsucker|dp|Lake Tallaloko
Largemouth Bass|dp|Gullet Marsh, perto de Watson Bay
Leonida Gar|dm|Grassrivers, a oeste de Hamlet
Littlehead Porgy|sp|Golfo, ao sul das Crude Islands
Mahi-Mahi|sg|Sul das Riquezas Keys
Northern Red Snapper|sm|Noroeste de Leonida Bay
Permit|sg|Estreito ao sul de Vice-Dale
Red Lionfish|sm|Golfo, a oeste de Bobcat Key
Redbreast Sunfish|dp|Norte do Emerald River
Redfin Pickerel|dp|Sudoeste de Kelly County
Rock Sea Bass|sp|Oeste de Watson Bay
Salt Fish|dm|Lake Leonida
Spotted Moray Eel|sm|Mar a leste de Leonard County
Stoplight Parrotfish|sp|Gambit Bay
Striped Bass|sm|Partridge Bay
Tiger Grouper|sm|West Draper Bay
Yellowfin Tuna|sg|Golfo, a oeste de Tola Bay
Yellowtail Snapper|sp|Entre Mile Zero e Abismo Key
`,['name','is','area']).map(x=>({...x,ch:1,how:ISCAS[x.is]}));
const CALP=[['Stoplight Parrotfish','0,9 kg'],['Atlantic Spadefish','2,7 kg'],['Channel Catfish','2,8 kg'],['Permit','9,1 kg'],['Cobia','9,6 kg']];
// nome|onde|mín|máx|lista que libera|ponto
const UNICOS=lin4(`
Unique Buck|Litoral a nordeste de Grayson|6400|11250||
Unique Black Bear|Lagoas abaixo do Boone Speedway, em Hamlet|6800|12000||hunting-012
Unique Swamp Alligator|Ilhotas de Buckskin Swamp|7900|13750||hunting-070
Unique Crocodile|Ilha entre Wetman Bay e Cottonmouth Lake|14250|28250||hunting-090
Unique Wild Boar|Wild Hog Point, ao sul de Port Gellhorn|10500|18250||Javali único
Unique Panther|Belpoint Island, a oeste de Capri|8600|15000|13|
Unique Coyote|Fazendas ao norte de Belville|9500|16750|14|hunting-062
Unique White Fox|Howe Dairy, perto de Emerald Springs|10500|18250|15|hunting-063
`,['name','area','a','b','deck','pin']).map(x=>({...x,ch:2,a:+x.a,b:+x.b}));
// Golpes: tipo, capítulo, unidade > nome|área|mín|máx|ponto
const GOLPES=Object.entries({
'Cofres-fortes|4|bank':`Lombank, Downtown|Downtown|135000|205000
Lombank 1, Ocean Beach|Ocean Beach|135000|205000
Fleeca, aeroporto|VCIA|100000|150000
Fleeca, Downtown|Downtown|100000|150000
Shorefront, Ocean Beach (cofre)|Ocean Beach|95000|140000
Fleeca, Ocean Beach (cofre)|Ocean Beach|75000|135000
Lombank 2, Ocean Beach|Ocean Beach|75000|135000
Fleeca, Tequesta|Tequesta|65000|110000`,
'Bancos pequenos|3|bank':`Lombank, Bayside|Vice-Dale|15000|45000
Lombank, Ocean Beach|Vice-Dale|15000|45000
Druthers State Bank|Leonard|15000|45000
Gibson Brothers Bank|Mariana|10000|30000
Fleeca, Washington Beach|Vice-Dale|10000|30000
Fleeca, Key Lento|Mariana|5000|20000
Shorefront, Watson Bay|Mariana|5000|20000
Lombank, Peacock Bay|Vice-Dale|5000|20000
Fleeca, Peacock Bay|Vice-Dale|5000|20000
Shorefront, Rockridge|Vice-Dale|5000|20000
Shorefront, Downtown|Vice-Dale|5000|15000
Fleeca, Ocean Beach|Vice-Dale|5000|15000
Shorefront, Ocean Beach|Vice-Dale|5000|15000
Shorefront, Ambrosia|Kelly|5000|15000`,
'Payday Loan|3|payday':`Little Cuba|Vice-Dale|15000|25000
Quick Buck, Hamlet|Vice-Dale|5000|15000
Payline Loans 247|Vice-Dale|5000|15000
Southside|Vice-Dale|5000|15000
Rockridge|Vice-Dale|5000|15000
Quick Buck, La Perle|Vice-Dale|5000|15000
Cash Flow|Kelly|2000|10000`,
'Joalherias|3|smash':`Donovan Banks & Co.|Vice-Dale|14000|25000
Icegem Diamonds & Watches|Vice-Dale|14000|25000
Blanc & Giroux|Vice-Dale|14000|25000
Roval Jewelry|Vice-Dale|14000|25000
Covgari|Vice-Dale|14000|25000
Akoya Jewelers|Vice-Dale|14000|25000
Rococo Rich|Vice-Dale|14000|25000
Legendary Custom Jewelry|Vice-Dale|14000|25000
Skala|Leonard|14000|25000
Kowalski|Leonard|14000|25000
Victoria Lee Jeweler|Mariana|9000|20000
Plush|Vice-Dale|9000|20000
All That Glitters|Vice-Dale|9000|20000
Peacock|Vice-Dale|9000|20000
Marshal's|Vice-Dale|9000|20000
Brilliant Cuts|Leonard|9000|20000
Richardson Jewelry & Diamonds|Vice-Dale|4500|12000
The Siren's Chest|Mariana|1000|10000
The Jewelry Place|Vice-Dale|1000|10000
Crown Jewels|Vice-Dale|1000|10000`,
'Penhores|2|smash':`Timeless Peculiars|Mariana|4500|12000
Hamlet Pawn|Vice-Dale|4500|12000
Joyeria Empenos|Vice-Dale|4500|12000
Ernesto's Pawn|Vice-Dale|4500|12000
Dorado Pawn Shop|Vice-Dale|4500|12000
White Sands Jewelry Pawn|Vice-Dale|4500|12000
Vice City Pawn|Vice-Dale|4500|12000
Pawn Stash|Vice-Dale|4500|12000
Casa de Empeño|Vice-Dale|4500|12000
Florence & Co.|Kelly|4500|12000
Pawn City|Vice-Dale|1000|10000
Fast Cash|Vice-Dale|1000|10000
Down Town Pawn|Vice-Dale|1000|10000
Buck's Jewelry & Pawn|Kelly|1000|10000
Avery Pawn|Kelly|1000|10000`}).flatMap(([k,t])=>{const [cat,ch,mapa]=k.split('|');return lin4(t,['name','area','a','b']).map(x=>({...x,cat,ch:+ch,mapa,a:+x.a,b:+x.b}))});
const VENDE=[['Brian e Donnie',1,'Sul de Key Lento','Tudo, por muito pouco. Somem depois do capítulo 1'],['Dunk',2,'Port Gellhorn','Drogas e joias, por pouco'],['Moses',2,'Port Gellhorn','Carros sem rastreador, a partir de US$ 1 mil'],['Tyrone',3,'La Perle','Melhor preço para drogas'],['Yasmani',3,'Little Cuba','Melhor preço para joias e notas marcadas'],['Randy',3,'Balsero','Esportivos da lista dele'],["Pay 'n' Spray",3,'Qualquer unidade','Carros com rastreador comum, até uns US$ 4 mil']];
const LIMITES=[['No começo',15000],['Depois de Coffee Break',100000],['Depois de Credit Check',500000],['No capítulo 4',2000000]];
// nome|tom|como chegar|o que acontece
const FINAIS=lin4(`
Two Years Later|bom|Atire no Méndez, relacionamento Hot Together, os dois em Profissional, US$ 2 milhões na Family Savings e, na ponte, Swim for It seguido de Exit|Lucia recupera a vida com o filho e o casal se reencontra. É o melhor final
Jason foge com o Rocco|disputado|Termine o namoro no começo de Protective Custody, atire no Méndez, os dois em Profissional e, segundo dois guias, US$ 500 mil guardados|Lucia se entrega e Jason escapa
Acordo do Méndez|ruim|Não atire no Méndez e aceite o acordo quando a opção aparecer|É uma armadilha. Acaba ali, sem ponte
Última resistência|ruim|Atire no Méndez com relacionamento ruim e escolha Defend Jason|Os dois morrem no telhado
O sacrifício|ruim|Igual ao anterior, mas escolha Stay Down|Jason morre e Lucia faz um acordo com a lei
No Surrender|ruim|Na ponte, escolha No Surrender|Os dois avançam no bloqueio
Swim for It que falha|ruim|Na ponte, escolha Swim for It com perfil Psicopata ou Irrecuperável, ou deixe passar o Exit|A fuga não dá certo
`,['name','tom','como','fim']);
const PERFIS=[['Profissional','Silêncio, ameaça sem ferir, sair antes da polícia','Foco enche com ações limpas. Dá para se render'],['Endurecido','Derrubar sem matar, ou matar só no aperto','Foco enche com ações limpas'],['Violento','Matar sem precisar, atacar civis e policiais','Foco enche com tiro na cabeça'],['Psicopata','Massacres','A polícia atira à primeira vista. Dá para voltar'],['Irrecuperável','Muito tempo só na violência','Permanente. Nada mais enche o Foco e o final muda']];
const SISTEMA=[
{id:'perfil',t:'Perfil criminal',i:'siren',x:'Cada um tem o seu, e ele pesa no final.',l:PERFIS.map(p=>[p[0],p[1]+'. '+p[2]]),n:'Mire nas pernas e olhe a marca: amarela quer dizer que o alvo já caiu vivo. Pare ali. Para ver o seu perfil, segure o direcional para a direita.'},
{id:'casal',t:'Relacionamento',i:'heart',x:'Quatro níveis, de Running on Empty a Hot Together.',l:[['Sobe','Mãos dadas, abraço ao se ver, comida de presente, sair juntos, academia em dupla, responder mensagem, mandar selfie e entalhar a árvore Old Goliath'],['Cai','Falhar missão em dupla, sumir por muito tempo, atropelar o parceiro e certas escolhas'],['Capítulo 4','Depois de Making Gainz vocês só se veem no hotel. Suba antes']]},
{id:'corpo',t:'Força, fôlego e Foco',i:'dumbbell',x:'Três atributos que você treina.',l:[['Força','Musculação. Aumenta a vida'],['Fôlego','Corrida, bicicleta, natação e saco de pancada, que é o mais rápido'],['Foco','Golfe, sinuca, pesca, basquete, tiro e meditação'],['Ganho permanente de Foco','Rum da Shirley no capítulo 1, ouros no estande e a missão Project Rumba'],['Ganho permanente de vida','Metaleiros de Port Gellhorn'],['Ganho permanente de fôlego','The Final Flush, cogumelo de Tallaloko e o morango do Kyle'],['Os três','Encontro com os alienígenas']],n:'Uma hora do jogo dura 6 minutos. Um dia inteiro, 2 horas e 24 minutos.'},
{id:'policia',t:'Fugir da polícia',i:'siren',x:'Ela lembra da sua roupa, do carro e da arma.',l:[['1. Suma da vista','Beco, prédio, mata, ou abaixe dentro do carro parado'],['2. Mude','Troque de carro ou pinte, tire chapéu e máscara, guarde a arma'],['3. Separe a dupla','Os dois juntos chamam mais atenção'],['Sempre','Uma roupa extra no porta-malas']]},
{id:'cura',t:'Vida e morte',i:'cross',x:'Morrer custa o dinheiro da carteira.',l:[['Zombix','Cura na hora. Cinco no máximo, em qualquer conveniência'],['Adrenalina','Menos dano e Foco gasto mais devagar'],['Dormir','Recupera tudo e deixa escolher a hora de acordar'],['Perdeu armas?','Procure no porta-malas ou no armário da Ammu-Nation']],n:'Antes de Buck Me, esconda o dinheiro sob o assoalho do quarto do Jason.'},
{id:'trava',t:'Travou? Bugs conhecidos',i:'triangle-alert',x:'Situação em 15 de dezembro.',l:[['Raul não liga','Perto de 72% da história. Troque de personagem, durma e recarregue um save anterior'],['Jason cinza depois dos turistas sumidos','Corrigido em 30 de novembro. Atualize o jogo'],['Fully Catered, Power Play e The Cartel Heist','Travas corrigidas em 8 de dezembro'],['Duplicar bolsa de dinheiro','Não funciona mais desde 8 de dezembro'],['Dinheiro infinito em vídeo','Costuma ser o cheat de US$ 250 mil, que desliga save e troféus']],n:'São 15 espaços de save manual e nenhuma missão pode ser repetida. Salve no começo e no fim de cada capítulo.'},
{id:'conforto',t:'Deixar mais fácil',i:'sliders-horizontal',x:'Não há nível de dificuldade, mas há ajudas em Jogo.',l:[['Combate acessível','Inimigos com menos vida e menos dano em você'],['Minijogos simplificados','Academia e basquete mais curtos'],['Notificações','Ligue as de progresso, perfil e relacionamento em Interface']]}];
// Onde começa cada missão no mapa (ponto ou nome)
const MLOC2={'Hey Arnold!':'~bar-016','Clear Skies':'~city-town-015','Discharge Time':'~hospital-001','Safe Word':'~landmark-017','Hidden Charges':'~landmark-017','The Cartel Heist':'~landmark-017','Dirty Work':'~landmark-017','Photo/Shoot':'~helipad-039','Gear Up':'ammu-nation-006','Unwanted Attention':'police-station-008','Coming Home':'landmark-006',"Dealer's Choice":'Jack of Hearts','Top Billing':'Jack of Hearts','Boobie Time':'Jack of Hearts','Ride or Die':'Jack of Hearts','Meet the Heders':'safehouse-002','Dubious Provenance':'safehouse-002','Bricked Up':'safehouse-002','Mami Knows Best':'marina-009','Crosstown Traffic':'bar-040','Credit Check':'landmark-026','Company Property':'bar-012','Another Life':'safehouse-005','Lawyer Up':'safehouse-005','Party Hard':'landmark-011','Amateur Hour':'gym-001','Cash Injections':'gym-001','Too Much Baggage':'landmark-011','VCIA Takedown':'landmark-011',"Child's Play":'landmark-012','Headliners':'bar-144','Starting From Zero':'waink-landmark-024','Swamped':"Brian's Boat Works",'Down to Earth':"Brian's Boat Works",'Don Gone':'fence-006','Day Release':'food-and-drink-002','Recalibration':'safehouse-001','Tourist Trap':'safehouse-001','Home Sweet Home':'safehouse-001',"What's in the Bag?":'safehouse-003','Ambulance Chaser':'safehouse-003','Just Moved In':'safehouse-003','Breakfast Run':'safehouse-003','The End of the Road':"Brian's Boat Works",'Bird in the Hand':'safehouse-006','Taking Liberties':'safehouse-006','VC Baby':'safehouse-006','Doggie Bag':'safehouse-006','Operation Savage Glory':'safehouse-006'};
