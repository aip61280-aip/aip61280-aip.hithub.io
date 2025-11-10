//Creado con Ardora - www.webardora.net
//bajo licencia Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
//para otros usos contacte con el autor
var timeAct=360; timeIni=360; timeBon=0;
var successes=0; successesMax=6; attempts=0; attemptsMax=1;
var score=0; scoreMax=12; scoreInc=2; scoreDec=0;
var typeGame=0;
var tiTime=true;
var tiTimeType=0;
var tiButtonTime=true;
var textButtonTime="Comenzar";
var tiSuccesses=true;
var tiAttempts=true;
var tiScore=true;
var startTime;
var colorBack="#FFFDFD"; colorButton="#91962F"; colorText="#000000"; colorSele="#0000FF";
var goURLNext=false; goURLRepeat=false;tiAval=false;
var scoOk=0; scoWrong=0; scoOkDo=0; scoWrongDo=0; scoMessage=""; scoPtos=10;
var fMenssage="Verdana, Geneva, sans-serif";
var fActi="Verdana, Geneva, sans-serif";
var fEnun="Verdana, Geneva, sans-serif";
var timeOnMessage=5; messageOk="EXCELENTE, SIGUE ASI"; messageTime="SE TERMINÓ TU TIEMPO"; messageError="DEBES ESTUDIAR UN POCO MÁS...."; messageErrorG="DEBES ESTUDIAR UN POCO MÁS...."; messageAttempts="SE TERMINÓ TUS INTENTOS"; isShowMessage=false;
var urlOk=""; urlTime=""; urlError=""; urlAttempts="";
var goURLOk="_blank"; goURLTime="_blank"; goURLAttempts="_blank"; goURLError="_blank"; 
borderOk="#008000"; borderTime="#FF0000";borderError="#FF0000"; borderAttempts="#FF0000";
var wordsGame="QWhvcmNhZG8="; wordsStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function giveZindex(typeElement){var valueZindex=0; capas=document.getElementsByTagName(typeElement);
for (i=0;i<capas.length;i++){if (parseInt($(capas[i]).css("z-index"),10)>valueZindex){valueZindex=parseInt($(capas[i]).css("z-index"),10);}}return valueZindex;}
var words=["UExBQ0EgQkFTRQ==","Q1BV","TUVNT1JJQSBSQU0=","RElTQ08gRFVSTw==","VEFSSkVUQSBHUsOBRklDQQ==","RlVFTlRFIFBPREVS","","","",""];imaW=["0_placa.jpg","0_cpu.jpg","0_memoria.jpg","0_disco.jpg","0_tarjeta.jpg","0_fuente.jpg","","","",""];queW=["Es la placa principal que conecta todos los componentes internos. ","El \"cerebro\" que ejecuta instrucciones y controla el sistema. ","Almacena temporalmente datos y programas que se están usando activamente para un funcionamiento rápido. ","Guarda de forma permanente el sistema operativo, programas y archivos. ","Procesa y muestra la información visual en el monitor. Puede estar integrada en la placa base o ser una tarjeta dedicada. ","Suministra la energía eléctrica a todos los componentes del sistema. ","","","",""];var wordsL=[10,3,11,10,15,12,"","","",""];var altW=["","","","","","","","","",""];
var auW=["","","","","","","","","",""];
var fillLetter="ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚÜ "; wordsG=[];var wordsGL=[]; indexG=0; actMaxWidth=550; indexWord=0; totalWord=0;
var alterW=[];var imageW=[];questionW=[];audioW=[];profG=0; dirMedia="Ahorcado_resources/media/"; textBNext="SIGUIENTE";
