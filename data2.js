// Segunda camada do guia: capítulos (spoilers), passo a passo, gangues, histórias paralelas, mapa.
// Correções na primeira camada
{const pal=CODES.find(x=>x.code==='1887');pal.code='1886';pal.clue='E-mail no computador. Uma das fontes traz 1887';pal.st='ok';pal.id='c-1887';
const bel=CODES.find(x=>x.code==='4242');bel.code='731997';bel.clue='Fontes divergem: outras listas trazem 4242';bel.name='Iate naufragado de Belpoint'}
CODES.push(...rows(`
4242|Big Day Motel, quarto 115|Ambrosia|cofre|Sem pista registrada|Pistola K17 MCD Stoner no quarto|ok
1818|Mount Hailes Country Club|Leonard County|cofre|Sem pista registrada|Não informado|ok
3612|Bunker da Frampton Island, porta|Lummox County|porta|Uma das fontes marca como não confirmado|Não informado|conflito
69185|Galpão da torre de incêndio, Mount Kalaga|Mount Kalaga|porta|Uma das fontes marca como não confirmado|Não informado|conflito
1010|Garagem Southside Storage|Salton|garagem|Fotografe os murais 1010|Não informado|conflito
7869|Uncle Jack's Liquor|Bayside|cofre|Sem pista registrada|Dinheiro|ok
1739|Loja 247 de Ocean Beach|Ocean Beach|cofre|Sem pista registrada|Dinheiro|ok
5853|Rococo Rich|Ocean Beach|cofre|Serviço do relógio, da Yasmani|Relógio Novak|missao
`,['code','name','area','type','clue','loot','st']));

const CODECH={2008:2,1680:3,6815:3,'0104':3,4207:3,5853:3,92665:3,2404:3,5270:3,1999:3,3718:4,2727:2};
// Coordenadas dos códigos no mapa. O terceiro valor 1 = posição aproximada.
const CODEAT={6823:[-6561,4320],'0300':[-6368,3226],6969:[-6859,3979],5710:[-6799,3947,1],2008:[-6383,3591],6769:[-3476,-4564],44017:[-3480,-4788,1],CLEAVES:[-3974,-4097],'0072':[-3953,-4097],'0212':[-4005,-4131],2121:[-1175,3737],1982:[-2024,3915],62412:[-1450,2950,1],1886:[-5389,-3118],7777:[-2486,-3402],4444:[-1265,1201],4124:[-979,1495],92665:[-978,1382],1426:[-1071,1259],1965:[-1139,380],8046:[-1437,179],1122:[-1562,596],9256:[-2310,703],789987:[-2360,600,1],'031462':[-2330,585,1],1999:[-2250,470,1],5800:[116,360],1819:[-4575,-2930],955214:[-652,663],5270:[-834,783],1680:[1775,1016,1],4207:[1690,860,1],'0420':[-2380,-5800,1],7700:[-3253,-6553],'092319':[-2480,-5950,1],'0521':[-6495,-4400],80085:[-7300,-6400,1],731997:[-7977,-501,1],3718:[-763,4373],'010317':[133,5294],2975:[148,5275],'085355':[-5333,-1800,1],2727:[-5070,7066],360782:[-5831,5269,1],7304:[-1900,7122,1],23554:[-4450,2100,1],4242:[-2808,4507],1818:[-1157,5335],69185:[-3950,6800,1],1010:[-1420,-860,1],7869:[-399,1273],1739:[1792,306],5853:[1768,660,1]};

