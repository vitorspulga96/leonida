// Terceira camada: roteiro das missões, economia, carros e capítulos.
const CAPS=[
 {n:'Just Like Paradise',l:'Leonida Keys',c:'#2fc8b6'},
 {n:'Paradise Lost',l:'Port Gellhorn',c:'#ff8243'},
 {n:'T**s Ass Drug Money',l:'Vice City',c:'#ff5c8a'},
 {n:'Vice City, Baby',l:'Ocean Beach',c:'#ffc83d'},
 {n:'Top of the World, Ma',l:'O final',c:'#ff5a47'}];

// Missão | passos separados por >
const PASSOS=Object.fromEntries(rows(`
Prologue|Fale com a colega de cela>Siga a guarda até a conselheira>No flashback, renda a caixa e junte o dinheiro>Fuja da polícia
Gone Fishing|Siga o avião de barco e recolha os pacotes>Observe o acampamento com o binóculo e reviste a área>Solte o Donnie na cabana>Volte pilotando o hidroavião até o cais
Gear Up|Fale com Andrew no Chuck's Tackle & Shot>Compre escopeta ou fuzil tático>Resolva com os três Kingfishers lá fora
Just a Scratch|Leve o Ganado ao Joey, na Coastal Auto Care>Conserte o motor e, se quiser, repinte
Lab Fees|Ligue para o Brian e pressione a atendente da Moonstone>Abra a porta escondida: 0420>Pegue a mercadoria>Entregue no depósito do Brian: 7700
Unwanted Attention|Encontre o Cal e vá ao pátio da polícia de Hamlet>Roube o Imponte Phoenix vermelho>Despiste a polícia e passe no Pay 'n' Spray>Entregue na garagem do Brian
Pipework|Siga a Mandy até a cozinha>Pegue o desentupidor>Conserte a pia
Hey Arnold!|Busque o carro do Brian e o Cal>Persiga Arnold de carro e depois a pé>Decida: matar ou poupar
Island Dreams|Leve o grupo de barco até o ponto de mergulho>Guie os clientes e reviste o naufrágio>Solte o Dobbs>Arpoe o tubarão duas vezes
Feng Shui|Pegue uma cerveja>Mude os móveis de lugar com o Cal>Jogue uma partida na TV
Coming Home|Busque Lucia na prisão>Encontre os amigos no Rusty Anchor>Dance e jogue sinuca>Saia da briga no bar
Clean Up After Donnie|Ache o rastreador e fale com o pescador>Vá de barco até a cabana dos Kingfishers>Recupere a carga>Deixe no trailer do Donnie
Buck Me|Fale com a caixa do Fleeca>O banco recusa a conta: abra a BuckMe no celular>Mova dinheiro para a Family Savings
Down to Earth|Lave o barco e embarque no hidroavião>Pouse perto do barco e resolva o tiroteio>Faça três entregas>Guarde a droga e fale com o agente
Clear Skies|Voe acima do avião do Pete>Siga o Donnie e enfrente os motoqueiros>Solte o Donnie no hangar>Fuja de moto até o avião
Day Release|Vá de lancha até o iate>Corrida de jet ski e tiro às garrafas>Escolha o vestido e ache o Mattia>Dance e encerre a noite na piscina
Swamped|Vá com a caminhonete do Brian ao acampamento>Lute para sair e pegue o helicóptero>Perseguição de barco>Resgate a Lori
Don Gone|Pegue a bolsa na cama do Donnie e junte os itens>Carregue o carro e lide com os agiotas>Abra o porta-malas e pegue o revólver>Destrua o carro
Recalibration|Compre cerveja e encontre o Cal no cais>Pesque no barco>Grelhe três pedaços e volte com a Lucia
Tourist Trap|Pegue a bolsa no armário e siga até o carro>Escape da emboscada>Com a Lucia, fuja de barco>Leve Jason ao hospital com o Cal
Home Sweet Home|Entre na casa do Jason e vença os invasores>Pegue a foto do Tomás perto da porta>Saia da casa em chamas sem ser vista>Siga para o hospital
Discharge Time|Ache o Jason no segundo andar>Empurre a cadeira até a saída>Fuja na ambulância>Atire nos perseguidores até o motel
What's in the Bag?|Leia o bilhete>Abra a bolsa do armário
Ambulance Chaser|Persiga a ambulância roubada>Faça ela parar>Destrua o veículo
Just Moved In|Vá à loja Alpha, em frente ao motel>Compre os oito itens
Girls' Trip|Pergunte por analgésicos e fale com a Vicki no quarto 10>Compre os comprimidos por US$ 50>Vá ao Delights e siga a pista até o trailer do Dunk>Resolva com os Kolts no lava-rápido
Moses|Siga o Moses>Escaneie os carros com o WAiNK>Pegue o Slim Jim e abra o Montagne XL>Registre um veículo
Daily Driver|Ache o Crawler '82 perto do Trader's Union>Roube sem amassar>Entregue ao Moses
Slam Dunk|Siga o Dunk até as docas>Entre no escritório e escape dos Kolts>Procure o Dr. Bill>Tiroteio na pista de pouso e volta ao trailer
Breakfast Run|Assalte as lojas em sequência contra o relógio>Um rende, o outro esvazia o caixa>Troque de carro e volte
Coffee Break|Tome café e converse com o Wyman>Escolha o primeiro passeio>A troca de personagem libera aqui
Afternoon Delight|Escolha ajudar ou não o Frankie>Entre na sala do gerente durante o show>Abra o cofre: 2008>Saia do clube
Checking Out|Junte US$ 15 mil na conta corrente>Volte ao quarto e vá até a porta do banheiro>Fuja do motel>Roube outro carro e siga para Vice City
Welcome to Vice City|Encontre Dre'Quan no Jack of Hearts>Conheça a casa>Instale-se no apartamento 201, em Bayside
Dealer's Choice|Pegue a mercadoria com o Tyrone em La Perle>Escolha pura ou misturada>Venda em Crosstown>Leve Dre'Quan a Southside
Dubious Provenance|Vá à Evelyn Andrews Antiques, em Capri>Ache a estátua e negocie com Halifax>Entre na casa da Mayram>Fuja de jet ski
Mami Knows Best|Vá com a Mia à casa da M7>Limpe o gramado e tire o colchão>Atire no jacaré e use a escavadeira>Leve a Mia ao escritório
South Leonida Real Estate|Busque a Mia em Hamlet>Siga o carro da gangue>Proteja a Mia e atire no Viper>Leve ela de volta
Boobie Time|Encontre Boobie em Rockridge>Pegue a bolsa de dinheiro>Persiga os ladrões pelo rio>Vá à tabacaria
Tyrone|Encontre o Tyrone em La Perle>Aceite a pista do kitty litter
Here, Kitty Kitty|Vá ao apartamento do Charles>Pague US$ 20 ou ache outra entrada>Siga até o acampamento em La Perle>Persiga e reviste o Charles
Meet the Heders|Jantar no terraço com Brian e Lori>Vá ao porto e abra o contêiner>Pegue o carro da Guardia>Leve ao depósito
Car Service|Vá à oficina de desmanche em Salton>Roube o Schafter V12>Entregue na Leonida Auto World, em Balsero
Top Billing|Comece nos bastidores do Jack of Hearts>Procure a dupla no Peewees>Entre na festa perto do aeroporto>Corte a energia e tire a Roxy
First Impressions|Vá a Waxman Island>Segure a polícia>Troque para a van em Rialto Islands>Deixe o Raul no Redwood Suites
Crosstown Traffic|Jason segue o barco>Lucia pega o trem e confronta o irmão Guardia>Tome o barco>Pare o trem
Credit Check|Pegue as máscaras com a Andrea>Receba o bloqueador de tinta do Karim>Assalte os três Fleeca>Volte ao apartamento
Steal the Zorrusso for Randy|Instale o Key Cloner no celular>Clone a chave em Ocean Beach>Mantenha a velocidade até destravar>Entregue ao Randy sem amassar
Caught Slipping|Persiga os dois homens a pé>Reviste a bolsa>Guarde o drive no Big House Storage, armário A726
Sinfrontera National Bank|Entre como cliente, sem arma nem máscara>Observe câmeras, guardas e o leitor biométrico>Encontre o Raul
Security Expert|Vá à casa da Nicole Park em Waning Sands>Contorne pelos fundos, colado no Jason>Saia com ela>Leve ao depósito do Raul
Company Property|Siga o Brian até a pista perto de Hamlet>Carregue todas as caixas>Defenda o caminhão>Pouse o avião
Safe Word|Entre na mansão do Gil como manutenção>Pegue o controle do cofre no escritório>Puxe o cofre com o guincho>Entregue ao Felipe e treine
The Missing Link|Encontre Monty em Watson Bay>Pegue a pistola dourada na sala de fotos>Tire ele da festa>Interrogue até o fim
Ride or Die|Entre na loja Eris>Compre o tênis ou vença no basquete>Pegue a chave na área VIP>Fuja com o carro até a Speedshop
Cooties|Vá ao set do videoclipe>Dirija o carro do DWNPLY com a dupla>Recupere o carro>Volte ao estúdio
Hidden Charges|Leve a van até a garagem>Plante as cargas nas três torres>Salte de paraquedas do telhado
Bricked Up|Suba no Venture Apartments, Rockridge>Encontre o Raymond>Leve a bolsa vermelha>Fuja do terceiro andar até o Jack of Hearts
The Cartel Heist|Derrube as torres de celular>Entre no banco e abra o cofre-forte>Pegue as dez pilhas grandes>Fuja no blindado, helicóptero e rodovia
Ocean Beach|Entre no Y Hotel e fale com a Valentina>Suba ao quarto 701>Vá à varanda
Another Life|No flashback, cuide do Tomás>Ligue o rádio da cozinha e dance>Depois, vá ao bar da piscina
Company Cars|Encontre o Santino>Vá à Status Auto Imports, em Bayside>Escolha um carro para cada>Corra com a Lucia até o hotel
Lawyer Up|Vá ao escritório do Abe, em Downtown>Passe pela Sandy>Converse com o advogado e busque o drive
Party Hard|Busque a encomenda do Andrés>Vá ao Mega Mundo>Vença os atiradores na escada>Proteja a família até o heliponto
Heavy Lifting|Entregue o drive ao Raul na casa-barco>Vá ao Ajax Gym e abra o armário>Clone o celular do Nate>Siga os fisiculturistas até o Grand Majestic
Photo/Shoot|Suba ao terraço em Tequesta>Fotografe a dupla do helicóptero>Persiga o carro do Dre'Quan>Resgate na rodovia
Making Gainz|Faça supino e bicicleta com o Nate>Decida sobre os esteroides>Volte à sala de planejamento
Too Much Baggage|Trabalhe no turno das bagagens>Carregue o avião>Plante o clonador
Watch It|Resolva o relógio falso>Lute no telhado da garagem>Encontre o Royce Jones no VYB
Cash Injections|Vá com o Nate à venda em Ocean Beach>Saia da briga no beco>Recupere o carro>Despiste a polícia
Amateur Hour|Encontre o Cisco e vigie o local>Pressione o diretor>Perseguição curta e volta à academia
Dirty Work|Jason entra como cliente>Lucia fotografa do lado de fora>Entregue as fotos
Adventures in Babysitting|Acompanhe o Andrés no The Vault>Tiroteio no clube>Perseguição de carro>Derrube os helicópteros com a metralhadora
Fresh Evidence|Entre à noite na mansão do Dante Fresh>Desça ao porão e pegue as fitas>Saia, cuidado com o tigre
Child's Play|Vá à entrega do resgate na fábrica>Lucia chega ao menino e Jason cobre>Fuja em perseguição
Power Play|Lucia dirige o carro-forte>Jason fotografa os planos no esconderijo>Enfrente a polícia>Fuja pela rodovia
Close Surveillance|Siga Cisco e Nate com o drone>Vá ao apartamento do Omar>Plante seis câmeras>Recupere o drone
Delivery Method|Pegue o disfarce de entregador>Entre na segurança do aeroporto>Conecte os dois drives>Saia sem ser visto
Team Building|Vá com o Kordell ao armazém>Vença a luta na gaiola>Vá ao bar na beira da água
Fully Catered|Encha as malas com dinheiro falso>Atravesse o telhado sem ser visto>Roube o caminhão de comida>Leve a Rockridge
Headliners|Escolha os convidados VIP>Resolva os problemas da inauguração>Vença a luta contra Bush>Fique no clube
VCIA Takedown|Lucia entra pelo terminal>Jason vai pelo telhado e pela pista>Execute o golpe e fuja no caminhão>Pegue a LMG do Francisco
Sunset|Pegue o bilhete na recepção do Y Hotel>Vá à casa-barco do Raul>Tiroteio nas docas>Fuja de barco
Starting From Zero|Encontre a Andrea no Aqua Stadium>Esvazie o depósito em Crosstown>Recupere o drive
Bird in the Hand|Reconheça a base do alto>Salte e entre pelo esgoto>Roube o helicóptero em Mile Zero>Voe de volta sob ataque
Taking Liberties|Encontre Giorgio no spa da cobertura>Siga até o escritório>Ouça a proposta do perdão
Doggie Bag|Entre no navio com munição não letal>Ache o Rocco e use o biscoito>Carregue ele até o helicóptero
VC Baby|Escolha ajudar ou não o Mattia>Distraia e pegue a chave>Corra até o hospital
Operation Savage Glory|Lucia prepara a ponte>Destrua o carregamento rival>Entre na base pela água>Fuja na rede sob o helicóptero
Protective Custody|Pague o Abe e salve antes>Jason e Lucia são separados>Atravesse Hamlet lutando>Decida sobre Méndez
The End of the Road|Suba a torre com apoio aéreo>Escape do guindaste e da garagem>Perseguição final>Faça a última escolha
`,['name','p']).map(x=>[x.name,x.p.split('>')]));

