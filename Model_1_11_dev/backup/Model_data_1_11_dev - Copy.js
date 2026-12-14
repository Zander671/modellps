'use strict';
// model_data_1_11_dev ---------------------- 11/07/2026 --------------------- //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
const doctitle = "Model 1-11-dev";
const headerlabel = '1-11-dev. Two weights falling in a tube';

// model description -----------------------------------------------------------
const modeldescription = 'Masses M1 and M2 are connected by spring S1. Friction forces (D1,D2) oppose the motion of the masses. The massless bumper is suported by a spring-damper combination (S3, D3).<br>Assume a compressive force Fc between the bumper and mass M2 (shown in COORDS section) for modeling. Fc is defined in <strong>System Equations: Aux (10).</strong>.';

// model parameters and inputs -------------------------------------------------
const parametersList= '<strong> Parameters (units lbf,ft,s):</strong><br>&emsp;Masses: m1= W1/g, m2= W2/g<br>&emsp;Springs: k1= 450, L1f= 0.5, k3= 800, L3f=0.5<br>&emsp;Damping: b1= 20, b2= 20, b3= 0<br>&emsp;Other: g= 32.2</sup>';

const W1 = 75; const W2 = 75;
const m1= W1/32.2; const m2= W2/32.2;
const k1= 450; const L1f= 0.5; const k3= 800; const L3f= 0.5;
const b1= 20; const b2= 20; const b3= 0;
const g= 32.2; 

const inputList = "<strong>Inputs:</strong> W1= 75, W2= 75";

// initial conditions ----------------------------------------------------------
const initcondList = "<strong>Initial Conditions:</strong> [ h1= 15, h2= 1, v1= -20, v2= 0 ]";
const h1init=15; const h2init=1; const v1init=-20; const v2init=0;
let xinit = [h1init, h2init, v1init, v2init];   // global scope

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
const yM1 =  60;
const yM2 = yC1-20;
const yb =  cvs1H-120;      // buffer
const ySb = cvs1H -30;     // support at bottom
const massw = 70;
const massh = 18;
const ymb = yC1+massh/2;    // mass bottom

// draw model on canvas 1 ------------------------------------------------------
drawMass(ctx1,xC1-massw/2,yM1,massw,massh,"lightgray",2); // x:left,y:top
drawMass(ctx1,xC1-massw/2,yM2,massw,massh,"lightgray",2); // x:left,y:top
drawSpring(ctx1, xC1,yM1+massh+2, xC1,yM2-2, 20,2.5);
drawLine(ctx1, xC1-massw/2,yb, xC1+massw/2,yb, 8,'brown','butt');
drawSupport(ctx1, 50,cvs1H-30, cvs1W-50,cvs1H-30, 14, 'b');
drawSpringDamper(ctx1, xC1,ySb, xC1,yb+3, 16,2.5);
// side walls with damping effect
drawLine(ctx1, xC1-massw/2-6,30, xC1-massw/2-6,cvs1H-30, 6, 'gray', 'butt');
drawLine(ctx1, xC1-massw/2-2,30, xC1-massw/2-2,cvs1H-30, 2, 'black', 'butt');
drawLine(ctx1, xC1+massw/2+6,30, xC1+massw/2+6,cvs1H-30, 6, 'gray', 'butt');
drawLine(ctx1, xC1+massw/2+2,30, xC1+massw/2+2,cvs1H-30, 2, 'black', 'butt');
drawGravity(ctx1,40,60);
// element labels --------------------------------------------------------------
drawLabel(ctx1,"S1",xC1+15,yM2-40,"model");
drawLabel(ctx1,"M1",xC1-30,yM1-5,"model");
drawLabel(ctx1,"D1",xC1-massw/2-30,yM1+15,"model");
drawLabel(ctx1,"M2",xC1-30,yM2-5,"model");
drawLabel(ctx1,"D2",xC1-massw/2-30,yM2+15,"model");
drawLabel(ctx1,"S3",xC1-30,ySb-35,"model");
drawLabel(ctx1,"D3",xC1+15,ySb-35,"model");
drawLabel(ctx1,"bumper",xC1-100,yb,"model");