// Passo a passo: missão | onde começa | dica | libera
const DET=Object.fromEntries(rows(`
Gone Fishing|Cal, nas Keys|O serviço simples vira perseguição. É aqui que você aprende o Foco|Casa do Jason, modo Foco e perfil criminal
Gear Up|Ammu-Nation de Key Lento|Compre a arma longa antes de qualquer coisa: há gente esperando na saída|Compra de armas
Just a Scratch|Coastal Auto Care|O primeiro conserto sai de graça|Oficina do Joey
Lab Fees|Brian, nas Keys|Use 0420 na porta escondida e 7700 no depósito|Brian como receptador
Unwanted Attention|Cal, a pedido do Brian|Pátio da polícia em Hamlet: entre sem ser visto|App de rádio da polícia
Pipework|Brian, nas Keys|Depois da pia, pegue a caixa de charutos: ela dá bônus de Foco|Serviços da Shirley
Hey Arnold!|Brian, nas Keys|Poupar Arnold protege seu perfil criminal|
Island Dreams|Kenton, Key Lento|Leve o detector de metais. Atire no tubarão para salvar Dobbs|Mergulhos do Kenton
Feng Shui|Cal, na casa do Jason|Exige os reparos da casa e uma arma longa|Videogame na TV e desafio de pesca
Coming Home|Prisão de Leonida|Faça antes todas as tarefas da casa, com colar, flores e corte de cabelo|
Buck Me|Lucia, no Fleeca de Key Lento|A poupança Family Savings é o único dinheiro que passa de capítulo|App BuckMe e depósitos em caixas
Clean Up After Donnie|Donnie, nas Keys|Você pode conversar, mas a briga acontece de todo jeito|Trailer do Donnie como receptador
Down to Earth|Brian, nas Keys|Na manhã seguinte, aceite a meditação da Lucia na varanda|Meditação e drogas perdidas do Donnie
Clear Skies|Donnie|Espere tiroteio e perseguição de moto depois do voo|
Day Release|Vice City|Antes de falar com Mattia, pegue os óculos da Lucia no convés do meio|Serviço com tempo: Clock Out
Swamped|Brian, nas Keys|Antes de começar, venda tudo ao Donnie e faça Ring the Bell|Drogas perdidas do Donnie
Don Gone|Trailer do Donnie|Abra o porta-malas ANTES de sumir com o carro: o revólver não volta mais|
Recalibration|Cal|Salve em um arquivo separado e deposite o dinheiro|
Tourist Trap|Marcador do Mattia|Depois daqui não há mundo aberto até o capítulo 2|
Home Sweet Home|Casa do Jason|Ligue para a Andy e chegue ao carro dela sem ser vista|Jaqueta da Andy
Discharge Time|Hospital de Vice City|Última missão do capítulo|
What's in the Bag?|Starlet Motel|Só história|
Ambulance Chaser|Celeiro perto do motel|Termina com perseguição curta de quadriciclo|
Just Moved In|Loja em frente ao motel|Fale com a gerente para abrir Girls' Trip|
Girls' Trip|Vizinha do motel|Logo depois, veja a dança da Vicki no Delights: é cena única|Pegar outra arma (opcional)
Moses|Moses, Port Gellhorn|Escaneie com o WAiNK antes de roubar: carro sem rastreador é dinheiro fácil|Moses como comprador, Slim Jim e Scooter Bros
Daily Driver|Moses, Port Gellhorn|Entregue o jipe sem amassar|Garagem grátis e app de imóveis
Slam Dunk|Dunk, Port Gellhorn|Leve munição: o fim é um tiroteio grande na pista de pouso|Dunk como receptador e duas dicas de assalto
Breakfast Run|Kelly County|O relógio é o inimigo. Não perca tempo esvaziando tudo|Carro do casal
Coffee Break|Starlet Motel|Compre café para a Lucia|Troca de personagem, Mud Club, Avery Pawn e Kingpin Bowling
Afternoon Delight|Delights, Port Gellhorn|O código do cofre chega por mensagem: 2008|
Checking Out|Starlet Motel|Só aparece com US$ 15 mil na conta corrente BuckMe|Fim do capítulo 2
Welcome to Vice City|Jack of Hearts, Crosstown|Só história|Apartamento em Bayside e registro no Pay 'n' Spray
Dealer's Choice|Vice City|Mercadoria pura evita a disputa|Corridas do Yago
Meet the Heders|Terraço em Vice City|Depois do jantar há perseguição a um caminhão no porto|
Dubious Provenance|Antiquário em Capri|São três partes e só a primeira é obrigatória. Entregue a estátua para ganhar o relógio|Pagamento varia com as escolhas
Mami Knows Best|Casa em Hamlet|Dar US$ 5 mil à Lorena melhora o relacionamento|
South Leonida Real Estate|Mia|Siga a gangue depois da visita e saia lutando|
Tyrone|Vice City|Só abre a próxima|Missões de laboratório do Tyrone
Here, Kitty Kitty|Tyrone|Pague US$ 20 pela dica ou reviste o apartamento|Tyrone como receptador (paga melhor)
Car Service|Oficina em Salton|Entregue o Schafter em Balsero|Randy compra carros roubados
Top Billing|Jack of Hearts|Corte a energia antes de entrar|
Boobie Time|Boobie|Perseguição de jet ski no rio|Serviços de joias da Yasmani
First Impressions|Raul, em Bayside|Fuga com salto na ponte levadiça e troca de carro. Código da garagem: 2404|
Caught Slipping|Apartamento de Bayside|Perseguição a pé e depois depósito|
Crosstown Traffic|Raul, no rio|Jason vai de moto e Lucia de metrô|
Credit Check|Equipe do Raul|Máscaras, rapidez e nenhum tiro|Bancos pequenos, Payday Loan e Dye Pack Jammer
Steal the Zorrusso for Randy|Ocean Beach|Mantenha a velocidade até a chave clonar|Key Cloner e lista do Randy
Sinfrontera National Bank|Downtown|Entre sem arma nem máscara|
Security Expert|Casa da Nicole|Entre pelos fundos|
Ride or Die|Loja Eris|Vença o desafio de basquete para não pagar pelo tênis|
Company Property|Pista perto de Hamlet|Proteja todas as caixas: elas contam para o assalto perfeito|
The Missing Link|Festa do Monty|Pegue a pistola dourada na sala de fotos e termine o interrogatório|Pistola do Monty
Safe Word|Mansão em Peacock Estates|Faça as três etapas do cofre de treino|Kalinga .50 do Gil e US$ 1.500
Cooties|Set do videoclipe|Lucia dirige o carro da câmera|Taco Bae-Luxe
Hidden Charges|Telhados de Vice City|Plante as três cargas: contam para o assalto perfeito|
Bricked Up|Prédio em Rockridge|Leve a bolsa vermelha (US$ 3.500)|
The Cartel Heist|Downtown|Salve antes. Pegue as 10 pilhas grandes|Até US$ 150 mil
Ocean Beach|Y Hotel|Sem combate|Quarto 701 e roupas da suíte
Another Life|Y Hotel|Aceite o convite no bar|Festa do Eddie
Company Cars|Concessionária|Escolha um carro para cada: Comet S2 para velocidade, Kamacho para terra|Dois carros e táxi do hotel
Lawyer Up|Valentina|Sem combate|
Party Hard|Downtown|Troque de personagem durante a luta|Pay Abe's Fee e, às vezes, Bad Driver!
Heavy Lifting|Raul|A perseguição noturna é longa: mantenha distância|
Photo/Shoot|Dre'Quan|Começa no ar e termina em briga na rodovia|Presente do Dre'Quan
Making Gainz|Raul|Os esteroides mudam a Lucia para sempre|
Watch It|Dre'Quan|Luta no telhado da garagem|Roupa Nola
Cash Injections|Nate|Várias lutas seguidas|
Amateur Hour|Cisco|Perseguição curta|US$ 1.000
Too Much Baggage|Aeroporto VCIA|Sem combate|
Dirty Work|Andrea|Fotografe do lado de fora|
Adventures in Babysitting|Boate The Vault|Use a metralhadora contra os helicópteros|
Fresh Evidence|Starfish Island|Cuidado com o tigre solto|
Child's Play|Andrés|Jason cobre enquanto Lucia pega o menino|US$ 30 mil
Power Play|Kordell|Antes, faça Bad Driver!, que some aqui|
Close Surveillance|Karim|Plante seis câmeras sem ser visto e recupere o drone|
Delivery Method|Andrea|Não seja pego: há bônus Profissional|
Team Building|Kordell|Luta na gaiola, sem armas|
Fully Catered|Raul|Atravesse o telhado sem ser visto|
Headliners|Club VYB|A luta de socos mais difícil do jogo. Escolha ficar no clube|Até US$ 50 mil
VCIA Takedown|Raul|Final longo em várias etapas. Pegue a LMG do Francisco|US$ 250 mil
Sunset|Bilhete na recepção do Y Hotel|Termine o que falta no mundo aberto antes|
Starting From Zero|Aqua Stadium|A arma que o Giorgio entrega está vazia: é um teste|
Bird in the Hand|Giorgio|Voo de volta sob ataque de caças|
Taking Liberties|Giorgio|Quase só história|
Doggie Bag|Vinny|Use munição não letal e guarde o biscoito para a hora certa|
VC Baby|Cobertura|Se ajudar, há corrida contra o tempo|
Operation Savage Glory|Vinny|Leve munição pesada|Volta ao mundo aberto
Protective Custody|Escritório do Abe|Guarde o dinheiro na Family Savings e salve antes|
The End of the Road|Continua da anterior|A escolha final decide o desfecho|Finais
`,['name','start','tip','unl']).map(x=>[x.name,x]));