// Missão | mínimo | máximo | observação. Valores em dólares do jogo, relatados por jogadores.
const PAGA=Object.fromEntries(rows(`
Gone Fishing|100|220|Depende de como você se sai
Lab Fees|600|600|Chega depois, na caixa de correio
Unwanted Attention|150|150|
Hey Arnold!|0|1200|As fontes divergem: US$ 1.200 ou nada
Island Dreams|400|400|
Buck Me|100|100|Bônus de boas-vindas
Clean Up After Donnie|600|600|Chega depois, na caixa de correio
Down to Earth|0|500|Mais US$ 800 vendendo a sobra ao Donnie
Clear Skies|0|1400|US$ 600 do Brian e US$ 800 do Donnie
Swamped|0|1000|Valor aproximado
Girls' Trip|50|50|
Daily Driver|910|1750|Cai se amassar
Slam Dunk|1700|1700|Mais o que você saquear
Afternoon Delight|10000|10000|
Dealer's Choice|1500|1500|Vendendo a mercadoria pura
Dubious Provenance|2500|2500|Valor aproximado
South Leonida Real Estate|2000|2000|Chega muitos dias depois
Car Service|3000|3000|
First Impressions|3000|3000|
Crosstown Traffic|3000|3000|
Credit Check|6000|6000|
Steal the Zorrusso for Randy|20250|31250|O bônus de US$ 10 mil exige carro inteiro
Safe Word|1500|1500|No cofre de treino
Bricked Up|3500|3500|Só se levar a bolsa vermelha
The Cartel Heist|100000|150000|US$ 150 mil com as dez pilhas
Photo/Shoot|6000|6000|
Amateur Hour|1000|1000|
Fresh Evidence|10000|10000|
Child's Play|30000|30000|
Power Play|40000|40000|
Headliners|0|50000|Depende dos convidados VIP
VCIA Takedown|250000|250000|O maior pagamento da história
Operation Savage Glory|50000|50000|
`,['name','a','b','o']).map(x=>[x.name,{a:+x.a,b:+x.b,o:x.o}]));

