'use strict';
// model_data_1_6_dev ---------------------- 12/02/2026 --------------------- //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
const doctitle = "Model 1-6-dev";
const headerlabel = '1-6-dev. Block sliding on inclined platform';

// model description -----------------------------------------------------------
const modeldescription = 'A block weighing W1 slides on an inclined platform. The platform is at angle alpha degrees from the horizontal. A buffer spring S1 arrests the fall of the block. Note. The block does not attach to the buffer when it impacts.<br>  The friction force coefficient for D1 is given by b = f*cos(alpha).';

// model parameters and inputs -------------------------------------------------
const parametersList= '<strong> Parameters (units lbf,ft,s):</strong><br>&emsp;Masses: m1= W1/g<br>&emsp;Springs: k1= 500, L1f= 3<br>&emsp;Damping: f= 0.1<br>&emsp;Other: g= 32.2, alpha= 30 deg, b= W1*f*cos(alpha)';

const g= 32.2; 
const W1 = 130;
const m1= W1/g;
const k1= 500; const L1f= 3;
const f= 0.1; const alpha= 30; const b= W1*f*0.154;

const inputList = "<strong>Inputs:</strong> W1= 130";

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
const yfl = cvs1H -80;  // floor height
const xW =  110;    // weight x
const yW = 185;     // weight y

// set up model canvas ---------------------------------------------------------
drawSpringDamper(ctx1, 340,yfl-30, 280,yfl-70, 20, 2.5);
//drawLine(ctx1, 340,yfl-30, 280,yfl-70, 20, 'green');  // spring
//drawLine(ctx1, 340,yfl-30, 280,yfl-70, 7, 'gray');    // damping
drawLine(ctx1, 270,yfl-60, 286,yfl-83, 5, 'brown'); // bump pad
drawLine(ctx1, xW,yW, xW+30,yW-45, 45, 'black')     // weight
drawLine(ctx1, xW-15,yW-17, xW+22,yW+7, 6, 'gray')     // weight

drawLine(ctx1, 80,yfl-150, 320,yfl, 12, 'brown');   // platform
drawLine(ctx1, 320,yfl, 360,yfl-60, 10, 'brown');   // wall
drawLine(ctx1, 30,yfl, 380,yfl, 10, 'black');       // floor

ctx1.beginPath();                    // pivot dot
ctx1.arc(320,yfl,3,0,2*Math.PI);     // radius 3 px
ctx1.fillStyle = "white";
ctx1.fill();
drawGravity(ctx1,40,200);
drawArc(ctx1, 320,yfl, 140,1.5,"black", Math.PI ,1.17*Math.PI, false, 12);

drawLabel(ctx1,"W1",xW-25,yW-35,"model");
drawLabel(ctx1,"S1",292,yfl-25,"model");
drawLabel(ctx1,"D1",xW-13,yW+25,"model");
drawLabel(ctx1,"alpha",192,yfl-26,"model");

// draw canvas 2 with COORDS data ----------------------------------------------
drawArrow(ctx2,xW+55,yW-80,372,yfl-82, 1, "black", -8);  // "d" dimension
drawArrow(ctx2, 352,yfl-55, 292,yfl-95, 1,"black", -8);  // "L" dimension
drawArrow(ctx2, xW+40,yW-55, xW+70,yW-36, 1,"black", 8);  // v arrow
drawArrow(ctx2,xW+33,yW-48,xW+65,yW-95, 1, "black", 0);  // W guide line
drawArrow(ctx2,362,yfl-68,378,yfl-90, 1, "black", 0);    // wall guide line
drawArrow(ctx2,287,yfl-88,294,yfl-100, 1, "black", 0);   // pad guide line
//drawArc(ctx1, 320,yfl, 140,1.5,"black", Math.PI ,1.17*Math.PI, false, 12);

drawLabel(ctx2,"v",xW+78,yW-37,"coord");
ctx2.textAlign = "left";
ctx2.font =  "14px Arial";
ctx2.fillStyle = "black";
drawText(ctx2, ' d ',250,yW-13,"black","white",16);
drawText(ctx2,' L ',312,yfl-70,"black","white",16);

// Model data ==================================================================
const MassEqns = "(1) m1*dv1/dt= W1 +FS1 -FD1<br>(2) m2*dv2/dt= W2 -FS1 -FD2 -Fc<br>(3) W1= m1*g<br>(4) W2= m2*g";
const SpringEqns = "(5) FS1= k1*(L1-L1f) <br>(6) dh1/dt = v1<br>(7) dh2/dt= v2";
const DamperEqns = "(8) FD1= b1*v1<br>(9) FD2= b2*v2";
const AuxEqns = "(10) If ( h2&gt;L3f ) { Fc= 0 }, else { Fc= -k2*(h2-L3f) +b3*v2}<br>(11) L1= h1 -h2";

// setup for State Equation and SteadyState checking ---------------------------
const xdim = 2;
const Xlabels = ["d","v"];
const pars = ['m1','k1','L1f','b'];
const Ulabels = ['W1'];
const vars = [...pars, ...Xlabels, ...Ulabels];     // concatenation

// write State once for efficiency ---------------------------------------------
let Xstr = "[ d, v ]";
document.getElementById('msg1State').innerHTML = "<b>State variables: </b>" +Xstr;
let Ustr = "[ W1 ]";
document.getElementById('msg2State').innerHTML = "<b>Input variables: </b>"+Ustr;

const StateEqnsSys = [
    "(1) dd/dt= -v",
    "(2) dv/dt= g -C/m -b*v/m",
    "(3) where C= 0 for (d>L1f); C= k1*(L1f-d) otherwise.",
    "(4) b = W1*f*cos(alpha), where alpha = 30 deg." ];

const SteadyStateSys = [
    "(1) d = L1f -0.5*W1/k1",
    "(2) v = 0" ];

// Simulation data =============================================================
// myEqns called in doRun loop, usage: let [xidot] = myEqns(xi);
function myEqns(xi) {
    // xi= [d,v], C is compressive force between block and buffer
    let xidot = [];
    xidot[0] = -xi[1];
    let C = 0;
    if (xi[0] < L1f) { C = k1*(L1f - xi[0]); }
    xidot[1] = g*0.5 -C/m1 - b*xi[1]/m1;
    return [xidot];
}

// Note. Data declared here have global scope
const ICsdefault = "10, 0";
document.querySelector('#textICs').value = ICsdefault;
let xinit = [ 10, 0 ];

let TR1 = 0; let TR2= 5;     // TR: run times
const Rundefault = "0, 5";
document.querySelector('#textRun').value = Rundefault;  // TR1,TR2

const Displaydefault = "d, v";    // for text input field
document.querySelector('#textDisplay').value = Displaydefault;
//const Plotdefault = "0, 1";
let TP1 = TR1; let TP2 = TR2;   // TP: plot times

// end of file ----------------------------------------------------------------/