const OPS=rows(`
Fishing Shacks|Kingfishers|Mariana County||Rifle Kingfishers W-22|Fishing Shacks
Sunrise RV Park|Kingfishers|Grassrivers|6769|Akulus Kingfishers e 2 cofres|Sunrise RV Park
Manatee Motel|Kingfishers|Grassrivers||Laird 350 Kingfishers|Manatee Motel
Kingpin Bowling|Kolt & Associates|Port Gellhorn|0300|Escopeta Gutterball e relógio Orca|Kingpin Bowling
June Warehouse|Kolt & Associates|Port Gellhorn||SMG Vatra e Caracara Truth & Justice|June Warehouse
La Cascara Motel|Kolt & Associates|Port Gellhorn|6969|SMG Scrapper e Dominator Firebug|La Cascara Motel
Brooks Boatworks|Kolt & Associates|Port Gellhorn|6823|Fuzil Clunker e Caracara Smuggler|Brooks Boatworks
Stash House|Kolt & Associates|Port Gellhorn||Duke 556 Kolt & Associates|Stash House
Nova Auto Junkyard|M7|Hamlet|7777|KZ-59 Marabunta Grande e Teniente Manana|Nova Auto Junkyard
Weed Grow|M7|Lummox County||Type 9 Marabunta e Buccaneer Verdant|Weed Grow
Palmer Fishing Warehouse|La Polilla Negra|Bobcat Key|1886|KZ-59 La Polilla Negra e relógio Elite|Palmer Fishing Warehouse
Watson Bay Safehouse|La Polilla Negra|Watson Bay|1819|VF-G1 La Polilla Negra, relógio e Kamacho|Watson Bay Safehouse
Farm Fix Meth Lab|Final Chapter|Belville|2121|Escopeta Throttler e Zombie Bobber|Farm Fix Meth Lab
Biker Hideout|Final Chapter|Ambrosia|1982|Revólver Ride Free e moto Avarus|Biker Hideout
Hog Stars Garage|Final Chapter|Ambrosia||Shortstraw Final Chapter|Hog Stars Garage
Irons Building Supply|Final Chapter|Ambrosia||KVGA-12 Final Chapter|Irons Building Supply
Sound4Sound Studio|San4San|Stockyard||K17 San4San|Sound4Sound Studio
La Perle Trap House|San4San|La Perle||SMG Chromium e Charred Toros (sem rastreador, vende por uns US$ 21 mil)|La Perle Trap House
Illegal Sneaker Trade|San4San|La Perle|4124|Dinheiro|Illegal Sneaker Trade
Janjak's Garage|San4San|La Perle|4444|KZ-59 San4San e Pink Gin Tulip|Janjak's Garage
Parlor Apartments|San4San|Rockridge||Escopeta Gorse San4San|Parlor Apartments
Southside Trap House|PTT Youngin$|Southside||Relógio B&G na cozinha|Southside Trap House
Kamar Devon Community Center|PTT Youngin$|Southside||K17 PTT Youngin$ e relógio Novak|Kamar Devon Community Center
Saber Shipping Yard|Guardia Brothers|Little Cuba|8046|Pistola The Guardian e Chino Cherry Bomb|Saber Shipping Yard
Casa Guardia|Guardia Brothers|Little Cuba|1965|FRA Guardia, relógio e Schafter Nightlight|Casa Guardia
Saber Shipping Facility|Guardia Brothers|Balsero|1122|VF5 Guardia e relógio B&G|Saber Shipping Facility
Exotic Animals Front|Independentes|Key Lento||O cofre do papagaio, atrás da Three Sheets Liquor|Exotic Animals Front
Mill Station Radar Base|Independentes|Mariana County||Super400 Hostile e cofre|Mill Station Radar Base
Industrial Weed Grow|Independentes|Mariana County||SMG Chronic e Sandking Cultivator|Industrial Weed Grow
Slator Towing Inc|Independentes|Salton||Phoenix Bloodbath e cofre|Slator Towing Inc
Leonida Carrier Warehouse|Independentes|Balsero|9256|Duke 556 GRX, relógio Midas e Kamacho Gunrunner|Leonida Carrier Warehouse
Cigar Import Front|Independentes|La Perle|1426|Cofre (o código é da porta dos fundos)|Cigar Import
Chatfield Storage & Logistics|Independentes|Waxman Island|5800|ES9 Quarter Mile e Emerus Purple Drank|Chatfield Storage & Logistics
Ocean Beach Lab|Independentes|Ocean Beach||Nipper Zodiac e cofre|Ocean Beach Lab
Vespucci Mansion|Independentes|Rialto Islands||Heathen Kingpin, 2 cofres e Emerus Royal Ruby|Vespucci Mansion
Gas Station Meth Front|Independentes|Kelly County||Cofre. Segurança baixa|Gas Station Meth Front
Walker Farm|Independentes|Kelly County||Cofre|Walker Farm
Backroom Weed Front|Independentes|Port Gellhorn||Cofre sem código: dá para arrombar|Barbershop Weed Front
Carter Mining Boathouse|Independentes|Lummox County||Cofre com código aleatório, em bilhete na mesa principal|Carter Mining Boathouse
`,['name','cat','area','code','how','pin']);

