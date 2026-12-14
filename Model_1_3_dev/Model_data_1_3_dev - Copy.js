'use strict';
// model_data_1_3_dev --- tutor version ---- 11/22/2026 --------------------- //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
const doctitle = "Model 1-3-dev";
const headerlabel = '1-3. Projectile impacting buffer';

const modeldescription = 'A buffer unit consists of an absorbing mass M1 and a spring-damper unit (S1, D1). There is sliding friction D2 between mass M1 and the surface. Projectile M2 is fired at mass M1 and stays attached to it upon impact. We are concerned with system behavior after impact.';

const parametersList= '<strong>List of parameters (lbf,ft,sec):</strong><br> &ensp;Masses: m1= 30, m2= 3<br>&ensp;Springs: k1= 200, L1f= 8<br>&ensp;Damping: b1= 5, b2= 10';

const g= 32.2; 
const m1= 30; const m2 = 3;
const k1= 200; const L1f= 8;
const b1= 5; const b2= 10;

const inputList = "<strong>Inputs:</strong> none";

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
const wb = 40;              // width buffer
const hb = 60;              // height buffer 
const xW = cvs1W-30;        // wall location
const yf = yC1 +hb/2 +3;    // location floor
const xbr = xC1 +wb/2;      // x bumper right
const ybt = yC1 -hb/2;      // y bumper top

// draw model on canvas 1 ------------------------------------------------------
drawMass(ctx1,xC1-wb/2,yC1-hb/2, wb,hb,"lightgray",3);      // bumper
drawMass(ctx1,60,yC1-15, 40,20, "lightgray",2);             // projectile
drawSupport(ctx1, 30,yf, 360,yf, 12,'b');                   // floor
drawLine(ctx1, 360,yf+14, 360,yf-160, 14,'gray','butt' );   // wall
drawSpring(ctx1, xbr,yC1-9, 353,yC1-9, 12,2);
drawDamper(ctx1, xbr,yC1+9, 353,yC1+9, 12,2);
drawArrow(ctx1, 105,yC1-5, 125,yC1-5, 2, 'black', 10);    // v projectile 
// element labels --------------------------------------------------------------
ctx1.textAlign = "left";
ctx1.font = "16px Times New Roman";
ctx1.fillStyle = "black";
ctx1.fillText("S1,D1",xC1+65,yC1-26);
ctx1.fillText("M1",xC1-10,yC1);
ctx1.fillText("M2",xC1-130,yC1);
ctx1.fillText("sliding friction D2", xC1-60, yf+28);
ctx1.fillText("v2",120,yC1-15);

// draw canvas 2 with COORDS data ----------------------------------------------
drawArrow(ctx2,xbr+3,ybt-3,xbr+3,ybt-43, 2, "black", 0);    // guide v1
drawArrow(ctx2,xbr+4,ybt-18,xW-16,ybt-18, 2, "black", -8);  // L1
drawArrow(ctx2,xbr+4,ybt-43,xbr+44,ybt-43, 2, "black", 7);  // v1
// labels here
ctx2.textAlign = "left";
ctx2.font = "16px Arial";
ctx2.fillStyle = "black";       
ctx2.fillText("L1",xbr+60,ybt-25);
ctx2.fillText("v1",xbr+20,ybt-50);

// Model data ==================================================================

// setup for State Equation and SteadyState checking ---------------------------
const xdim = 2;
const Xlabels = ["L1","v1"];
const pars = ['m1','m2','k1','L1f','b1','b2'];
const Ulabels = ["none"];
//const vars = [...pars, ...Xlabels, ...Ulabels];     // concatenation
const vars = [...pars, ...Xlabels];     // concatenation

// write State once for efficiency ---------------------------------------------
let Xstr = "[ L1, v1 ]";
document.getElementById('msg1State').innerHTML = "<b>State variables: </b>" +Xstr;
let Ustr = " none ";
document.getElementById('msg2State').innerHTML = "<b>Input variables: </b>"+Ustr;

const MassEqns = "(1) m1*dv1/dt= FS1 -FD1 - FD2";
const SpringEqns = "(2) FS1= k1*(L1-L1f) <br> (3) dL1/dt = -1*v1";
const DamperEqns = "(4) FD1= b1*v1 <br> (5) FD2= b2*v1";
const AuxEqns = "(-) none";

const StateEqnsSys = ["(1) dL1/dt= -1*v1",
                     "(2) dv1/dt= k1*(L1-L1f)/(m1+m2) -(b1+b2)*v1/(m1+m2)"];

const SteadyStateSys = ["L1= L1f","v1=0"];

// Simulation data =============================================================
// myEqns are defined here in state-space form: xdot = f(x) --------------------
function myEqns(xi) {
    //let [xidot] = myEqns(xi); xi= [L1,v1]
    let xidot = [];
    xidot[0] = -1*xi[1];
    xidot[1] =  ( k1*(xi[0] -L1f) -(b1+b2)*xi[1])/(m1+m2);
    return [xidot];
}

// Note. Data declared here have global scope
const ICsdefault = "5, 0";
document.querySelector('#textICs').value = ICsdefault;
let xinit = [ 5, 0 ];

const Rundefault = "0, 1"; let TR1 = 0; let TR2= 1;     // TR: run times
document.querySelector('#textRun').value = Rundefault;  // TR1,TR2

const Displaydefault = "L1, v1";    // for text input field
document.querySelector('#textDisplay').value = Displaydefault;
//const Plotdefault = "0, 1";
let TP1 = TR1; let TP2 = TR2;   // TP: plot times

// end of file ----------------------------------------------------------------/
