// Dados do guia. Cada linha: campos separados por "|". Conferido em 23/12/2026.
const rows=(s,keys)=>s.trim().split('\n').map(l=>{const v=l.split('|');return Object.fromEntries(keys.map((k,i)=>[k,(v[i]||'').trim()]))});

// tipo: cofre, porta, garagem, pc | st: ok, missao, conflito
const CODES=rows(`
6823|Brooks Boatworks, cofre do galpão|Port Gellhorn|cofre|Mapa na parede do andar de cima (mostra os 3 cofres da gangue Kolt)|Dinheiro, fuzil Clunker 556|ok
0300|Kingpin Bowling, cofre do escritório|Port Gellhorn|cofre|Mesmo mapa do Brooks Boatworks|Dinheiro (cerca de US$ 3 a 5 mil)|ok
6969|La Cascara Motel, quarto do último andar|Port Gellhorn|cofre|Mesmo mapa do Brooks Boatworks|Dinheiro, SMG Scrapper VF5C|ok
5710|Trailer, cofre pequeno|Port Gellhorn|cofre|Bilhete na bancada|Dinheiro|ok
2008|Delights Cabaret, sala do gerente|Port Gellhorn|cofre|Vicki manda por mensagem em Afternoon Delight|Dinheiro da missão|missao
6769|Sunrise RV Park, galpão do cais|Grassrivers|cofre|Bloco de notas perto do cofre do escritório|Dinheiro|ok
44017|Trailer de Cottonmouth Lake|Grassrivers|cofre|Fotos e postais na parede do quarto|Carta Los Santos Pounders|ok
CLEAVES|Posto de pesquisa, senha do computador|Pelican Valley|pc|Riscado na parede do quarto|Revela o código 0072|ok
0072|Posto de pesquisa, cofre|Pelican Valley|cofre|Computador do posto|Cerca de US$ 1 mil e o código da casa de barcos|ok
0212|Casa de barcos do posto de pesquisa|Pelican Valley|porta|Bilhete dentro do cofre do posto|SMG Crabshack VF5|ok
2121|Farm Fix Meth Lab, escritório de cima|Belville|cofre|Bloco de notas circulado no laboratório|Dinheiro, escopeta Throttler Verro|ok
1982|Esconderijo dos motoqueiros (Final Chapter)|Belville|cofre|Ano na bandeira preta, perto da saída dos fundos|Até US$ 10 mil|ok
62412|Lavanderia abandonada, cofre na parede|Belville|cofre|Embaixo da carta colecionável|Dinheiro e carta|ok
1887|Palmer Fishing Warehouse|Bobcat Key|cofre|E-mail no computador. Uma fonte dá 1887, outra 1886: teste os dois|Dinheiro, KZ-59 La Polilla Negra|conflito
7777|Nova Auto Junkyard, garagem|Hamlet|cofre|Pintado na parede de frente para o cofre|Dinheiro, KZ-59 Marabunta Grande|ok
4444|Janjak's Garage, escritório|La Perle|cofre|Bilhete na geladeira|Dinheiro, KZ-59 San4San|ok
4124|Drip Drops / comércio ilegal de tênis|La Perle|cofre|Bilhete na sala dos fundos da Drip Drops. As fontes divergem se abre este cofre ou o do apartamento em frente|Dinheiro|conflito
92665|Garagem da Del Rio Blvd (laço rosa)|La Perle|garagem|Conversa no laptop da Vanessa, no apartamento de Bayside. Some depois do capítulo 3|Garagem grátis e o Growler rosa|ok
1426|Cigar Import Front, porta dos fundos|La Perle|porta|Sem pista conhecida|Acesso ao prédio|ok
1965|Casa Guardia, escritório de cima|Little Cuba|cofre|Mapa na Saber Shipping Facility|Dinheiro, fuzil FRA Guardia Brothers, relógio Crowex|ok
8046|Saber Shipping Yard, escritório|Little Cuba|cofre|Mapa na Saber Shipping Facility|Dinheiro, pistola Guardian ES18|ok
1122|Saber Shipping Facility, escritório|Balsero|cofre|Mapa na parede do escritório|SMG VF5 Guardia Brothers, relógio|ok
9256|Leonida Carrier Warehouse|Balsero|cofre|Computador na sala depois do cofre|Dinheiro, relógio Crowex|ok
789987|Black Eagle Warehouse, porta do escritório|Balsero|porta|Pistas no escritório dos fundos|Acesso ao cofre|ok
031462|Black Eagle Warehouse, cofre|Balsero|cofre|Computador do escritório|Dinheiro, Kalinga .50 Black Eagle Import|ok
1999|Garagem do laboratório Kitty Litter|Balsero|garagem|Outdoor próximo|Acesso ao laboratório|ok
5800|Chatfield Storage & Logistics|Waxman Island|cofre|E-mail no laptop dentro de um contêiner|Cerca de US$ 9 a 10 mil|ok
2404|Garagem do Raul|Waxman Island|garagem|Mensagem do Raul (fica nas Notas do celular)|Schafter V12 do Raul|ok
1819|Watson Bay Safehouse, andar de cima|Watson Bay|cofre|Última linha de um e-mail no computador da cozinha|Dinheiro|ok
955214|Marbelle Hotel|Crosstown|cofre|Bilhete antigo no telhado ou desenho acima da escada|Dinheiro e relógio|ok
5270|Delegacia de Crosstown, porta lateral|Crosstown|porta|Teclado à direita da guarita|Pegassi Infernus do Randy|ok
8554013|Garagem dos No Flushers|Ocean Beach|garagem|Chega depois de escanear 10 pichações No Flusher. Algumas listas trazem outra versão|Pistas do Thrax do Andrew Node|conflito
1680|Casa de Empeño|Ocean Beach|cofre|Mensagem da Yasmani. Só vale durante o serviço|Corrente de caveira de búfalo|missao
4207|Legendary Custom Jewelry (shopping)|Ocean Beach|cofre|Aparece na tela em Mall Rats|Saque da missão|missao
6815|Richardson Jewelry|Downtown|cofre|Mensagem da Yasmani. Só vale durante o serviço|Anel de diamante|missao
0104|Donovan Banks & Co.|Peacock Bay|cofre|Mensagem da Yasmani. Só vale durante o serviço|Colar de ametista|missao
0420|Laboratório escondido da butique Moonstone|Key Lento|porta|Verso do caderno da atendente (Lab Fees)|Avança a missão|missao
7700|Depósito do Brian|Key Lento|porta|Brian passa por telefone (Lab Fees)|Avança a missão|missao
092319|Garagem da casa de festa, Dolphin Drive|Key Lento|garagem|Sem pista conhecida. Uma das fontes marca como não confirmado|Coquette Spiderweb|conflito
0521|Navio afundado Gabriella, cofre da ponte|Leonida Keys|cofre|05 ao lado da porta, 21 na parede do porão|Não informado|ok
80085|Base submarina BURG|Leonida Keys|cofre|Troca de e-mails no computador. Alguns jogadores relatam 880585|Meteorito|conflito
4242|Iate naufragado de Belpoint|Belpoint|cofre|Outras listas trazem 731997|Não informado|conflito
3718|Hangar do Pete, Sundown Airfield|Waning Sands|cofre|Dado durante a missão|Dinheiro e saque|missao
010317|Bunker da Guerra Fria, porta|Sharktooth Island|porta|Planta, foto e fita em um apartamento de Little Cuba|Acesso ao bunker|ok
2975|Bunker da Guerra Fria, cofre da mesa|Sharktooth Island|cofre|Transmissão de rádio dentro do bunker|Pistola 1922 do Russo e a foto OBSESS|ok
085355|IAA Black Site, escotilha|Grassrivers|porta|OBSESS escrito em calculadora, no verso da foto do Russo|Blindado Hauners Ridgway|ok
090607|IAA Black Site, sala trancada|Grassrivers|porta|Vídeo em repetição dentro da base|Acesso ao enigma|ok
0612|IAA Black Site, computador (usuário President Russo)|Grassrivers|pc|Mesmo vídeo|Aumento permanente de Foco e pistola Brainwasher|ok
2314|Porta do laboratório alienígena|Hamlet|porta|Barras acima do teclado. A ordem pode mudar no seu save|Vida, vigor e foco permanentes|conflito
2727|Garagem em Grayson|Lummox County|garagem|Números na casa vizinha|Declasse '74 Vamos|ok
6156|Garagem Moreau|Lummox County|garagem|Computador na cabana da torre de rádio, Manifest Canyon|Crawler da Nancy|ok
360782|Garagem do Red Apple Orchard|Manifest Canyon|garagem|Revista no sótão do celeiro (número e data)|Bobcat Applesauce|ok
120113|Garagem Frogswater|Ambrosia|garagem|Verso de uma carta no túnel de fuga|Stallion Emancipator|ok
7304|Evergreen Cabin, andar de cima|Lake Tallaloko|porta|Símbolos do monumento e dois e-mails|Faca Tallaloko e joias|ok
23554|Casa abandonada|Emerald Springs|cofre|Telhado do banheiro externo|Carta ouro Quinton Allen|ok
`,['code','name','area','type','clue','loot','st']);