const SIDE=rows(`
Dr. Merle (No Flushers)|Conta para o troféu|1|Escaneie um pôster No Flushers e vá ao Frank's Waffles, em Tequesta|Vigor máximo permanente. Escolha bem o personagem: vale só para um|
Freddie|Conta para o troféu|1|Invada o complexo dele ao norte do Lake Leonida|Dinheiro e clima de furacão. Leve arma automática e use Foco nos drones|Freddie's Bunker: Freddie’s Compound
Kirk e o Skunk Ape|Conta para o troféu|1|Leia o panfleto no Skeeter's e encontre Kirk à noite em Pelican Valley|Até US$ 10 mil e Laird 350. Use sempre o mesmo personagem|Skunk Ape: Kirk's Flyer at Skeeter's
Dodos Rising|Nona história, segundo jogadores|1|Protesto em frente ao aquário de Catalan Key|Quatro serviços de proteção animal|
Kyle McKittrick|Conta para o troféu|2|Panfleto de piloto no Starlet Motel|Vigor máximo e até US$ 5 mil. Salve antes de pulverizar|Starlet Motel
Alvan (turistas sumidos)|Conta para o troféu|2|Cartaz de desaparecidos em Port Gellhorn|Relacionamento melhor. Vá sozinho à sala de troféus|
Yago|Conta para o troféu|3|Mensagem do Manuel depois de Dealer's Choice, em Salton|Até US$ 7.300 e um carro de corrida. Race Against Yago tem prazo|Hit 'n' Run meet: Salton
Papa Audacity|Conta para o troféu|3|Dublê de branco no sul de Ocean Beach|Sandking e cerca de US$ 25 mil. Venda a DacityCoin no auge do salto|
Pilot Pete|Conta para o troféu|4|Ligação depois de Pool Day, Sundown Airfield. Só Jason|Cerca de US$ 92 mil, KZ-59 e Dodo. Entregas com tempo|
Shirley|Contato|1|Casa em Key Lento. Só Jason|Foco. Some em Tourist Trap|
Kenton|Contato|1|Loja em Key Lento|3 missões e 7 mergulhos. Dá troféu|Kenton
Cal|Contato|1|Gambit Bay|Pesca, Foco e troféu|
Moses|Contato|2|Oficina em Port Gellhorn|2 missões e 6 carros|Moses
Bret Vogel|Contato|2|Cabana perto de Mount Kalaga. Só Jason|SM-69 Killtelligence e 15 listas de alvos|Killtelligence Provisions
Billy|Contato|2|Thrillbilly Mud Club|5 serviços, US$ 26,5 mil e troféu|Thrillbilly Mud Club Rentals
Andy|Contato|3|Casa em Belville. Só Lucia|5 serviços, US$ 10 mil e troféu|
Yasmani|Contato|3|Little Cuba|7 serviços. O último rende cerca de US$ 100 mil|Yasmani
Randy|Contato|3|Showroom em Balsero|6 missões e 16 carros. Troféu|Randy
Tyrone|Contato|3|Laboratórios Kitty Litter. Só Jason|2 missões, 14 laboratórios, US$ 10 mil e troféu|Tyrone
Eddie Acosta|Contato|4|Y Hotel. Só Jason|Festa no terraço. Não compre o NFT|Y Vice City
Shayna|Contato|4|Hamlet. Só Lucia|Cerca de US$ 6.500 em itens. Tem prazo|
`,['name','cat','ch','start','how','pin']);

