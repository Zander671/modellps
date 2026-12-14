'use strict';
// model_data_1_5_dev --- tutor version ---- 12/03/2026 --------------------- //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
const doctitle = "Model 1-5-dev";
const headerlabel = '1-5. Child on a seesaw';
const modeldescription = 'A child (mass M1) sits at distance d1 from the frictionless pivot. W1 is the weight of the child. A spring-damper unit (S2,D2) is attached at d2. The free length of the spring, L2f, equals h.<br>Note. Fc1 is the compressive force between M1 and the platform at point 1.';

const parametersList= '<strong>List of parameters (lbf,ft,sec):</strong><br> &ensp;Masses: m1= W1/g<br>&ensp;Springs: k2= 200, L2f= 3<br>&ensp;Dampers: b2= 5<br>&ensp;d1= 4, d2= 8<br>&ensp;g= 32.2';

const inputList = "<strong>Inputs:</strong> W1= 90";

const g= 32.2; 
const W1 = 90;
const m1= W1/g;
const k2= 200; const L2f= 3;
const b2= 5;
const d1 = 4; const d2 = 8;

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
const yss = yC1;         // seesaw
const yfl = yss +80;     // floor
const xs = xC1 +150;     // spring
const xr  = xC1 -120;    // rider
const xp  = xC1 -20;     // post

// draw model on canvas 1 ------------------------------------------------------
drawSpringDamper(ctx1, xs,yfl, xs,yss, 10,1);
drawLine(ctx1, xr-20,yss, xs+15,yss, 10, 'brown');       // seesaw
drawLine(ctx1, xC1-20,yfl, xC1-20,yss-15, 16, 'black')   // post
drawDot(ctx1, xC1-20,yss, 4,"white", 0, "white");

drawLine(ctx1, xr,yss-5, xr,yss-40, 20, 'black')    // rider
drawDot(ctx1, xr,yss-50, 10,"black", 0, "white");   // rider head
drawSupport(ctx1,xC1-185,yfl,xC1+185,yfl, 6, 'b');

drawArrow(ctx1,xr,yfl+25,xp,yfl+25, 1, "black", -8);    // d1 dimension
drawArrow(ctx1,xp,yfl+25,xs,yfl+25, 1, "black", -8);    // d2 dimension
drawLine(ctx1, xp,yfl+5, xp,yfl+45, 1, 'black')         // post guideline
drawLine(ctx1, xr,yfl+5, xr,yfl+45, 1, 'black')         // d1 guideline
drawLine(ctx1, xs,yfl+5, xs,yfl+45, 1, 'black')         // d2 guideline
drawArrow(ctx1,xp+30,yfl-2,xp+30,yss, 1, "black", -8);  // H dimension
drawArrow(ctx1,xp+4,yss,xp+40,yss, 1, "black", 0);      // H hz line

drawGravity(ctx1,25,160);
drawForce(ctx1, xr,yss+8, xr,yss+45, 4, 'black');

ctx1.textAlign = "right";
ctx1.font = "16px Arial";
ctx1.fillStyle = "black";
ctx1.fillText("M1",xr+40,yss-20);
ctx1.fillText("S2,D2",xs-12,yfl-30);
ctx1.fillText("W1",xr+35,yfl-30);
ctx1.textAlign = "left";  
drawText(ctx1,' d1 ',xr+40,yfl+31,'black','white',16);
drawText(ctx1,' d2 ',xp+65,yfl+31,'black','white',16);
drawText(ctx1,'h',xp+25,yfl-30,'black','white',16);

// draw canvas 2 with COORDS data ----------------------------------------------
drawArrow(ctx2,xr-30,yss,xr-30,yss+40, 1, "black", 8);  // v1
drawArrow(ctx2,xr-30,yss,xr-20,yss, 1, "black", 0);     // hz line v1
drawArrow(ctx2,xs+40,yss,xs+40,yss-40, 1, "black", 8);  // v2
drawArrow(ctx2,xs+24,yss,xs+40,yss, 1, "black", 0);     // hz line v2
drawArrow(ctx2,xs+30,yfl,xs+30,yss+2, 1, "black", 8);   // L arrow
ctx2.textAlign = "left";
ctx2.font =  "16px Arial";
ctx2.fillStyle = "black";
ctx2.fillText("v1",xr-50,yss+25);
ctx2.fillText("v2",xs+20,yss-15);
ctx2.fillText("L2",xs+33,yss+50);

// Model data ==================================================================

const MassEqns = "(1) m1*dv1/dt= W1-Fc1";
const SpringEqns = "(2) FS2= k2*(L2-L2f) <br> (3) dL2/dt= v2";
const DamperEqns = "(4) FD2= b2*v2";
const AuxEqns = "(5) Fc1= (d2/d1)*(FS2+FD2) <br> (6) v2= (d2/d1)*v1";

const StateEqnsSys = ["(1) dL2/dt= (d2/d1)*v1",
                     "(2) dv1/dt= (1/m1)*( W1 -(d2/d1)*( k2*(L2-L2f)+(d2/d1)*b2*v1 ) )"];

const SteadyStateSys = [ "L2= (W1/k2)*(d1/d2) +L2f", "v1=0" ];

// setup for State Equation and SteadyState checking ---------------------------
const xdim = 2;
const Xlabels = ['v1','L2'];
const pars = ['m1','k2','L2f','b2','d1','d2'];
const Ulabels = ['W1'];
const vars = [...pars, ...Xlabels, ...Ulabels];     // concatenation

// write State once for efficiency ---------------------------------------------
let Xstr = "[ v1, L2 ]";
document.getElementById('msg1State').innerHTML = "<b>State variables: </b>" +Xstr;
let Ustr = "[ W1 ]";
document.getElementById('msg2State').innerHTML = "<b>Input variables: </b>"+Ustr;

// myEqns are defined here in state-space form: xdot = f(x) --------------------
// myEqns called in doRun loop, usage: let [xidot] = myEqns(xi);
function myEqns(xi) {
    // xi= [v1, L2]
    let xidot = [];
    let r21 = d2/d1;
    xidot[0] = g -(r21*k2/m1)*(xi[1] -L2f) -(r21*r21*b2/m1)*xi[0];
    xidot[1] = r21*xi[0];
    //console.log('myEqns xidot: '+xidot);
    return [xidot];
}

// Simulation data =============================================================
// Note. Data declared here have global scope
const ICsdefault = "0.5, 3";
document.querySelector('#textICs').value = ICsdefault;
let xinit = [ 0.5, 3 ];

const Rundefault = "0, 5"; let TR1 = 0; let TR2= 5;     // TR: run times
document.querySelector('#textRun').value = Rundefault;  // TR1,TR2

const Displaydefault = "v1, L2";    // for text input field
document.querySelector('#textDisplay').value = Displaydefault;
//const Plotdefault = "0, 1";
let TP1 = TR1; let TP2 = TR2;   // TP: plot times

// end of file ----------------------------------------------------------------/
