'use strict';
// Utilities_EQNS_2 --- 09/25/26 -----------------------------------------------
// Utilities for system equations
/* Contents
  1.  getSessionId(date)
  2.  checkEQNS2                (UserList, SysList, vars)
  2.1    doExprCheck            (rhsS,rhsU,xvars,uvars,pvars)
  2.1.1     getexprValue        (exprInput)
  2.1.1.1      doNUM            (exprWork,strix,chari,Numvals)
  2.1.1.2      getCoreCodeVal   (getCoreCodeVal(Oplist,Numvals)
  2.1.1.2.1       doReplace     (type1,type2,Oplist,Numvals)
*/

// Session id ==================================================================
// Usage: let sessionId = getSessionId(date)
function getSessionId(date) {
    let yyyy = date.getFullYear();
    let mm = date.getMonth() + 1;   // seems to return month minus 1
    if (mm < 10) { mm = '0' + mm; }
    let dd = date.getDate();
    if (dd < 10) { dd = '0' + dd; }
    let sessionId = mm + '/' + dd + '/' + yyyy;
    //
    let hh = date.getHours();
    if (hh < 10) { hh = '0' + hh; }
    let nn = date.getMinutes();
    if (nn < 10) { nn = '0' + nn; }
    let ss = date.getSeconds();
    if (ss < 10) { ss = '0' + ss; };
    sessionId = sessionId + ' at ' + hh + ':' + nn + ':' + ss;
    return sessionId;
}

// checkEQNS2 === 08/31/26 =====================================================
function checkEQNS2(UserList, SysList, vars) {
//function checkEQNS2(eqnsU, eqnsS, vars) {    
    // UserList: array w/no white space
    // SysList:  array w/no white space
    // vars: list of vars used in eqns
        console.log('Now in checkEQNS2');
    let error = false;
    let msg1 = '';
    let msg2 = '';

    // Stage 0: preprocessing input to get lhsS,rhsS,lhsU,rhsU in std format ---
        console.log('UserList: '+UserList);
        console.log('SysList: '+SysList);
    // split to get lhs,rhs
    let lhsi = '';
    let rhsi = '';
    let lhsU = [];
    let rhsU = [];    
    let lhsS = [];
    let rhsS = [];    
    let Len = SysList.length;
    for (let i = 0; i < Len; i++) {
        [lhsi, rhsi] = UserList[i].split('=');
        lhsU[i] = lhsi;
        rhsU[i] = rhsi;
        [lhsi, rhsi] = SysList[i].split('=');
        lhsS[i] = lhsi;
        rhsS[i] = rhsi;
    }
    
    // Stage 1: check that all lhsU are correct (order-independent) ------------
    msg2 = "Incorrect lhs variables: ";
    let lhsUi = '';
    let UitoSj = [];    // U[i] --> S[j]
    let found = false;
    for (let i = 0; i < Len; i++) {
        lhsUi = lhsU[i];
        UitoSj[i] = Len;    // not possible
        found = false;
        let j = 0;
        do {
            if (lhsUi === lhsS[j]) {
                found = true;
                UitoSj[i] = j;
            } 
            j++;
        } while (j<Len);
    }
    error = false;
    for (let i=0; i<Len; i++) {
        if (UitoSj[i] === Len) {
            msg2 = msg2 + lhsU[i]+', ';          
            error = true;
        } 
    }
    if (error) { 
        msg1 = 'Oops. Error(s) in lhs of equations.';
        msg2 = msg2.slice(0,-2);
        return[error,msg1,msg2];   
    }

    // Stage 2: check rhs expr of each entry -----------------------------------
    let [errorEC,msgEC] = doExprCheck(rhsS,rhsU,vars,UitoSj);
    if (errorEC) {
        error = true;
        msg1 = "Uh-oh. Error(s) in rhs expression(s)."
        msg2 = msgEC;
        return [error,msg1,msg2];
    }
    msg1 = "All equations are correct!";
    return [error,msg1,msg2];
}
    
