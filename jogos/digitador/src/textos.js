/* Textos do jogo. "novas" = letras treinadas; "palavras" e "frases" são sorteadas a cada partida. */
var NIVEIS=[
{nome:'Iniciante',sub:'Uma letra por pulo. Procure a tecla no desenho, não no teclado.',letras:true,fases:[
 {nome:'F J',novas:'fj'},{nome:'D K',novas:'dk'},{nome:'S L',novas:'sl'},{nome:'A Ç',novas:'aç'},{nome:'G H',novas:'gh'},
 {nome:'sala',palavras:['sala','fala','asa','fada','ala','salada','faça','alça','falsa','salsa','alada','gala','saga','haja'],quantas:6},
 {nome:'E I',novas:'ei'},{nome:'R U',novas:'ru'},{nome:'T Y',novas:'ty'},{nome:'O P',novas:'op'},{nome:'Q W',novas:'qw'},{nome:'V M',novas:'vm'},{nome:'B N',novas:'bn'},{nome:'C X Z',novas:'cxz'}]},
{nome:'Médio',sub:'Uma palavra por pulo. Aperte espaço no fim de cada uma.',fases:[
 {nome:'Curtas',palavras:['casa','bola','mesa','dado','lua','rua','vida','fogo','rede','gelo','navio','livro','porta','jogo','tela']},
 {nome:'Animais',palavras:['gato','cavalo','macaco','tatu','sapo','pato','vaca','cabra','peixe','zebra','coruja','girafa','abelha','formiga','tucano']},
 {nome:'Comidas',palavras:['arroz','banana','milho','abacate','tapioca','farofa','queijo','manga','goiaba','bolo','pipoca','laranja','uva','coxinha','beterraba']},
 {nome:'Com Ç',palavras:['laço','braço','moça','poço','onça','caçador','abraço','palhaço','açude','dança','cabeça','praça','lança','doçura']},
 {nome:'Nomes',palavras:['Ana','Bruno','Carla','Davi','Elisa','Felipe','Gustavo','Helena','Igor','Juliana','Lucas','Marina','Pedro','Rafaela','Tiago']},
 {nome:'Agudo ´',palavras:['café','jacaré','sofá','picolé','água','história','música','máquina','boné','céu','fábrica','óculos','pássaro','lápis']},
 {nome:'Til ~',palavras:['pão','mão','maçã','leão','avião','limão','feijão','irmã','manhã','balão','coração','violão','botões','mamão','dragão']},
 {nome:'^ e `',palavras:['você','ônibus','bebê','pêssego','lâmpada','três','vovô','tênis','gênio','câmera','robô','à noite','às vezes','à tarde']},
 {nome:'Cidades',palavras:['São Paulo','Brasília','Belém','Goiânia','Maceió','Macapá','Vitória','Recife','Salvador','Curitiba','Manaus','Cuiabá','Florianópolis','Natal','Fortaleza']},
 {nome:'Mistura',palavras:['atenção','informática','computador','relógio','educação','português','inglês','matemática','ciência','amanhã','lição','teclado']}]},
{nome:'Avançado',sub:'Frases completas, com maiúsculas e pontuação.',fases:[
 {nome:'Frases',frases:['O gato dorme no sofá.','A bola caiu no rio.','Hoje tem bolo de milho.','O sapo pula bem alto.','Eu gosto de ler gibi.','A lua clareia a rua.']},
 {nome:'Vírgula',frases:['Comprei arroz, feijão, banana e café.','Ana, Davi e Lucas jogam bola.','Se chover, vamos brincar em casa.','Depois da aula, eu ajudo minha avó.','Devagar, com calma, eu aprendo.']},
 {nome:'? e !',frases:['Que horas são?','Vamos jogar de novo?','Que dia lindo!','Você viu o meu boné?','Uau, eu consegui!','Quem quer pipoca?','Cuidado com o degrau!'],quantas:4},
 {nome:'Números',frases:['O ano tem 365 dias e 12 meses.','Uma aranha tem 8 patas.','O Brasil tem 26 estados e 1 Distrito Federal.','Um time de futebol tem 11 jogadores.','Uma hora tem 60 minutos.','Um polvo tem 3 corações.']},
 {nome:'Falas',frases:['Ela disse: "Eu vou com você!"','O cartaz avisa: "Silêncio, por favor."','Lista: lápis, caderno e borracha.','Bia perguntou: "Cadê o guarda-chuva?"','Fiz a lição; agora vou brincar.']},
 {nome:'Bichos',frases:['O beija-flor consegue voar para trás.','A onça-pintada é o maior felino das Américas.','O tatu-bola se enrola para se proteger.','Os golfinhos sobem à superfície para respirar.','O boto-cor-de-rosa vive nos rios da Amazônia.']},
 {nome:'Ditados',frases:['Água mole em pedra dura, tanto bate até que fura.','Quem não tem cão caça com gato.','De grão em grão, a galinha enche o papo.','Devagar se vai ao longe.','Mais vale um pássaro na mão do que dois voando.']},
 {nome:'Trava-línguas',frases:['O rato roeu a roupa do rei de Roma.','Três pratos de trigo para três tigres tristes.','O sapo dentro do saco, o saco com o sapo dentro.','A aranha arranha a rã, a rã arranha a aranha.','O peito do pé de Pedro é preto.']},
 {nome:'Computador',frases:['O mouse move a seta na tela.','Use Ctrl e C para copiar, Ctrl e V para colar.','Salve o trabalho antes de desligar o computador.','Nunca conte a sua senha para estranhos.','O teclado ABNT2 foi feito para o português.']},
 {nome:'Desafio',quantas:1,frases:['No fundo da mata, um sapo sonhava em atravessar o rio. Todo dia ele treinava um pulo novo. Caiu na água muitas vezes, mas nunca desistiu. Até que, numa manhã de sol, chegou à outra margem!','Aprender a digitar é como aprender a andar de bicicleta. No começo, parece difícil e a gente olha para tudo. Com treino, os dedos acham o caminho sozinhos. Aí sobra tempo para pensar no que escrever!']}]}
];
