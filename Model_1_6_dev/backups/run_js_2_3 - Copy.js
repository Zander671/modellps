'use strict';
// File 2-3>Run>run_js_2_3 ------------ 01/21/26 ---------------------------- //
// 
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------

// common plot region data for canvases 1 and 2
const plotxs = 60;   // plot area xstart 
const plotys = 50;   // plot area ystart
const plotw = 400;   // plot area width
const ploth = 200;   // plot area height

// set up canvas 1 and canvas 2 ------------------------------------------------
const cvsp1 = document.querySelector('#canvasp1');
const ctxp1 = cvsp1.getContext("2d");
doGrid(ctxp1,plotxs,plotys,plotw,ploth,true);     // true= add time markers

const cvsp2 = document.querySelector('#canvasp2');
const ctxp2 = cvsp2.getContext("2d");
doGrid(ctxp2,plotxs,plotys,plotw,ploth,true);     // true= add time markers

// control buttons -------------------------------------------------------------
const btnTIMES = document.querySelector('#buttonTIMES');
btnTIMES.style.backgroundColor = colorOn;
let TimesOn = false;
const TimesId = document.querySelector('#divTimes');
TimesId.style.display = "none";

const btnRUN = document.querySelector('#buttonRUN');
btnRUN.style.backgroundColor = colorOn;
let RunOn = false;

const btnPLOT = document.querySelector('#buttonPLOT');
btnPLOT.style.backgroundColor = colorOn;
let PlotOn = false;
const PlotId = document.querySelector('#divPlot');
PlotId.style.display = "none";

const btnEQNS = document.querySelector('#buttonEQNS');
btnEQNS.style.backgroundColor = colorOn;
let EqnsOn = false;
const equationsId = document.getElementById("divEquations");
equationsId.style.display = "none";

// set up the data base for simulation and plotting ----------------------------
const nsav = 201;   // total x points for plotting, incl initial points
let sf = 10;        // scale factor: 10 pxl per model L unit

// TIMES section ---------------------------------------------------------------
const Tinlims = [0,99,0];
let Tin = Tinlims[2];
document.getElementById('inputTin').value = Tin;
document.getElementById('msgTin').innerHTML = "(min 0, max 99)";

const Tfinlims = [0.1,100,10];
let Tfin = Tfinlims[2];
document.getElementById('inputTfin').value = Tfin;
document.getElementById('msgTfin').innerHTML = "(min 0.1, max 100)";

btnTIMES.addEventListener('click', function () {
   if (!TimesOn) {
        divTimes.style.display = "block";
        TimesOn = true;
    } else {
        divTimes.style.display = "none";
        TimesOn = false;
    }
});
document.querySelector('#inputTin').addEventListener("change",doTin);
function doTin() {
    let inputTin = document.getElementById('inputTin').value;
    let Tinraw = parseFloat(inputTin);
    Tin = checkInputVal(Tinraw,Tinlims);
    document.getElementById('inputTin').value = Tin;
    return;
}
document.querySelector('#inputTfin').addEventListener("change",doTfin);
function doTfin() {
    let inputTfin = document.getElementById('inputTfin').value;
    let Tfinraw = parseFloat(inputTfin);
    Tfin = checkInputVal(Tfinraw,Tfinlims);//
    document.getElementById('inputTfin').value = Tfin;
    return;
}

// DISPLAY section -------------------------------------------------------------
const xdim = 2;
const PlotNames = [ "d","v"];
let PlotIx1 = 0;   // selects d from Plotnames
let PlotIx2 = 1;   // selects v from Plotnames
let PN1 = PlotNames[PlotIx1];
let PN2 = PlotNames[PlotIx2];
let PlotText = PN1+", "+PN2;
document.getElementById('inputPvars').value = PlotText;
labelPlotHF(ctxp1,PN1,"time");
labelPlotHF(ctxp2,PN2,"time");

btnPLOT.addEventListener('click', function () {
   if (!PlotOn) {
        divPlot.style.display = "block";
        PlotOn = true;
    } else {
        divPlot.style.display = "none";
        PlotOn = false;
    }
});
document.querySelector('#inputPvars').addEventListener("change",doPvars);
function doPvars() {
    let inputPvars = document.getElementById('inputPvars').value;
    let dense = inputPvars.replace(/ /g, '');
    let PNvec = dense.split(",");   // Plot Name vec
    console.log("PNvec= "+PNvec);
    let PN1raw = PNvec[0];
    let PN2raw = PNvec[1];
    for (let i=0; i<xdim; i++) {
        if (PN1raw === PlotNames[i]) {
            PlotIx1= i;
            PN1 = PN1raw;
        }
        if (PN2raw === PlotNames[i]) {
            PlotIx2= i;
            PN2 = PN2raw;
        }
    }
    PlotText = PN1+", "+PN2;
    document.getElementById('inputPvars').value = PlotText;
    PlotClear();
    labelPlotHF(ctxp1,PN1,"time");
    labelPlotHF(ctxp2,PN2,"time");
    return;
}

// RUN button ------------------------------------------------------------------
btnRUN.addEventListener('click', function () {
    doRUN();
});
function doRUN() {
    // get the solution in xsav, structured as 2d array
    let xsav  = [];
    for (let i=0; i<nsav; i++) {
        xsav[i] = [];
        for (let j=0; j<xdim; j++) {
            xsav[i][j] = 0;
        }
    }
    let xinit = [dinit,vinit];
    console.log("xinit = "+xinit);
    [xsav] = doEuler(xinit);
    // plot the solution for designated state vbls by index
    console.log("PlotIx1, PlotIx2 = "+PlotIx1+", "+PlotIx2);
    labelPlotHF(ctxp1,PN1,"time");
    labelPlotHF(ctxp2,PN2,"time");
    let v1 = [];
    let v2 = [];
    for (let n=0; n<nsav; n++) {
        v1[n] = xsav[n][PlotIx1];
        v2[n] = xsav[n][PlotIx2];
    }
    let [v1max,v1min] = getMaxMin(v1,6);  // keep accurate values here
    let [v2max,v2min] = getMaxMin(v2,6);
    PlotClear();
    PLOTt(ctxp1,v1,v1max,v1min,'blue');
    PLOTt(ctxp2,v2,v2max,v2min,'green');   
    return;
}

// EQUATIONS button ------------------------------------------------------------
btnEQNS.addEventListener('click', function () {
   if (!EqnsOn) {
        divEquations.style.display = "block";    // show Equations panel
        EqnsOn = true;
    } else {
        divEquations.style.display = "none";     // hide Equations panel
        EqnsOn = false;
    }
});

// myEqs are defined here in state-space form: xdot = f(x) ---------------------
function myEqns(xi) {
    //let [xidot] = myEqns(xi);  xi = [ d,v ]
    let xidot = [];
    let Fcs = 0;    // Compressive force in spring
    if (xi[0] < Lfree ) { Fcs = K*(Lfree - xi[0]); }
    xidot[0] = -xi[1];
    xidot[1] = g*Math.sin(alphaRad) -(B/m)*xi[1] - Fcs/m;
    return [xidot];
} 
// end of file ================================================================/
