'use strict';
// model_js_1_5 --- tutor version ---- 09/18/2026 --------------------------- //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
document.title = "Model 1-5";

// Set up page title, header and footer ========================================
const headerlabel = '1-5. Child on a seesaw';
document.querySelector('#pHeader').innerHTML = headerlabel;

const description = 'A child (mass M1) sits at distance d1 from the frictionless pivot. W1 is the weight of the child. A spring-damper unit (S1,D1) is attached at d2. The free length of the spring, L1f, equals h.<br>Note. FP1 is the pressure force generated at point 1 by the net tension force at point 2.';
document.querySelector('#pDescription').innerHTML = description;

const parametersList= '<strong>List of parameters:</strong><br> &ensp;Masses: m1<br>&ensp;Springs: k1, L1f<br>&ensp;Dampers: b1'
document.querySelector('#pParameters').innerHTML = parametersList;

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
const xC1 = cvs1W/2;     // xCenter position
const yss = cvs1H/2;     // seesaw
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

// element labels --------------------------------------------------------------
ctx1.textAlign = "right";           // labels here
ctx1.font = "16px Arial";
ctx1.fillStyle = "black";
ctx1.fillText("M1",xr+40,yss-20);
ctx1.fillText("S1,D1",xs-12,yfl-30);
ctx1.fillText("W1",xr+35,yfl-30);
ctx1.textAlign = "left";  
drawText(ctx1,' d1 ',xr+40,yfl+31,'black','white',16);
drawText(ctx1,' d2 ',xp+65,yfl+31,'black','white',16);
drawText(ctx1,'h',xp+25,yfl-30,'black','white',16);

// Model data ==================================================================
const MassEqns = "(1) m1*dv1/dt= W1-FP1";
const SpringEqns = "(2) FS1= k1*(L1-L1f) <br> (3) dL1/dt= v2";
const DamperEqns = "(4) FD1= b1*v2";
const AuxEqns = "(5) FP1= (d2/d1)*(FS1+FD1) <br> (6) v2= (d2/d1)*v1";

const StateEqnsSys = ["(1) dL1/dt= (d2/d1)*v1",
                     "(2) dv1/dt= (1/m1)*( W1 -(d2/d1)*( k1*(L1-L1f)+(d2/d1)*b1*v1 ) )"];

let Xtext = "[ L1, v1 ]";
document.getElementById("pXvars").innerHTML = Xtext;
let Utext = "[ W1 ]";
document.getElementById("pUvars").innerHTML = Utext;
let Vtext = "[ FP1, v2 ]";
document.getElementById("pVvars").innerHTML = Vtext;

const pars = ['m1','k1','L1f','b1','d1','d2'];
const X = ['L1','v1'];
const U = ['W1'];
const vars = [...pars, ...X, ...U];     // concatenation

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
        drawArrow(ctx2,xr-30,yss,xr-30,yss+40, 1, "black", 8);  // v1
        drawArrow(ctx2,xr-30,yss,xr-20,yss, 1, "black", 0);     // hz line v1
        drawArrow(ctx2,xs+40,yss,xs+40,yss-40, 1, "black", 8);  // v2
        drawArrow(ctx2,xs+24,yss,xs+40,yss, 1, "black", 0);     // hz line v2
        drawArrow(ctx2,xs+30,yfl,xs+30,yss+2, 1, "black", 8);     // L arrow
        ctx2.textAlign = "left";
        ctx2.font =  "16px Arial";
        ctx2.fillStyle = "black";
        ctx2.fillText("v1",xr-50,yss+25);
        ctx2.fillText("v2",xs+20,yss-15);
        ctx2.fillText("L1",xs+33,yss+50);       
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