// draw canvas 2 with COORDS data ----------------------------------------------
let xw = xC1+30;
// h1, v1
drawArrow(ctx2,xw+15,yM1+massh+3,xw+100,yM1+massh+3, 1,"black",0);
drawArrow(ctx2,xw+90,cvs1H-30,xw+90,yM1+massh+6, 2,"black",8); // h1
drawArrow(ctx2,xw+30,yM1+massh+3,xw+30,yM1+massh+35, 2,"black",8); //v1
// h2, v2
drawArrow(ctx2,xw+15,yM2+massh+3,xw+80,yM2+massh+3, 1,"black",0);
drawArrow(ctx2,xw+70,cvs1H-30,xw+70,yM2+massh+6, 2,"black",8); // h2
drawArrow(ctx2,xw+30,yM2+massh+3,xw+30,yM2+massh+35, 2,"black",8);

drawArrow(ctx2, xC1+1,yb-3, xC1+1,yM2+massh+3, 2,"black",-8);

ctx2.font = "14px Arial, sans-serif";
drawText(ctx2,"h1",xw+83,cvs1H/2-30,'black','white',18);
drawText(ctx2,"h2",xw+63,yM2+75,'black','white',18);
drawLabel(ctx2,"v1",xw+25,yM1+68);       
drawLabel(ctx2,"v2",xw+25,yM2+68);     
drawText(ctx2,"Fc",xC1-7,yb-35,'black','white',18);

// Model data ==================================================================
const MassEqns = "(1) m1*dv1/dt= W1 +FS1 -FD1<br>(2) m2*dv2/dt= W2 -FS1 -FD2 -Fc<br>(3) W1= m1*g<br>(4) W2= m2*g";
const SpringEqns = "(5) FS1= k1*(L1-L1f) <br>(6) dh1/dt = v1<br>(7) dh2/dt= v2";
const DamperEqns = "(8) FD1= b1*v1<br>(9) FD2= b2*v2";
const AuxEqns = "(10) If ( h2&gt;L3f ) { Fc= 0 }, else { Fc= -k2*(h2-L3f) +b3*v2}<br>(11) L1= h1 -h2";

// setup for State Equation and SteadyState checking ---------------------------
const xdim = 4;
const Xlabels = ["h1","h2","v1","v2"];
const pars = ['m1','m2','k1','L1f','k3','L3f','b1','b2','b3'];
const Ulabels = ['W1','W2'];
const vars = [...pars, ...Xlabels, ...Ulabels];     // concatenation

// write State once for efficiency ---------------------------------------------
let Xstr = "[ h1, h2, v1, v2 ]";
document.getElementById('msg1State').innerHTML = "<b>State variables: </b>" +Xstr;
let Ustr = "[ W1, W2 ]";
document.getElementById('msg2State').innerHTML = "<b>Input variables: </b>"+Ustr;

const StateEqnsSys = [
    "(1) dh1/dt= v1",
    "(2) dh2/dt= v2",
    "(3) dv1/dt= W1/m1 +k1*((h1-h2)-L1f)/m1 -b1*v1/m1",
    "(4) dv2/dt= W2/m2 -k1*((h1-h2)-L1f)/m2 -b2*v2/m2 -k3*(L3f-h2)/m2 -b3*v2/m2" ];

const SteadyStateSys = [
    "h1= L1f-W1/k1 +L3f-(W1+W2)/k3",
    "h2= L3f -(W1+W2)/k3",
    "v1= 0",
    "v2= 0" ];

// myEqns are defined here in state-space form: xdot = f(x) --------------------
// myEqns called in doRun loop
function myEqns(xi) {
    //usage: let [xidot] = myEqns(xi);   
    // xi= [h1,h2,v1,v2], C is extra vbl
    let xidot = [];
    xidot[0] = -xi[2];
    xidot[1] = -xi[3];
    xidot[2] = g +(k1/m1)*(xi[0]-xi[1] -L1f) -(b1/m1)*xi[2];
    let C = 0;
    if (xi[1] <L3f) {C = k3*(L3f - xi[1]) +b3*xi[2];}
    xidot[3] = g -(k1/m2)*(xi[0]-xi[1]-L1f) -(b2/m2)*xi[3] -C/m2;
    //console.log('myEqns xidot: '+xidot);
    return [xidot];
}

// Simulation data ----- all data declared here have global scope --------------
const Rundefault = "0, 1"; let TR1 = 0; let TR2= 1;     // TR: run times
document.querySelector('#textRun').value = Rundefault;  // TR1,TR2
const Displaydefault = "h1, v1";    // for text input field
document.querySelector('#textDisplay').value = Displaydefault;
//const Plotdefault = "0, 1";
let TP1 = TR1; let TP2 = TR2;   // TP: plot times
const Tabledefault = "0"; let TT1 = TR1; let TT2 = TR2;  // TT: table

// end of file ----------------------------------------------------------------/