const GUNS=rows(`
Girardi ES9|Pistola|700|4.2|Você começa com ela
Scorpio Nipper .38|Pistola|550|2.8|Ammu-Nation
Klose K17|Pistola|975|4|Ammu-Nation
Duke 1922|Pistola|1050|5.5|Ammu-Nation
Girardi ES18|Pistola|1550|4.2|Ammu-Nation
Klose K17 MCD|Pistola|1700|4|Ammu-Nation
Schlamm DRX|Pistola|2100|4|Ammu-Nation
Fairview Kalinga .50|Pistola|3100|7|Ammu-Nation
Wortham WCR1|Revólver|600|2.2|Libera após comprar 4 armas
Hawk & Little .38|Revólver|1075|2.5|Libera após comprar 4 armas
Duke Mustang .357|Revólver|1800|5.7|Libera após comprar 2 armas
Scorpio Akulus|Revólver|3000|7|Ammu-Nation
Hawk & Little Morgan|Revólver||5.7|Ultimate Edition
Wortham W-10|SMG|825|4.2|Ammu-Nation
Zhang Wu Type 9|SMG|1100|4.2|Ammu-Nation
BZI Vatra|SMG|1200|4.2|Ammu-Nation
Deever Tech DSG|SMG|1350|4.2|Ammu-Nation
Schlamm DW-9|SMG||4.2|Ammu-Nation
Vom Feuer VF5|SMG|2325|4.2|Ammu-Nation
Vom Feuer VF5C|SMG|2600|4.2|Ammu-Nation
ADB PD-90|SMG|3350|4.2|Ammu-Nation
Fortune & Son Moreland 850|Escopeta|700|7.5|Grátis no tutorial de caça, Chuck's Tackle & Shot
Fortune & Son Gorse 425|Escopeta|850|7.5|Ammu-Nation
Shrewsbury Drifter|Escopeta|1150|8|Ammu-Nation
Shrewsbury Hobo|Escopeta|1325|8|Ammu-Nation
Mason & Keen Longshot|Escopeta|1425|8|Ammu-Nation
Mason & Keen Shortstraw|Escopeta|1625|8|Ammu-Nation
Girardi AZ1200|Escopeta|2300|7.4|Ammu-Nation
Girardi Verro|Escopeta|2700|7.4|Ammu-Nation
Girardi Super400|Escopeta|2825|7.4|Ammu-Nation
Kozlov KVGA-12|Escopeta|3650|7.2|Ammu-Nation
Goodwin Comshot 12|Escopeta|3825|7.7|Ammu-Nation
Kozlov KZ-59|Fuzil|1250|5.4|Libera após comprar 2 armas
Duke 556|Fuzil|1450|5|Ammu-Nation
Kozlov Hind|Fuzil|1700|5.4|Ammu-Nation
Hillinger Heathen|Fuzil|2450|5|Ammu-Nation
ADB FRA|Fuzil|2900|5.8|Libera após comprar 2 armas
Vom Feuer VF-G1|Fuzil|3700|5|Ammu-Nation
Hawk & Little Mediator|Fuzil tático|900|4.8|Ammu-Nation
Wortham W-14|Fuzil tático|1400|5.8|Ammu-Nation
Hillinger M306|Fuzil tático|2375|6.2|Libera após comprar 4 armas
Hillinger M306 TMR|Fuzil tático|2550|6.2|Libera com ouro em todos os estandes
Wortham W-22|Precisão||1.5|Veja a versão Kingfishers em Únicas
Fortune & Son Laird 350|Precisão|950|6.5|Ammu-Nation
Shrewsbury SM-69|Precisão|1850|6.8|Grátis em uma torre de rádio de Key Lento, ou na loja após 2 compras
Shrewsbury SMS-01|Precisão|2150|6.8|Ammu-Nation
Fairview FF-SR|Precisão|2950|8|Ammu-Nation
Fairview FF-50|Precisão|3975|8.5|Ammu-Nation
Goodwin LMG 6|Pesada||6.8|Veja as versões únicas
ADB M350|Pesada|10000|6.5|Ammu-Nation
Hillinger Boomer|Pesada|12000|9.2|Ammu-Nation
Deever Tech GLR40|Pesada|15500|9.2|Loja Expanded, ou grátis na garagem do Sunrise Motel (Tequesta)
Hauners H-AT|Pesada|16000|9.6|Loja Expanded: Big Shots (Hamlet) ou Woodhatch (Capri)
`,['name','cat','price','dmg','how']);