const RANDY=rows(`
Granforma Zorrusso|21.225|Hathaway Apartments, Ocean Beach. Vem na missão de abertura|Randy: Granforma Zorrusso
Piccia Furia|20.200|Mansão na Palladia Lane, Peacock Estates (com guardas) ou Vespucci Island|Randy: Piccia Furia
Gallivanter Baller ST-D|20.200|Entrada de casa em Casanova Island|
Pegassi Vitello|17.150|Garagem no extremo sudeste de Waning Sands|Randy: Pegassi Vitello
Grotti Itali RSX|16.600|Status Auto Imports, Bayside|
Pegassi Tempesta|16.300|Entrada de casa em Vespucci Island ou chalé do Tallaloko Resort|Randy: Pegassi Tempesta
'96 Pegassi Infernus|15.600|7º andar do pátio da polícia, Crosstown. Código 5270|Randy: '96 Pegassi Infernus
Ascot Paragon|14.755|Status Auto Imports, Bayside, ou garagem em Belville|Randy: Ascot Paragon
Pegassi Toros|13.250|Showroom hexagonal do meio, Southside|
Ocelot Jugular|9.650|Garagem trancada ao norte do Peewees, Belville|Bloodless Jugular
Buckingham Windsor Drop|7.100|Status Auto Imports, Bayside, ou frente do Y Hotel|
Bravado Banshee|3.150|Southside|Randy: Bravado Banshee
Jubilee||Status Auto Imports, Bayside|
Dubsta||Status Auto Imports, Bayside|
Invetero Coquette D10||Cais oeste de Waxman Island, complexo vigiado|Randy: Invetero Coquette D10
Bravado Gauntlet Hellfire||Hamlet|Randy: Bravado Gauntlet Hellfire
`,['name','pay','how','pin']);

