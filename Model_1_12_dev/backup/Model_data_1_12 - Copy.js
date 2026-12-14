'use strict';
// model_data_1_12 --- tutor version ---- 10/02/2026 ------------------------ //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
const doctitle = "Model 1-12";
const headerlabel = '1-12. Hanging weight with two springs';

const modeldescription = 'Mass M1 hangs from two identical springs S1 and S2. The free length is zero. The mass moves vertically along the center line through point O.<br>Note. <strong>Theta</strong> is the angle between each spring and the vertical.';

const parametersList= '<strong> List of parameters:</strong><br>&emsp;Masses: m1<br>&emsp;Springs: k<br>&emsp;Damping: none';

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
const H = 120;
const xa = xC1 -H;
const xb = xC1 +H; 

// draw model on canvas 1 ------------------------------------------------------
drawArrow(ctx1,xa,yab,xC1-3,yab,1,"black",-9);     // horiz guideline a
drawArrow(ctx1,xb,yab,xC1+3,yab,1,"black",-9);     // horiz guideline b
drawLine(ctx1,xC1,yab-10,xC1,yM+100,1,"gray");     // vertical line
drawLine(ctx1,xa,yab-30,xa,yab+30,30,"brown");  // point a anchor
drawSpring(ctx1,xa,yab,xC1,yM,12,2);
drawLine(ctx1,xb,yab-30,xb,yab+30,30,"brown");  // point b anchor
drawSpring(ctx1,xb,yab,xC1,yM,12,2);
drawGravity(ctx1,30,220);
drawDot(ctx1,xa,yab,6,"black",4,"white");
drawDot(ctx1,xb,yab,6,"black",4,"white");
drawDot(ctx1,xC1,yM,16,"black",13,"white");    // mass
drawDot(ctx1,xC1,yab,3,"black",2,"black");

drawLabel(ctx1,"M1",xC1-40,yM+10,"model");
drawLabel(ctx1,"S1",xC1-85,yab+80,"model");
drawLabel(ctx1,"S2",xC1+65,yab+80,"model");
drawText(ctx1," H ",xa+50,yab+5,"black","white",20);
drawText(ctx1," H ",xb-70,yab+5,"black","white",20);
drawLabel(ctx1,"O",xC1+5,yab-10,"model");

// draw canvas 2 with COORDS data ----------------------------------------------
drawArrow(ctx2,xC1,yM,xC1+40,yM, 1,"black",0);            // guide 
drawArrow(ctx2,xC1+2,yab+3,xC1+2,yM-2, 1.5,"black",8);    // y
drawArrow(ctx2,xC1+40,yM,xC1+40,yM+35, 1.5,"black",8);    // v
drawLabel(ctx2,"v1",xC1+45,yM+15,"coord");
drawText(ctx2,"y1",xC1-1,yab+60,"black","white",18);

// Model buttons ===============================================================
const colorOn = "lightgreen";   // shows mode button active
//const colorOff = "lightblue";   // shows mode button inactive
const colorOff = "powderblue";   // shows mode button inactive
const colorNone = "ivory";

// Model data ==================================================================
const Xtext = "[ y1, v1 ]";     // COORDS display
const Utext = "[ W1 ]";

const MassEqns = "(1) m1*dv1/dt= W1 -FS1*costheta -FS2*costheta";
const SpringEqns = "(2) FS1= k*L1 <br> (3) FS2 = k*L2";
const DamperEqns = "(-) none";
const AuxEqns = "(4) L1= sqrt( y1<sup>2</sup> +H<sup>2</sup> )<br>(5) L2= L1,<br>&emsp; where L1 and L2 are lengths of springs S1 and S2.<br>(6) costheta= y1/L1";

const StateEqnsSys = ["(1) dy1/dt= v1",
                     "(2) dv1/dt= W1/m1 -2*k*y1/m1"];

const SteadyStateSys = ["y1= 0.5*W1/k","v1= 0"];

// setup for State Equation checking
const pars = ['m1','k1','L1f'];
const X = ['L1','v1'];
const U = ['W1'];
const vars = [...pars, ...X, ...U];     // concatenation

// end of file ----------------------------------------------------------------/
