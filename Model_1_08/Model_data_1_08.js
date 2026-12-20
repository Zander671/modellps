'use strict';
// model_data_1_08 ---------------------- 12/17/2026 ------------------------ //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
const doctitle = "Model 1-08";
const headerlabel = '1-08. Three-pulley system';

const modeldescription = 'Masses M1 and M2 are connected by a flexible cable of fixed length. The tension in the cord is Tc. Massless, frictionless pulleys a, b and c guide the cable. Pulley b moves vertically. Mass M2 has sliding friction D1 acting on it. W1 is the weight of M1; W2 is the weight of m2.';

// model parameters and inputs -------------------------------------------------
const parametersList= '<strong> Parameters (units lbf,ft,s):</strong><br>&emsp;Masses: m1= W1/g, m2= W2/g<br>&emsp;Springs: k1= 400, L1f= 2, k2= 400, L2f= 2<br>&emsp;Damping: b1= 50<br>&emsp;Other: g= 32.2</sup>';

const g= 32.2; 
const W1 = 75; const W2 = 75;
const m1= W1/g; const m2= W2/g;
const k1= 400; const L1f= 2; const k2= 400; const L2f= 2;
const b1= 50;

const inputList = "<strong>Inputs:</strong> W1= 75, W2= 75";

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
const ybot = 380;   // bottom
const ytop = 20;    // top
const yp2 = ybot -140;     // pulley 2
const yK4 = ytop +90;     // M3-K4 line

// draw model on canvas 1 ------------------------------------------------------
drawLine(ctx1, xC1-126,yK4, xC1-126,yK4+80, 4,'brown','butt');    // cable seg 1
drawLine(ctx1, xC1-74,yK4, xC1-74,yp2, 4,'brown','butt');         // cable seg 2
drawLine(ctx1, xC1-22,yK4, xC1-22,yp2, 4,'brown','butt');         // cable seg 3
drawLine(ctx1, xC1,yK4-22, xC1+70,yK4-22, 4,'brown','butt');      // cable seg 4
drawMass(ctx1,xC1-141,yK4+80, 30,50, "white", 3);           // M1
drawForce(ctx1,xC1-126,yp2+2, xC1-126,yp2+42, 3,"black");   // W1
drawMass(ctx1, xC1+70,yK4-34, 40,24, "white", 3);           // M3
drawLine(ctx1, xC1+70,yK4-37, xC1+110,yK4-37, 6, 'gray');   // M3 friction pad
drawLine(ctx1, xC1+70,yK4-7, xC1+110,yK4-7, 6, 'gray');     // M3 friction pad
drawSpring(ctx1, xC1+112,yK4-22, xC1+177,yK4-22, 14, 2.5);  // K4
drawLine(ctx1, xC1+50,yK4-39, xC1+177,yK4-39, 2, 'black');  // M3 guide top
drawLine(ctx1, xC1+50,yK4-5, xC1+177,yK4-5, 2, 'black');    // M3 guide bot
drawLine(ctx1, xC1-180,ytop, xC1+180,ytop, 6, 'black');     // ceiling
drawLine(ctx1, xC1-180,ybot, xC1+180,ybot, 6, 'black');     // floor
drawLine(ctx1, xC1+180,ybot+3, xC1+180,ytop-3, 6, 'black'); // wall
drawDot(ctx1, xC1-100,yK4, 28, "black", 26, "lightgray");   // pulley 1
drawLine(ctx1, xC1-100,yK4, xC1-100,ytop+3, 10, 'black');   // pulley 1 support
drawDot(ctx1, xC1-100,yK4, 6, "black",4, "white");          // pulley 1 ctr
drawDot(ctx1, xC1-48,yp2, 28, "black", 26, "lightgray");    // pulley 2
drawSpring(ctx1, xC1-48,yp2, xC1-48,ybot-3, 12, 2);         // K2
drawDot(ctx1, xC1-48,yp2, 6, "black",4, "white");           // pulley 2 ctr
drawDot(ctx1, xC1,yK4, 24, "black", 22, "lightgray");       // pulley 3
drawLine(ctx1, xC1,ytop+3, xC1,yK4, 10, "black");           // pulley 3 support
drawDot(ctx1, xC1,yK4, 6, "black", 4, "white");             // pulley 3 ctr
drawGravity(ctx1,xC1+120,210);

ctx1.textAlign = "right";
ctx1.font = "bold 14px Arial";
ctx1.fillStyle = "black";
ctx1.fillText("M1",xC1-116,yp2-20);
ctx1.fillText("W1",xC1-95,yp2+40);
ctx1.fillText("S1",xC1-60,yp2+70);
ctx1.fillText("M2",xC1+100,yK4-17);
ctx1.fillText("D1",xC1+100,yK4+15);
ctx1.fillText("S2",xC1+155,yK4+15);
ctx1.fillText("a",xC1-110,yK4+15);
ctx1.fillText("b",xC1-57,yp2);
ctx1.fillText("c",xC1-5,yK4+15);