// doExprCheck 06/10/26 ========================================================
function doExprCheck(rhsS,rhsU,vars,UitoSj) {
    // do entire rhsU array here because only set vars to random values once 
        console.log('doExprCheck entered.');
    let LenSys = rhsS.length;    // number of expressions
    let error = false;
    let msg = '';

    // Stage 1: generate vars as random values ---------------------------------
    let vals = [];
    for (let i = 0; i < vars.length; i++) {
        vals[i] = Math.floor(Math.random() * (91)) + 9;    // 9 to 99 incl
    }
        //console.log('vars: ' +vars);
        //console.log('vals: ' +vals);

    // Replace xvars, uvars, pvars with their random values
    let rhsSval = [];  // use these to preserve original rhs data
    let rhsUval = [];
    let textSi = '';
    let textUi = '';

    // replace vars with vals
    for (let i = 0; i < LenSys; i++) {
        textSi = String(rhsS[i]);
        textUi = String(rhsU[i]);
            //console.log('textSi: '+textSi);
            //console.log('textUi: '+textUi);
        for (let j = 0; j < vars.length; j++) {
            textSi = textSi.replaceAll(vars[j], vals[j]);
            textUi = textUi.replaceAll(vars[j], vals[j]);
        }
        rhsSval[i] = textSi;
        rhsUval[i] = textUi;
            console.log('i, rhsSval[i]: '+i+', '+textSi);
            console.log('i, rhsUval[i]: '+i+', '+textUi);
    }
    
    // Stage 2: check each rhsU expression using numerical evaluation ------
    const SAMPLES = 1;          // adequate for testing
    const TOLERANCE = 1e-3;     // Note. Nums calculated to 5 sig figs

    let text1 = 'Equation(';
    let text2 = '): ';
    let text3 = '';
    let msgi = '';
    for (let i = 0; i < LenSys; i++) {
        text3 = text1 + (i + 1) + text2;
        let exprUnum = rhsUval[i];
        let j = UitoSj[i];
        let exprSnum = rhsSval[j];
        // preprocessing required
        exprUnum = exprUnum.replaceAll('-(','-1*(');
        exprUnum = exprUnum.replaceAll('+(','+1*(');
        exprSnum = exprSnum.replaceAll('-(','-1*(');
        exprSnum = exprSnum.replaceAll('+(','+1*(');

        let exprUvalue = getexprValue(exprUnum);
        let exprSvalue = getexprValue(exprSnum);
            console.log('exprSvalue: ' + exprSvalue);
            console.log('exprUvalue: ' + exprUvalue);
        let diff = Math.abs(exprUvalue - exprSvalue);
            console.log('diff= '+diff);
        let magexprSvalue = Math.abs(exprSvalue);
            console.log('magexprSvalue= '+magexprSvalue);

        let diffTOL = 0;
        if (magexprSvalue === 0) {
            diffTOL = Math.abs(exprUvalue);
        } else {   
            diffTOL = diff/magexprSvalue;
            console.log('diffTOL= '+diffTOL);
        }
        if ( diffTOL < TOLERANCE ) {
            msgi = 'Correct<br>';
        } else {
            error = true;
            msgi = 'Incorrect<br>';
        }
            //console.log('msgi= '+msgi);
        msg = msg + text3 + msgi;
        //console.log('msg: '+msg);
    }
    return [error,msg];
}


// getexprValue = 06/08/26 =====================================================
function getexprValue(exprInput) {
    // data structure ----------------------------------------------------------
    const Opset = '()^*/+-$';    // '^' denotes exponentiation, $ end of input    
    const Numset = '0123456789.';
    let Opcode = [''];    // code for eval of exprInput (Ops & Numvals ptrs)
    let PLlist = [];      // Paren Left ix in exprWork
    let PRlist = [];      // Paren Right ix in exprWork
    let Numvals = [];     // values of numbers in input expr

    // PARSER ==================================================================

    // preprocess exprInput and set up for scanning ----------------------------
    let exprWork = '(' + exprInput + ')' + '$';   // input, filtered for validity
    //console.log('exprWork: ' + exprWork);
    let strix = 0;        // input string index
    let nextstrix = 0;
    let chari = '';
    let Opcodeix = 0;   // ix in Opcode array
    let isDONE = false;

    // scan exprWork to build Opcode, Numvals, PLlist, PRlist ------------------
    do {
        chari = exprWork[strix];
        // possible opening here
        if (chari === '(') {
            do {
                Opcode[Opcodeix] = chari;
                PLlist.push(Opcodeix);
                Opcodeix++;
                strix++;
                chari = exprWork[strix];
            } while (chari === '(');
        }

        // expect a NUM here
        let nextix = doNUM(exprWork, strix, chari, Numvals);
        Opcode[Opcodeix] = Numvals.length - 1;
        Opcodeix++;
        strix = nextix;
        chari = exprWork[strix];
        // possible closure here
        if (chari === ')') {
            do {
                Opcode[Opcodeix] = chari;
                PRlist.push(Opcodeix);
                Opcodeix++;
                strix++;
                chari = exprWork[strix];
            } while (chari === ')');
        }
        // possible end of expression here
        if (chari === '$') { isDONE = true; }

        // expect an OP here
        Opcode[Opcodeix] = chari;
        Opcodeix++;
        strix++;

    } while (!isDONE);
    /*
    console.log('Opcode: ' + Opcode);
    console.log('Numvals: ' + Numvals);
    console.log('PLlist= ' + PLlist);
    console.log('PRlist= ' + PRlist);
    */
    // ANALYZER ================================================================

    // Find next () set, evaluate it, and replace value in database ------------
    // Opcode always has at least 1 set of '()'
    isDONE = false;
    do {
        // start with rightmost '(' in ixs
        let ixs = PLlist.pop() + 1;  // cut rightmost '(' from PLlist
        if (PLlist.length === 0) { isDONE = true; }

        // now find first ')' to right of working '(' in ixs
        let isFIND = false;
        let n = 0;
        let ixe = 0;
        let PRix = 0;
        do {
            PRix = PRlist[n];
            if (PRix > ixs) {
                ixe = PRix - 1;
                PRlist.splice(n, 1);     // remove this ')'
                isFIND = true;
            } else {
                n = n + 1;
            }
        } while (!isFIND);
        //console.log('ixs,ixe: '+ixs+", "+ixe);  

        // set up core snippet for evaluation ------------------------------
        let Oplist = [''];      // working copy of (sub)set of Opcode
        let j = 0;
        for (let i = ixs; i <= ixe; i++) {
            Oplist[j] = Opcode[i];
            j = j + 1;
        }
        // evaluate snippet and save result --------------------------------
        let Numptr = getCoreCodeVal(Oplist, Numvals);
        //console.log('snippet: '+Oplist);
        //console.log('snippet val: '+Numvals[Numptr]);
        //
        Opcode[ixs - 1] = Numptr;     // overwrite '(' with Numptr
        let len = ixe - ixs + 1;
        Opcode.splice(ixs, len + 1);   // remove snippet and trailing ')'
        /*
        console.log('Opcode: '+Opcode);
        console.log('PLlist: '+PLlist);
        console.log('PRlist: '+PRlist); 
        console.log('Numptr,coreVal: '+Numptr+', '+Numvals[Numptr]);
        console.log('Numvals: '+Numvals);
        */
    } while (!isDONE);

    let Numval = Numvals[Opcode[0]];
    return Numval;
}

