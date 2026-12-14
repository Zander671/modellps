'use strict';
// model_data_1_7 --- tutor version ---- 09/21/2026 ------------------------- //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
const doctitle = "Model 1-7";
const headerlabel = '1-7. Mass suspended from a pulley';

const modeldescription = 'A massless pulley hangs from a spring-damper (S1, D1) support. Mass M1 hangs from a cord of fixed length wrapped around the pulley.';

const parametersList= '<strong> List of parameters:</strong><br>&emsp;Masses: m1<br>&emsp;Springs: k1, L1f<br>&emsp;Dampers: b1';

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

// Model buttons ===============================================================
const colorOn = "lightgreen";   // shows mode button active
//const colorOff = "lightblue";   // shows mode button inactive
const colorOff = "powderblue";   // shows mode button inactive
const colorNone = "ivory";

// Model data ==================================================================
const Xtext = "[ L1, v1 ]";
const Utext = "[ W1 ]";
const Vtext = "[ Tc, vp ]";

const MassEqns = "(1) m1*dv1/dt= W1-Tc";
const SpringEqns = "(2) FS1= k1*(L1-L1f) <br> (3) dL1/dt= vp";
const DamperEqns = "(4) FD1= b1*vp";
const AuxEqns = "(5) Tc= (FS1+FD1)/2 <br> (6) vp= v1/2";

const StateEqnsSys = ["(1) dL1/dt= 0.5*v1",
                     "(2) dv1/dt= W1/m1 -(0.5/m1)*( k1*(L1-L1f)+0.5*b1*v1 )"];

// setup for State Equation checking
const pars = ['m1','k1','L1f','b1'];
const X = ['L1','v1'];
const U = ['W1'];
const vars = [...pars, ...X, ...U];     // concatenation

// end of file ----------------------------------------------------------------/
