'use strict';
// model_data_1_1_dev ---------------------- 11/18/2026 --------------------- //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
const doctitle = "Model 1-1-dev";
const headerlabel = '1-1-dev. Hanging weight';

// model description -----------------------------------------------------------
const modeldescription = 'Mass M1 hangs from a spring-damper unit (S1, D1). W1 is the weight of M1.';

// model parameters and inputs -------------------------------------------------
const parametersList= '<strong> Parameters (units lbf,ft,s):</strong><br>&emsp;Masses: m1= W1/g<br>&emsp;Springs: k1= 450, L1f= 0.5<br>&emsp;Damping: b1= 20 <br>&emsp;Other: g= 32.2</sup>';

const W1 = 50;
const m1= W1/32.2;
const k1= 450; const L1f= 0.5;
const b1= 20; const b2= 20; const b3= 0;
const g= 32.2; 

const inputList = "<strong>Inputs:</strong> W1= 50";

// footer detail ---------------------------------------------------------------
const version = 'ver.1';        // used in footer

// model graphics ==============================================================
// generic model canvases setup 
const cvs1 = document.querySelector('#canvasm1');
const cvs1W = cvs1.width;
const cvs1H = cvs1.height;
const ctx1 = cvs1.getContext("2d");
const cvs2 = document.querySelector('#canvasm2');
const ctx2 = cvs2.getContext("2d");
const xC1 = cvs1W / 2;    // xCenter position on canvas 1
const yC1 = cvs1H / 2;    // yCenter position on canvas 1

// local values for this model
const yS = 30;            // support at top
const yW = cvs1H - 180;   // Weight location - top edge

// draw model on canvas 1 ------------------------------------------------------
drawSpring(ctx1, xC1 - 16, yW, xC1 - 16, yS + 2, 20, 2.5);
drawDamper(ctx1, xC1 + 16, yW, xC1 + 16, yS + 2, 20, 2.5);
drawMass(ctx1, xC1 - 40, yW, 80, 60, "lightgray", 2);    // x:left,y:top
drawSupport(ctx1, xC1 - 130, yS, xC1 + 130, yS, 12, 't');
drawForce(ctx1, xC1, yW + 65, xC1, yW + 120, 5, "black");   // W1
drawGravity(ctx1, 40, 60);

ctx1.textAlign = "left";
ctx1.font = "16px Times New Roman";
ctx1.fillStyle = "black";
ctx1.fillText("S1", xC1 - 50, yS + 100);
ctx1.fillText("D1", xC1 + 38, yS + 100);
ctx1.fillText("W1", xC1 + 10, yW + 95);
ctx1.fillText("support", xC1 + 125, yS + 22);
ctx1.fillStyle = 'white';
ctx1.fillRect(xC1-14,yW+34-18, 28,26);
ctx1.fillStyle = 'black';
ctx1.fillText("M1", xC1-10, yW +34);

// draw canvas 2 with COORDS data ----------------------------------------------
drawArrow(ctx2, xC1 - 42, yW + 5, xC1 - 110, yW + 5, 2, "black", 0); // guide 
drawArrow(ctx2, xC1 - 75, yS + 0, xC1 - 75, yW + 1, 2, "black", 10);   // L1
drawArrow(ctx2, xC1 - 110, yW + 5, xC1 - 110, yW + 60, 2, "black", 10); // v1

ctx2.textAlign = "left";
ctx2.font = "16px Arial";
ctx2.fillStyle = "black";
ctx2.fillText("L1", xC1 - 100, yS + 100);
ctx2.fillText("v1", xC1 - 135, yW + 35);     

// Model data ==================================================================
const Xtext = "[ L1, v1 ]";     // COORDS display
const Utext = "[ W1 ]";

const MassEqns = "(1) m1*dv1/dt= W1 +FS1 -FD1<br>(2) m2*dv2/dt= W2 -FS1 -FD2 -Fc<br>(3) W1= m1*g<br>(4) W2= m2*g";
const SpringEqns = "(5) FS1= k1*(L1-L1f) <br>(6) dh1/dt = v1<br>(7) dh2/dt= v2";
const DamperEqns = "(8) FD1= b1*v1<br>(9) FD2= b2*v2";
const AuxEqns = "(10) If ( h2&gt;L3f ) { Fc= 0 }, else { Fc= -k2*(h2-L3f) +b3*v2}<br>(11) L1= h1 -h2";

// setup for State Equation and SteadyState checking ---------------------------
const xdim = 2;
const Xlabels = ["L1","v1"];
const pars = ['m1','k1','L1f','b1'];
const Ulabels = ['W1'];
const vars = [...pars, ...Xlabels, ...Ulabels];     // concatenation

// write State once for efficiency ---------------------------------------------
let Xstr = "[ L1, v1 ]";
document.getElementById('msg1State').innerHTML = "<b>State variables: </b>" +Xstr;
let Ustr = "[ W1 ]";
document.getElementById('msg2State').innerHTML = "<b>Input variables: </b>"+Ustr;

const StateEqnsSys = ["(1) dL1/dt= v1",
                     "(2) dv1/dt= W1/m1-k1*(L1-L1f)/m1-b1*v1/m1"];

const SteadyStateSys = ["L1= (W1/k1) +L1f", "v1=0"];

// Simulation data =============================================================
// myEqns are defined here in state-space form: xdot = f(x) --------------------
// myEqns called in doRun loop, usage: let [xidot] = myEqns(xi);
function myEqns(xi) {
    // xi= [L1, v1]
    let xidot = [];
    xidot[0] = 1*xi[1];
    xidot[1] = g -(k1/m1)*(xi[0] -L1f) -(b1/m1)*xi[1];
    return [xidot];
}

// Note. Data declared here have global scope
const ICsdefault = "2, 0";
document.querySelector('#textICs').value = ICsdefault;
let xinit = [ 2, 0 ];

const Rundefault = "0, 1"; let TR1 = 0; let TR2= 1;     // TR: run times
document.querySelector('#textRun').value = Rundefault;  // TR1,TR2

const Displaydefault = "L1, v1";    // for text input field
document.querySelector('#textDisplay').value = Displaydefault;
//const Plotdefault = "0, 1";
let TP1 = TR1; let TP2 = TR2;   // TP: plot times

// end of file ----------------------------------------------------------------/