const UNIQ=rows(`
Brainwasher|Duke 1922|Bunker do Projeto Rumba, ao lado da TV|Pistola
Deadringer|Duke 1922|Casa móvel, margem sul do rio Moreau|Pistola
Money Bag|Duke 1922|Sofá da mesma casa móvel do rio Moreau|Pistola
Martha's|Duke 1922|Lareira da Outlaw's Cabin, Moreau, pelo porão|Pistola
Monty's|Duke 1922|Chão da sala de fotos, em The Missing Link (perdível)|Pistola
Brian's|Duke 1922|Garagem do Brian em Hamlet, depois da história|Pistola
Russo's|Duke 1922|Cofre do bunker, Sharktooth Island (2975)|Pistola
The Silver|Duke 1922|À venda na Big Shots, Hamlet|Pistola
Black Eagle Import|Kalinga .50|Cofre da Black Eagle, Balsero (031462)|Pistola
Convict|Kalinga .50|Túnel de fuga ao norte da Leonida State Prison|Pistola
Gil's|Kalinga .50|Cofre de treino em Safe Word: acerte de primeira|Pistola
The Guardian|ES18|Saber Shipping Yard, Little Cuba (8046)|Pistola
Quarter Mile|ES9|Chatfield Storage, Waxman Island|Pistola
Sand Storm|ES9|À venda na Big Shots, Hamlet|Pistola
DWNPLY's|K17|Em Headliners, escolha ficar no clube (perdível)|Pistola
EJ's|K17|Ao lado do corpo de EJ, Manifest Canyon|Pistola
Nite Raptor|K17|À venda na Black Eagle, Balsero|Pistola
PTT Youngin$|K17|Kamar Devon Community Center|Pistola
San4San|K17|Sound4Sound Studio|Pistola
Stoner|K17 MCD|Quarto 115, Big Day Motel, norte de Ambrosia|Pistola
Rogue Alpha|DRX|À venda na Quickscope, Vice City|Pistola
The Patriarch|DRX|Submersa no Kalaga Reservoir|Pistola
Assassin|Nipper .38|Escotilha de barco naufragado, Permit Keys|Pistola
Mahi|Nipper .38|À venda na Chuck's Tackle, Key Lento|Pistola
Turnt|Nipper .38|Paratrike caído, Bobcat Bight|Pistola
Zodiac|Nipper .38|Ocean Beach Lab|Pistola
Couch Potato|Mustang .357|Sofá na árvore, Tanglewood Lane, Port Gellhorn|Revólver
Honky Tonk|Mustang .357|À venda na Phil's, Southside|Revólver
Cargo|H&L .38|Contêiner amarelo, Port Vice City (precisa do corta-cadeado)|Revólver
Donnie's|H&L .38|Porta-malas do carro do Donnie, em Don Gone (perdível)|Revólver
Jack Sheepe|H&L .38|À venda na Biff's, Ambrosia|Revólver
Lyle's|H&L .38|Porta-malas em celeiro velho, Bonanza|Revólver
Ride Free|H&L .38|Esconderijo Thirsty Wolf|Revólver
Kingfishers|Akulus|Sunrise RV Park|Revólver
Swamp Bait|Akulus|Cabana do caçador, Pelican Valley|Revólver
Iron & Oak|WCR-1|À venda na Iron & Oak, Stockyard|Revólver
Chronic|Vatra|Industrial Weed Grow|SMG
Double Cross|Vatra|Fundo do mar a oeste de Bobcat Key|SMG
Kolt & Associates|Vatra|June Warehouse, Port Gellhorn|SMG
Spangled|Vatra|À venda na Jackson Firearms, Salton|SMG
Pocketblast|DSG|À venda no Griffin Shooting Range|SMG
Dazzler|DW-9|À venda na Iron & Oak, Stockyard|SMG
Crabshack|VF5|Casa de barcos, Pelican Valley (0212)|SMG
Guardia Brothers|VF5|Saber Shipping Facility, Balsero (1122)|SMG
Scrapper|VF5C|Último andar do La Cascara Motel (6969)|SMG
Chromium|W-10|La Perle Trap House|SMG
Little Friend|W-10|Sunlite Motel, Ocean Beach|SMG
Moneymaker|W-10|À venda na Tequesta Guns & Ammo|SMG
Conspiracist|Type 9|Bunker sob casa móvel, Balsero|SMG
Marabunta Grande|Type 9|Weed Grow|SMG
Neon Sunset|Type 9|À venda na Vice City Firearms, Salton|SMG
Basher|Gorse 425|À venda na Pawn & Gun, Port Gellhorn|Escopeta
San4San|Gorse 425|Parlor Apartments|Escopeta
Smuggler|Gorse 425|Ilha a leste da Mile Zero Air Station|Escopeta
CPD|Moreland 850|Porta-malas da viatura em Capri Cops (perdível)|Escopeta
Gutterball|Moreland 850|Kingpin Bowling, Port Gellhorn|Escopeta
Watcher Pro|Moreland 850|À venda na Tactical Outlet, Belville|Escopeta
Nitepower|AZ1200|À venda na Black Eagle, Balsero|Escopeta
Bruiser|Super400|À venda na Vice City Gun & Pawn, Rockridge|Escopeta
Hostile|Super400|Mill Station Radar Base|Escopeta
Throttler|Verro|Farm Fix Meth Lab, Belville|Escopeta
Hellspawn|Comshot 12|Acampamento do trono esculpido, norte de Kelly County|Escopeta
Unpacked|Comshot 12|Atrás da porta do banheiro, casa na costa noroeste de Key Lento|Escopeta
Final Chapter|KVGA-12|Irons Building Supply, Ambrosia|Escopeta
Woodhatch|Longshot|À venda na Woodhatch, Capri|Escopeta
Final Chapter|Shortstraw|Hog Stars Garage|Escopeta
Darknite Drifter|Drifter|À venda na Gellhorn Outfitters|Escopeta
Dirty Drifter|Drifter|Porta-malas no deslizamento, estrada costeira de Bonanza|Escopeta
Backdoor|Hobo|À venda na Zenon's Pawn, La Perle|Escopeta
Marabunta Grande|Hobo|Caixa em galpão, Hamlet|Escopeta
Guardia Brothers|ADB FRA|Último andar da Casa Guardia (1965)|Fuzil
Clunker|Duke 556|Brooks Boatworks, Port Gellhorn|Fuzil
Cockroach Xtreme|Duke 556|Garagem do Sunrise Motel, Tequesta|Fuzil
Cold War|Duke 556|Bunker de Big Pine, Projeto Rumba|Fuzil
GRX|Duke 556|Leonida Carrier Warehouse, Balsero|Fuzil
Kolt & Associates|Duke 556|Esconderijo em Port Gellhorn|Fuzil
Star Spangled|Duke 556|À venda na Phil's, Southside|Fuzil
Kingpin|Heathen|Vespucci Mansion|Fuzil
Vice City|Heathen|À venda na Prestige Firearms, Ocean Beach|Fuzil
Little Cuba|Hind|À venda na Martez Empeños|Fuzil
Drug Mule|KZ-59|Submerso ao norte das Riquezas Keys|Fuzil
La Polilla Negra|KZ-59|Palmer Fishing Warehouse, Bobcat Key|Fuzil
Marabunta Grande|KZ-59|Nova Auto Junkyard, Hamlet (7777)|Fuzil
Nightmare|KZ-59|Rodgers Ranch, após ouro em todos os estandes|Fuzil
Pete's|KZ-59|Mesa do hangar, missão do Pilot Pete (perdível)|Fuzil
San4San|KZ-59|Janjak's Garage, La Perle (4444)|Fuzil
La Polilla Negra|VF-G1|Watson Bay Safehouse (1819)|Fuzil
Mossy Mediator|Mediator|À venda na Barrage Gun Supply, Southwind|Fuzil tático
Black Eagle Import|M306 TMR|Vão no galpão da Black Eagle (só com a Lucia)|Fuzil tático
Shack Attack|W-14|À venda na Richardson Hunting Supplies|Fuzil tático
Island Poacher|FF-50|Caçada em Hyde Island|Precisão
Internal Affairs|FF-SR|Heliponto do prédio mais alto, Washington Beach|Precisão
Fincredible|Laird 350|À venda na Guns Aplenty!, Watson Bay|Precisão
Hunter's|Laird 350|Evento do acidente de caça, rodovia a oeste de Hamlet (perdível)|Precisão
Kingfishers|Laird 350|Manatee Motel|Precisão
Twin's|Laird 350|Posto de caça a leste do Kalaga Reservoir|Precisão
Cruel Huntsman's|SM-69|Passarela da cabana do caçador, Pelican Valley|Precisão
FIB|SM-69|Topo de arranha-céu, Vice Beach|Precisão
Firebreak|SM-69|À venda na R. Willis Jr., Lummox County|Precisão
Killtelligence|SM-69|Missões de caça do Bret Vogel|Precisão
IAA|SMS-01|Telhado do Aichi Condominiums, Washington Beach|Precisão
Kingfishers|W-22|Acampamento dos Kingfishers, Leonida Keys|Precisão
Redneck|W-22|Vagão abandonado, Moreau|Precisão
Francisco's|LMG 6|VCIA Takedown, poucos segundos para pegar (perdível)|Pesada
Mercenary|LMG 6|Contêiner no pátio de cargas, Port Vice City|Pesada
Bae-Luxe's Bat|Taco|Recompensa de Cooties, capítulo 3|Branca
Buntosaurus Bat|Taco|Gaiolas de rebatida, Dino Golf, Frogswater|Branca
Candy Suxxx Bat|Taco|Mansão do Gil Reynolds, Peacock Estates|Branca
Cursed Knife|Faca|Naufrágio a leste do farol de St. Lucia|Branca
Donnie's Knife|Faca|Chiqueiro dos Kingfishers, Big Pine|Branca
Explorer's Knife|Faca|Cavernas do Emerald River, pelo Selkie Hole|Branca
Shark Knife|Faca|Fenda submarina ao norte das Saint Attaway Islands|Branca
Soldier's Combat Knife|Faca|Tanque semiafundado, Bobcat Bight|Branca
Tallaloko Knife|Faca|Quarto trancado, Lake Tallaloko (7304)|Branca
`,['name','base','how','cat']);

