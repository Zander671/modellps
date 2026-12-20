'use strict';
// model_data_1_12 ---------------------- 12/18/2026 ------------------------ //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
const doctitle = "Model 1-12";
const headerlabel = '1-12. Hanging weight with two springs';

const modeldescription = 'Mass M1 hangs from two identical spring-damper units SD1 and SD2. The free length of the springs is zero. The mass moves vertically along the center line through point O.';
//<br>Note. <strong>Theta</strong> is the angle between each spring and the vertical.';

// model parameters and inputs -------------------------------------------------
const parametersList= '<strong> Parameters (units lbf,ft,s):</strong><br>&emsp;Masses: m1= W1/g<br>&emsp;Springs: k= 200, Lf= 0<br>&emsp;Damping: b= 100<br>&emsp;Other: D= 4; g= 32.2</sup>';

const g= 32.2; 
const W1 = 100;
const m1= W1/g;
const k= 200; // const Lf= 0;
const b= 100;
const D = 4;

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
const yab=  100;        // ab reference
const yM = yab +120;    // mass - center
const Dpx = 120;
const xa = xC1 -Dpx;
const xb = xC1 +Dpx; 

// draw model on canvas 1 ------------------------------------------------------
drawArrow(ctx1,xa,yab,xC1-3,yab,1,"black",-9);     // horiz guideline a
drawArrow(ctx1,xb,yab,xC1+3,yab,1,"black",-9);     // horiz guideline b
drawLine(ctx1,xC1,yab-10,xC1,yM+100,1,"gray");     // vertical line
drawLine(ctx1,xa,yab-30,xa,yab+30,30,"brown");  // point a anchor
drawSpringDamper(ctx1,xa,yab,xC1,yM,12,2);
drawLine(ctx1,xb,yab-30,xb,yab+30,30,"brown");  // point b anchor
drawSpringDamper(ctx1,xb,yab,xC1,yM,12,2);
drawGravity(ctx1,30,220);
drawDot(ctx1,xa,yab,6,"black",4,"white");
drawDot(ctx1,xb,yab,6,"black",4,"white");
drawDot(ctx1,xC1,yM,16,"black",13,"white");    // mass
drawDot(ctx1,xC1,yab,3,"black",2,"black");

drawLabel(ctx1,"M1",xC1-40,yM+10,"model");
drawLabel(ctx1,"SD1",xC1-88,yab+80,"model");
drawLabel(ctx1,"SD2",xC1+65,yab+80,"model");
drawText(ctx1," D ",xa+50,yab+5,"black","white",20);
drawText(ctx1," D ",xb-70,yab+5,"black","white",20);
drawLabel(ctx1,"O",xC1+5,yab-10,"model");

// draw canvas 2 with COORDS data ----------------------------------------------
drawArrow(ctx2,xC1,yM,xC1+40,yM, 1,"black",0);            // guide 
drawArrow(ctx2,xC1+2,yab+3,xC1+2,yM-2, 1.5,"black",8);    // y
drawArrow(ctx2,xC1+40,yM,xC1+40,yM+35, 1.5,"black",8);    // v
drawLabel(ctx2,"v1",xC1+45,yM+15,"coord");
drawText(ctx2,"y1",xC1-1,yab+60,"black","white",18);

// Model data ==================================================================
const MassEqns = "(1) m1*dv1/dt= W1 -2*FS1*y1/L -2*FD1*y1/L&emsp;";
const SpringEqns = "(2a) FS1= k*L; (2b) FS2 = FS1&emsp;";
const DamperEqns = "(3a) FD1 = (b/m1)*y1*v1/L; (3b) FD2 = FD1&emsp;"; 
const AuxEqns = "(4) L= sqrt( y1<sup>2</sup> +D<sup>2</sup> ),&emsp; where L is length of springs S1 and S2.";

// setup for State Equation and SteadyState checking ---------------------------
const xdim = 2;
const Xlabels = ["y1","v1"];
const pars = ['m1','k','b'];
const Ulabels = ['W1'];
const vars = [...pars, ...Xlabels, ...Ulabels];     // concatenation

// write State once for efficiency ---------------------------------------------
let Xstr = "[ y1, v1 ]";
document.getElementById('msg1State').innerHTML = "<b>State variables: </b>" +Xstr;
let Ustr = "[ W1 ]";
document.getElementById('msg2State').innerHTML = "<b>Input variables: </b>"+Ustr;

const StateEqnsSys = ["(1) dy1/dt= v1",
                          "L = sqrt(D*D+y1*y1)",
                      "(2) dv1/dt= g -2*k*y1/m1 -(2*b/m1)*(y1*v1/L)"];

const SteadyStateSys = ["y1= 0.5*W1/k","v1= 0"];

// Simulation data =============================================================
// myEqns called in doRun loop, usage: let [xidot] = myEqns(xi);
function myEqns(xi) {
    // xi= [y1,v1]
    let xidot = [];
    xidot[0] = xi[1];
    let L = Math.sqrt(D*D + xi[0]*xi[0]);
    xidot[1] = g -2*k*xi[0]/m1 -(2*b/m1)*(xi[0]*xi[1]/L);
    return [xidot];
}

// Note. Data declared here have global scope
let xinit = [ 1, 0 ];
const ICsdefault = "1, 0";
document.querySelector('#textICs').value = ICsdefault;

let TR1 = 0; let TR2= 4;     // TR: run times
const Rundefault = "0, 4";
document.querySelector('#textRun').value = Rundefault;  // TR1,TR2

const Displaydefault = "y1, v1";    // for text input field
document.querySelector('#textDisplay').value = Displaydefault;

let TP1 = TR1; let TP2 = TR2;   // TP: plot times
const Plotdefault = Rundefault;

// end of file ----------------------------------------------------------------/