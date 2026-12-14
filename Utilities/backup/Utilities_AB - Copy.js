 'use strict';
// Utilities_AB --- 04/18/2026 -------------------------------------------------
/* Contents
  1. getSessionId
  2. checkMatrix
  3. ktoij
  4. myCompare
  5. myCompareEqns (exprU, exprS)
  6. getexprValue
  7. doNUM
  8. getCoreCodeVal
  9. doReplace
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

// checkMatrix =================================================================
function checkMatrix(label,Muser,Msyst,nrows,ncols) {
    let checkmsg = "Errors in "+label+"[row:col]: "
    let compareresult = "";
    let error = false;
    for (let k=0; k<nrows*ncols; k++) {
        let exprU = Muser[k];
        let exprS = Msyst[k];
        //
        console.log('checkMatrix '+label+'k: '+k);
        //
        compareresult = myCompare(exprU,exprS);
        if (compareresult !== "Equivalent") {
            let [row,col] = ktoij(k,ncols);
            console.log("k:"+k+" => ["+row+":"+col+"]");
            checkmsg = checkmsg + "["+row+":"+col+"]" + ", ";   // save error 
            error = true;
        }
    }
    if (error) {
        checkmsg = checkmsg.slice(0,-2);  // clip trailing comma       
    } else {
        checkmsg = label+" matrix is correct.";
    }
    return checkmsg;
}
// ktoij =======================================================================
function ktoij(k,dim) {
    let j = ( k % dim ) +1;             // remainder, only for positive k
    let i = ( Math.trunc(k/dim) +1);    // integer part
    return [i,j];
}

// myCompare ===================================================================
function myCompare(exprU, exprS) {
    // expr may contain parameters / useful for A,B evaluation
    console.log("exprU,exprS: "+exprU+", "+exprS);
    // --- Stage 1: Test string equality ---------------------------------------
    let exprU1 = exprU.replace(/\s+/g, ''); // spaces,tabs,newlines
    let exprS1 = exprS.replace(/\s+/g, '');
    exprU = exprU.toLowerCase();        // may want to remove this feature
    if (exprU === exprS) {
        return "Equivalent";
    }   
    // --- Stage 2: Numeric sampling ---
    const SAMPLES = 3;
    const TOLERANCE = 1e-3;     // Note. Nums calculated to 5 sig figs
    const plim = pars.length;
    let pvals = [];
    let error = "";
    for (let n=0; n<SAMPLES; n++) {
        let exprUnum = exprU;
        let exprSnum = exprS;       
        for (let i=0; i<plim; i++) {
            pvals[i] = i + n*plim +1;   // essentially a random number
            exprUnum = exprUnum.replaceAll(pars[i],pvals[i]);
            exprSnum = exprSnum.replaceAll(pars[i],pvals[i]);
        }
        //console.log('n, pars, pvals: '+n+", "+pars+", "+pvals);
        //console.log('exprUnum: '+exprUnum);
        //console.log('exprSnum: '+exprSnum);
        let exprUvalue = getexprValue(exprUnum);
        let exprSvalue = getexprValue(exprSnum);

        let diff = Math.abs(exprUvalue - exprSvalue);
        if ( diff !== diff ) {
            error = "Not equivalent: NaN";
            return error;
        } else if (diff > TOLERANCE) {
            error = "Not equivalent";
            return error;
        }    
    }  
    return "Equivalent";
}

// myCompareEqns ===============================================================
function myCompareEqns(exprU, exprS) {
    // expr may contain variables and parameters / useful for eqn rhs evaluation
    console.log("exprU,exprS: "+exprU+", "+exprS);
    // --- Stage 1: Test string equality ---------------------------------------
    let exprU1 = exprU.replace(/\s+/g, ''); // spaces,tabs,newlines
    let exprS1 = exprS.replace(/\s+/g, '');
    exprU = exprU.toLowerCase();        // may want to remove this feature
    if (exprU === exprS) {
        return "Equivalent";
    }   
    // --- Stage 2: Numeric sampling ---
    const SAMPLES = 3;
    const TOLERANCE = 1e-3;     // Note. Nums calculated to 5 sig figs
    const xvals = new Array(xdim).fill(0);
    const uvals = new Array(udim).fill(0);  
    const plim = pars.length;
    const pvals = new Array(plim).fill(0);
    console.log('xvals, uvals, pvals: '+xvals+', '+uvals+', '+pvals);

    let error = "";
    for (let n=0; n<SAMPLES; n++) {
        let exprUnum = exprU;
        let exprSnum = exprS;

        for (let i=0; i<xdim; i++) {
            xvals[i] = i + n*xdim +1;   // essentially a random number
            exprUnum = exprUnum.replaceAll(xvars[i],xvals[i]);
            exprSnum = exprSnum.replaceAll(xvars[i],xvals[i]);
        }
        console.log('exprSnum = '+exprSnum);
        for (let i=0; i<udim; i++) {
            uvals[i] = i + n*udim +1;   // essentially a random number
            exprUnum = exprUnum.replaceAll(uvars[i],uvals[i]);
            exprSnum = exprSnum.replaceAll(uvars[i],uvals[i]);
        }
        console.log('exprSnum = '+exprSnum);
        for (let i=0; i<plim; i++) {
            pvals[i] = i + n*plim +1;   // essentially a random number
            exprUnum = exprUnum.replaceAll(pars[i],pvals[i]);
            exprSnum = exprSnum.replaceAll(pars[i],pvals[i]);
        }
        //console.log('n, pars, pvals: '+n+", "+pars+", "+pvals);
        //console.log('exprUnum: '+exprUnum);
        console.log('exprSnum: '+exprSnum);
        let exprUvalue = getexprValue(exprUnum);
        let exprSvalue = getexprValue(exprSnum);

        let diff = Math.abs(exprUvalue - exprSvalue);
        if ( diff !== diff ) {
            error = "Not equivalent: NaN";
            return error;
        } else if (diff > TOLERANCE) {
            error = "Not equivalent";
            return error;
        }    
    }  
    return "Equivalent";
}

// getexprValue = 04/14/26 =====================================================
function getexprValue(exprInput) {
    // exprInput can contain '[0-9].p*/+-()', p denotes exponentiation for now
    // data structure ----------------------------------------------------------
    const Opset = '()p*/+-$';    // 'p' denotes exponentiation, $ end of input    
    const Numset = '0123456789.';
    let Opcode = [''];    // code for eval of exprInput (Ops & Numvals ptrs)
    let PLlist = [];      // Paren Left ix in exprWork
    let PRlist = [];      // Paren Right ix in exprWork
    let Numvals = [];     // values of numbers in input expr

    // PARSER ==================================================================
    
    // preprocess exprInput and set up for scanning ----------------------------
    let exprWork = '('+exprInput+')'+'$';   // input, filtered for validity
    console.log('exprWork: '+exprWork);
    let strix = 0;        // input string index
    let nextstrix = 0;
    let chari = '';
    let Opcodeix = 0;   // ix in Opcode array
    let isDONE = false;

    // scan exprWork to build Opcode, Numvals, PLlist, PRlist ------------------
    do {
        //chari= exprArray[strix];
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
        let nextix = doNUM(exprWork,strix,chari,Numvals);
        Opcode[Opcodeix] = Numvals.length -1;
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
        
    console.log('Opcode: '+Opcode);
    console.log('Numvals: '+Numvals);
    console.log('PLlist= '+PLlist);
    console.log('PRlist= '+PRlist);

    // ANALYZER ================================================================
    
    // Find next () set, evaluate it, and replace value in database ------------
    // Opcode always has at least 1 set of '()'
    isDONE = false;
    do {
        // start with rightmost '(' in ixs
        let ixs = PLlist.pop() +1;  // cut rightmost '(' from PLlist
        if (PLlist.length === 0) { isDONE = true;}

        // now find first ')' to right of working '(' in ixs
        let isFIND = false;
        let n = 0;    
        let ixe = 0;
        let PRix = 0;
        do {
            PRix = PRlist[n]; 
            if ( PRix > ixs ) {
                ixe = PRix -1;
                PRlist.splice(n,1);     // remove this ')'
                isFIND = true;
            } else {
                n = n+1;
            }
        } while (!isFIND);
        //console.log('ixs,ixe: '+ixs+", "+ixe);  

        // set up core snippet for evaluation ------------------------------
        let Oplist = [''];      // working copy of (sub)set of Opcode
        let j = 0;
        for (let i=ixs; i<=ixe; i++) {
            Oplist[j] = Opcode[i];
            j = j+1;
        }
        // evaluate snippet and save result --------------------------------
        let Numptr = getCoreCodeVal(Oplist,Numvals);
        //console.log('snippet: '+Oplist);
        //console.log('snippet val: '+Numvals[Numptr]);
        //
        Opcode[ixs-1] = Numptr;     // overwrite '(' with Numptr
        let len = ixe-ixs+1;
        Opcode.splice(ixs,len+1);   // remove snippet and trailing ')'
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
function doNUM(exprWork,strix,chari,Numvals) {
    const Numset = '0123456789.';
    let isNUM = true;
    let ix = strix;
    let Numstring = chari;  // first digit found or '.' or '-'
    // look for more digits
    let char = '';
    let N = Number(0);
    do {
        ix = ix+1;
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
function getCoreCodeVal(Oplist,Numvals) {

    // (1) process 'p' terms (exponentiation) ----------------------------------
    [Oplist,Numvals] = doReplace('p','?',Oplist,Numvals);
 
    // (2) process  * and / terms ----------------------------------------------
    [Oplist,Numvals] = doReplace('*','/',Oplist,Numvals);

    // (3) process  + and - terms ----------------------------------------------
    [Oplist,Numvals] = doReplace('+','-',Oplist,Numvals);

    let Numptr = Oplist[0];      // pointer   
    return Numptr;
}
// doReplace - processes 'p,*,/,+,-' ===========================================
function doReplace(type1,type2,Oplist,Numvals) {
    // replaces operator type1 or type2 with value (eg, 2*3 --> 6)
    // and closes Oplist up
    let i = 1;      // location of first op
    let termi = '';
    let newVal = 0;
    do {
        termi = Oplist[i];
        newVal = 0;
        if (termi === type1 || termi === type2) {
            let val1ix = Oplist[i-1];
            let val2ix = Oplist[i+1];
            let val1 = Numvals[val1ix];
            let val2 = Numvals[val2ix];
            //
            if (termi === 'p') {
                newVal = val1 ** val2;
            } else if (termi === '*') {
                newVal = val1 * val2;
            } else if (termi === '/') {
                newVal = val1 / val2;
            } else if (termi === '+') {
                newVal = Number(val1) + Number(val2);
            } else if (termi === '-') {
                newVal = Number(val1) - Number(val2);
            } else {
                console.log('Error in doReplace: invalid type '+termi);
            }
            let newnum= newVal.toPrecision(4);
            Numvals.push(newnum);
            Oplist[i-1] = Numvals.length -1;      // new Numptr
            Oplist.splice(i,2);     // delete 2 cells
            i = i -1;               // must repeat scan of current ix
        }
        i = i+1;
    } while (i < Oplist.length);

    return [Oplist,Numvals];
}

// end of file ================================================================/
