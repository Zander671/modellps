'use strict';
// model_process_sim_v12 ---- 10/07/2026 ------------------------------------ //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
document.title = doctitle;      // browser tab label

// display model title, description, parameter list, and footer ================
document.querySelector('#pHeader').innerHTML = headerlabel;
document.querySelector('#pDescription').innerHTML = modeldescription;
document.querySelector('#pParameters').innerHTML = parametersList;
document.querySelector('#pInputs').innerHTML = inputList;
document.querySelector('#pInitConds').innerHTML = initcondList;

const date = new Date();   // has complete detailed info
let sessionId = getSessionId(date);
let textId = "Session Id: " + sessionId + ' -'+version;
document.querySelector('#pFooter').innerHTML = textId;
console.log('Session Id: ' + textId);

// ABOUT panel (no buttons on panel) -------------------------------------------
const btnABOUT = document.querySelector('#buttonABOUT');
btnABOUT.style.backgroundColor = colorOff;
let AboutOn = false;
const AboutId = document.querySelector('#divAbout');
AboutId.style.display = "none";

// ABOUT display ===============================================================
btnABOUT.addEventListener('click', function () {
    if (!AboutOn) {
        AboutOn = true;
        btnABOUT.style.backgroundColor = colorOn;
        divAbout.style.display = "block";    // show
    } else {
        AboutOn = false;
        btnABOUT.style.backgroundColor = colorOff;
        divAbout.style.display = "none";    // hide
    }
    return;
});

// PARAMS panel (no buttons on panel) -------------------------------------------
const btnPARAMS = document.querySelector('#buttonPARAMS');
btnPARAMS.style.backgroundColor = colorOff;
let ParamsOn = false;
const ParamsId = document.querySelector('#divParams');
ParamsId.style.display = "none";

// PARAMS display ==============================================================
btnPARAMS.addEventListener('click', function () {
    if (!ParamsOn) {
        ParamsOn = true;
        btnPARAMS.style.backgroundColor = colorOn;
        divParams.style.display = "block";    // show
    } else {
        ParamsOn = false;
        btnPARAMS.style.backgroundColor = colorOff;
        divParams.style.display = "none";    // hide
    }
    return;
});

// INPUTS panel (no buttons on panel) ------------------------------------------
const btnINPUTS = document.querySelector('#buttonINPUTS');
btnINPUTS.style.backgroundColor = colorOff;
let InputsOn = false;
const InputsId = document.querySelector('#divInputs');
InputsId.style.display = "none";

// INPUTS display ==============================================================
btnINPUTS.addEventListener('click', function () {
    if (!InputsOn) {
        InputsOn = true;
        btnINPUTS.style.backgroundColor = colorOn;
        divInputs.style.display = "block";    // show
    } else {
        InputsOn = false;
        btnINPUTS.style.backgroundColor = colorOff;
        divInputs.style.display = "none";    // hide
    }
    return;
});

// INITCONDS panel (no buttons on panel) ---------------------------------------
const btnINITCONDS = document.querySelector('#buttonINITCONDS');
btnINITCONDS.style.backgroundColor = colorOff;
let InitCondsOn = false;
const InitCondsId = document.querySelector('#divInitConds');
InitCondsId.style.display = "none";

// INITCONDS display ===========================================================
btnINITCONDS.addEventListener('click', function () {
    if (!InitCondsOn) {
        InitCondsOn = true;
        btnINITCONDS.style.backgroundColor = colorOn;
        divInitConds.style.display = "block";    // show
    } else {
        InitCondsOn = false;
        btnINITCONDS.style.backgroundColor = colorOff;
        divInitConds.style.display = "none";    // hide
    }
    return;
});

// COORDS panel (no buttons on panel) ------------------------------------------
const btnCOORDS = document.querySelector('#buttonCOORDS');
btnCOORDS.style.backgroundColor = colorOff;
let CoordsOn = false;
canvasm2.style.display = 'none';
// COORDS display ==============================================================
btnCOORDS.addEventListener('click', function () {
    if (!CoordsOn) {
        CoordsOn = true;
        btnCOORDS.style.backgroundColor = colorOn;
        canvasm2.style.display = 'block';
        divCoords.style.display = "block";    // show COORDS panel
    } else {
        CoordsOn = false;
        btnCOORDS.style.backgroundColor = colorOff;
        canvasm2.style.display = 'none';
        divCoords.style.display = "none";    // hide COORDS panel
    }
    return;
});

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

// STATE EQNS panel (4 buttons: Check/Help/Show/Reset) -------------------------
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

// STEADY-STATE panel ----------------------------------------------------------
const btnSTSTATE = document.querySelector('#buttonSTSTATE');
btnSTSTATE.style.backgroundColor = colorOff;
let SteadyStateOn = false;
const SteadyStateId = document.querySelector('#divSteadyState');
SteadyStateId.style.display = "none";
const btnCheckSteadyState = document.querySelector('#buttonCheckSteadyState');
btnCheckSteadyState.style.backgroundColor = colorOff;
const btnHelpSteadyState = document.querySelector('#buttonHelpSteadyState');
btnHelpSteadyState.style.backgroundColor = colorOff; 
const btnShowSteadyState = document.querySelector('#buttonShowSteadyState');
btnShowSteadyState.style.backgroundColor = colorOff; 
const btnResetSteadyState = document.querySelector('#buttonResetSteadyState');
btnResetSteadyState.style.backgroundColor = colorOff;

// SIM panel -------------------------------------------------------------------
const btnSIM = document.querySelector('#buttonSIM');
btnSIM.style.backgroundColor = colorOff;
let SimOn = false;
const SimId = document.querySelector('#divSim');
SimId.style.display = "none";
//
btnSIM.addEventListener('click', function () {
    if (!SimOn) {
        SimOn = true;
        btnSIM.style.backgroundColor = colorOn;
        divSim.style.display = "block";    // show
    } else {
        SimOn = false;
        btnSIM.style.backgroundColor = colorOff;
        divSim.style.display = "none";    // hide
    }
    return;
});
/*
const btnCheckSteadyState = document.querySelector('#buttonCheckSteadyState');
btnCheckSteadyState.style.backgroundColor = colorOff;
const btnHelpSteadyState = document.querySelector('#buttonHelpSteadyState');
btnHelpSteadyState.style.backgroundColor = colorOff; 
const btnShowSteadyState = document.querySelector('#buttonShowSteadyState');
btnShowSteadyState.style.backgroundColor = colorOff; 
const btnResetSteadyState = document.querySelector('#buttonResetSteadyState');
btnResetSteadyState.style.backgroundColor = colorOff;
*/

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
    } else if (SysType === 'SteadyStateSys') {
        SysList = SteadyStateSys;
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
    } else if (msg3Type === 'msg3SteadyState') {
        for (let i=0; i<StateEqnsSys.length; i++) {
            msg3 = msg3 +'<br>' +SteadyStateSys[i]; 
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

// STEADY-STATE button =========================================================
btnSTSTATE.addEventListener('click', function () {
    if (!SteadyStateOn) {
        divSteadyState.style.display = "block";    // show panel
        SteadyStateOn = true;
        btnSTSTATE.style.backgroundColor = colorOn;
    } else {
        divSteadyState.style.display = "none";     // hide panel
        SteadyStateOn = false;
        btnSTSTATE.style.backgroundColor = colorOff;
    }
});

// end of file ----------------------------------------------------------------/
