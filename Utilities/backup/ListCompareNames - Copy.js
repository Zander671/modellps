// ListCompareNames (082626) ---------------------------------------------------
function ListCompareNames(Ulist,Slist) {
    // U list, Slist have white space removed
    // both lists can be modified
    let LCerror = false;
    let LCmsg = '';
    let LCdetails = '';

    let Len = Slist.length;
    // look for wrong entries in Ulist 
    LCmsg = "Incorrect entry or entries.";
    for (let i=0; i<Len; i++) {
        let found = false;
        let Ulisti = Ulist[i];
        for (let j=0; j<Len; j++) {
            if (Ulisti === Slist[j]) { found = "true"; }
        }           
        if (!found) {
            LCerror = true;
            LCdetails = LCdetails +Ulisti+", ";           
        }
    }
    if (LCerror) {
        LCdetails = LCdetails.slice(0,-2);
        return [LCerror,LCmsg,LCdetails];
    }
    // look for duplicate right answers
    // correct duplicates can cover omission of required entries
    // e.g., 'FS1, FS1' can cover omission of 'FS1, FD1'
    LCmsg = "You are correct!";
    for (let i=0; i<Len; i++) {
        let found = false;
        let Slisti = Slist[i];
        for (let j=0; j<Len; j++) {
            if (Ulist[j] === Slisti) { found = "true"; }
        }           
        if (!found) {
            LCerror = true;
            LCmsg = "Missing entry/entries.";
            LCdetails = LCdetails + Slisti + ", ";
        }
    }
    if (LCerror) {
        LCdetails = LCdetails.slice(0,-2);
        return [LCerror,LCmsg,LCdetails]; 
    }
    return [LCerror,LCmsg,LCdetails];  
}