const PLACES=rows(`
Gold Rope Infernus|Carro|Ambrosia|Garagem aberta ou frente de casa, no norte, perto do Lake Leonida
Splattered Vitello|Carro|Capri|Em frente à casa manchada de tinta
Black Widow Emerus|Carro|Vice City|Dentro de contêiner no Port Vice City
Truffade Thrax (Boone Speedway)|Carro|Hamlet|Em reboque no estacionamento sul. Aparece de forma aleatória
Pegassi Tempesta dourado|Carro|Vice Beach|Último nível do Crimson Palms Condominiums
Pegassi Toros dourado|Carro|Vice Beach|Garagem de mansão em Casanova Island
RSX de corrida|Carro|Kelly County|Em caminhão-guincho no Gellhorn International Raceway
Thrax do Andrew Node|Carro|Starfish Island|Garagem de mansão comprida
Penumbra tributo a Paul Walker|Carro|Rialto Islands|Garagem de villa em Vespucci Island
Carbon RS pendurada|Carro|Belville|Pendurada em árvore perto de um bar de motoqueiros
Tuner de drift|Carro|Port Gellhorn|Porta lateral dos escritórios do Gellhorn Speedway
Vapid Venomous Marshall|Carro|Mount Kalaga|Dentro de um celeiro no parque nacional
Caça militar|Aéreo e pesado|Leonida Keys|Base Mile Zero Air Station
Tanque Rhino|Aéreo e pesado|Leonida Keys|Extremo sul da Mile Zero. Dá troféu
Jato de passageiros|Aéreo e pesado|Vice City|Aeroporto VCIA, portões E3 e E4
Hidroavião Dodo|Aéreo e pesado|Southwind|Hangar pequeno na Sherwin Boatworks
Airgator Will O' The Wisp|Aéreo e pesado|Buckskin Swamp|No cais, perto da treinadora de jacarés
Red barn (Apollo Aggregates)|Dinheiro|Hamlet|A leste da cidade. Leve o saque ao depósito do Brian
Industrial Weed Grow|Dinheiro|Norte de Mariana County|Cerca de US$ 15 a 28,5 mil em maconha, mais uma SMG Vatra
Kingpin Bowling|Dinheiro|Port Gellhorn|Até uns US$ 29,5 mil, relógio de luxo e escopeta
Naufrágios do Kenton|Dinheiro|Key Lento|Mergulhos nas águas das Keys, bom começo de jogo
Papagaio falante|Dinheiro|Key Lento|Beco atrás da Three Sheets Liquor, pela cerca quebrada
Chapéu do Arthur Morgan|Segredo|Port Gellhorn|Venda de quintal, casa azul com balões
Skunk Ape|Segredo|Grassrivers|Brejo ao sul de Cottonmouth Lake
Barco do Michael De Santa|Segredo|Key Lento|Quintal da casa do Jason. Só no capítulo 1
Ovo no ninho|Segredo|Vice City|Topo da torre de TV mais alta
Marbelle Hotel|Segredo|Crosstown|Hotel mal-assombrado ao lado da interestadual
Laboratório do caranguejo mutante|Segredo|Pelican Valley|Enigma na casa e na casa de barcos. Comece por CLEAVES em Códigos
Navio fantasma e faca amaldiçoada|Segredo|Little Hardin Island|Farol na ilha, faca no naufrágio vizinho
Apartamento do Dexter|Segredo|Washington Island|Kit no telhado
Meteorito de Mount Kalaga|Segredo|Mount Kalaga|Lado leste da montanha
Mansão Vercetti|Segredo|Starfish Island|A casa do Tommy
Rádio secreta Vault|Segredo|Vice City|Escaneie o pôster rosa com máscara de gás na boate Vault
Subestações do universo 3D|Segredo|Várias regiões|12 subestações com letras azuis
`,['name','cat','area','how']);

