'use strict';
// model_js_1_7 --- tutor version ---- 09/20/2026 --------------------------- //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
document.title = "Model 1-7";

// Set up page title, header and footer ========================================
const headerlabel = '1-7. Mass suspended from a pulley';
document.querySelector('#pHeader').innerHTML = headerlabel;

const description = 'A massless pulley hangs from a spring-damper (S1, D1) support. Mass M1 hangs from a cord of fixed length wrapped around the pulley.';
document.querySelector('#pDescription').innerHTML = description;

const ParametersList = '<strong> List of parameters:</strong><br>&emsp;Masses: m1<br>&emsp;Springs: k1, L1f<br>&emsp;Dampers: b1';
document.querySelector('#pParameters').innerHTML = ParametersList;

const date = new Date();   // has complete detailed info
let sessionId = getSessionId(date);
let textId = "Session Id: " + sessionId + " - ver.1";
document.querySelector('#pFooter').innerHTML = textId;
console.log('Session Id: ' + textId);

// Model buttons ===============================================================
const colorOn = "lightgreen";   // shows mode button active
//const colorOff = "lightblue";   // shows mode button inactive
const colorOff = "powderblue";   // shows mode button inactive
const colorNone = "ivory";

// COORDS panel (no buttons on panel) ------------------------------------------
const btnCOORDS = document.querySelector('#buttonCOORDS');
btnCOORDS.style.backgroundColor = colorOff;
let CoordsOn = false;
const CoordsId = document.querySelector('#divCoords');
CoordsId.style.display = "none";
const btnCheckFilist = document.querySelector('#buttonCheckFilist');

// SYS EQNS (set of buttons on panel) ------------------------------------------
const btnSYSEQNS = document.querySelector('#buttonSYSEQNS');
btnSYSEQNS.style.backgroundColor = colorOff;
let SysEqnsOn = false;
const SysEqnsId = document.querySelector('#divSysEqns');
SysEqnsId.style.display = "none";

const btnMass = document.querySelector('#buttonMass');
btnMass.style.backgroundColor = colorOff;
let MassOn = false;
const MassId = document.querySelector('#divMass');
MassId.style.display = "none";
const eqnsMass = document.querySelector('#eqnsMass');

const btnSpring = document.querySelector('#buttonSpring');
btnSpring.style.backgroundColor = colorOff;
let SpringOn = false;
const SpringId = document.querySelector('#divSpring');
SpringId.style.display = "none";
const btnCheckSpring = document.querySelector('#buttonCheckSpring');
const btnHelpSpring = document.querySelector('#buttonHelpSpring');
const btnResetSpring = document.querySelector('#buttonResetSpring');

const btnDamper = document.querySelector('#buttonDamper');
btnDamper.style.backgroundColor = colorOff;
let DamperOn = false;
const DamperId = document.querySelector('#divDamper');
DamperId.style.display = "none";
const btnCheckDamper = document.querySelector('#buttonCheckDamper');
const btnHelpDamper = document.querySelector('#buttonHelpDamper');
const btnResetDamper = document.querySelector('#buttonResetDamper');

const btnAux = document.querySelector('#buttonAux');
btnAux.style.backgroundColor = colorOff;
let AuxOn = false;
const AuxId = document.querySelector('#divAux');
AuxId.style.display = "none";
const btnCheckAux = document.querySelector('#buttonCheckAux');
const btnHelpAux = document.querySelector('#buttonHelpAux');
const btnResetAux = document.querySelector('#buttonResetAux');

// STATE EQNS panel (3 buttons: Check/Help/Reset) ------------------------------
const btnSTATEEQNS = document.querySelector('#buttonSTATEEQNS');
btnSTATEEQNS.style.backgroundColor = colorOff;
let StateEqnsOn = false;
const StateEqnsId = document.querySelector('#divStateEqns');
StateEqnsId.style.display = "none";
const btnCheckStateEqns = document.querySelector('#buttonCheckStateEqns');
btnCheckStateEqns.style.backgroundColor = colorOff;
const btnHelpStateEqns = document.querySelector('#buttonHelpStateEqns');
btnHelpStateEqns.style.backgroundColor = colorOff; 
const btnShowStateEqns = document.querySelector('#buttonShowStateEqns');
btnShowStateEqns.style.backgroundColor = colorOff; 
const btnResetStateEqns = document.querySelector('#buttonResetStateEqns');
btnResetStateEqns.style.backgroundColor = colorOff;

