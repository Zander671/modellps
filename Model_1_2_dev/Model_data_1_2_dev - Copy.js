'use strict';
// model_data_1_2_dev --- tutor version ---- 11/19/2026 --------------------- //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
const doctitle = "Model 1-2-dev";
const headerlabel = '1-2. Mass sliding in a cylinder';

const modeldescription = 'Mass M1 slides in a vertical cylinder. Wall friction D1 opposes the motion of the mass. Springs S1 and S2 support the mass. Assume that the height of mass M1 is small compared to d and can be ignored.';

const parametersList= '<strong>List of parameters:</strong><br> &ensp;Masses: m1<br>&ensp;Springs: k1, L1f, k2, Lf2<br>&ensp;Damping: b1';

const g= 32.2; 
const W1 = 75;
const m1= W1/g;
const k1= 450; const L1f= 0.5; const k2= 800; const L2f= 0.5;
const b1= 20;
const d =10;

const inputList = "<strong>Inputs:</strong> W1= 75";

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
const ySt =  30;            // support at top
const ySb = cvs1H - 30;     // support at bottom
const hM = 30;              // height of mass
const wM = 90;              // width of mass
const yM = cvs1H/2;         // mass centerline
const xML = xC1 -wM/2;      // mass left edge
const xMR = xC1 +wM/2;      // mass right edge

// draw model on canvas 1 ------------------------------------------------------
drawMass(ctx1,xC1-wM/2,yM-hM/2, wM,hM, "lightgray",3); // x:left,y:top
drawSpring(ctx1, xC1,ySt, xC1,yM-hM/2, 20,2.5);
drawSpring(ctx1, xC1,ySb, xC1,yM+hM/2, 20,2.5);
drawSupport(ctx1, 50,30, cvs1W-50,30, 12, 't');
drawSupport(ctx1, 50,cvs1H-30, cvs1W-50,cvs1H-30, 14, 'b');
// side walls with damping effect
drawLine(ctx1, xML-5,ySt, xML-5,ySb, 6, 'gray', 'butt'); // left side friction
drawLine(ctx1, xMR+5,ySt, xMR+5,ySb, 6, 'gray', 'butt'); // right side friction 
drawLine(ctx1, xML-10,ySt, xML-10,ySb, 3, 'black', 'butt'); // left side wall
drawLine(ctx1, xMR+10,ySt, xMR+10,ySb, 3, 'black', 'butt'); // right side wall
drawGravity(ctx1,40,60);
drawArrow(ctx1, xML-50,ySt+3, xML-50,ySb-3, 1,'black',-10);     // d

// element labels --------------------------------------------------------------
ctx1.textAlign = "left";
ctx1.font = "16px Times New Roman";
ctx1.fillStyle = "black";
ctx1.fillText("M1",xC1-10,yM+6);
ctx1.fillText("S1",xC1-33,yM-85);
ctx1.fillText("S2",xC1-33,yM+90);
ctx1.fillText("D1",xML-35,yM+6);
drawText(ctx1,"d", xML-55,yM-20, "black","white", 18);

// draw canvas 2 with COORDS data ----------------------------------------------
drawArrow(ctx2, xMR+50,yM-hM/2, xMR+50,yM+30, 2, "black", 10);   // v1
drawArrow(ctx2, xMR+15,yM-hM/2, xMR+50,yM-hM/2, 1,"black", 0); // L1 guide
drawArrow(ctx2, xMR+30,ySt+4, xMR+30,yM-hM/2-2, 1,"black", -9);  // L1 
drawArrow(ctx2, xMR+15,yM+hM/2, xMR+40,yM+hM/2, 1,"black", 0); // L2 guide
drawArrow(ctx2, xMR+30,yM+hM/2, xMR+30,ySb, 1,"black", -9);  // L2 

ctx2.textAlign = "left";
ctx2.font = "16px Arial";
ctx2.fillStyle = "black";
ctx2.fillText("v1",xMR+55,yM+23);
drawText(ctx2,"L1", xMR+22,ySt+83, "black","white", 16);
drawText(ctx2,"L2", xMR+22,ySb-83, "black","white", 16); 

// Model data ==================================================================
const Xtext = "[ L1, v1 ]";
const Utext = "[ W1 ]";

const MassEqns = "(1) m1*dv1/dt= W1 -FS1 -FD1 +FS2";
const SpringEqns = "(2) FS1= k1*(L1-L1f) <br> (3) dL1/dt = v1 <br> (4) FS2= k2*(L2-L2f)";
const DamperEqns = "(5) FD1= b1*v1";
const AuxEqns = "(6) L2= d-L1";

// setup for State Equation and SteadyState checking ---------------------------
const xdim = 2;
const Xlabels = ["L1", "v1"];
const pars = ['m1','k1','L1f','k2','L2f','b1','d'];
const Ulabels = ['W1'];
const Aux = ['L2'];
const vars = [...pars, ...Xlabels, ...Ulabels];     // concatenation

// write State once for efficiency ---------------------------------------------
let Xstr = "[ L1, v1 ]";
document.getElementById('msg1State').innerHTML = "<b>State variables: </b>" +Xstr;
let Ustr = "[ W1 ]";
document.getElementById('msg2State').innerHTML = "<b>Input variables: </b>"+Ustr;

const StateEqnsSys = ["(1) dL1/dt= v1",
                     "(2) dv1/dt= (1/m1)*( W1 -k1*(L1-L1f) -b1*v1 +k2*((d-L1)-L2f) )"];

const SteadyStateSys = ["L1= (W1 +k1*L1f -k2*L2f +k2*d)/(k1+k2)", "v1=0"];

// myEqns are defined here in state-space form: xdot = f(x) --------------------
function myEqns(xi) {
    //let [xidot] = myEqns(xi); xi= [L1,v1]
    let xidot = [];
    let T1 = k1*(d-xi[0]-L1f);
    let T2 = k2*(xi[0]-L2f);
    xidot[0] = xi[1];
    xidot[1] = -g +(T1-T2)/m1 -b1*xi[1]/m1;
    return [xidot];
}

// Simulation data =============================================================
// Note. Data declared here have global scope
const ICsdefault = "1, 0";
document.querySelector('#textICs').value = ICsdefault;
let xinit = [ 1, 0 ];

const Rundefault = "0, 1"; let TR1 = 0; let TR2= 1;     // TR: run times
document.querySelector('#textRun').value = Rundefault;  // TR1,TR2

const Displaydefault = "L1, v1";    // for text input field
document.querySelector('#textDisplay').value = Displaydefault;
//const Plotdefault = "0, 1";
let TP1 = TR1; let TP2 = TR2;   // TP: plot times

// end of file ----------------------------------------------------------------/