const SETS=rows(`
Backyard Wrestling|12|cards-bywrestling|O menor. Comece por aqui
Delights Dancers|18|cards-delights|Pequeno, em volta de Port Gellhorn
Vice City Flamingos|24|cards-flamingos|O único com prêmio próprio: filtro Bubblegum
Vice City Narcos|24|cards-narcos|Basquete
Vice City Manatees|24|cards-manatees|Futebol americano
Liberty City Swingers|24|cards-swingers|Beisebol
Liberty City Penetrators|24|cards-penetrators|Basquete
Liberty City Wrath|24|cards-wrath|Futebol americano
Los Santos Corkers|24|cards-corkers|Beisebol
Los Santos Panic|24|cards-panic|Basquete
Los Santos Pounders|24|cards-pounders|Futebol americano
America's Next Top Hooker|24|cards-hooker|Novidade
Vice City Club de Fútbol|30|cards-clubfutbol|Futebol
Jack of Hearts Dancers|36|cards-jack-of-hearts|Grande
Nine1Nine Dancers|36|cards-nine1nine|Grande
The Legends of Ratface|36|cards-ratface|Grande. Pode ficar de fora do 100%
Right Wing: America's Hero|36|cards-amhero|Grande. Pode ficar de fora do 100%
Ed Comics Universe|36|cards-eduni|Grande. Pode ficar de fora do 100%
`,['name','n','slug','how']);

const TIPS=rows(`
Foco: o botão mais útil|Controles|Aperte L3 e R3 juntos (LS e RS no Xbox). Destaca guardas, pistas e códigos de cofre
Achar o código de um cofre|Assaltos|Procure bilhete, mapa, computador ou um guarda desmaiado no próprio local. Sem teclado, segure para arrombar ou use explosivo
Roubar um esconderijo|Assaltos|Entre com silenciador, marque os guardas com Foco e só saia com todos os itens valiosos. Sem todos, não conta para os 100%
Onde vender drogas|Dinheiro|Brian e Donnie pagam pouco, Dunk paga um pouco mais, Yasmani paga bem e o Tyrone paga melhor, a partir do capítulo 3
Poupança da família|Dinheiro|Abra o BuckMe e mova até US$ 5 mil para Family Savings antes de terminar o capítulo 1. O resto se perde
O que comprar no capítulo 1|Dinheiro|Armas e roupas passam de capítulo. Carros, melhorias e dinheiro no bolso, não. Gaste em armas
Missões urgentes|História|A ampulheta indica prazo. Faça na hora: Clock Out, a corrida do Yago e a ligação da Shayna somem
Relacionamento Hot Together|História|Mãos dadas, refeições juntos, dança e honestidade nas missões sobem o nível. Ele pesa no final
Perfil criminal|História|Incapacitar em vez de matar e poupar rendidos leva a Profissional, exigido no melhor final
Carro sem rastreador|Carros|Escaneie com o WAiNK. Sem rastreador, o Moses compra. Com rastreador avançado, precisa do Key Cloner
Carro raro de esconderijo|Carros|Não conte com um segundo. Registre ou venda na hora
Armas grátis em Mile Zero|Armas|Nos naufrágios a leste da base estão a Nipper .38 com silenciador e a escopeta Smuggler. Vá de barco
SM-69 no começo|Armas|Rifle de precisão grátis no topo da torre de rádio de Key Lento, já no capítulo 1
Perder a polícia|Sobrevivência|Saia da área, troque de roupa e abandone o carro visto
Comece os 100% cedo|100%|Escaneie carros, animais e locais com o WAiNK enquanto joga. Voar sob pontes é o jeito mais rápido nas manobras
Saves|Sobrevivência|Tenha um save manual por capítulo. As duas últimas missões não podem ser refeitas
`,['name','cat','how']);

