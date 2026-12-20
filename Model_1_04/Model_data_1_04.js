'use strict';
// model_data_1_04 ---------------------- 12/17/2026 ------------------------ //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
const doctitle = "Model 1-04";
const headerlabel = '1-04. Two hanging weights';

const modeldescription = 'Two masses - M1 and M2 - hang from spring-damper supports, as shown above. W1 is the weight of M1; W2 is the weight of M2.';

const parametersList= '<strong>List of parameters (lbf,ft,sec):</strong><br> &ensp;Masses: m1= W1/g, m2= W2/g<br>&ensp;Springs: k1= 50, L1f= 2, k2= 50, L2f= 2<br>&ensp;Dampers: b1= 1, b2= 1<br>&ensp;g=32.2';

const g = 32.2;
const W1 = 10; const W2 = 10;
const m1 = W1/g; const m2 = W2/g;
const k1 = 50; const L1f = 2; const k2 = 50; const L2f = 2;
const b1 = 1; const b2 = 1;

const inputList = "<strong>Inputs:</strong> W1= 10, W2= 10";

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
const yS =  30;             // support at top
const yM1 = cvs1H/2-60;     // M1 top edge
const hM1 = 40;             // height M1
const yM2 = cvs1H/2+80;     // M2 top edge
const hM2 = 40;             // height M2
const wM2 = 30;             // 0.5*width masses M1 and M2
// draw model on canvas 1 ------------------------------------------------------
drawSpring(ctx1, xC1-12,yS, xC1-12,yM1, 16,2);
drawDamper(ctx1, xC1+12,yM1, xC1+12,yS, 16,2);
drawMass(ctx1,xC1-wM2,yM1,2*wM2,hM1,"lightgray",2);    // x:left,y:top
drawSupport(ctx1 ,xC1-130,yS, xC1+130,yS, 12,'t');
drawSpring(ctx1, xC1-12,yM1+hM1+2, xC1-12,yM2, 16,2);
drawDamper(ctx1, xC1+12,yM2, xC1+12,yM1+hM2, 16,2);
drawMass(ctx1,xC1-wM2,yM2,2*wM2,hM2,"lightgray",2);    // x:left,y:top
drawGravity(ctx1,40,60);

drawLabel(ctx1,"S1",xC1-45,yS+65,"model");
drawLabel(ctx1,"D1",xC1+25,yS+65,"model");
drawLabel(ctx1,"S2",xC1-45,yM1+60+hM1,"model");
drawLabel(ctx1,"D2",xC1+25,yM1+60+hM1,"model");
drawLabel(ctx1,"SUPPORT",xC1+100,yS+20,"model")
drawText(ctx1,"M1",xC1-8,yM1+26,'black','white',12);
drawText(ctx1,"M2",xC1-8,yM2+26,'black','white',12);

// draw canvas 2 with COORDS data ----------------------------------------------
drawArrow(ctx2,xC1+wM2+5,yM1+3,xC1+85,yM1+3, 1.5,"black",0); // guideL1 
drawArrow(ctx2,xC1+wM2+30,yS+4,xC1+wM2+30,yM1, 2,"black",-8); // L1
drawArrow(ctx2,xC1-wM2-3,yM1+3,xC1-85,yM1+3, 1.5,"black",0); // guidev1
drawArrow(ctx2,xC1-85,yM1+3,xC1-85,yM1+40, 2,"black",7);     // v1
drawArrow(ctx2,xC1+wM2+5,yM2+3,xC1+85,yM2+3, 1.5,"black",0); // guideL2 
drawArrow(ctx2,xC1+wM2+30,yM1+hM2+4,xC1+wM2+30,yM2, 2,"black",-8); // L2
drawArrow(ctx2,xC1+wM2+5,yM1+hM2+3,xC1+85,yM1+hM2+3, 1.5,"black",0); // guideL2 
drawArrow(ctx2,xC1-wM2-3,yM2+3,xC1-85,yM2+3, 1.5,"black",0); // guidev2
drawArrow(ctx2,xC1-85,yM2+3,xC1-85,yM2+40, 2,"black",7);     // v2

drawLabel(ctx2,"L1",xC1+wM2+35,yS+60,"coord");
drawLabel(ctx2,"L2",xC1+wM2+35,yM2-45,"coord");
drawLabel(ctx2,"v1",xC1-105,yM1+25,"coord");
drawLabel(ctx2,"v2",xC1-105,yM2+25,"coord");     

// Model data =============]====================================================

// write State -----------------------------------------------------------------
let Xstr = "[ L1, L2, v1, v2 ]";
document.getElementById('msg1State').innerHTML = "<b>State variables: </b>" +Xstr;
let Ustr = "[ W1, W2 ]";
document.getElementById('msg2State').innerHTML = "<b>Input variables: </b>"+Ustr;

// System equations
const MassEqns = "(1) m1*dv1/dt= W1 -FS1 -FD1 +FS2 +FD2 <br> (2) m2*dv2/dt= W2 -FS2 -FD2";
const SpringEqns = "(3) FS1= k1*(L1-L1f) <br> (4) FS2= k2*(L2-L2f) <br> (5) dL1/dt = v1 <br> (6) dL2/dt = v2-v1";
const DamperEqns = "(7) FD1= b1*v1 <br> (8) FD2= b2*(v2-v1)";
const AuxEqns = "(-) none";

const StateEqnsSys = ["(1) dL1/dt= v1",
                     "(2) dL2/dt= v2-v1",
                     "(3) dv1/dt= (1/m1)*( W1-k1*(L1-L1f)-b1*v1)+k2*(L2-L2f)+b2*(v2-v1) )",
                     "(4) dv2/dt= (1/m2)*( W2-k2*(L2-L2f)-b2*(v2-v1) )"];

const SteadyStateSys = ["L1= (W1+W2)/k1 +L1f", "L2= W2/k2 +L2f", "v1=0", "v2=0"];

// setup for State Equation checking
const xdim = 4;
const pars = ['m1','k1','L1f','m2','k2','L2f','b1','b2'];
const Xlabels = ['L1','L2','v1','v2'];
const Ulabels = ['W1','W2'];
const vars = [...pars, ...Xlabels, ...Ulabels];     // concatenation

// Simulation data =============================================================
// myEqns are defined here in state-space form: xdot = f(x) --------------------
// myEqns called in doRun loop, usage: let [xidot] = myEqns(xi);
function myEqns(xi) {
    // xi= [L1, L2, v1, v2]
    let xidot = [];
    
    xidot[0] = 1*xi[2];
    xidot[1] = xi[3] -xi[2];
    let T1 = k1*(xi[0]-L1f) +b1*xi[2];
    let T2 = k2*(xi[1]-L2f) +b2*(xi[3]-xi[2]);
    xidot[2] = g -T1/m1 +T2/m1;
    xidot[3] = g - T2/m2;
    return [xidot];
}

// Note. Data declared here have global scope
let xinit = [ 2, 0, 0, 0 ];
const ICsdefault = "2, 0, 0, 0";
document.querySelector('#textICs').value = ICsdefault;

let TR1 = 0; let TR2= 1;     // TR: run times
const Rundefault = "0, 1";
document.querySelector('#textRun').value = Rundefault;  // TR1,TR2

const Displaydefault = "L1, L2";    // for text input field
document.querySelector('#textDisplay').value = Displaydefault;

let TP1 = TR1; let TP2 = TR2;   // TP: plot times
const Plotdefault = Rundefault;

// end of file ----------------------------------------------------------------/