// Métodos de ganho | capítulo | mín | máx | unidade | exige | risco 1 a 4 | dica | categoria no mapa
const GANHOS=rows(`
Assaltar lojas|1|200|2000|por loja||2|A polícia sempre é chamada. A loja fecha por alguns dias do jogo|store
Esconderijos de gangue|1|1400|32000|por operação|Silenciador ajuda muito|3|Voltam depois de um tempo. A droga vale mais que o cofre|gang
Vender carros ao Moses|2|1000|2000|por carro|Missão Moses|1|Só sem rastreador. Escaneie antes e não amasse|fence
Demolition derby|2|3800|6300|por vitória||1|Dinheiro limpo, em Ambrosia. A pista em oito paga mais|race
Vender no Pay 'n' Spray|3|2000|4000|por carro|Capítulo 3|1|Aceita rastreador comum. Até 3 carros a cada 24 h do jogo|spray
Lista do Randy|3|3150|21250|por carro|Key Cloner|3|Bônus de até US$ 10 mil com o carro inteiro|request
Joalherias|3|10000|25000|por loja|Serviços de joias da Yasmani|3|Desligue a segurança nos fundos antes de quebrar as vitrines|smash
Caixas com guincho|3|7000|13000|por caixa|Guincho (US$ 1.700) e bloqueador de tinta|3|Yasmani marca três caixas com bônus por dia|towatm
Bancos pequenos|3|5000|45000|por banco|Credit Check|3|São 14. O valor aparece no mapa do jogo|bank
Cofres-fortes|4|65000|205000|por banco|Missão opcional do fim do capítulo 4|4|São 8. Quatro estrelas na hora. O melhor dinheiro do jogo|bank
`,['name','ch','a','b','un','req','ri','how','cat']);

