// O nosso relato de cada missão. Texto original: contexto, leitura do momento difícil e o que costuma dar errado.
// Parágrafos separados por linha nova. Nada aqui repete a ficha, que traz passos, truques e escolhas.
const RELATO={
'Prologue':`O jogo começa com a Lucia presa e usa a conversa com a conselheira para contar como ela foi parar ali. É mais cena do que ação, mas já ensina três coisas que você vai usar até o fim: focar em uma pessoa para falar com ela, seguir alguém sem perder de vista e ameaçar com a arma sem atirar.
O assalto à loja de empréstimos é o único trecho com pressa. Um cliente tenta segurar a Lucia, e basta responder aos botões. Depois vem a fuga, que parece um teste de habilidade e não é: a história precisa que ela seja pega. O motivo aparece logo em seguida, e é ele que explica quase tudo o que ela faz no resto do jogo.`,
'Gone Fishing':`Parece trabalho de pescador e termina em resgate. Você pilota devagar para o Cal recolher pacotes, a troca no pântano dá errado e Donnie fica nas mãos dos Kingfishers. É aqui que o jogo entrega quase todos os sistemas de uma vez: barco, binóculo, furtividade, briga, cura, avião e carro.
O acampamento pode ser resolvido no silêncio, e vale a pena tentar, porque a primeira impressão do seu perfil criminal nasce nesta missão. Espere o guarda se afastar da cabana antes de entrar. O grandalhão que aparece lá dentro só vence quem ataca sem parar.
O pouso na água assusta na primeira vez. Reduza bem antes do marcador rosa, encoste de leve e siga como se fosse um barco até a marina.`,
'Gear Up':`Uma ida à loja que vira emboscada. A compra em si é a decisão da missão: a escopeta cabe no bolso de quem acabou de começar, e o fuzil tático pede mais dinheiro, mas acompanha você por bem mais tempo.
Como a caminhonete chega assim que você põe o pé para fora, equipe a arma nova ainda no balcão e use a porta como cobertura. São só três homens. Se der errado, você acorda em casa com a missão concluída, então não vale recarregar o save por causa disso.`,
'Just a Scratch':`O Ganado é o carro do Jason e, por enquanto, o único seu de verdade. O Joey dá o conserto e a pintura, e a missão existe para mostrar como funciona o menu da oficina, que é grande e intimida.
Entre com o carro, escolha o motor completo, passe na cor e pronto. A tentação é gastar em peças. Segure: daqui a algumas horas a história tira este carro de você. O gesto conta mais do que o desempenho, porque a Lucia repara no carro arrumado quando sai da prisão.`,
'Lab Fees':`Brian quer o aluguel de uma lojinha de lembranças que esconde um laboratório. A porta trancada confunde muita gente: não há nada para arrombar, o jogo espera que você pegue o telefone e ligue para o Brian.
Lá dentro, o caixa diz que não tem dinheiro e puxa um taco. Vire a situação, e ele oferece mercadoria como pagamento. É a primeira vez que uma senha aparece no cenário, anotada em um bloco na própria sala, e esse hábito de olhar mesas e paredes vai render cofres pelo jogo inteiro.
O dinheiro não cai na hora. Sem conta em banco, Jason recebe pela caixa de correio de casa.`,
'Unwanted Attention':`Um Phoenix vermelho foi apreendido com um pagamento do Brian no porta-malas. O trabalho é tirar o carro do pátio da polícia de Hamlet, e o Cal vai junto para apresentar o rádio policial.
O caminho tranquilo é por cima: cerca, contêineres e salto para o fundo do pátio. O carro está preso a um guincho, então são duas trocas rápidas de veículo, e o portão demora a abrir. Aceite que a polícia vai ver você nessa hora. O que decide a fuga é não bater: quebre a linha de visão em duas ou três esquinas e só então acelere.
O final é uma aula disfarçada. A polícia guarda na memória a roupa e o carro, e trocar os dois é o que encerra uma perseguição de verdade.`,
'Pipework':`Comédia pura. Mandy não paga o aluguel enquanto a pia não funcionar, e Jason vira encanador. Não há como falhar, só como demorar: ela leva você primeiro ao quarto e tem muito assunto.
O desentupidor está no banheiro em frente, e ele sozinho não resolve. Depois de bombear, aparece a chave inglesa para soltar o cano. Na saída ela joga uma caixa de charutos na rua. Não vá embora sem olhar para o chão.`,
'Hey Arnold!':`Arnold vendia para o Brian e parou de atender. A conversa em Maroon Key azeda em segundos e vira uma perseguição por Key Lento, com motos atirando em você.
Divida a atenção em duas: primeiro os motoqueiros, que tiram sua vida, depois a caminhonete. Quem acerta o pneu ainda na ponte pula boa parte da corrida. Quem não acerta segue até as docas a pé. As rampas do caminho já valem como saltos na coleção.
A decisão final pesa mais na consciência do que na história. Arnold some do jogo de qualquer jeito, e o que fica é a marca no perfil do Jason.`,
'Island Dreams':`Kenton vende passeio de mergulho e caça tesouro escondido. Os três clientes de despedida de solteiro são o disfarce, e você é o guia.
Debaixo d'água o segredo é paciência. Circule o naufrágio por fora com o detector na mão e deixe a luz dizer se está quente ou frio. O ar dura muito mais do que parece. Quando o terceiro tesouro sai, um dos clientes fica preso e o clima muda de vez.
O tubarão é a única urgência da missão. O arpão precisa já estar equipado quando você solta o Dobbs, porque procurar a arma na roda com o bicho vindo é o jeito mais comum de perdê-lo.`,
'Feng Shui':`Uma noite de sofá antes de a vida mudar. Cal ajuda a arrumar a sala para a chegada da Lucia, muda de ideia várias vezes sobre a mesinha e depois propõe videogame.
Aproveite para respirar: as escolhas não têm peso e os dois joguinhos não têm final. O valor está no que a missão destrava, porque a ligação da prisão chega na manhã seguinte. Se você quer receber a Lucia com a casa pronta e o relacionamento alto, este é o momento de conferir o que ainda falta consertar.`,
'Coming Home':`É a missão que define como o casal começa. Tudo o que você fez antes aparece aqui: a roupa no porta-malas, a casa consertada, o colar, as compras. Fazer as cinco tarefas opcionais antes de ir à prisão coloca o relacionamento quase no topo já na largada.
A noite no Rusty Anchor é longa e cheia de pequenas interações. Leve as duas cervejas para fora, dance, converse e preste atenção no Mattia, porque o convite dele move o resto do capítulo. A sinuca nunca termina: um grupo de soldados interrompe.
Na briga, defender vale mais do que bater. E quando a polícia chega, correr é obrigatório, porque a Lucia acabou de sair e não pode ser pega.`,
'Clean Up After Donnie':`O rastreador de um pacote perdido apita no pântano perto de Hamlet. O pescador no cais já entrega a história: a gangue abriu e levou o conteúdo rio abaixo.
É uma missão curta e boa para treinar chegada por barco. Desligue antes da cabana, escolha de que lado descer e resolva os três guardas um de cada vez. Na volta, siga pela água até o trailer do Donnie. Não estranhe a conta vazia no fim, porque o pagamento aparece depois na caixa de correio.`,
'Buck Me':`Lucia precisa de um lugar para receber o salário do serviço comunitário, e o banco não quer saber dela. A saída é o aplicativo BuckMe, que passa a ser o centro da sua vida financeira.
Guarde duas ideias. A conta corrente protege o dinheiro da morte e da prisão, então deposite sempre que passar por um caixa eletrônico. A Family Savings é outra coisa: um cofre sem volta, que premia por metas e é a única reserva que atravessa a virada de capítulo. Ser honesto com a Lucia sobre as economias também rende.`,
'Down to Earth':`O dia começa com uma mangueira de pressão e acaba com droga escondida na máquina de lavar. É a primeira vez que o casal trabalha junto, com Lucia no avião e Jason na linha.
O encontro em Bobcat Bay já nasce torto, porque ninguém avisou que era preciso pagar. Prepare a mira para braços e pernas se quiser manter o perfil limpo. As duas primeiras entregas são tranquilas e a terceira é jogada em pleno voo, porque a Guarda Costeira desconfia.
De volta à casa há um relógio invisível: o agente da condicional está chegando. Esconda tudo primeiro e só depois vá ajudar a Lucia na conversa. No fim ela ensina o Jason a meditar. Aceite, porque aquele ponto some junto com a casa.`,
'Clear Skies':`Donnie diz que é só acompanhar um avião. É claro que não é. O voo tem um truque simpático: ficar colado em cima do Pete para que o radar veja um ponto só.
Em terra, os motoqueiros da Final Chapter levam o Donnie e a missão vira um tiroteio em três etapas: pista, prédio e pista outra vez, agora com ele solto e exposto. Nessa última parte, fique mais perto dele do que da cobertura, já que perdê-lo joga você de volta.
Quando aparecer a moto, mude a cabeça. Não é mais combate, é fuga, e os inimigos não acabam. Vá direto para o ponto de encontro.`,
'Day Release':`Mattia tira a tornozeleira da Lucia e apresenta ao casal a vida que o dinheiro dele compra: iate, jet ski, carro esportivo, boate e festa em hotel. É a missão mais festiva do capítulo e quase não tem perigo.
O personagem muda várias vezes, então leia o objetivo antes de sair andando. Achar o Mattia no iate é o ponto em que mais gente se perde: desça até o fundo do barco, não procure no convés. No caminho, o casal encostado na grade do convés do meio tem um presente que não volta.
Os gestos de carinho são o que importa por aqui. Subam juntos no jet ski, deem as mãos e deixem a corrida para quem se importa com ela.`,
'Swamped':`Uma conversa de paz com os Kingfishers que nunca foi de paz. O que há no chiqueiro muda o tom do jogo, e dali em diante a missão não solta mais.
São três ritmos seguidos. No acampamento, siga o Brian e avance de cobertura em cobertura. No helicóptero, seu alvo é quem está no chão perto da Lori. No barco, a distância é tudo: longe demais o salto não aparece, e perto por tempo demais o motor não aguenta os tiros. Aproxime firme, encoste e pule.
Antes de entrar na marina, venda tudo o que tiver ao Donnie e termine o que ele pediu. Depois não dá mais.`,
'Don Gone':`Uma missão silenciosa e triste. Brian quer que pareça que Donnie viajou, e cabe ao Jason desmontar a vida dele em seis objetos.
O Foco acende o que precisa ser recolhido. Ouça a mensagem do celular sem pressa. Na saída, três soldados cobram uma dívida, e correr para o carro é mais simples do que brigar. A regra de ouro é abrir o porta-malas antes de dar fim no carro: há um revólver único lá dentro, e o jogo não avisa.`,
'Recalibration':`Uma tarde de pesca para animar o Cal e, sem alarde, o último momento livre do capítulo. A missão começa ao entrar em casa, então só volte quando tiver terminado o que queria.
A pesca é um cabo de guerra: puxe para o lado contrário ao do peixe e recolha quando ele cansar. Na grelha, vire as três peças até a cor mudar dos dois lados. O silêncio da Lucia no fim não é por acaso.
Confira a lista antes de aceitar a carona: rum da Shirley, meditação na varanda, poupança em dia e um save em espaço separado.`,
'Tourist Trap':`Buscar uma bolsa num armário por uma boa grana. A caminhada até o fundo do centro de visitantes é longa de propósito, e a volta já é outra história.
A cena do interrogatório explica quem é o capitão Méndez. Quando o controle passa para a Lucia, lembre que ela não tem a vida nem o Foco do Jason: um passo de cada vez, sempre com parede ao lado. No cais, você arrasta o Jason com uma mão e atira com a outra, o que deixa a mira ruim. Atire para afastar, não para limpar.
Não se cobre pelos policiais desta missão. O roteiro não desconta do perfil.`,
'Home Sweet Home':`Lucia volta para pegar o básico e encontra a casa revirada e em chamas. Não dá para salvar o dinheiro, e tentar é perder tempo.
Vença os dois invasores, pegue a foto do Tomás ao lado da porta e saia. Do lado de fora a missão vira esconde-esconde em Key Lento, à noite. Agachar e cortar por quintais funciona melhor do que roubar o primeiro carro e chamar atenção. Se quiser a jaqueta da Andy, ligue para ela e chegue até o carro sem ser notada.`,
'Discharge Time':`Jason está em uma cadeira de rodas, Lucia empurra e você atira. O hospital é curto, mas a mecânica é única: cada disparo de escopeta desloca a cadeira, então espere ela parar antes do próximo tiro.
Quando os cilindros explodem, a cena parece perdida. Rasteje até a escopeta e aguente alguns segundos. A Lucia resolve com uma ambulância, do jeito dela. O trecho final é tiro de dentro do veículo, e motoristas e pneus acabam com a perseguição mais rápido do que os atiradores.`,
"What's in the Bag?":`Um capítulo novo, um quarto de motel e a cara do casal na televisão. Dura poucos minutos e serve para mostrar o tamanho do problema: uma estatueta, um bilhete estranho e um disco que eles não conseguem abrir.
Repare nos dois objetos, porque eles voltam. A partir daqui você joga com a Lucia, que cuida do Jason, faz as contas e aprende a se virar sozinha.`,
'Ambulance Chaser':`A ambulância da fuga é a prova que liga os dois ao hospital, e alguém acabou de roubá-la do celeiro. A perseguição de quadriciclo pede calma. Você não precisa alcançar, precisa não perder.
Ela para sozinha contra uma árvore. Dali é gasolina e fogo, ou um tiro bem dado de longe no cilindro de trás. Afaste-se antes, e continue andando depois. A missão é opcional e tem prazo escondido, então resolva assim que ela surgir.`,
'Just Moved In':`Oito compras na loja em frente ao motel. Parece encheção, mas cumpre três papéis: melhora o relacionamento, mostra que pegar da prateleira já é pagar e abre a próxima missão.
Se algum item não aparecer, ligue o minimapa nas opções de interface. Com as sacolas na mão, volte ao quarto.`,
"Girls' Trip":`A busca por analgésicos vira um tour por Port Gellhorn com a vizinha Vicki ao lado. Primeiro golpe: os comprimidos dela não são o que Lucia pediu. A bronca rende uma aliança.
O caminho passa pela boate, pelo trailer do Dunk e pelo estaleiro até chegar ao lava-rápido, onde está a única decisão que importa. A gangue Kolt quer briga, e a resposta calma, repetida, tira você de lá sem um soco e com ponto no perfil. Depois é seguir o carro do Dunk até ele se atrapalhar sozinho.
Ao terminar, passe no Delights para ver a Vicki no palco. É cena única.`,
'Moses':`Aqui nasce a sua carreira de ladra de carros. Moses explica a regra que vale até o fim do jogo: o que manda não é o carro, é o rastreador.
Escaneie antes de tocar. Sem rastreador, dá para vender ou registrar. Com o comum, a polícia sabe de onde ele saiu. Com o avançado, só bem mais tarde. O Slim Jim é um minijogo de encaixe: gire devagar e segure quando a cor mudar.
Prefira carros sozinhos no fundo de estacionamentos, longe de testemunhas. E pense bem antes de registrar, porque cada vaga extra custa uma garagem.`,
'Daily Driver':`A primeira encomenda. Moses manda a foto de um jipe branco de 1982, e ele está bem no meio de um terreno vigiado, perto do velho Trader's Union.
Lutar é perda de tempo. Chegue por onde houver menos gente, corra, ligue e saia. A parte difícil vem depois: o bônus depende da lataria, então dirija como se o carro fosse seu. A recompensa de verdade é a garagem que ele dá em seguida.`,
'Slam Dunk':`Dunk promete o remédio certo por meio de um médico aposentado, e a promessa passa pela gangue Kolt. É a maior missão do capítulo e termina em guerra.
Nas docas, a tensão é proposital. Acompanhe o homem a pé em marcha lenta e já pense na ré, porque é de ré que você vai sair. A pista de pouso é o prato principal: comece pelos que estão fora, use as paredes dos hangares e limpe cada sala antes de seguir.
Chegue com munição e cura no máximo. E não saia sem revistar o doutor.`,
'Breakfast Run':`Jason está de pé, e os dois voltam a trabalhar em dupla. São assaltos em sequência com um relógio na tela, que assusta mais do que aperta: um minuto sobra para apontar, ameaçar e recolher.
O jogo ensina aqui o jeito eficiente de roubar loja, com um segurando a sala e outro no caixa. Na fuga, esqueça o asfalto. A polícia se atrapalha em trilha de terra.`,
'Coffee Break':`Um café de dois dólares e uma conversa sobre o próximo passo. Não importa qual plano você escolhe, todos aparecem no mapa.
O que importa é o que vem junto. Agora você troca de personagem quando quiser, dá ordens ao parceiro e tem quatro trabalhos abertos de uma vez. É o melhor momento do capítulo para explorar, juntar dinheiro e conhecer Bret, Billy e os penhores antes de pensar em Vice City.`,
'Afternoon Delight':`Vicki quer roubar o próprio chefe, na noite em que só entra mulher. Lucia passa pela porta, Jason pela cerca, e dentro do camarim surge a pergunta: ele sobe no palco ou não?
Dançar transforma a missão em comédia e acrescenta um resgate. Recusar é mais direto e deixa os motoqueiros mais agressivos na saída. O prêmio é igual, então escolha pela cena que você quer ver.
O alarme é inevitável assim que o cofre abre. Recarregue antes de digitar o código e já saiba por qual porta vai sair.`,
'Checking Out':`O motel foi descoberto. A missão só nasce com quinze mil na conta, e isso é um aviso: ela fecha a região e leva o casal embora.
Pegue a escopeta da cama, atravesse o pátio e não deixe a Lucia para trás, porque ela lembra. A parte de moto pede limpeza, já que uma queda pode bagunçar o objetivo. Quando puder pular para o carro do Jason, a missão vira tiro em pneu até o horizonte de Vice City aparecer.
Use as granadas guardadas. Não há prêmio por levá-las na mala.`,
'Welcome to Vice City':`A cidade grande recebe você sem inimigos. Dre'Quan, amigo de escola do Jason, abre as portas do Jack of Hearts e apresenta Boobie Ike, que empresta um apartamento e deixa claro que favor se paga.
Aproveite para se localizar. O Jack of Hearts, o apartamento 201 e a garagem coberta viram o seu triângulo pelos próximos dias. Assim que puder, volte a pensar em carros, porque agora os de rastreador comum também têm comprador.`,
"Dealer's Choice":`O aluguel do apartamento vem na forma de uma entrega. Tyrone oferece dois produtos, e a escolha entre puro e misturado define só o clima da venda. Com o puro, o comprador testa, aprova e paga. Com o outro, ele percebe.
Deixe a conversa andar no ritmo dela, porque fechar negócio sem violência melhora o perfil. Na volta aparece um homem que quer a bolsa e não aceita resposta. Resolva com as mãos e siga.`,
'Meet the Heders':`Um jantar caro com Brian e Lori, e uma encomenda servida na sobremesa. A primeira metade é conversa de casal, com chances pequenas de agradar a Lucia. A segunda é um roubo no porto.
Não perca tempo abrindo contêiner por contêiner. O certo está no alto da pilha central, e o caminho é escalar. Quando o caminhão sai com o carro dentro, pegue a primeira moto, fuja da linha de tiro andando em curva e cole na traseira para saltar.
O carro que sai dali é rapidíssimo. Uma reta de rodovia basta para sumir da polícia.`,
'Dubious Provenance':`A estatueta da bolsa precisa de um especialista, e o caminho passa pelas lojas elegantes de Capri. A missão vem em três partes espalhadas, com dias entre elas, e é fácil esquecer que ela existe.
Halifax pede confiança e dá o relógio como garantia. Entregar a peça parece ingênuo e é o que rende mais: abre a investigação na loja, no motel e a perseguição final. Para entrar no antiquário à noite, os fundos e o telhado baixo são mais discretos do que a porta.
A caçada muda de veículo o tempo todo. Quando o controle passa para a Lucia, pare o carro, ligue o Foco e acerte a perna. É assim que ela termina.`,
'Mami Knows Best':`Mia virou corretora de imóveis e a primeira casa é um desastre. Você limpa o quintal, tira um colchão da piscina e descobre um morador com dentes.
O susto do jacaré é a única hora em que errar custa caro. Tenha a pistola à mão quando mexer na piscina. Depois, os vizinhos da gangue M7 passam do limite, e a escavadeira do outro lado da rua dá a resposta. Fechar a pá em volta dos carros é tão divertido quanto parece.`,
'South Leonida Real Estate':`Outra visita da Mia, dessa vez com clientes que ela não escolheu. A gangue leva a mãe da Lucia, e você precisa seguir sem ser notada. Olhe para a seta acima do carro: branca está ótimo, amarela é sinal para tirar o pé.
A parte estranha e ótima é virar motorista dos sequestradores em um tour de casas. Mantenha o carro inteiro. Quando Viper estraga o negócio, você só tem a pistola básica, então a primeira tarefa é tomar uma arma melhor de quem cair.
No fim ele usa a Mia como escudo. Ele fala demais, e é essa a sua janela.`,
'Tyrone':`Uma conversa no sofá. Tyrone gostou do Jason, promete bons preços e quer saber quem fabrica a Kitty Litter, a droga nova que ninguém rastreia.
Não há o que fazer além de ouvir, mas a missão importa pelo que vem depois: ela abre uma investigação com vários laboratórios, um troféu e o melhor comprador de drogas da cidade.`,
'Here, Kitty Kitty':`A pista é Charles, que deve dinheiro e sumiu. O homem na porta do prédio vende a informação por vinte dólares. Dá para achar sozinho, olhando os papéis no quarto dele, e o resultado é o mesmo.
No prédio ocupado, guarde as armas. Quem está ali não é seu inimigo, e soco resolve. Assim que vê o Jason, Charles dispara escada acima. Não tente cortar caminho: siga até o topo, e o próprio desespero dele encerra a corrida. Falta só descer e revistar.`,
'Car Service':`Raul se apresenta por mensagem e testa você com um Schafter dentro de um ferro-velho. É a missão que melhor recompensa quem observa antes.
Abra o porta-malas do carro ao lado e leve a pistola silenciosa. Suba na van branca, ganhe o telhado e conte: dois no meio, dois nos portões e um cachorro. Dá para descer ao lado do carro sem acordar ninguém. Um tiro alto muda tudo, porque os reforços fecham as saídas.
Saindo limpo, a viagem até Balsero é tranquila e abre a porta do Randy.`,
'Top Billing':`As Real Dimez brigaram e a Roxy fugiu para uma festa com o homem errado. Você junta o grupo, para para comer no meio do drama e chega à casa com um plano de dois personagens.
Com a Lucia, a porta do quarto está bloqueada por alguém que não se move. A solução é o cachorro preso na cozinha. Com o Jason, a caixa de energia da esquina apaga a festa. Dentro do quarto, Kamal levanta uma vez só.`,
'Boobie Time':`Motorista por um dia. Boobie faz cobranças, você espera no carro, e no meio do caminho alguém leva a bolsa de dinheiro.
A perseguição de jet ski pelo rio é longa, e atirar em movimento gasta munição à toa. Só não perca os ladrões de vista. Eles entram em um beco sem saída e começam a girar, e aí a mira fica fácil. O fechamento apresenta Yasmani, que paga melhor por joias e notas marcadas e comanda uma das linhas mais lucrativas do jogo.`,
'First Impressions':`Raul liga pedindo carona e esquece de dizer que a polícia vem junto. A missão alterna entre atirar com o Jason e dirigir com a Lucia, e cada metade pede uma cabeça.
Atirando, escolha motores e pneus: o carro para igual e o seu perfil agradece. Dirigindo, a referência é a ponte aberta para Rialto Islands. Entre nela sem frear, que o salto deixa todos para trás. No estacionamento, saia do carro na hora e suba na van.`,
'Caught Slipping':`Alguém entrou no apartamento e saiu correndo em duas direções. É uma missão curtíssima, com um personagem para cada ladrão.
Correr atrás é divertido por uns dez segundos. Depois, pare, ligue o Foco e mire na perna. O resto é levar o que interessa para um depósito alugado, o que mostra que o disco vale mais do que eles imaginavam.`,
'Crosstown Traffic':`Barco, metrô, moto e helicóptero na mesma missão, com o casal em lugares diferentes. Tanto faz por qual dos dois você começa.
A Lucia trabalha no trem, de mãos vazias: avance pelos vagões, encurrale o irmão Guardia e faça ele ligar. O Jason persegue os barcos pela margem e termina no leme de um deles. Quando a gangue e a Guarda Costeira chegam juntas, abra os bancos traseiros, porque há fuzil e colete ali.
Mire sempre em quem pilota. Barco sem piloto bate sozinho, e helicóptero também.`,
'Credit Check':`A equipe do Raul está completa e o teste é roubar três agências seguidas. Cada uma ensina um pedaço do assalto grande.
Na primeira, renda os guardas antes de pensar em dinheiro. Na segunda, o atendente fala o código e o cofre menor fica nos fundos. A terceira é a mais apertada: mais guardas, reforço vindo de trás e nenhum tempo para o cofre. Esvazie as gavetas e suma.
Separar o casal na fuga divide a polícia. O bloqueador de tinta que sobra na sua mão é o maior prêmio, porque abre banco, loja de empréstimos e caixa eletrônico no mapa livre.`,
'Steal the Zorrusso for Randy':`O primeiro supercarro e a apresentação do rastreador avançado. Pule o muro do estacionamento, ligue para o Randy e instale o programa que ele manda.
Clonar a chave é igual ao Slim Jim, só que com alguém esperando você errar. A viagem tem uma regra ao contrário do normal: devagar é perigoso. O medidor vermelho enche quando você perde velocidade, então escolha a rota com menos semáforos, mesmo que seja mais longa. O bônus por entregar inteiro é quase metade do valor.`,
'Sinfrontera National Bank':`Reconhecimento, sem arma e sem pressa. Lucia se apoia em uma mesa e fotografa o banco com os olhos.
Com o Foco ligado, visite as câmeras, os guardas, o homem de terno rosa e o painel entre os elevadores. Segure até completar cada um. Quem só olha de relance fica esperando uma ligação que não vem. Guarde a planta na memória, porque você volta a este saguão em outra situação.`,
'Security Expert':`Raul precisa de uma especialista em cofres, e ela não está ali por vontade própria. A casa em Waning Sands tem guardas demais para um confronto, então a missão inteira é confiar no Jason.
Pare quando ele para, ande quando ele anda. O quarto trancado fica no canto do fundo. Na volta você carrega a Nicole e fica mais lento, e é quando a ansiedade estraga tudo. Porta-malas, motor, distância, nessa ordem.`,
'Ride or Die':`Dre'Quan quer o carro do rapper DWNPLY para um clipe. O plano é entrar na área VIP com um par de tênis raro e roubar a chave enquanto ele autografa.
Os tênis estão com um homem na loja Eris. Pagar resolve, mas há uma bola de basquete no terraço e um jeito mais engraçado. Lá em cima, responda ao que ele perguntar e volte a segurar o botão da chave. No estacionamento, buzine para achar o carro.
Alguém salta no capô logo na saída. Curvas fortes, não velocidade, tiram ele dali.`,
'Company Property':`Brian traz os explosivos do grande assalto, e os federais chegam na mesma hora. A missão tem uma pontuação escondida: cada caixa que sobrevive na caminhonete facilita o que vem depois.
Primeiro você segura o hangar com o Jason. Pegue o fuzil e a cura em frente à porta. Depois a Lucia assume a metralhadora na caçamba, com munição sem fim. Recarregue só quando a estrada estiver vazia, porque é nesse intervalo que os carros batem.
O avião não aguenta até o fim. Procure os campos abertos perto do rio e pense em pousar inteiro, não bonito.`,
'The Missing Link':`Lucia e Andrea se infiltram na festa de um homem perigoso e ridículo. A sessão de fotos é constrangedora de propósito, e termina com ele no chão.
Antes de abrir caminho a tiros, volte à sala de fotos: a pistola dourada está no piso. O salão das galinhas é onde chegam reforços de carro. Na estrada, ignore quem vem atrás.
O interrogatório passa para o Jason e uma empilhadeira. Abaixe o Monty até a água encostar, espere o Raul mandar parar e suba. Mergulhar por inteiro encerra a conversa do pior jeito.`,
'Safe Word':`Para treinar o cofre do banco, a equipe rouba um igual da casa do Gil. Jason entra disfarçado no meio de uma gravação e precisa parecer da equipe: maquiagem, limpeza de piscina, protetor solar e uma briga encenada. Depois da briga, saia de cena, que a Lucia agradece.
O controle do cofre está na gaveta esquerda do escritório. Dali em diante a missão é outra: um caminhão, um guincho e um cofre de toneladas arrastando pela rua. Use o peso a seu favor nas curvas.
Não pule o treino com a Nicole. Furadeira, câmera e trava são exatamente o que você vai fazer com o relógio correndo.`,
'Cooties':`Dia de clipe com as Real Dimez e o carro roubado. Quase tudo é conduzido, e o melhor é entrar na brincadeira: rodar em círculos, separar uma briga, amassar a lataria e pichar a porta.
Quando o dono do carro aparece, não há por que lutar. Dirija até a zona vermelha ficar para trás e só então vá ao estúdio. Se for cedo demais, eles vão junto.`,
'Hidden Charges':`Três torres de celular, três telhados e uma conta simples: mais cargas plantadas, mais minutos dentro do banco. O número que você tem depende das caixas salvas com o Brian.
A dupla economiza caminhada, já que cada um cuida de um prédio. Deixe a obra por último, porque os operários chamam a polícia assim que você entra, e a partir daí é elevador, escada, carga e salto. Guarde o paraquedas para esse final.`,
'Bricked Up':`Boobie pede uma busca simples num prédio de Rockridge, e a polícia do Méndez chega junto. É a missão mais claustrofóbica do capítulo.
Pegue a bolsa vermelha antes de sair da primeira sala. Com pistola, você perde: tome um fuzil do primeiro policial. O andar apagado pede lanterna e paciência, porque eles esperam nas quinas. Raymond aparece no fim do corredor com a rota de fuga pela janela.
A Lucia desce primeiro e busca um carro no estacionamento ao sul. O helicóptero já está em cima, então passe por baixo de viaduto e troque de veículo antes de ir ao Jack of Hearts.`,
'The Cartel Heist':`Tudo o que o capítulo ensinou acontece aqui, em ordem e com relógio. Exploda as torres, entre no saguão e lembre do reconhecimento: quem corre para a porta é o primeiro a ser parado.
O Jason controla pessoas e depois o telhado, onde você tem a vantagem da primeira rajada porque os guardas olham para o helicóptero. A Lucia abre o cofre, com duas barras na furadeira em vez de uma. Dentro, vá direto às pilhas fechadas. Nota solta é tempo perdido.
A saída é a parte que mais mata. No saguão, espere o efeito da granada de luz passar antes de levantar. Na rodovia, a arma que o Raul joga para você não acaba: use sem dó no helicóptero.`,
'Ocean Beach':`Depois do banco, um capítulo de luxo. Sr. e Sra. Walker trocam o apartamento emprestado por uma suíte de frente para o mar, e o jogo deixa você só andar e olhar.
Abra as portas junto com a Lucia e não pule o armário, porque as roupas boas do capítulo começam ali. Duas taças do balcão e a varanda encerram a noite.`,
'Another Life':`O outro lado do prólogo. Você vive a última manhã da Lucia com o Tomás, em casa, sem nenhum perigo. É curta e guiada, e funciona melhor sem pressa.
Atenda o telefone, acalme o bebê e espere o jogo sugerir o rádio. Dance até a cena acabar. Depois disso, as escolhas dela no resto da história fazem outro sentido.`,
'Lawyer Up':`Dinheiro sujo precisa de advogado, e Abe Gonzalez é o tipo certo de errado. A visita ao escritório é só conversa: recepção, assistente e sala do chefe.
O detalhe que vale guardar é o preço. Ele ajuda em troca de um favor e cobra em dinheiro mais de uma vez até o fim do jogo. Comece a planejar essa conta agora.`,
'Heavy Lifting':`Raul quer roubar uma equipe de fisiculturistas que planeja o próprio golpe. Antes, é preciso entrar na academia deles.
A visita alterna os dois: Jason distrai, Lucia revira armários. A câmara de bronzeamento é o momento tenso. Prenda o Nate com a cinta, leia as mensagens, devolva o celular e solte. Tudo cabe se você não parar para olhar em volta.
A perseguição noturna é um teste de paciência. Fique tão longe quanto conseguir sem perder a seta e deixe outros carros no meio.`,
'Company Cars':`Presente da Valentina: um carro de luxo para cada um. Santino, da recepção, chama um motorista do hotel, e a loja deixa você sentar em cada modelo antes de decidir.
Faça a escolha pensando em par. Um rápido para fugas e um alto para estrada de terra cobrem mais situações do que dois esportivos. A corrida de volta é brincadeira do casal, sem prêmio e sem castigo.`,
'Party Hard':`Segurança de astro de novela parece bico fácil, até homens armados fecharem o andar. É uma missão de prédio, com o casal separado e refém no meio.
A Lucia trabalha em silêncio, com pouca munição, então cada tiro tem de valer. Um soco pelas costas economiza bala. O Jason abre caminho no barulho e vai pela esquerda, limpando sala por sala.
O final no helicóptero é todo de reflexo. Leia os botões com calma. Depois você ainda precisa pousar no telhado, então não relaxe quando a briga acaba.`,
'Photo/Shoot':`Clipe no topo de um arranha-céu, com helicóptero e pose. Tire as fotos das Dimez e aproveite a vista, porque levam o Dre'Quan no meio da festa.
A perseguição troca de altura. O Jason acompanha pelo ar até o carro entrar num prédio, e aí a Lucia assume de moto. Guarde a munição: o carro dele não sofre dano, e os alvos de verdade só aparecem depois do segundo salto.
O beco sob a rodovia é uma pinça. Escolha uma parede, limpe um lado de cada vez e não corra para o carro do fundo antes da hora.`,
'Making Gainz':`Semanas de treino resumidas em uma missão. A Lucia precisa ganhar a confiança do Nate, e isso se faz com peso, conversa e constância.
A oferta de esteroides é a escolha que fica no corpo dela até os créditos. Pense no visual que você quer, porque não há volta conhecida. O aviso maior é outro: assim que a missão termina, o casal não pode ser visto junto. Se vocês gostam de roubar em dupla, faça isso antes de começar.`,
'Too Much Baggage':`Jason vira carregador de malas e conhece o aeroporto por dentro. A primeira parte é um passeio com óculos que filmam: encare cada caixa branca até ela ficar verde.
Engatar os carrinhos pede ré em linha reta. Na hora de arremessar as malas, solte antes do que parece certo. Quando o Karim inventar a pausa para o banheiro, o tempo do chefe começa a correr. Plante o aparelho atrás do vaso, no banheiro colado na sala de segurança, e volte sem passear.`,
'Watch It':`Dre'Quan comprou um relógio falso e quer satisfação. A conversa no topo da garagem dura uma frase.
A briga na mão é só a abertura, porque chega gente armada logo em seguida. Use os carros estacionados como parede e não demore depois do último cair. A segunda metade é troca de roupa e reunião com Royce Jones, o homem que decide quem toca na cidade. É dessa conversa que nasce o próximo roubo.`,
'Cash Injections':`Nate quer vender um lote inteiro para um estranho, e você já sabe como isso acaba. Preste atenção na mão do homem ao seu lado quando a mala abre.
Um deles foge com o carro do Nate. Siga sem atirar, já que ele não para por nada. O pátio do motel é onde se perde vida: há portas dos dois lados e gente no andar de cima. Limpe o alto primeiro. Com tudo resolvido, Nate convida para um sorvete, e a confiança está ganha.`,
'Amateur Hour':`Uma produtora deu calote no Cisco, e a Lucia serve de isca se passando por atriz. É uma das missões mais engraçadas do capítulo.
O jogo é exigente com vaga: pare o carro inteiro dentro da marca, na ida e na volta. Quando o Cisco sai do esconderijo cedo demais, o trailer foge, e dois tiros nos pneus encerram a conversa.`,
'Dirty Work':`A Raina atrapalha o plano, e a Andrea monta uma armadilha: um encontro falso, um quarto de motel e fotos comprometedoras.
Com a Lucia, suba nos contêineres para ter a janela de frente. Com o Jason, a cena é constrangedora e física: responda aos botões e chegue até a cortina. Não tente fazer um ensaio, porque algumas fotos bastam e ela sai sozinha. No dia seguinte, a vaga na equipe é da Lucia.`,
'Adventures in Babysitting':`Andrés quer uma noite como antigamente e escolhe o Jason de babá. O clube é cheio de favores pequenos: bebida, foto, mesa, porta fechada. Quase nenhum pode dar errado, então deixe rolar.
A virada vem quando a visão embaça. Tateie até achar o Andrés, busque o que ele pede e se prepare, porque a segunda metade é uma das maiores batalhas do capítulo. Vai do clube à rua e da rua ao telhado de um prédio.
Lá em cima a munição não acaba. Fuzil para os homens, lançador para os helicópteros, e sempre com um olho no Andrés.`,
'Fresh Evidence':`Dante guarda fitas que podem derrubar o Royce, e a casa dele em Starfish Island tem guardas, elevador trancado e um tigre solto.
A entrada certa é por cima do muro. O cartão está no quarto principal, então suba antes de procurar o porão. Pegue carne na geladeira e jogue longe do elevador para ganhar alguns segundos. O quebra-cabeça atrás do mural é de encaixe: compare o símbolo com os vizinhos.
Na saída, o portão da frente é o que eles esperam. O barco nos fundos é seu.`,
"Child's Play":`Levaram o filho do Andrés, e a família não tem o dinheiro que diz ter. O plano é ganhar tempo com conversa enquanto a Lucia procura o garoto na fábrica de cimento.
Tudo depende do silêncio. Do alto da torre, o Jason enxerga os guardas, e a Lucia passa entre eles. As escadas do outro prédio são traiçoeiras na descida, então vá degrau por degrau. O menino não quer sair de primeira: seja sincero com ele.
Quando o tiroteio começa, a prioridade é o corpo do Rafa, não a contagem de inimigos.`,
'Power Play':`A equipe do Kordell ataca um carro-forte e convida a Lucia para dirigir. O Jason, do lado de fora, só quer os papéis.
No esconderijo, fotografe tudo e vire o quadro, porque o que interessa está atrás. Na rua, espere o sinal do Kordell abaixado: levantar cedo estraga a emboscada. Depois do estouro, a polícia sobe junto com vocês pela obra, andar por andar.
A fuga tem uma regra da casa: nada de viatura. Localize um carro comum na rodovia antes de precisar dele.`,
'Delivery Method':`Andrea quer trocar as digitais da Lucia no sistema de segurança do aeroporto. O Jason entra como entregador de comida, com um pen drive no lugar do almoço.
O computador da recepção é um beco sem saída. O alarme esvazia o prédio e começa uma contagem, então suba e procure a mesa de quem manda. Não há combate, só pressa. Plugou, saiu.`,
'Close Surveillance':`Espionagem por drone, do alto de um estacionamento. Ache os dois maiores homens do terraço e fique perto o bastante para ouvir.
Seguir o carro é a parte longa: mantenha uma altura confortável e não deixe o sinal cair no desvio. No apartamento, entre pela janela e plante as escutas com calma. Se alguém voltar, saia do campo de visão e espere. A pressa é a única coisa que denuncia você.`,
'Team Building':`A prova final para entrar na equipe do Kordell. Ele provoca com o passado da Lucia, mede cada resposta e quer saber até onde ela vai.
Responda com segurança e prepare-se para a gaiola. Lá dentro vale o que você aprendeu na primeira briga do jogo: bloqueie, espere o adversário errar e só então solte a sequência. É a missão com menos detalhes confirmados do capítulo, então a ordem das cenas pode variar.`,
'Fully Catered':`O golpe precisa de duas coisas: um caminhão que entre no aeroporto e malas iguais às do Kordell, cheias de papel.
Pule o muro com a Lucia, pegue um caminhão da empresa de comida e despiste a polícia antes da entrega. Um veículo daquele tamanho não ganha corrida, então use ruas estreitas e desapareça da vista cedo. O resto é conversa na casa do Raul, com passaportes novos sobre a mesa e uma sensação de despedida.`,
'Headliners':`A noite de inauguração do clube, e você cuida de tudo. Escolha as luzes, receba na porta e decida quem merece entrar.
Leia o que cada convidado traz antes de responder, porque é isso que forma o pagamento do fim. Quando uma convidada reclama do lugar, mova outra pessoa e venda a troca como melhoria. O Malik fica onde está. A confusão com o rival termina na mão, contra o adversário mais resistente do jogo: seja paciente e bloqueie.`,
'VCIA Takedown':`O roubo que o capítulo inteiro preparou. A Lucia vai pela frente, como especialista em vinhos. O Jason vai por cima, pelos telhados, ouvindo o Karim.
Nos telhados, ser visto fecha o aeroporto, então ande agachado e obedeça à voz no ouvido. Na torre, o cabo certo é o fino. No cofre, a Lucia finge examinar garrafas até o sinal. Depois as malas trocam de lugar na esteira, e o segredo dura até alguém abrir uma.
O que vem em seguida é a luta mais longa até aqui, da pista para dentro de um avião. Chegue com colete cheio e tudo que cura. Não dá para jogar de novo, então salve antes.`,
'Sunset':`Um bilhete na recepção leva ao barco do Raul, e a festa acaba ali. A missão é curta em ação e pesada em consequência.
No píer, avance pela cobertura até o primeiro barco livre: há um armário de armas a bordo. Na baía, um pilota e o outro atira. A cauda dos helicópteros é o ponto fraco. Para sumir, passe entre as barcaças, deixe o barco seguir sozinho e pule.
Quando o sinal volta, as contas estão bloqueadas. Tudo que você queria comprar no capítulo já deveria estar comprado.`,
'Starting From Zero':`Sem dinheiro, sem casa e com a cidade inteira à procura dos dois. O alvo é a Andrea, no estádio aquático, e ela não está feliz com a visita.
Dirija dentro da lei, por mais estranho que pareça. Troque de roupa se puder e de carro quando a polícia chegar ao estádio. Do depósito em diante a história assume, até uma cobertura e um homem chamado Giorgio.
Ele oferece uma arma e um alvo. É um teste, e nenhuma resposta muda o que vem depois.`,
'Bird in the Hand':`O novo patrão perdeu vinte toneladas de carga para a Guarda Costeira. Para trazê-las de volta, é preciso antes roubar um helicóptero militar.
Observe a base do alto, e depois entre pela enseada e pelo túnel. A munição só derruba, o que tira um peso da mira. A equipe se divide, e o seu trabalho é chegar ao hangar da torre de rádio sem alarme. Ele toca de todo jeito quando as portas abrem.
Proteja o helicóptero enquanto o motor esquenta. O tanque é lento, então fique fora da linha dele e cuide dos homens a pé. No ar, livre-se de quem segue antes de rumar para casa.`,
'Taking Liberties':`Giorgio promete um perdão vindo de cima, e logo em seguida recebe uma visita que mostra quem manda nele. É uma missão de escutar.
Preste atenção em quem deve a quem. Ela explica por que o próximo trabalho é tão grande e por que a palavra do Giorgio vale pouco. A Lucia percebe primeiro.`,
'VC Baby':`Uma pausa humana no meio da guerra. O filho do Mattia está nascendo e ele pede carona até o hospital, com o casal mais procurado da cidade ao volante.
A Lucia conversa com o Darden, o Jason pega a chave. Escolha na garagem um carro que você saiba controlar, não o mais rápido, e siga o trajeto sem provocar a polícia. Quem recusa o pedido perde a missão e só fica sabendo do resultado.`,
'Doggie Bag':`Para achar a carga rival no meio de milhares de contêineres, Vinny quer o melhor farejador da Guarda Costeira. O nome dele é Rocco.
Embarque pelo galpão do cais, sem alarde. O petisco com sedativo é o caminho gentil, e guardá-lo para o momento certo evita gastar munição perto do cachorro. Ele é o único que não pode se machucar.
Com o Rocco nos braços, vá para a popa e aguente os helicópteros até a carona descer.`,
'Operation Savage Glory':`Duas equipes, duas pontes, um navio e uma base militar. É a maior operação do jogo e alterna furtividade com guerra aberta.
Na ponte, o ímã denuncia onde colar as cargas, e a patrulha passa em ritmo fixo: espere. No navio, siga o focinho do Rocco. Dentro da base, fique invisível o máximo que puder, porque o carregamento dos caminhões vira um cerco com barcos, helicópteros e um homem com lança-foguetes. Ele é sempre o primeiro alvo.
Leve munição pesada e faça a última compra antes de começar.`,
'Protective Custody':`Assinar um papel e sair livre. Você já conhece este jogo o suficiente para desconfiar.
Antes de subir ao escritório do Abe, resolva tudo: gaste ou guarde na Family Savings, cuide do relacionamento e salve em outro espaço. É a última porta que fica aberta.
Depois o casal é separado. O Jason defende uma delegacia por dentro, com armários na porta e atiradores do lado de fora. A Lucia atravessa um cerco com cães para chegar até ele. Quando o Méndez estiver na sua frente, lembre que a resposta escolhe o final.`,
'The End of the Road':`O último ataque é à cobertura do Giorgio, com a Lucia no ar e o Jason nos corredores. A equipe chega aonde queria, e o prédio começa a cair em volta dela.
Fique perto dos elevadores para achar o disco. A descida pelo poço leva à garagem e a uma perseguição circular em volta do prédio: mantenha velocidade e atire quando o helicóptero passar por cima.
Depois, estrada, sul e uma ponte. A última pergunta do jogo leva em conta tudo o que você foi até ali. O dinheiro na carteira não vai com você.`
};
