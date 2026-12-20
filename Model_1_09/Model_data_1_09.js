'use strict';
// model_data_1_09 ---------------------- 12/17/2026 ------------------------ //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
const doctitle = "Model 1-09";
const headerlabel = '1-09. Two masses moving on a surface';

const modeldescription = 'Two masses - M1 and M2 - slide along a surface with friction. The friction effects are labeled D1 and D2. The masses are connected by a spring (S1). An external force F1 acts on M1, as shown.';

// model parameters and inputs -------------------------------------------------
const parametersList= '<strong> Parameters (units lbf,ft,s):</strong><br>&emsp;Masses: m1= W1/g, m2= W2/g<br>&emsp;Springs: k1= 200, Lf1= 2<br>&emsp;Damping: b1= 5, b2= 5<br>&emsp;Other: g= 32.2</sup>';

const g= 32.2; 
const W1 = 80; const W2 = 60;
const m1= W1/g; const m2= W2/g;
const k1 = 200; const Lf1= 2;
const b1= 5; const b2= 5;
const F1 = 50;

const inputList = "<strong>Inputs:</strong> F1= 50, W1= 80, W2= 60";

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
const yS = 220;         // support
const x1 = 100;
const y1 = yS-62;
const x2 = 280;
const y2 = yS-62;

// draw model on canvas 1 ------------------------------------------------------
drawSupport(ctx1, xC1-200, yS, xC1+200, yS, 12, 'b');
drawMass(ctx1, x1,y1, 60,60, "lightgray", 2);    // x:left,y:top
drawMass(ctx1, x2,y2, 60,60, "lightgray", 2);    // x:left,y:top
drawSpring(ctx1, x1+62,y1+30, x2-2,y2+30, 20, 2);

drawForce(ctx1, x1-60,y1+30, x1-2,y1+30, 5, "black");   // F1
//drawForce(ctx1, x1+30,yS+8, x1+30,yS+40, 3, "black");   // W1
//drawForce(ctx1, x2+30,yS+8, x2+30,yS+40, 3, "black");   // W2
drawGravity(ctx1,30,yS+50);

// element labels --------------------------------------------------------------
ctx1.textAlign = "left";
ctx1.font = "16px Times New Roman";
drawText(ctx1,'M1',x1+20,y1+35,'black','white',14);
drawText(ctx1,'M2',x2+20,y2+35,'black','white',14);
ctx1.fillStyle = "black";
ctx1.fillText("S1", xC1+10,y1+10);
ctx1.fillText("F1", x1-60,y1+15);
ctx1.fillText("D1", x1+20,yS+32);
ctx1.fillText("D2", x2+20,yS+32);
ctx1.fillText("surface", xC1,yS+28);

// draw canvas 2 with COORDS data ----------------------------------------------
drawArrow(ctx2, x1+62,y1-10, x2-2,y1-10, 1, "black", -10);  // L1
drawArrow(ctx2, x1+60,y1-2, x1+60,y1-20, 1, "black", 0);  // L1 left guide
drawArrow(ctx2, x2,y1-2, x2,y1-20, 1, "black", 0);        // L1 rt guide
drawArrow(ctx2, x1+30,y1-35, x1+65,y1-35, 1, "black", 10);  // v1
drawArrow(ctx2, x1+30,y1-2, x1+30,y1-35, 1, "black", 0);    // v1 guide
drawArrow(ctx2, x2+30,y1-35, x2+65,y1-35, 1, "black", 10);  // v2
drawArrow(ctx2, x2+30,y1-2, x2+30,y1-35, 1, "black", 0);    // v2 guide
ctx2.textAlign = "left";
ctx2.font = "16px Arial";
ctx2.fillStyle = "black";
ctx2.fillText("L1", x2-65,y1-17);
ctx2.fillText("v1", x1+45,y1-45);
ctx2.fillText("v2", x2+45,y1-45);

// Model data ==================================================================
const Xtext = "[ L1, v1, v2 ]";     // COORDS display
const Utext = "[ F1 ]";

const MassEqns = "(1) m1*dv1/dt= F1 -FS1 -FD1<br>(2) m2*dv2/dt= FS1 -FD2";
const SpringEqns = "(3) FS1= k1*(L1f-L1) <br> (4) dL1/dt = v2-v1";
const DamperEqns = "(5) FD1= b1*v1<br>(6) FD2= b2*v2";
const AuxEqns = "(-) none";

// setup for State Equation and SteadyState checking ---------------------------
const xdim = 3;
const Xlabels = ["L1","v1","v2"];
const pars = ['m1','m2','k1','L1f','b1','b2'];
const Ulabels = ['F1','W1','W2'];
const vars = [...pars, ...Xlabels, ...Ulabels];     // concatenation

// write State once for efficiency ---------------------------------------------
let Xstr = "[ L1, v1, v2 ]";
document.getElementById('msg1State').innerHTML = "<b>State variables: </b>" +Xstr;
let Ustr = "[ F1, W1, W2 ]";
document.getElementById('msg2State').innerHTML = "<b>Input variables: </b>"+Ustr;

const StateEqnsSys = ["(1) dL1/dt= v2-v1",
                     "(2) dv1/dt= F1/m1 +k1*(L1-L1f)/m1 -b1*v1/m1",
                     "(3) dv2/dt= -k2*(L2-L2f)/m2 -b2*v2/m2"];

const SteadyStateSys = ["L1= L1f -(F1/k1)*b2/(b1+b2)","v1= F1/(b1+b2)","v2= F1/(b1+b2)"];

// Simulation data =============================================================
// myEqns are defined here in state-space form: xdot = f(x)
// myEqns called in doRun loop, usage: let [xidot] = myEqns(xi);
function myEqns(xi) {
    // xi= [ L1,v1,v2 ]
    let xidot = [];

    xidot[0] = xi[2] -xi[1];
    xidot[1] = F1/m1  +k1*(xi[0] -Lf1)/m1 -b1*xi[1]/m1;
    xidot[2] = -k1*(xi[0]-Lf1)/m2 -b2*xi[2]/m2;

    return [xidot];
}

// Note. Data declared here have global scope
let xinit = [ 2, 0, 0 ];
const ICsdefault = "2, 0, 0";
document.querySelector('#textICs').value = ICsdefault;

let TR1 = 0; let TR2= 4;     // TR: run times
const Rundefault = "0, 4"; 
document.querySelector('#textRun').value = Rundefault;

const Displaydefault = "v1, v2";    // for text input field
document.querySelector('#textDisplay').value = Displaydefault;

let TP1 = TR1; let TP2 = TR2;   // TP: plot times
const Plotdefault = Rundefault;

// end of file ----------------------------------------------------------------/