// Gastos da história | capítulo | valor | obrigatório? | nota
const CUSTOS=rows(`
Colar da Lucia|1|475|n|The Siren's Chest. Melhora o relacionamento e se perde depois
Diárias do motel|2|900|n|Ou deixe o colar como garantia
Dívida do motel|2|900|s|US$ 1.080 se a Linda precisar cobrar no quarto
Saldo para sair do motel|2|15000|g|Não é gasto: precisa estar na conta corrente
Ajuda à Lorena|3|5000|n|Melhora o relacionamento
Segunda ajuda à Lorena|3|5000|n|Melhora o relacionamento
Tênis do DWNPLY|3|1580|n|De graça se vencer no basquete
Honorários do Abe|4|75000|s|Deixe na conta corrente, não na poupança
Honorários finais do Abe|5|150000|s|Antes da penúltima missão
Poupança da família|5|2000000|g|Condição do melhor final. Não dá para sacar
`,['name','ch','v','t','how']);

const GARAGENS=rows(`
Mitchel Auto Center|Port Gellhorn|5000|garage-002
Persistence Road Garage|Belville|9500|garage-005
7th Avenue Garage|Salton|15000|garage-003
Store n' Bolt|Ambrosia|21000|garage-009
Wyatt Motors|Ambrosia|27000|garage-006
Vela Rota Drive Garage|Capri|30000|garage-004
Bonita Court Garage|Washington Beach|42500|garage-007
Atlantic Court Garage|Ocean Beach|50000|garage-008
`,['name','area','v','pin']);

