'use strict';
// model_data_1_10 --- tutor version ---- 09/22/2026 ------------------------ //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
const doctitle = "Model 1-10";
const headerlabel = '1-10. Bungee jumping';

const modeldescription = 'Mass M1 represents a jumper attached to one end of a bungee cord. The other end is attached to the platform. The bungee is modeled by S1, which has a discontinuous model. See <strong>System Equations: Springs</strong> for details. Air drag is modeled by effect D1.<br>Write the State Equations for the case that the bungee is taut (i.e., in tension).';

const parametersList= '<strong> List of parameters:</strong><br>&emsp;Masses: m1<br>&emsp;Springs: k1, L1f<br>&emsp;Damping: b1';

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
const yp =  30;         // platform support
const ym = cvs1H-180;   // mass location - top edge
const mh = 50;          // mass height
const mw = 30;          // mass width

// draw model on canvas 1 ------------------------------------------------------
drawSpringDamper(ctx1, xC1,yp, xC1,ym, 12,2);
drawMass(ctx1,xC1-mw/2,ym,mw,mh,"lightgray",2);             // x:left,y:top
drawLine(ctx1 ,xC1-150,yp, xC1+20,yp, 12,'brown','butt');   // platform
drawForce(ctx1, xC1,ym+mh+3, xC1,ym+mh+40, 5,"black");      // W1
drawGravity(ctx1,60,160);
drawLine(ctx1 ,xC1-150,cvs1H-40, xC1+150,cvs1H-40, 16,'aqua','round');   // water

ctx1.textAlign = "left";
ctx1.font = "16px Times New Roman";
ctx1.fillStyle = "black";
ctx1.fillText("S1,D1",xC1-50,yp+100);
ctx1.fillText("M1",xC1-10,ym+28);
ctx1.fillText("W1",xC1-30,ym+mh+25);
ctx1.fillText("platform", xC1+50, yp+4);
ctx1.fillText("water", xC1+60,345);

// draw canvas 2 with COORDS data ----------------------------------------------
drawLine(ctx2, xC1+25,yp+8, xC1+45,yp+8, 1,"black","butt"); // top guide
drawLine(ctx2, xC1+22,ym+2, xC1+45,ym+2, 1,"black","butt"); // bot guide 
drawArrow(ctx2,xC1+35,yp+9, xC1+35,ym+1, 1,"black", 10);    // L1
drawArrow(ctx2,xC1+45,ym+2, xC1+45,ym+40, 1,"black", 10);   // v1
ctx2.textAlign = "left";
ctx2.font = "14px Arial";
drawText(ctx2, 'L1',xC1+28,yp+100, 'black','white',16);
ctx2.fillStyle = "black";
ctx2.fillText("v1",xC1+50,ym+30);

// Model buttons ===============================================================
const colorOn = "lightgreen";   // shows mode button active
//const colorOff = "lightblue";   // shows mode button inactive
const colorOff = "powderblue";   // shows mode button inactive
const colorNone = "ivory";

// Model data ==================================================================
const Xtext = "[ L1, v1 ]";     // COORDS display
const Utext = "[ W1 ]";
const Vtext = "[ none ]";

const MassEqns = "(1) m1*dv1/dt= W1 -FS1 -FD1";
const SpringEqns = "(2) If ( L1&lt;L1f ) { FS1= 0 }, else { FS1= k1*(L1-L1f) } <br> (3) dL1/dt = v1";
const DamperEqns = "(4) FD1= b1*v1";
const AuxEqns = "(-) none";

const StateEqnsSys = ["(1) dL1/dt= v1",
                     "(2) dv1/dt= W1/m1 -k1*(L1-L1f)/m1 -b1*v1/m1"];

// setup for State Equation checking
const pars = ['m1','k1','L1f','b1'];
const X = ['L1','v1'];
const U = ['W1'];
const vars = [...pars, ...X, ...U];     // concatenation

// end of file ----------------------------------------------------------------/