// draw model on canvas 2 ------------------------------------------------------
drawArrow(ctx2,xC1-150,yp2-25,xC1-150,yp2+15, 1, "black", 8); // v1
drawArrow(ctx2,xC1-48,yp2-8,xC1-48,yp2-38, 1, "black", 8);    // v2
drawArrow(ctx2,xC1-48,yp2,xC1+5,yp2, 1.5, "black", 0); // hz line pulley 2 
drawArrow(ctx2,xC1,ybot-1,xC1,yp2+3, 1, "black", -8);    // L2 dimension

drawArrow(ctx2,xC1+110,yK4-45,xC1+110,yK4-70, 1, "black", 0);  // v3 line
drawArrow(ctx2,xC1+176,yK4-55,xC1+112,yK4-55, 1, "black", -7);  // L4 dim
drawArrow(ctx2,xC1+111,yK4-70,xC1+72,yK4-70, 1, "black", 7);    // v3 dim

ctx2.textAlign = "left";
ctx2.font =  "14px Arial";
ctx2.fillStyle = "black";
ctx2.fillText("v1",xC1-170,yp2+23);
ctx2.fillText("Tc",55,160);
ctx2.fillText("vb",xC1-45,yp2-40);
ctx2.fillText("v2",xC1+60,yK4-55);
drawText(ctx2,'L1',xC1-7,yp2+65,"black","white",20);
drawText(ctx2,' L2 ',xC1+133,yK4-50,"black","white",16);

// Model data ==================================================================
//const Xtext = "[ L1, L2, v1, v2 ]";     // COORDS display
//const Utext = "[ W1 ]";

const MassEqns = "(1) m1*dv1/dt= W1-Tc <br> (2) m2*dv2/dt= Tc -FS2 -FD1";
const SpringEqns = "(3) FS1= k1*(L1-L1f) <br> (4) FS2= k2*(L2-L2f) <br> (5) dL1/dt= vb <br> (6) dL2/dt= v2";
const DamperEqns = "(7) FD1= b1*v2";
const AuxEqns = "(8) Tc= FS1/2 <br> (9) vb= (v1-v2)/2";

// setup for State Equation and SteadyState checking ---------------------------
const xdim = 4;
const Xlabels = ["L1","L2","v1","v2"];
const pars = ['m1','m2','k1','L1f','k2','L2f','b1'];
const Ulabels = ['W1','W2'];
const vars = [...pars, ...Xlabels, ...Ulabels];     // concatenation

// write State once for efficiency ---------------------------------------------
let Xstr = "[ L1, L2, v1, v2 ]";
document.getElementById('msg1State').innerHTML = "<b>State variables: </b>" +Xstr;
let Ustr = "[ W1, W2 ]";
document.getElementById('msg2State').innerHTML = "<b>Input variables: </b>"+Ustr;

const StateEqnsSys = ["(1) dL1/dt= (v1-v2)/2",
                     "(2) dL2/dt= v2",
                     "(3) dv1/dt= W1/m1-(k1/2)*(L1-L1f)/m1",
                     "(4) dv2/dt= (k1/2)*(L1-L1f)/m2 -k2*(L2-L2f)/m2 -b1*v2/m2"];

const SteadyStateSys = ["L1= 2*W1/k1 +L1f","W1/k2 +L2f","v1= 0","v2= 0"];

// Simulation section ==========================================================
// myEqns are defined here in state-space form: xdot = f(x) --------------------
// myEqns called in doRun loop, usage: let [xidot] = myEqns(xi);
function myEqns(xi) {
    // xi= [h1,h2,v1,v2], C is extra vbl
    let xidot = [];
    xidot[0] = 0.5*(xi[2] -xi[3]);
    xidot[1] = xi[3];
    xidot[2] = g -(0.5*k1/m1)*(xi[0] -L1f);
    xidot[3] = (0.5*k1/m2)*(xi[0] -L1f) -(k2/m2)*(xi[1]-L2f) -(b1/m2)*xi[3];
    //console.log('myEqns xidot: '+xidot);
    return [xidot];
}

// Note. Data declared here have global scope
let xinit = [ 0, 2.5, 0, 0 ];
const ICsdefault = "0, 2.5, 0, 0";
document.querySelector('#textICs').value = ICsdefault;

let TR1 = 0; let TR2= 10;   // TR: run times
const Rundefault = "0, 10";
document.querySelector('#textRun').value = Rundefault;  // TR1,TR2

const Displaydefault = "L1, L2";    // for text input field
document.querySelector('#textDisplay').value = Displaydefault;

let TP1 = TR1; let TP2 = TR2;   // TP: plot times
const Plotdefault = Rundefault;

// end of file ----------------------------------------------------------------/