// Carro | velocidade | aceleração | rastreador | registro | venda | onde | termo de busca no mapa
const CARROS=rows(`
Thrax do Andrew Node|9.2|8.9|Nenhum|70000||Mansão em Starfish Island, depois das 10 pichações No Flusher|Andrew Node's Thrax
Emerus Black Widow|8.9|8.6|Comum|29900||Contêiner amarelo no porto. Precisa da ferramenta de corte do capítulo 3|Black Widow Emerus
Emerus Seaspray|8.9|8.6|Avançado|59900||Garagem da casa azul-escura, noroeste de Capri|Seaspray Emerus
Emerus Honeycomb|8.9|8.6|Avançado|59900||Locadora de exóticos no sul de Crosstown|Honeycomb Emerus
Truffade Thrax|8.7|8.6|Avançado|100000|21250|Reboque no Boone Speedway ou Dalton Island|Truffade Thrax
Status RSX|8.7||Avançado|||Guincho perto do Gellhorn Raceway|Status RSX
Dolce Vita RSX|8.6|8.7|Comum|40650||Garagem de villa, norte de Vespucci Island|Dolce Vita RSX
Vitello Dante's|8.6|8.9|Avançado|43750||Garagem fechada, sudoeste de Starfish Island|Dante's Vitello
Emerus Royal Ruby|8.6|8.4|Nenhum|29900||Garagem aberta da Vespucci Mansion, chave dentro|Royal Ruby Emerus
Furia Dragon Gate|8.5||Comum|||Manobrista do Y Hotel, no capítulo 4|Dragon Gate Furia
Emerus Purple Drank|8.5|8.4|Nenhum|29900||Contêiner no Chatfield Storage, Waxman Island|Purple Drank Emerus
Comet Class Act|8.5|8.4|Avançado|34250||Primeira mansão depois do portão de Starfish Island|Class Act Comet
Vitello Splattered|8.4||Avançado|||Costa norte de Capri|Splattered Vitello
Zorrusso Tsunami|8.3|8.6|Avançado|87400||Garagem de mansão, sudeste de Peacock Estates|Tsunami Zorrusso
Gauntlet Devil's Rope|8.3|8.3|Nenhum|8500||Hog Stars Garage, em Ambrosia. Já vem com nitro|Devil's Rope Gauntlet
Infernus Gold Rope|8.3||Avançado|34750||Garagem aberta, norte de Ambrosia|Gold Rope Infernus
Progen Emerus|8.3|8.3|Avançado|59900|19900|Carro de rua|Progen Emerus
Pegassi Vitello|8.2|8.4|Avançado|43750|17150|Waning Sands, Capri e Starfish Island|Pegassi Vitello
Gauntlet Hellfire|7.8|7.8||28400|9200|Carro de rua|Gauntlet Hellfire
Piccia Furia|7.8|8.2|Avançado|66250|20950|Peacock Estates e Vespucci Island|Piccia Furia
Pfister Comet S2|7.7|8.0||31250|15000|Carro de rua|Comet S2
Pegassi Tempesta|7.6|7.8|Avançado|38750|16300|Vespucci Island e Tallaloko|Pegassi Tempesta
Moto Alvino Burnished|7.6|8.3|||| Garagem aberta em Starfish Island|Burnished Alvino
Granforma Zorrusso|7.5||Avançado|87400|21250|Ocean Beach|Granforma Zorrusso
Grotti Itali RSX|7.5||Avançado|40650|16600|Bayside|Itali RSX
Pegassi Infernus '96|7.1||Avançado|34750|17160|Pátio da polícia de Crosstown|Infernus
Albany V-STR|7.0|||14750||Bom para o orçamento|V-STR
SUV Toros Charred|||Nenhum|8950|20950|La Perle Trap House. O SUV mais rápido, quatro lugares|Charred Toros
Karin Intruder|5.5|||2750||O mais barato que ainda anda bem|Intruder
`,['name','v','ac','tr','reg','sell','how','pin']);

const BANCO=rows(`
Dinheiro no bolso|US$ 20 mil por personagem|Some se você morrer ou for preso. Deposite sempre
Conta corrente|US$ 15 mil, depois 100 mil, 500 mil e 2 milhões|O limite sobe com a história. Morrer cobra uma taxa pequena
Family Savings|Metas de 5 mil, 100 mil, 500 mil, 1 milhão e 2 milhões|Nunca se perde, mas não dá para sacar. Cada meta paga juros: US$ 2 mil na primeira e US$ 200 mil na última
Desconto de 20% nas garagens|Vem com o nível Gold do BuckMe|As fontes divergem sobre como ele abre: Credit Check ou poupança. As oito saem por US$ 160 mil em vez de 200 mil
`,['name','v','how']);

const NOVATOS=rows(`
L3 + R3|LS + RS|Foco: destaca guardas, pistas e códigos
L2 + Quadrado|LT + X|Ameaçar o atendente para ele dizer o código do cofre
R1 com binóculo|RB com binóculo|Estudar um animal, sem caçar
Direcional para cima|Direcional para cima|Abrir o celular
`,['ps','xb','how']);