CHEATS.length=0;CHEATS.push(...rows(`
US$ 250.000|URDLULDR|Terminar a história ou, em alguns saves, US$ 250 mil em vendas|Jogador
Colete|DULUUUUUDD|100 treinos|Jogador
Foco infinito|DUUDUDUDUR|Terminar a história ou, em alguns saves, 100 tiros na cabeça|Jogador
Sem dano de queda|DUUUUUUUD|Sobreviver a 20 quedas de 12 metros|Jogador
Super pulo|DUUDUDUDUU|Saltar pontes levadiças 50 vezes|Jogador
Paraquedas|RULURULUR|50 saltos de mais de 90 metros|Jogador
Aumentar o Heat|LDRDUDU|Despistar 3 estrelas 25 vezes|Jogador
Aumentar procurado|LDRDURU|Despistar 3 estrelas 50 vezes|Jogador
Consertar veículo|RDDRDRRD|10 vitórias em corridas|Jogador
Nitro infinito|RDDRDRRL|50 saltos de manobra|Jogador
Bêbado|ULRUULRULR|US$ 2.500 em álcool|Jogador
Armas explosivas|RULURULUL|Lançar 100 granadas|Combate
Lança-mísseis Hauners H-AT|RULURULUU|Explodir 100 veículos|Combate
Munição máxima|DURDLLUUDL|25 medalhas no estande|Combate
Munição infinita|DURDLLUDDD|25 pratas no estande|Combate
Sem recarregar|DURDLLUDDU|25 ouros no estande|Combate
Munição incendiária|DURDLDURDD|Dano de fogo em 100 inimigos|Combate
Escopeta explosiva|DURDLDURDL|Dano de explosão em 100 inimigos|Combate
Força de ataque|DULLRDDUD|Terminar a história ou 100 inimigos corpo a corpo|Combate
Bolas explosivas|DULLRDDUR|Dano explosivo em 20 inimigos|Combate
Garrafas explosivas|DULLRDDUL|Lançar 100 molotovs|Combate
Força de veículo|DULLRDLUD|25 mortes com veículo|Combate
Caça P-996 Lazer|LURDLUUD|Todos os desafios|Veículo
Tanque Rhino|LURDLRLU|Desafios de sobrevivência|Veículo
Truffade Thrax|LURDLRUU|Desafios de compras|Veículo
Progen Emerus|LURDLRUR|Desafios de veículo|Veículo
Speeder 700 GT|LURDLDUU|5 desafios de combate|Veículo
'65 Vapid Dominator|LURDLRLR|Desafios de fitness|Veículo
Bravado Banshee|LURDLRUL|Desafios de combate|Veículo
Nagasaki Carbon RS|LURDLLUU|Desafios de exploração|Veículo
Maibatsu Sanchez|LURDLLRU|5 desafios criminais|Veículo
Western Zombie Bobber|LURDLLUD|Desafios criminais|Veículo
Maibatsu Boomazoom|LURDLLUL|5 desafios de compras|Veículo
Tuff BMX|LURDLLUR|5 desafios de fitness|Veículo
Sea Sparrow|LURDLUUR|5 desafios de exploração|Veículo
Avião Mallard|LURDLUUU|5 desafios de veículo|Veículo
Aerobarco|LURDLDUR|5 desafios de sobrevivência|Veículo
Flamingo inflável|LURDLDUD|Destruir 50 flamingos|Veículo
Carrinho de golfe|LURDLRUD|Desafios de esporte|Veículo
Táxi Stanier|LURDLRRL|5 desafios de esporte|Veículo
HVY Bulldozer|LURDLRRD|Descobrir o veículo|Veículo
Ambulância|LURDLRRR|Descobrir o veículo|Veículo
MTL Pumper|LURDLRRU|Descobrir o veículo|Veículo
Mudar o clima|DRUDRUR|Revelar o mapa todo (algumas fontes: terminar a história)|Clima
Avançar o tempo|DRUDRUU|10 relógios|Clima
Pausar o tempo|DRUDRUL|20 relógios|Clima
Bubblegum|DDURRULLDD|24 cartas Vice City Flamingos|Filtro
Cataclysm|DDURRULLRR|Descobrir o Vamos da Martha|Filtro
Dark Mirror|DDURRULLRL|US$ 500 mil vendendo veículos|Filtro
Dollhouse|DDURRULLDR|8 horas com o parceiro|Filtro
Faded Glory|DDURRULLLR|50 lojas com o parceiro|Filtro
Fast Forward|DDURRULLDL|Meditar 50 vezes|Filtro
Fisheye|DDURRULLLU|100 peixes|Filtro
Golden Hour|DDURRULLUU|4 horas de mãos dadas|Filtro
Hellscape|DDURRULLLL|Roubar 100 viaturas|Filtro
Migraine|DDURRULLDU|6 minutos com seis estrelas|Filtro
Neon Jungle|DDURRULLUL|16 veículos Girlypop|Filtro
Pinhole|DDURRULLUD|25 operações com o parceiro|Filtro
Pixel Art|DDURRULLLD|US$ 250 mil em colecionáveis|Filtro
Powdered Sugar|DDURRULLUR|Escanear o lixo espacial|Filtro
Videotape|DDURRULLRD|50 atividades com o parceiro|Filtro
Yesteryear|DDURRULLRU|Descobrir o Ridgway|Filtro
`,['name','seq','how','cat']));