// TUTOR panel (not developed yet) ---------------------------------------------
const btnTUTOR = document.querySelector('#buttonTUTOR');
btnTUTOR.style.backgroundColor = colorOff;
let TutorOn = false;
const TutorId = document.querySelector('#divTutor');
TutorId.style.display = "none";
const tutormsg = document.getElementById('tutormsgline');

// Set up model canvases =======================================================
const cvs1 = document.querySelector('#canvasm1');
const cvs1W = cvs1.width;
const cvs1H = cvs1.height;
const ctx1 = cvs1.getContext("2d");
const cvs2 = document.querySelector('#canvasm2');
const ctx2 = cvs2.getContext("2d");

// values to aid drawing
const xC1 = cvs1W/2; // xCenter position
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

// Model data ==================================================================
const MassEqns = "(1) m1*dv1/dt= W1-Tc";
const SpringEqns = "(2) FS1= k1*(L1-L1f) <br> (3) dL1/dt= vp";
const DamperEqns = "(4) FD1= b1*vp";
const AuxEqns = "(5) Tc= (FS1+FD1)/2 <br> (6) vp= v1/2";

const StateEqnsSys = ["(1) dL1/dt= 0.5*v1",
                     "(2) dv1/dt= W1/m1 -(0.5/m1)*( k1*(L1-L1f)+0.5*b1*v1 )"];

let Xtext = "[ L1, v1 ]";
document.getElementById("pXvars").innerHTML = Xtext;
let Utext = "[ W1 ]";
document.getElementById("pUvars").innerHTML = Utext;
let Vtext = "[ Tc, vp ]";
document.getElementById("pVvars").innerHTML = Vtext;

const pars = ['m1','k1','L1f','b1'];
const X = ['L1','v1'];
const U = ['W1'];
const Aux = ['Tc','vp'];
const vars = [...pars, ...X, ...U, ...Aux];     // concatenation
    console.log('vars: '+vars);

// COORDS display ==============================================================
btnCOORDS.addEventListener('click', function () {
    if (!CoordsOn) {
        CoordsOn = true;
        btnCOORDS.style.backgroundColor = colorOn;
        divCoords.style.display = "block";    // show COORDS panel
    } else {
        CoordsOn = false;
        btnCOORDS.style.backgroundColor = colorOff;
        divCoords.style.display = "none";    // hide COORDS panel
    }
    showctx2(CoordsOn);
    return;
});
showctx2(false);       // initially no display
function showctx2(show) {
    if (show) {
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
    } else {
        ctx2.clearRect(0, 0, cvs1W, cvs1H)
    }
    return;
}

// SYS EQNS buttons ============================================================
btnSYSEQNS.addEventListener('click', function () {
    if (!SysEqnsOn) {
        divSysEqns.style.display = "block";
        SysEqnsOn = true;
        btnSYSEQNS.style.backgroundColor = colorOn;
    } else {
        divSysEqns.style.display = "none";
        SysEqnsOn = false;
        btnSYSEQNS.style.backgroundColor = colorOff;
    }
});
btnMass.addEventListener('click', function () {
    if (!MassOn) {
        divMass.style.display = "block";
        MassOn = true;
        btnMass.style.backgroundColor = colorOn;
        eqnsMass.innerHTML = MassEqns;
    } else {
        divMass.style.display = "none";
        MassOn = false;
        btnMass.style.backgroundColor = colorOff;
    }
});
btnSpring.addEventListener('click', function () {
    if (!SpringOn) {
        divSpring.style.display = "block";
        SpringOn = true;
        btnSpring.style.backgroundColor = colorOn;
        eqnsSpring.innerHTML = SpringEqns;
    } else {
        divSpring.style.display = "none";
        SpringOn = false;
        btnSpring.style.backgroundColor = colorOff;
    }
});
btnDamper.addEventListener('click', function () {
    if (!DamperOn) {
        divDamper.style.display = "block";
        DamperOn = true;
        btnDamper.style.backgroundColor = colorOn;
        eqnsDamper.innerHTML = DamperEqns;
    } else {
        divDamper.style.display = "none";
        DamperOn = false;
        btnDamper.style.backgroundColor = colorOff;
    }
});
btnAux.addEventListener('click', function () {
    if (!AuxOn) {
        divAux.style.display = "block";
        AuxOn = true;
        btnAux.style.backgroundColor = colorOn;
        eqnsAux.innerHTML = AuxEqns;
    } else {
        divAux.style.display = "none";
        AuxOn = false;
        btnAux.style.backgroundColor = colorOff;
    }
});