const CH=['Just Like Paradise','Port Gellhorn','Vice City','Ocean Beach','Final'];
const MIS=[`
Prologue|L|Flashback do roubo que levou Lucia à prisão
Gone Fishing|J|Pilote o barco do Cal, resgate Donnie e volte de hidroavião
Gear Up|J|Compre uma arma longa e enfrente os Kingfishers na loja
Just a Scratch|J|Leve o Ganado para o Joey consertar
Lab Fees|J|Cobre o aluguel do Brian e tire a mercadoria do laboratório
Unwanted Attention|J|Pegue o Phoenix vermelho no pátio e despiste a polícia
Pipework|J|Conserte a pia da Mandy
Hey Arnold!|J|Encontre Arnold. Há escolha: matar ou poupar
Island Dreams|J|Mergulhe atrás de três tesouros e fuja do tubarão
Feng Shui|J|Arrume a sala com o Cal
Coming Home|J|Busque Lucia na prisão
Clean Up After Donnie|J|Recupere o pacote e entregue de barco
Buck Me|J|Abra a conta BuckMe no Fleeca
Down to Earth|J|Busque e entregue um pacote no mar com o hidroavião
Clear Skies|J|Voe com Donnie e tire ele de um negócio com motoqueiros
Day Release|J|Encontre Mattia no iate e corra até a boate
Swamped|J|Escape da armadilha e resgate Lori
Don Gone|J|Encene o sumiço do Donnie
Recalibration|J|Pesque com o Cal e leve Lucia para casa
Tourist Trap|J|Aceite o serviço do Mattia. PONTO SEM VOLTA
Home Sweet Home|L|Fuja dos mascarados e do incêndio
Discharge Time|L|Tire Jason do hospital`,`
What's in the Bag?|2|Acorde no motel e abra a bolsa
Ambulance Chaser|L|Persiga e destrua a ambulância roubada
Just Moved In|L|Pague Linda para reaver o colar
Girls' Trip|L|Consiga analgésicos com Vicki e Dunk
Moses|L|Escaneie carros em busca de rastreadores
Daily Driver|L|Roube um Canis Crawler '82 para o Moses
Slam Dunk|L|Pressione o Dr. Bill e leve Dunk ao fornecedor
Breakfast Run|2|Assalte uma série de lojas em dupla
Coffee Break|2|Encontre Wyman e escolha o primeiro passeio
Afternoon Delight|2|Entre na sala do gerente do Delights
Checking Out|2|Vá para Vice City. PONTO SEM VOLTA`,`
Welcome to Vice City|2|Conheça o Jack of Hearts e instale-se em Bayside
Dealer's Choice|J|Pegue a mercadoria com Tyrone. Há escolha: pura ou misturada
Dubious Provenance|2|Leve a estátua ao antiquário em Capri
Mami Knows Best|L|Ajude Mia a limpar uma casa da M7
South Leonida Real Estate|L|Resgate Mia da gangue
Boobie Time|J|Dirija na entrega de dinheiro e pegue os ladrões
Tyrone|J|Ache quem fabrica a droga sintética
Here, Kitty Kitty|J|Siga Charles até o brechó em La Perle
Meet the Heders|2|Jantar com Brian e Lori e roubo do carro
Car Service|L|Roube um Schafter V12 para o Randy
Top Billing|2|Corte a luz da festa e tire Roxy de lá
First Impressions|2|Sirva de isca no assalto do Raul
Crosstown Traffic|L|Renda o homem da Guardia no metrô
Credit Check|2|Assalte três bancos pequenos
Steal the Zorrusso for Randy||Clone a chave e chegue antes da polícia
Caught Slipping|2|Persiga os dois homens e guarde o drive
Sinfrontera National Bank|2|Reconheça o banco do cartel
Security Expert|2|Leve Nicole Park até o depósito do Raul
Company Property|2|Colete os explosivos e fuja dos federais
Safe Word|2|Roube o cofre do Gil disfarçado
The Missing Link|L|Drogue Monty e entregue ao Raul
Ride or Die|J|Consiga o autógrafo do DWNPLY e roube o carro
Cooties|2|Leve as Real Dimez e escape da equipe dele
Hidden Charges|2|Plante cargas em três torres
Bricked Up|2|Recupere os tijolos do Boobie e fuja da batida
The Cartel Heist|2|Assalto ao Sinfrontera. PONTO SEM VOLTA`,`
Ocean Beach|2|Check-in no hotel como Sr. e Sra. Walker
Another Life|2|Flashback e manhã na piscina
Lawyer Up|2|Encontre o advogado e busque o drive
Heavy Lifting|2|Entregue o drive ao Raul e clone o celular do Nate
Company Cars|2|Pegue os carros grátis com o Rob
Party Hard|2|Faça a segurança do Andrés
Photo/Shoot|2|Fotos de helicóptero e perseguição
Making Gainz|L|Treine na academia do Kordell
Too Much Baggage|J|Trabalhe nas bagagens e plante o clonador
Watch It|J|Resolva o relógio falso
Cash Injections|L|Entre no negócio paralelo do Juice
Amateur Hour|L|Finja ser atriz para achar os golpistas
Dirty Work|2|Arme o encontro no motel
Adventures in Babysitting|J|Seja guarda-costas do Andrés
Fresh Evidence|J|Infiltre-se na mansão em Starfish Island
Child's Play|L|Ganhe tempo na entrega do resgate
Power Play|2|Carro-forte e busca no esconderijo
Delivery Method|J|Entre como entregador no aeroporto
Close Surveillance|J|Siga Cisco e Nate
Team Building|L|Responda às perguntas do Kordell
Fully Catered|J|Prepare malas falsas e passaportes
Headliners|2|Consiga a atração principal no clube
VCIA Takedown|2|O golpe do aeroporto
Sunset|2|Bilhete na recepção do hotel. PONTO SEM VOLTA
Starting From Zero|2|Fuja de barco e recupere o drive`,`
Bird in the Hand|2|Conheça os treinadores e ataque pelo helicóptero
Taking Liberties|2|Encare Gallo sobre o drive
Doggie Bag|L|Entre no navio e pegue Rocco
VC Baby|2|Leve a emergência ao hospital
Operation Savage Glory|2|Ataque à base da Guarda Costeira
Protective Custody|2|Assine os papéis no Abe. PONTO SEM VOLTA
The End of the Road|2|Escolha final`].map(s=>rows(s,['name','who','how']));

