//Creado con Ardora - www.webardora.net
//bajo licencia Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
//para otros usos contacte con el autor
function initAct(){
calcMaxWidth();paintQuest();paintbGame();paintLetters();$(".bLetter").css("background",colorButton);
if (tiAval){parent.iniciaActividade()}if ((tiTime) && (tiButtonTime)){paintButtonTime();}
}
function paintQuest(){$("#ardoraQuest").html("");
if (audioW[indexG].localeCompare("")==0){$("#ardoraQuest").html("<p>" + questionW[indexG] + "</p>");}else{
$("#ardoraQuest").html("<img id='playSound' class='imaLeft' src='Ahorcado_resources/media/' alt='Sound' align='left'>"+ "<p>" + questionW[indexG] + "</p>");
$("#playSound").bind("click", function (e) {var au="audio"+audioW[indexG];document.getElementById(au).play();});}
profG=parseInt($("#ardoraQuest").css("height").replace("px", ""));
$("#ardoraImage").html("");if (imageW[indexG].localeCompare("")!=0){$("#ardoraImage").html("<img alt='"+alterW[indexG]+"' src='"+dirMedia+imageW[indexG]+"'/>");}
profG=profG+200;
}
function randomSort(){
var iW=[];var iWL=[];for (i = 0; i < words.length; i++) {if (words[i].localeCompare("")!=0){iW.push(words[i]);iWL.push(wordsL[i]);wordsG.push("");wordsGL.push("");imageW.push("");questionW.push("");audioW.push("");}}
for (i = 0; i < iW.length; i++) {var ind = Math.floor(Math.random()*iW.length);while (wordsG[ind].localeCompare("")!=0){
ind++;if (ind==iW.length){ind=0;}}wordsGL[ind]=iWL[i];wordsG[ind]=iW[i];imageW[ind]=imaW[i];questionW[ind]=queW[i];audioW[ind]=auW[i];alterW[ind]=altW[i];}
}
function calcMaxWidth(){for (i = 0; i < wordsG.length; i++) {var actualSize=0;actualSize=$.trim(aforWords(wordsG[i])).length*(32+9);
if (actualSize>actMaxWidth){actMaxWidth=actualSize}}$("#ardoraAct").css("width",actMaxWidth+20+"px");
var canWidth=$("#ardoraAct").css("width").replace("px","");
var canHeight=$("#ardoraAct").css("height").replace("px","");$("#ardoraActCanvas").attr({"width": (parseInt(canWidth)+20).toString(),"height": canHeight});}
function checkLetter(cel){var sizeW=0;var correctL=false;for (i=0; i<$.trim(aforWords(wordsG[indexG])).length; i++) {if (fillLetter.indexOf(aforWords(wordsG[indexG]).substr(i,1))!=-1){sizeW++;}
if (aforWords(wordsG[indexG]).substr(i,1).localeCompare(cel.text())==0){correctL=true;$("#cellG"+i.toString()).append("<p>"+aforWords(wordsG[indexG]).substr(i,1)+"</p>");
$("#cellG"+i.toString()+" p").css("opacity","0");
var color2 = colorSele;var color1 = colorBack;
$("#cellG"+i.toString()).css("background","-webkit-gradient(linear, left top, left bottom, from("+color1+"), to("+color2+"))");
$("#cellG"+i.toString()).css("background","-webkit-linear-gradient("+color1+", "+color2+")");
$("#cellG"+i.toString()).css("background","-moz-linear-gradient(top, "+color1+", "+color2+")");
$("#cellG"+i.toString()).css("background","-ms-linear-gradient("+color1+", "+color2+")");
$("#cellG"+i.toString()).css("background","-o-linear-gradient("+color1+", "+color2+")");
$("#cellG"+i.toString()).css("background","linear-gradient("+color1+", "+color2+")");
$("#cellG"+i.toString()).css("filter","progid:DXImageTransform.Microsoft.Alpha(startColorstr='"+color1+"', endColorstr='"+color2+"')");
$("#cellG"+i.toString()+" p").not(this).animate({opacity: 1}, 1000);indexWord++;}}cel.removeClass("bLetter");cel.addClass("letterOk");
cel.unbind();if (!correctL){cel.css("borderColor",borderError);cel.css("background",colorBack);attempts++;score = score-scoreDec;
if (tiAttempts){if (attempts > attemptsMax) {$("#ardoraActCanvas").attr("aria-label",messageAttempts);showMessage("Attempts");}else {if (messageError.localeCompare("")!=0){$("#ardoraActCanvas").attr("aria-label", messageError);showMessage("Error");}}
}else {if (messageError.localeCompare("")!=0){$("#ardoraActCanvas").attr("aria-label", messageError);showMessage("Error");}}}else{if (indexWord==sizeW){attempts=0;successes++;timeAct=timeAct+timeBon;totalWord++;
if (totalWord==wordsG.length){score = score+scoreInc;$("#ardoraActCanvas").attr("aria-label",messageOk);showMessage("Ok");$("#buttonOk").remove();}else{score = score + scoreInc;
showButtonNext();}}}}
function paintLetters(){profG=profG+64; var leV=0;var toV=profG;for (i = 0; i < fillLetter.length; i++) {
$("#ardoraAct").append("<div id='let"+i.toString()+"' class='bLetter'><p>"+fillLetter[i]+"</p></div>");
$("#let"+i.toString()).css("left",leV.toString()+"px");$("#let"+i.toString()).css("top",toV.toString()+"px");
leV=leV+41;if (leV+41>actMaxWidth){leV=0;toV=toV+41;}}
var heiAct=(toV+41).toString()+"px";$("#ardoraAct").css("height",heiAct);
$(".bLetter").bind("click", function (e){checkLetter($(this));});
$(".bLetter").mouseenter(function (){$(this).css({background: colorSele,color:colorText,borderColor: colorButton});
var color2 = colorSele;var color1 = colorBack;
$(this).css("background","-webkit-gradient(linear, left top, left bottom, from("+color1+"), to("+color2+"))");
$(this).css("background","-webkit-linear-gradient("+color1+", "+color2+")");
$(this).css("background","-moz-linear-gradient(top, "+color1+", "+color2+")");
$(this).css("background","-ms-linear-gradient("+color1+", "+color2+")");
$(this).css("background","-o-linear-gradient("+color1+", "+color2+")");
$(this).css("background","linear-gradient("+color1+", "+color2+")");
$(this).css("filter","progid:DXImageTransform.Microsoft.Alpha(startColorstr='"+color1+"', endColorstr='"+color2+"')");
});
calcMaxWidth();
$(".bLetter").mouseleave(function () {$(this).css({background: colorButton,color: colorBack,borderColor: colorBack});});
$(".bLetter").attr("tabindex", "0");$("#ardoraActCanvas").attr("tabindex", "0");$(".bLetter").focus(function(e) {$(this).css("backgroundColor", colorSele);});$(".bLetter").blur(function(e) {$(this).css("backgroundColor", colorButton);});
$(".bLetter").keydown(function(e) {if (e.which != 9 && e.which !=37 && e.which !=39) {checkLetter($(this));};if (e.which==39) {$(this).next(".bLetter").focus();};if (e.which==37) {$(this).prev(".bLetter").focus();}});
}
function paintbGame(){profG=profG+20+9;var leV=(actMaxWidth-($.trim(aforWords(wordsG[indexG])).length-1)*(20+19))/2;
var toV=profG;for (i = 0; i < $.trim(aforWords(wordsG[indexG])).length; i++) {
if (fillLetter.indexOf(aforWords(wordsG[indexG]).substr(i,1))!=-1){$("#ardoraAct").append("<div id='cellG"+i.toString()+"' class='bGame'></div>");
$("#cellG"+i.toString()).css("left",leV.toString()+"px");$("#cellG"+i.toString()).css("top",toV.toString()+"px");}
leV=leV+39;}}
function showButtonNext() {var svg = document.getElementById("ardoraActSVG");svg.style.zIndex = 5000;svg.style.visibility = "visible";while (svg.firstChild) {svg.removeChild(svg.firstChild);};var rect = svg.getBoundingClientRect();var svgWidth = rect.width;var svgHeight = rect.height;
var bgRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");bgRect.setAttribute("x", 0);bgRect.setAttribute("y", 0);bgRect.setAttribute("width", svgWidth);bgRect.setAttribute("height", svgHeight);bgRect.setAttribute("fill", colorBack);bgRect.setAttribute("opacity", "0.5");svg.appendChild(bgRect);var tempText = document.createElementNS("http://www.w3.org/2000/svg", "text");tempText.setAttribute("font-size", "15px");tempText.setAttribute("font-family", fMenssage);tempText.textContent = textBNext;svg.appendChild(tempText);var metricsW = tempText.getBBox().width;svg.removeChild(tempText);var x = svgWidth - metricsW - 50;var y = svgHeight - 15 - 40;var btnWidth = metricsW + 45;var btnHeight = 15 + 20;
var filter = document.createElementNS("http://www.w3.org/2000/svg", "filter");filter.setAttribute("id", "dropShadow");var feDropShadow = document.createElementNS("http://www.w3.org/2000/svg", "feDropShadow");feDropShadow.setAttribute("dx", "4");feDropShadow.setAttribute("dy", "4");feDropShadow.setAttribute("stdDeviation", "4");feDropShadow.setAttribute("flood-color", "black");filter.appendChild(feDropShadow);svg.appendChild(filter);var buttonRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");buttonRect.setAttribute("x", x);buttonRect.setAttribute("y", y);buttonRect.setAttribute("width", btnWidth);buttonRect.setAttribute("height", btnHeight);buttonRect.setAttribute("rx", "5");buttonRect.setAttribute("ry", "5");buttonRect.setAttribute("fill", colorButton);buttonRect.setAttribute("stroke", colorSele);buttonRect.setAttribute("stroke-width", "2");buttonRect.setAttribute("filter", "url(#dropShadow)");svg.appendChild(buttonRect);
var buttonText = document.createElementNS("http://www.w3.org/2000/svg", "text");buttonText.setAttribute("x", x + 10);buttonText.setAttribute("y", y + 24);buttonText.setAttribute("fill", colorText);buttonText.setAttribute("font-size", "15px");buttonText.setAttribute("font-family", fMenssage);buttonText.textContent = textBNext;svg.appendChild(buttonText);$("#ardoraActSVG").focus();
$("#ardoraActSVG").bind("click keypress", function(e) {$("#ardoraActSVG").unbind();svg.style.zIndex = 0;svg.style.visibility = "hidden";$(".bLetter").remove();$(".bGame").remove();$(".letterOk").remove();indexWord = 0;indexG++;paintQuest();paintbGame();paintLetters();$(".bLetter").css("backgroundColor", colorButton);$(".bLetter").css("color", colorBack);$(".bLetter").attr("tabindex", "0");$("#ardoraActSVG").attr("tabindex", "0");$(".bLetter").focus(function(e) {$(this).css("backgroundColor", colorSele);});$(".bLetter").blur(function(e) {$(this).css("backgroundColor", colorButton);});$(".bLetter").keypress(function(e) {if (e.which != 9) {checkLetter($(this));}});});}
function isCorrect(){
}
function goTime(){clearInterval(timeInterval);showMessage("Time");}
function showSol(oldTypeGame){ 
for (i = 0; i < $.trim(aforWords(wordsG[indexG])).length; i++) {if (aforWords(wordsG[indexG]).substr(i, 1).localeCompare("") != 0) {
$("#cellG" + i.toString()).html("<p>" + aforWords(wordsG[indexG]).substr(i, 1) + "</p>");$("#cellG" + i.toString()+" p").css("opacity","1");}}
}
function paintBack(){}
function aforWords(input) {return decodeURIComponent(escape(window.atob( input )));}
Array.prototype.in_array=function(){ for(var j in this){ if(this[j]==arguments[0]){return true;}}return false;}