// STATE EQNS buttons ==========================================================
btnSTATEEQNS.addEventListener('click', function () {
    if (!StateEqnsOn) {
        divStateEqns.style.display = "block";
        StateEqnsOn = true;
        btnSTATEEQNS.style.backgroundColor = colorOn;
    } else {
        divStateEqns.style.display = "none";
        StateEqnsOn = false;
        btnSTATEEQNS.style.backgroundColor = colorOff;
    }
});

// doCheck, doHelp, doShow, doReset functions here -----------------------------
let errorState = false;     // error state must be passed from Check to Help
let errorDetails = '';      // details must be passed from Check to Help

function doCheck(UserType,msg1Type,msg2Type,SysType) {
        console.log('doCheck called.');
        console.log('SysType: '+SysType);
    let SysList = [];   
    if (SysType === 'StateEqnsSys') {
        SysList = StateEqnsSys;   
    } 
    // initialize for check
    errorState = false;
    errorDetails = '';
    document.getElementById(msg1Type).innerHTML = '';
    document.getElementById(msg2Type).innerHTML = '';
    // get user input, check for blank input and compare list lengths ----------
    let UserOrig = document.getElementById(UserType).value;  // get User input
        console.log('UserOrig: '+UserOrig);
    if (UserOrig === '') {
        errorState = true;
        document.getElementById(msg1Type).innerHTML = "Please enter some data.";
        errorDetails = "Input is blank.";       // save here for later use
        return
    }
    // compare list lengths ----------------------------------------------------
    let User1 = UserOrig.replaceAll('\n',',');
    User1 = User1.replaceAll('\r',',');
    let UserList = User1.split(',');        // array of eqns, no white space
    let LCerror = false;
    let LCmsg1 = '';
    let LCmsg2 = '';
    let Len = SysList.length;
    if (UserList.length !== Len) {
        errorState = true;
        document.getElementById(msg1Type).innerHTML = "Wrong number of entries.";
        errorDetails = "You have entered "+UserList.length;
        return
    }
    // compare User to Sys here ------------------------------------------------
    for (let i=0; i<Len; i++) {
        SysList[i] = SysList[i].replaceAll(' ', '');   // remove white space
        UserList[i] = UserList[i].replaceAll(' ', ''); 
    }
        console.log('SysList: '+ SysList);
        console.log('UserList: '+UserList);
    [LCerror,LCmsg1,LCmsg2] = checkEQNS2(UserList,SysList,vars);
    
    // finish up here: save errorState and errorDetails for Tutor use ----------
    errorState = LCerror;
        console.log('errorState: '+errorState);
        console.log('LCmsg1: '+LCmsg1);
        console.log('LCmsg2: '+LCmsg2);
    document.getElementById(msg1Type).innerHTML = LCmsg1;
    if (errorState) {
        errorDetails = LCmsg2;
    }
}    
function doHelp(msg2Type) {
    if (errorState) {
        document.getElementById(msg2Type).innerHTML = errorDetails;
    }
}
function doShow(msg3Type) {
    let msg3 = '';
    if (msg3Type === 'msg3StateEqns') {
        for (let i=0; i<StateEqnsSys.length; i++) {
            msg3 = msg3 +'<br>' +StateEqnsSys[i]; 
        }
    }
    let msg3id = document.getElementById(msg3Type);
    msg3id.innerHTML = msg3;
}
function doReset(UserType,msg1Type,msg2Type,msg3Type) {
    document.getElementById(UserType).value = '';
    document.getElementById(msg1Type).innerHTML = '';
    document.getElementById(msg2Type).innerHTML = '';
    document.getElementById(msg3Type).innerHTML = '';
}

// TUTOR buttons ===============================================================
btnTUTOR.addEventListener('click', function () {
    if (!TutorOn) {
        divTutor.style.display = "block";    // show TUTOR panel
        TutorOn = true;
        btnTUTOR.style.backgroundColor = colorOn;
    } else {
        divTutor.style.display = "none";     // hide TUTOR panel
        TutorOn = false;
        btnTUTOR.style.backgroundColor = colorOff;
    }
});

// end of file ----------------------------------------------------------------/
