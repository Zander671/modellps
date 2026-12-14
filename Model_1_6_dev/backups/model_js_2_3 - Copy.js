'use strict';
// 2-3: model_js_v1 ------------ 01/21/26 ----------------------------------- //
// Runs with model description HTML file
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
// Set up session id
const date = new Date();   // has complete detailed info
let sessionId = getSessionId(date);
let textId = "Session Id: " + sessionId+" - ver.1";
document.querySelector('#pFooter').innerHTML = textId;
console.log('Session Id: ' + textId);

// Data to support buttons -----------------------------------------------------
const colorOn = "lightgreen";   // shows mode button 'on'
const colorOff = "lightblue";

// About button ----------------------------------------------------------------
const btnABOUT = document.querySelector('#buttonABOUT');
btnABOUT.style.backgroundColor = colorOn;
let AboutOn = false;
const AboutId = document.querySelector('#divAbout');
AboutId.style.display = "none";

// Setup buttons ---------------------------------------------------------------
const btnPARAMS = document.querySelector('#buttonPARAMS');
btnPARAMS.style.backgroundColor = colorOn;
let ParamsOn = false;
const ParamsId = document.querySelector('#divParams');
ParamsId.style.display = "none";

const btnINPUTS = document.querySelector('#buttonINPUTS');
btnINPUTS.style.backgroundColor = colorOn;
let InputsOn = false;
const InputsId = document.querySelector('#divInputs');
InputsId.style.display = "none";

const btnINITS = document.querySelector('#buttonINITS');
btnINITS.style.backgroundColor = colorOn;
let InitsOn = false;
const InitsId = document.querySelector('#divInits');
InitsId.style.display = "none";

// set up model canvas ---------------------------------------------------------
const cvs1 = document.querySelector('#canvasm1');
const cvs1W = cvs1.width;
const cvs1H = cvs1.height;
const ctx1 = cvs1.getContext("2d");

// Initialization of canvas 1 --------------------------------------------------
const yfl = cvs1H -80;  // floor height
const xW =  110;    // weight x
const yW = 185;     // weight y

drawLine(ctx1, 340,yfl-30, 280,yfl-70, 20, 'green');  // spring
//drawLine(ctx1, 340,yfl-30, 280,yfl-70, 7, 'gray');    // damping
drawLine(ctx1, 270,yfl-60, 286,yfl-83, 5, 'brown'); // bump pad
drawLine(ctx1, xW,yW, xW+30,yW-45, 45, 'black')     // weight
drawLine(ctx1, xW-15,yW-17, xW+22,yW+7, 6, 'gray')     // weight

drawLine(ctx1, 80,yfl-150, 320,yfl, 12, 'brown');   // platform
drawLine(ctx1, 320,yfl, 360,yfl-60, 10, 'brown');   // wall
drawLine(ctx1, 30,yfl, 380,yfl, 10, 'black');       // floor

ctx1.beginPath();                    // pivot dot
ctx1.arc(320,yfl,3,0,2*Math.PI);     // radius 3 px
ctx1.fillStyle = "white";
ctx1.fill();

drawGravity(ctx1,40,200);
drawArrow(ctx1,xW+33,yW-48,xW+65,yW-95, 1, "black", 0);  // W guide line
drawArrow(ctx1,362,yfl-68,378,yfl-90, 1, "black", 0);    // wall guide line
drawArrow(ctx1,287,yfl-88,294,yfl-100, 1, "black", 0);   // pad guide line

drawArrow(ctx1,xW+55,yW-80,372,yfl-82, 1, "black", -8);  // "d" dimension
drawArrow(ctx1, 352,yfl-55, 292,yfl-95, 1,"black", -8);  // "L" dimension
drawArrow(ctx1, xW+40,yW-55, xW+70,yW-36, 1,"black", 8);  // v arrow
// ang vel arrow
drawArc(ctx1, 320,yfl, 140,1.5,"black", Math.PI ,1.17*Math.PI, false, 12);

ctx1.textAlign = "right";           // labels here
ctx1.font = "bold 18px Arial";
ctx1.fillStyle = "black";
ctx1.fillText("W",xW-15,yW-35);
ctx1.fillText("K",307,yfl-25);
ctx1.fillText("B",xW,yW+25);

ctx1.textAlign = "left";
ctx1.font =  "16px Arial";
ctx1.fillStyle = "black";
ctx1.fillText("v",xW+78,yW-37);
ctx1.fillText('alpha',190,yfl-30);
drawTextBkgd(ctx1,' d ',250,yW-10,16,"white","black");
drawTextBkgd(ctx1,' L ',312,yfl-67,20,"white","black");

// ABOUT button ================================================================
btnABOUT.addEventListener('click', function () {
   if (!AboutOn) {
        divAbout.style.display = "block";
        AboutOn = true;
    } else {
        divAbout.style.display = "none";
        AboutOn = false;
    }
});

// SETUP PANEL buttons =========================================================
btnPARAMS.addEventListener('click', function () {
   if (!ParamsOn) {
        divParams.style.display = "block";    // show PARAMS panel
        ParamsOn = true;
    } else {
        divParams.style.display = "none";     // hide PARAMS panel
        ParamsOn = false;
    }
});

// INPUTS section --------------------------------------------------------------
const f = 0.25;      // friction factor
const Lfree = 3;
const g = 32.2;

const Wlims = [100,160,130];
let W = Wlims[2];
document.querySelector('#inputW').value = W;
document.querySelector('#Wlims').innerHTML = "(min 100, max 160)";
let m = W/g;
const Klims = [400,600,500];
let K = Klims[2];
document.querySelector('#inputK').value = K;
document.querySelector('#Klims').innerHTML = "(min 400, max 600)";
const alphalims = [0,60,30];
let alpha = alphalims[2];
document.querySelector('#inputalpha').value = alpha;
document.querySelector('#alphalims').innerHTML = "(min 0, max 60)";
let alphaRad = alpha*Math.PI/180;
let B = f*W*Math.cos(alphaRad);

btnINPUTS.addEventListener('click', function () {
   if (!InputsOn) {
        divInputs.style.display = "block";
        InputsOn = true;
    } else {
        divInputs.style.display = "none";
        InputsOn = false;
    }
});
document.querySelector('#inputW').addEventListener("change",doWin);
function doWin() {
    W = doInput1('input1',Wlims);
    m = W/g;
    B = f*W*Math.cos(alpha);
}
document.querySelector('#inputK').addEventListener("change",doKin);
function doKin() {
    K = doInput1('inputK',Klims);
}
document.querySelector('#inputalpha').addEventListener("change",doalphain);
function doalphain() {
    alpha = doInput1('inputalpha',alphalims);
    B = f*W*Math.cos(alpha);
}
// INITS section ---------------------------------------------------------------
// xinit = [ dinit, vinit ] 
btnINITS.addEventListener('click', function () {
   if (!InitsOn) {
        divInits.style.display = "block";
        InitsOn = true;
    } else {
        divInits.style.display = "none";
        InitsOn = false;
    }
});

const dinitlims = [8,12,10];
let dinit = dinitlims[2];
document.querySelector('#inputdinit').value = dinit;
document.querySelector('#dinitlims').innerHTML = "(min 8, max 12)";

const vinitlims = [0,4,2];
let vinit = vinitlims[2];
document.querySelector('#inputvinit').value = vinit;
document.querySelector('#vinitlims').innerHTML = "(min 0, max 4)";

// end of file ================================================================/
