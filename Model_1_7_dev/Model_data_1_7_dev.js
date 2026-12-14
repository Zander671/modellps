'use strict';
// model_data_1_7_dev --- tutor version ---- 11/25/2026 --------------------- //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
const doctitle = "Model 1-7-dev";
const headerlabel = '1-7. Mass suspended from a pulley';

const modeldescription = 'A massless pulley hangs from a spring-damper (S1, D1) support. Mass M1 hangs from a cord of fixed length wrapped around the pulley.';

const parametersList= '<strong> Parameters (units lbf,ft,s):</strong><br>&emsp;Masses: m1= W1/g<br>&emsp;Springs: k1= 450, L1f= 5<br>&emsp;Damping: b1= 10<br>&emsp;Other: g= 32.2</sup>';

const g= 32.2; 
const W1 = 100;
const m1= W1/g;
const k1= 450; const L1f= 5;
const b1= 10;

const inputList = "<strong>Inputs:</strong> W1= 100";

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
const ybot = 350;   // bottom
const ytop = 50;    // top
const yp = 150;     // pulley
const ym = 220;     // mass
const r1 = 30;       // pulley radius

// draw model on canvas 1 ------------------------------------------------------
drawLine(ctx1, xC1-r1+2,ybot, xC1-r1+2,yp, 4, 'brown');   // cable left side
drawLine(ctx1, xC1+r1-2,ym, xC1+r1-2,yp, 4, 'brown');     // cable right side
drawLine(ctx1, xC1-80,ybot, xC1+80,ybot, 8, 'black');     // bottom support
drawLine(ctx1, xC1-80,ytop, xC1+80,ytop, 8, 'black');     // top support
drawMass(ctx1, xC1+r1-15-2,ym , 30,30, 'white',2 );       // mass
drawDot(ctx1, xC1,yp, r1, 'black', r1-2, 'white');        // pulley body
drawSpringDamper(ctx1, xC1,ytop, xC1,yp, 12, 2);
drawDot(ctx1, xC1,yp, 4, 'black', 0, 'black');            // pulley axis
//drawForce(ctx1, xC1+r1-2,ym+30, xC1+r1-2,ym+60, 6,'black');       // weight
drawArrow(ctx1,xC1+r1-2,ym+32, xC1+r1-2,ym+60, 3, "black", 8); // H dimension

drawGravity(ctx1,xC1+150,100);

// element labels --------------------------------------------------------------
ctx1.textAlign = "right";
ctx1.font = "14px Arial";
ctx1.fillStyle = "black";
ctx1.fillText("S1,D1",xC1+55, ytop+50);
ctx1.fillText("M1",xC1+38,ym+20);
ctx1.fillText("W1",xC1+20,ym+64);

drawArrow(ctx1,xC1-85,ytop+4,xC1-115,ytop+4, 1, "black", 0); // hz line top left
drawArrow(ctx1,xC1-85,ybot-4,xC1-115,ybot-4, 1, "black", 0); // hz line bot left
drawArrow(ctx1,xC1-98,ybot-5,xC1-98,ytop+5, 2, "black", -8); // H dimension
ctx1.textAlign = "left";
drawText(ctx1,'H',xC1-104,yp+50,'black','white',15);

// draw canvas 2 with COORDS data ----------------------------------------------
drawArrow(ctx2,xC1-60,yp,xC1-10,yp, 1, "black", 0);  // hz line pulley
drawArrow(ctx2,xC1-45,yp,xC1-45,ytop+4, 2, "black", -8);  // L dimension
drawArrow(ctx2,xC1+47,ym+2,xC1+70,ym+2, 1, "black", 0);   // hz line M1
drawArrow(ctx2,xC1+70,ym+2,xC1+70,ym+35, 1.5, "black", 8);  // v1
drawArrow(ctx2, xC1+2,yp+8, xC1+2,yp+45, 1.5, "black", 8);  // vp

ctx2.textAlign = "left";
ctx2.font = "14px Arial";
ctx2.fillStyle = "black";        
drawText(ctx2,'L1',xC1-53,yp-38,'black','white',15);
ctx2.fillText("v1",xC1+78,ym+25);
ctx2.fillText("vp",xC1-10,yp+60);
ctx2.fillText("Tc",xC1+36,yp+60);

// Model data ==================================================================
const MassEqns = "(1) m1*dv1/dt= W1-Tc";
const SpringEqns = "(2) FS1= k1*(L1-L1f) <br> (3) dL1/dt= vp";
const DamperEqns = "(4) FD1= b1*vp";
const AuxEqns = "(5) Tc= (FS1+FD1)/2 <br> (6) vp= v1/2";

// setup for State Equation and SteadyState checking ---------------------------
const xdim = 2;
const Xlabels = ["v1","L1"];
const pars = ['m1','k1','L1f','b1'];
const Ulabels = ['W1'];
const vars = [...pars, ...Xlabels, ...Ulabels];     // concatenation

// write State once for efficiency ---------------------------------------------
let Xstr = "[ v1, L1 ]";
document.getElementById('msg1State').innerHTML = "<b>State variables: </b>" +Xstr;
let Ustr = "[ W1 ]";
document.getElementById('msg2State').innerHTML = "<b>Input variables: </b>"+Ustr;

const StateEqnsSys = [
            "(1) dv1/dt= W1/m1 -(0.5/m1)*( k1*(L1-L1f)+0.5*b1*v1 )",
            "(2) dL1/dt= 0.5*v1"];

const SteadyStateSys = [ "v1= 0", "L1= 2*W1/k1 +L1f" ];

// myEqns are defined here in state-space form: xdot = f(x) --------------------
// myEqns called in doRun loop, usage: let [xidot] = myEqns(xi);
function myEqns(xi) {
    // xi= [v1,L1]
    let xidot = [];
    xidot[0] = g -(0.5*k1/m1)*(xi[1] -L1f) -0.25*b1*xi[0]/m1;
    xidot[1] = xi[0]/2;
    //console.log('myEqns xidot: '+xidot);
    return [xidot];
}

// Simulation data =============================================================
// Note. Data declared here have global scope
const ICsdefault = "0, 6";
document.querySelector('#textICs').value = ICsdefault;
let xinit = [ 0, 6 ];

const Rundefault = "0, 10"; let TR1 = 0; let TR2= 10;     // TR: run times
document.querySelector('#textRun').value = Rundefault;  // TR1,TR2

const Displaydefault = "v1, L1";    // for text input field
document.querySelector('#textDisplay').value = Displaydefault;
//const Plotdefault = "0, 1";
let TP1 = TR1; let TP2 = TR2;   // TP: plot times

// end of file ----------------------------------------------------------------/