// doNUM gets number in exprWork and saves in data base ========================
//function doNUM(strix,chari,exprWork,Opcode,Opcodeix,Numvals) {
function doNUM(exprWork, strix, chari, Numvals) {
    const Numset = '0123456789.';
    let isNUM = true;
    let ix = strix;
    let Numstring = chari;  // first digit found or '.' or '-'
    // look for more digits
    let char = '';
    let N = Number(0);
    do {
        ix = ix + 1;
        char = exprWork[ix];
        isNUM = Numset.includes(char);
        if (isNUM) {
            Numstring = Numstring + char;
        } else {
            N = Number(Numstring).toPrecision(6);
            Numvals[Numvals.length] = N;   // adds to end
        }
    } while (isNUM);
    let nextix = ix;
    //console.log('doNUM strix,N: '+strix+", "+N);
    //console.log(',nextix,Numvals: '+nextix+", "+Numvals);   
    return nextix;
}

// getCoreCodeVal evaluates Oplist with no '()' operations =====================
function getCoreCodeVal(Oplist, Numvals) {

    // (1) process '^' terms (exponentiation) ----------------------------------
    [Oplist, Numvals] = doReplace('^', '?', Oplist, Numvals);   // '?' is dummy

    // (2) process  * and / terms ----------------------------------------------
    [Oplist, Numvals] = doReplace('*', '/', Oplist, Numvals);

    // (3) process  + and - terms ----------------------------------------------
    [Oplist, Numvals] = doReplace('+', '-', Oplist, Numvals);

    let Numptr = Oplist[0];      // pointer   
    return Numptr;
}
// doReplace - processes '^,*,/,+,-' ===========================================
function doReplace(type1, type2, Oplist, Numvals) {
    // replaces operator type1 or type2 with value (eg, 2*3 --> 6)
    // and closes Oplist up
    let i = 1;      // location of first op
    let termi = '';
    let newVal = 0;
    do {
        termi = Oplist[i];
        newVal = 0;
        if (termi === type1 || termi === type2) {
            let val1ix = Oplist[i - 1];
            let val2ix = Oplist[i + 1];
            let val1 = Numvals[val1ix];
            let val2 = Numvals[val2ix];
            //
            //console.log('termi: ' + termi);
            if (termi === '^') {
                newVal = val1 ** val2;
                console.log('newVal: ' + newVal);
            } else if (termi === '*') {
                newVal = val1 * val2;
            } else if (termi === '/') {
                newVal = val1 / val2;
            } else if (termi === '+') {
                newVal = Number(val1) + Number(val2);
            } else if (termi === '-') {
                newVal = Number(val1) - Number(val2);
            } else {
                console.log('Error in doReplace: invalid type ' + termi);
            }
            let newnum = newVal.toPrecision(4);
            Numvals.push(newnum);
            Oplist[i - 1] = Numvals.length - 1;      // new Numptr
            Oplist.splice(i, 2);     // delete 2 cells
            i = i - 1;               // must repeat scan of current ix
        }
        i = i + 1;
    } while (i < Oplist.length);
    return [Oplist, Numvals];
}

// end of file ================================================================/