TRO.push(...rows(`
T**s Ass Drug Money|Bronze|Complete o capítulo 2
Vice City, Baby!|Bronze|Complete o capítulo 3
Earn Cash, Not Kudos|Bronze|Vença 20 corridas diferentes
Stick Fiddler|Bronze|Chegue ao fim de um jogo de fliperama
Road to Rehabilitation|Bronze|Último serviço da Andy
This Was No Boat Accident|Bronze|Último serviço do Kenton: 7 tesouros
The Lone Rider|Bronze|Último serviço do Billy
Supply & Demand|Bronze|Última missão do Randy: 16 carros
Spin On This!|Bronze|Último serviço do Tyrone
Fair Game|Bronze|Cace um animal único para o Bret. Só Jason
One Last Thing|Bronze|50 dos 80 desafios
The Goodtime State|Bronze|Revele todo o mapa. De avião é mais rápido
In The Beginning…|Bronze|Beba um coquetel com vista em Ocean Beach. Passos não confirmados
Capital Offense|Bronze|Saia de carro pela vitrine de uma concessionária. Passos não confirmados
Let's Go Bowling|Bronze|Ligado ao Kingpin Bowling: leve os três itens valiosos
Personal Best|Bronze|Força máxima com os dois na academia
Actions Speak Louder|Bronze|500 ações que mudam o perfil criminal
Bad Luck, I Guess|Bronze|Dica oficial: na segunda vez dá certo. Passos não confirmados
The Truth Is Out There|Bronze|Dica oficial fala de algo inexplicável. Passos não confirmados
Ten Pin|Bronze|Ataque corpo a corpo de dentro do carro. Passos não confirmados
Treat Yo Self|Bronze|Gaste US$ 100 mil em lojas
Little Boxes|Bronze|Compre as 8 garagens do app de imóveis
On the Spot|Bronze|Registre 10 veículos no Scooter Bros
`,['name','cat','how']));
const TROCH={'Paradise Lost':1,Trust:2,'T**s Ass Drug Money':2,'Break the Bank':3,'Vice City, Baby!':3,'Family Matters':4,DWNFALL:4,'Hi-Jacked':4,'Top Of The World, Ma':4,'Snow Storm':5,'You Gotta Know When to Get Off':5,'Road to Rehabilitation':3,'Supply & Demand':3,'Spin On This!':3,'The Lone Rider':2};
const UNICH={"Monty's":3,"Brian's":5,"Gil's":3,"DWNPLY's":4,CPD:2,"Francisco's":4,"Pete's":4,"Bae-Luxe's Bat":3,"Donnie's Knife":2,Killtelligence:2};

MAPS[2].how='5.327 pontos e rota até os colecionáveis que faltam';
SRC.unshift(...rows(`
Mapa: YANIS v18 e GTADB (CC BY 4.0, recortado)|https://map.gtadb.org
Pontos: GTAVIMap, por jeanropke|https://jeanropke.github.io/GTAVIMap/
Pontos: GTA6Help (CC BY 4.0, traduzido e reagrupado)|https://gta6help.com/map/data/
Códigos no mapa: GTA6SafeCode (CC BY 4.0)|https://gta6safecode.com/
VI Field Guide, passo a passo|https://vifieldguide.com/walkthrough/
Conquest Capped, histórias paralelas|https://conquestcapped.com/guides/gta-6/strangers-and-freaks/
GTA Playbook, gangues|https://gtaplaybook.com/gta6/answers/gang-hideouts/
GTA Media, lista do Randy|https://gta.media/gta-6-randys-wish-list/
SixCentral, cartas|https://sixcentral.co.uk/guides/gta6-collectible-cards
`,['name','url']));
