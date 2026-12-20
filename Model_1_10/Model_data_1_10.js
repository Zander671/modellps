'use strict';
// model_data_1_10 ---------------------- 12/18/2026 ------------------------ //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
const doctitle = "Model 1-10";
const headerlabel = '1-10. Bungee jumping';

const modeldescription = 'Mass M1 represents a jumper attached to one end of a bungee cord. The other end is attached to the platform. The bungee is modeled by spring effect S1, which has a discontinuous model. See <strong>System Equations: Springs</strong> for details. Air drag is modeled by effect D1, assumed proportional to velocity.<br>Write the State Equations for the case that the bungee is taut (i.e., in tension). Do simulations to see the effect of the cord discontinuity.';

// model parameters and inputs -------------------------------------------------
const parametersList= '<strong> Parameters (units lbf,ft,s):</strong><br>&emsp;Masses: m1= W1/g<br>&emsp;Springs: k1= 400, L1f= 30<br>&emsp;Damping: b1= 20<br>&emsp;Other: g= 32.2</sup>';

const g= 32.2; 
const W1 = 150;
const m1= W1/g;
const k1= 250; const L1f= 30;
const b1= 20;

const inputList = "<strong>Inputs:</strong> W1= 150";

const version = 'ver.1';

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
const yp =  30;         // platform support
const ym = cvs1H-180;   // mass location - top edge
const mh = 50;          // mass height
const mw = 30;          // mass width

// draw model on canvas 1 ------------------------------------------------------
drawSpringDamper(ctx1, xC1,yp, xC1,ym, 12,2);
drawMass(ctx1,xC1-mw/2,ym,mw,mh,"lightgray",2);             // x:left,y:top
drawLine(ctx1 ,xC1-150,yp, xC1+20,yp, 12,'brown','butt');   // platform
drawForce(ctx1, xC1,ym+mh+3, xC1,ym+mh+40, 5,"black");      // W1
drawGravity(ctx1,60,160);
drawLine(ctx1 ,xC1-150,cvs1H-40, xC1+150,cvs1H-40, 16,'aqua','round');   // water

ctx1.textAlign = "left";
ctx1.font = "16px Times New Roman";
ctx1.fillStyle = "black";
ctx1.fillText("S1,D1",xC1-50,yp+100);
ctx1.fillText("M1",xC1-10,ym+28);
ctx1.fillText("W1",xC1-30,ym+mh+25);
ctx1.fillText("platform", xC1+50, yp+4);
ctx1.fillText("water", xC1+60,345);

// draw canvas 2 with COORDS data ----------------------------------------------
drawLine(ctx2, xC1+25,yp+8, xC1+45,yp+8, 1,"black","butt"); // top guide
drawLine(ctx2, xC1+22,ym+2, xC1+45,ym+2, 1,"black","butt"); // bot guide 
drawArrow(ctx2,xC1+35,yp+9, xC1+35,ym+1, 1,"black", 10);    // L1
drawArrow(ctx2,xC1+45,ym+2, xC1+45,ym+40, 1,"black", 10);   // v1
ctx2.textAlign = "left";
ctx2.font = "14px Arial";
drawText(ctx2, 'L1',xC1+28,yp+100, 'black','white',16);
ctx2.fillStyle = "black";
ctx2.fillText("v1",xC1+50,ym+30);

// Model data ==================================================================
const Xtext = "[ L1, v1 ]";     // COORDS display
const Utext = "[ W1 ]";

const MassEqns = "(1) m1*dv1/dt= W1 -FS1 -FD1";
const SpringEqns = "(2) If ( L1&lt;L1f ) { FS1= 0 }, else { FS1= k1*(L1-L1f) } <br> (3) dL1/dt = v1";
const DamperEqns = "(4) FD1= b1*v1";
const AuxEqns = "(-) none";

// setup for State Equation and SteadyState checking ---------------------------
const xdim = 2;
const Xlabels = ["L1","v1"];
const pars = ['m1','k1','L1f','b1'];
const Ulabels = ['W1'];
const vars = [...pars, ...Xlabels, ...Ulabels];     // concatenation

// write State once for efficiency ---------------------------------------------
let Xstr = "[L1, v1 ]";
document.getElementById('msg1State').innerHTML = "<b>State variables: </b>" +Xstr;
let Ustr = "[ W1 ]";
document.getElementById('msg2State').innerHTML = "<b>Input variables: </b>"+Ustr;

const StateEqnsSys = ["(1) dL1/dt= v1",
                      "(2) dv1/dt= W1/m1 -k1*(L1-L1f)/m1 -b1*v1/m1"];

const SteadyStateSys = ["L1= W1/k1 +L1f", "v1= 0"];

// Simulation data =============================================================
// myEqns are defined here in state-space form: xdot = f(x)
// myEqns called in doRun loop, usage: let [xidot] = myEqns(xi);
function myEqns(xi) {
    // xi= [L1,v1], Yc is cord tension
    let xidot = [];
    xidot[0] = xi[1];
    
    let d = xi[0] -L1f;
    let Tc = 0;
    if (d > 0) { Tc = k1*d +b1*xi[1]; }
    xidot[1] = g -Tc/m1;
    
    return [xidot];
}

// Note. Data declared here have global scope
let xinit = [ 0, 0 ];
const ICsdefault = "0, 0";
document.querySelector('#textICs').value = ICsdefault;

let TR1 = 0; let TR2= 5;     // TR: run times
const Rundefault = "0, 5";
document.querySelector('#textRun').value = Rundefault;  // TR1,TR2

const Displaydefault = "L1, v1";    // for text input field
document.querySelector('#textDisplay').value = Displaydefault;

let TP1 = TR1; let TP2 = TR2;   // TP: plot times
const Plotdefault = Rundefault;

// end of file ----------------------------------------------------------------/