const REQ=rows(`
Concluir a história|91|50|Conta pelas missões marcadas aqui no app
Tarefas opcionais|100|6|Vão se acumulando: entregas, pesca com o Cal, desconhecidos
Operações de gangue|39|3|Leve todos os itens valiosos de cada local
Bancos|22|2|14 pequenos e 8 grandes. Esvazie gaveta e cofre
Lojas Payday Loan|7|2|Dinheiro do balcão mais o cofre dos fundos
Joalherias e casas de penhor|34|2|São 35. O cofre dos fundos também conta
Assaltos a lojas|50|2|São 91. Repetir a mesma loja não conta
Narcóticos vendidos (US$)|100000|2|Só vale o que for vendido
Joias vendidas (US$)|100000|2|Saem das joalherias
Notas marcadas vendidas (US$)|250000|2|Precisa do Dye Pack Jammer, de Credit Check
Cofres-fortes de banco|8|2|Entre quando o guarda do carro-forte abrir. Espere 4 estrelas
Veículos vendidos (US$)|200000|2|Moses e a lista do Randy pagam melhor
Conjuntos do Kenton|5|1|São 7
Conjuntos de cartas|15|1|São 18. Cartas soltas não contam
Locais WAiNK escaneados|100|1|Marcos e esculturas, a pé
Descobertas subaquáticas|33|1|A rota do Kenton cobre todas
Revistas, livros e quadrinhos|30|1|São 34. Repetidos não contam
Meditações|15|1|São 18. Com o casal junto valem duas
Flamingos de cocaína|100|1|São 125. Bico preto e branco
Playlists únicas|2|1|Escaneie os pôsteres
Estilos descobertos|70|1|Revistas no WAiNK e relógios de luxo
Corridas vencidas|30|1|São 40
Ouros em desafios de corrida|10|1|São 13, contados à parte das vitórias
Ouros no estande de tiro|42|1|Compre o Waiver Pass de US$ 5
Videogames jogados|4|1|Basta iniciar cada um
Adversários de sinuca|5|1|São 7
Minigolfe|2|1|King Gator, Frontier ou Dino Golf
Cestas de basquete|90|1|São 100
Provas de drone|42|1|3 provas em cada um dos 14 pontos
Manobras (stunts)|300|1|São 397. Passar sob pontes é o mais rápido
Desafios|70|1|São 80. Deixe para o fim
Listas de alvos do Bret|15|1|Com Jason, depois de Coffee Break
Modelos de veículo escaneados|200|1|São 277. Varie as regiões
Armas padrão encontradas|50|1|São 66. Pegue as dos inimigos
Animais estudados|100|1|Use o binóculo. Não precisa caçar
`,['name','max','pct','how']);

const MISS=[`
Guardar US$ 5 mil na Family Savings|Antes de Tourist Trap|O dinheiro do bolso, a conta corrente e os carros do capítulo 1 se perdem. Só até US$ 5 mil passam
Esvaziar a caixa de correio do Brian|Antes de Recalibration|Fica na casa do Jason
Vender narcóticos ao Donnie|Antes de terminar Swamped|Depois só resta o Brian, que paga menos
Rum da Shirley|Depois de Pipework|Compre o Salty Squid na Three Sheets Liquor e entregue
Patinete da Peggy|Cerca de 1 dia após o rum|Leve até a varanda da Shirley e ganhe acesso ao carro dela
Colar Tomas para a Lucia|Antes de Coming Home|US$ 475 na The Siren's Chest
Preparar a casa|Antes de Coming Home|Compras, flores, corte de cabelo, roupas e reparos. Melhora o relacionamento
Óculos da Lucia|Day Release|Fale com o casal na escada do convés do meio
Revólver do Donnie|Don Gone|Abra o porta-malas antes de destruir o carro
Meditação na varanda|Manhã após Down to Earth|As fontes divergem se conta para o troféu. Faça por garantia
Jaqueta da Andy|Home Sweet Home|Ligue pedindo carona e chegue ao carro sem ser vista`,`
Dança da Vicki no Delights|Logo após Girls' Trip|Cena única
Recuperar o colar|Antes de sair do motel|Pague a dívida com a Linda
Escopeta CPD Moreland 850|Capri Cops|Lado direito do porta-malas da viatura
Depositar US$ 15 mil|Para liberar Checking Out|Tem que estar na conta corrente BuckMe`,`
Growler rosa e garagem|Antes de The Cartel Heist|Laptop: Muffins, Queen, 15. Garagem: 92665
Relógio Crowex do Halifax|Antes de The Cartel Heist|Aceite entregar a estátua na primeira oferta
Pistola do Monty|The Missing Link|Chão da sala de fotos, antes de sair com a Andrea
Kalinga .50 do Gil|Safe Word|Abra o cofre de treino de primeira. Salve antes
KZ-59 do Pete|The Last Mile|Mesa do hangar, antes de pegar o pacote
Corrida contra o Yago|Após Bumper to Bumper|Aceite quando a ampulheta aparecer
Pagamento cheio do assalto|The Cartel Heist|Pegue as 10 pilhas grandes, leve os 3 explosivos inteiros e derrube as 3 torres
Bolsa vermelha do Boobie|Bricked Up|Vale US$ 3,5 mil`,`
Festa do Eddie|Pool Day|Aceite o convite no bar
Bad Driver!|Antes de Power Play|Só aparece se a fuga do assalto não foi perfeita
K17 do DWNPLY|Headliners|Escolha ficar no clube
LMG 6 do Francisco|VCIA Takedown|Pegue logo depois de lidar com ele
Academia do Kordell|Antes de VCIA Takedown|Termine o que precisar lá
Ligação da Shayna|Após Child's Play|Só com a Lucia, quando a ampulheta aparecer
Save manual|Antes do bilhete do hotel|O bilhete inicia Sunset e fecha o mundo aberto por um tempo`,`
US$ 2 milhões na Family Savings|Antes de Protective Custody|Condição do melhor final
Save manual|Antes de Protective Custody|Aceitar o encontro leva direto até os créditos`].map(s=>rows(s,['name','when','how']));

const CHO=[`
Hey Arnold!|Poupar Arnold|Mantém o perfil Contido e rende US$ 10 mil no capítulo 4 (nem todas as fontes confirmam o valor)
Island Dreams|Atirar no tubarão|Dobbs sobrevive
Down to Earth|Só incapacitar|Favorece o perfil Profissional
Day Release|Jet ski juntos e mãos dadas|Melhora o relacionamento
Swamped|Contar sobre o Brian|Melhora o relacionamento. Esconder causa briga`,`
Slam Dunk|Dar o remédio ao Jason|Melhora o relacionamento
Breakfast Run|Comer juntos|Melhora o relacionamento
Girls' Trip|Acalmar os Kolts duas vezes|Evita a briga e ajuda o perfil da Lucia
Afternoon Delight|Ajudar Frankie|Roubo mais fácil. O pagamento é o mesmo`,`
Dealer's Choice|Vender pura|Negócio pacífico. Misturada gera disputa
Dubious Provenance|Poupar Halifax|Protege o perfil. O saque é seu de todo jeito
Mami Knows Best|Dar US$ 5 mil à Lorena|Melhora o relacionamento
Company Property|Proteger as caixas|Bônus Profissional e mais explosivos
Safe Word|Não entrar na sessão da piscina|Melhora o relacionamento
The Missing Link|Terminar o interrogatório|Bônus Profissional e ajuda no assalto
Hidden Charges|Pedir ajuda|Mais tempo no assalto e relacionamento melhor
The Cartel Heist|Pegar as 10 pilhas|Nicole se salva e o pagamento é US$ 150 mil`,`
Making Gainz|Esteroides: aceitar ou não|Aceitar muda o corpo da Lucia pelo resto do jogo
Headliners|Não tirar o Game Developer|Mantém US$ 50 mil
Headliners|Parar de bater no Bush|Mantém o perfil Contido
Headliners|Ficar no clube|Relacionamento melhor e chance da K17
VCIA Takedown|Só incapacitar Omar|Bônus Profissional
Starting From Zero|Continuar juntos|Separar elimina finais
Starting From Zero|Não atirar no Mattia|Mantém o perfil Contido`,`
Protective Custody|Atirar no Méndez|Mantém os melhores finais. Aceitar o acordo leva ao final ruim
The End of the Road|Swim For It e depois Exit|Sobreviver depende do perfil, do relacionamento e da poupança
The End of the Road|No Surrender|Os dois morrem
Final da torre|Ficar no chão|Lucia sobrevive. Defender Jason mata os dois`].map(s=>rows(s,['name','pick','how']));

const CHEATS=rows(`
US$ 250.000|URDLULDR|Terminar a história
Foco infinito|DUUDUDUDUR|Terminar a história
Força de ataque|DULLRDDUD|Terminar a história
Mudar o clima|DRUDRUR|As fontes divergem: terminar a história ou revelar o mapa todo
Colete|DULUUUUUDD|100 treinos
Munição máxima|DURDLLUUDL|25 medalhas no estande de tiro
Munição infinita|DURDLLUDDD|25 medalhas de prata ou melhor no estande
Sem recarregar|DURDLLUDDU|25 ouros no estande
Aumentar o Heat|LDRDUDU|Despistar 3 estrelas 25 vezes
Aumentar procurado|LDRDURU|Despistar 3 estrelas 50 vezes
Bolas explosivas|DULLRDDUR|Atingir 20 inimigos com explosivos
Força de veículo|DULLRDLUD|25 mortes com veículo
Bêbado|ULRUULRULR|Gastar US$ 2.500 em álcool
HVY Bulldozer|LURDLRRD|Descobrir o veículo
MTL Pumper|LURDLRRU|Descobrir o veículo
Maibatsu Boomazoom|LURDLLUL|5 desafios de compras
Filtro Cataclysm|DDURRULLRR|Descobrir o Vamos da Martha
Filtro Dollhouse|DDURRULLDR|8 horas com o parceiro
Filtro Faded Glory|DDURRULLLR|Assaltar 50 lojas com o parceiro
Filtro Fisheye|DDURRULLLU|Pescar 100 peixes
Filtro Pixel Art|DDURRULLLD|US$ 250 mil vendendo colecionáveis
Filtro Powdered Sugar|DDURRULLUR|Escanear todo o lixo espacial
`,['name','seq','how']);

const TRO=rows(`
Vice Got a Price!|Platina|Conquiste todos os outros
A Long Road|Ouro|100% de conclusão
You Gotta Know When to Get Off|Ouro|Complete a missão final
Cunning Stunts|Prata|250 manobras
The Shootist|Prata|Ouro em todos os desafios de tiro
Maximum Withdrawal|Prata|Roube 5 cofres-fortes e escape
Strangers & Freaks|Prata|8 histórias de desconhecidos
Don't Touch My Deck|Prata|3 conjuntos de cartas
You WAiNKer!|Prata|WAiNK em 100 locais
Master of None|Bronze|Experimente cada tipo de atividade
Just Like Paradise|Bronze|Complete Gone Fishing
Paradise Lost|Bronze|Complete o capítulo 1
Trust|Bronze|Complete Breakfast Run
Break the Bank|Bronze|Complete The Cartel Heist
Family Matters|Bronze|Complete Child's Play
DWNFALL|Bronze|Complete Headliners
Hi-Jacked|Bronze|Complete VCIA Takedown
Top Of The World, Ma|Bronze|Complete o capítulo 4
Snow Storm|Bronze|Complete Operation Savage Glory
Hot Together|Bronze|Despiste 4 estrelas com o parceiro
Retail Therapy|Bronze|Assalte 3 lojas seguidas em dupla sem perder o procurado
Sneakthief|Bronze|Roube uma joalheria sem ser visto
A Classic Blitz Play|Bronze|Roube um carro-forte e escape
Pest Control|Bronze|Uma operação ilegal de cada uma das 9 gangues
Dime on the Dollar|Bronze|Venda US$ 250 mil em notas marcadas
Whip It Good|Bronze|Descubra 100 veículos
Top Fun|Bronze|Vença uma corrida de drone em cada local
Positive Mental Attitude|Bronze|Medite nos 18 pontos
Gunslinger|Bronze|5 inimigos em um só uso do Foco de combate
Baited My Tackle|Bronze|Vença o Cal na pesca
Challenging Tank|Bronze|Ligado ao tanque Rhino, em Mile Zero
Catch Me If You Can|Bronze|Decole sem autorização do VCIA
`,['name','cat','how']);

const MONEY=rows(`
Capítulo 1|Não faça grind|Quase tudo se perde em Tourist Trap. Guarde US$ 5 mil na Family Savings e gaste o resto
Capítulo 1|Mergulhos do Kenton|Saque inicial seguro nos naufrágios das Keys
Capítulo 2|Carros para o Moses|Cerca de US$ 1 a 2 mil por carro comum sem rastreador. Escaneie com o WAiNK e evite amassar. Modelos especiais podem passar de US$ 20 mil
Capítulo 2|Demolition derby|Legal e repetível: cerca de US$ 3,8 mil (oval) a US$ 6,3 mil (oito) por vitória, em Ambrosia
Capítulo 2|Operações ilegais|De US$ 1,4 a 32 mil por esconderijo. Use a aba Códigos para os cofres. O saque volta depois de um tempo
Capítulo 3|Lista do Randy|US$ 5 a 30 mil ou mais por supercarro perfeito. Precisa do Key Cloner
Capítulo 3|Joalherias|US$ 10 a 25 mil. Desligue a segurança nos fundos antes de quebrar as vitrines
Capítulo 3|Payday Loan e bancos pequenos|Depois de Credit Check. Venda as notas marcadas a um receptador
Capítulo 4|Cofres-fortes|Cerca de US$ 100 a 205 mil em banco grande, no fim do capítulo. Melhor farm atual
Sempre|Deposite o dinheiro|Dinheiro no bolso some se você morrer ou for preso
Sempre|Esqueça o glitch da bolsa|Relatos indicam que foi corrigido em 8 de dezembro
`,['cat','name','how']);

const NEWS=rows(`
8 dez 2026|Atualização 1.003.001|13 correções. Destrava três missões dos capítulos 3 e 4, melhora o autosave e o nível de procurado
30 nov 2026|Atualização 1.003.000|117 correções: missões travadas, quedas, telas pretas, som e clima
23 nov 2026|Atualização 1.002.002|7 correções
Até 20 dez|Próxima atualização|A Rockstar ainda não deu data nem notas
Dezembro|Natal no GTA 6|Não há evento oficial. As festas são no GTA Online antigo, de 17 de dezembro a 6 de janeiro
Em aberto|GTA 6 Online e versão PC|Sem data anunciada até a última checagem
`,['cat','name','how']);

const MAPS=rows(`
GTA6 GPS|https://gta6gps.com/|4.520 pontos. Sem conta, funciona no celular
GTA6map.city|https://gta6map.city/|8.293 marcadores, 486 segredos, busca por código de cofre
MapPulse|https://mappulse.gg/|5.327 pontos e rota até os colecionáveis que faltam
GTA 6 Map (tracker)|https://gta6tracker.org/|6.274 pontos em 88 categorias, salva o progresso
GTABase, só cofres|https://www.gtabase.com/gta-6/map/?feature=safe|286 cofres no mapa
`,['name','url','how']);

const SRC=rows(`
Conquest Capped, códigos|https://conquestcapped.com/guides/gta-6/safe-codes/
GTA Boss, códigos|https://www.gtaboss.gg/gta-6/guides/gta-6-safe-codes
GTABase, cofres|https://www.gtabase.com/gta-6/map/?feature=safe
AlcastHQ, armas|https://alcasthq.com/gta-6-weapons-list/
Output Lag, missões|https://outputlag.com/guides/gta-6-walkthrough-missions/
GAMES.GG, 100%|https://games.gg/grand-theft-auto-vi/guides/gta-6-complete-checklist/
Conquest Capped, perdíveis|https://conquestcapped.com/guides/gta-6/missables/
KeenGamer, escolhas|https://www.keengamer.com/articles/guides/gta-6-all-story-mission-choices-and-consequences/
Vice Vaulted, lugares|https://www.vicevaulted.com/map
Vice Legend, cheats|https://vicelegend.com/en/guide/cheats
GTABoom, 62 cheats|https://www.gtaboom.com/gta-6-cheats-9nd6
GTADB, troféus|https://gtadb.io/gta-6/guides/trophies-achievements
Conquest Capped, dinheiro|https://conquestcapped.com/guides/gta-6/make-money-fast/
GTA Playbook, atualizações|https://gtaplaybook.com/gta6/answers/patch-notes/
`,['name','url']);
