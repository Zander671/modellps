'use strict';
// Process_sim_v2 ---- 11/23/2026 ------------------------------------------- //
// blank spaces for HTML: &nbsp;  &ensp;  &emsp; => 1, 2 and 4 blanks
// -----------------------------------------------------------------------------
// document.title = doctitle;      // browser tab label

// buttons for Simulation ======================================================
const btnSIM = document.querySelector('#buttonSIM');
btnSIM.style.backgroundColor = colorOff;
let SimOn = false;
const SimId = document.querySelector('#divSim');
SimId.style.display = "none";

const btnICs = document.querySelector('#buttonICs');
btnICs.style.backgroundColor = colorOff;

const btnRUN = document.querySelector('#buttonRUN');
btnRUN.style.backgroundColor = colorOff;
let RunOn = false;
const RunId = document.querySelector('#divRun');
RunId.style.display = "none";

const btnPLOT = document.querySelector('#buttonPLOT');
btnPLOT.style.backgroundColor = colorOff;
let PlotOn = false;
const canvasp1 = document.querySelector('#canvasp1');
canvasp1.style.display = "none";
const canvasp2 = document.querySelector('#canvasp2');
canvasp2.style.display = "none";

const btnTABLE = document.querySelector('#buttonTABLE');
btnTABLE.style.backgroundColor = colorOff;
let TableOn = false;
const containerTable = document.querySelector('#containerTable');
containerTable.style.display = "none";

const btnMaxMin = document.querySelector('#buttonMaxMin');
btnMaxMin.style.backgroundColor = colorOff;
const containerMaxMin = document.querySelector('#containerMaxMin');
containerMaxMin.style.display = "none";

// simulation data -------------------------------------------------------------
// data for solution and trimming
const nsteps = 400;     // number of saved calculations
const dtmax = 0.0001;   // max dt for calculations
const p = 3;            // precision
let xprec = [];         // precision-trimmed results
for (let i=0; i<=400; i++) {
    xprec[i] = [];
    for (let j=0; j<xdim; j++) {
        xprec[i][j] = 0;
    }
}

// data to show run results ----------------------------------------------------
const blank = "&nbsp;";
const greendot = "&#128994;";
const reddot = "&#128308;"
const Runresult =document.getElementById("Runresult") ;
//Runresult.innerHTML = blank;

// data for scaling for plotting -----------------------------------------------
let Maxj = [];    // establish these as global vbls
let Minj = [];
let schi = [];      // scale high
let scmid = [];     // scale midrange
let sclo = [];      // scale low
let scxp = [];      // scale exponent
let sctype = [];    // +1: >=0, -1: <=0, 0: both pos and neg
let ytp = [];       // y vs t plot, data in pixels
const space = '&nbsp;';
const em1 = '&emsp;'
const em2 = em1 +'&emsp;';
const em3 = em2 +'&emsp;';
const em4 = em3 +'&emsp;';

// plot-canvases setup ---------------------------------------------------------
const cvsp1 = document.querySelector('#canvasp1');
const ctxp1 = cvsp1.getContext("2d");
const cvsp2 = document.querySelector('#canvasp2');
const ctxp2 = cvsp2.getContext("2d");
const cvspw = 520;      // declared in HTML
const cvsph = 250;      // declared in HTML
const cvsgw = 400;      // grid w for both plot canvases
const cvsgh = 200;      // grid h for both plot canvases
const xstart = 100;     // origin of grid frame in canvas
const ystart = 20;

// Onload table setup ----------------------------------------------------------
const Theaders = [];
Theaders[0] = "Time";
for (let j=1; j<=xdim; j++) {
    Theaders[j] = Xlabels[j-1];
}
const Ttimes = [];
for (let i=0; i<5; i++) {
    Ttimes[i] = TR1 + (TR2-TR1)*i/4;
}
const Tdata = [];
for (let i=0; i<5; i++) {
    Tdata[i] = [];
    Tdata[i][0] = Ttimes[i];
    for (let j=0; j<xdim; j++) {
        Tdata[i][j+1] = 0;
    }
}
const Trows = Tdata.length;     // # rows (n.i. header row)
const Tcols = Theaders.length;  // # columns
let table = buildTable(Trows, Tcols, Tdata, Theaders); 
document.getElementById("containerTable").appendChild(table);

// Onload MaxMin table setup ---------------------------------------------------
const MMTheaders = [];
MMTheaders[0] = "Result";
for (let j=1; j<=xdim; j++) {
    MMTheaders[j] = Xlabels[j-1];
}
const MMTdata = [];
for (let i=0; i<2; i++) {
    MMTdata[i] = [];
    if (i === 0) {
        MMTdata[i][0] = 'Max';
    } else {
        MMTdata[i][0] = 'Min';
    }
    for (let j=0; j<xdim; j++) {
        MMTdata[i][j+1] = 0;
    }
}
const MMTrows = MMTdata.length;     // # rows (n.i. header row)
const MMTcols = MMTheaders.length;  // # columns
let MMTtable = buildTable(MMTrows, MMTcols, MMTdata, MMTheaders); 
document.getElementById("containerMaxMin").appendChild(MMTtable);

// onload clear system for new run ---------------------------------------------
doRunReset();       

// SIM panel ===================================================================
let showICs = true;
btnICs.addEventListener('click', function () {
    let ICsinput = document.getElementById("textICs").value;
    if (showICs) {
        document.getElementById("msg1ICs").innerHTML = ICsinput;
        showICs = false;
    } else {
        document.getElementById("msg1ICs").innerHTML = "";
        showICs = true;
    }    
    let ICsraw =ICsinput;
    let ICsworking = [];
    ICsworking = ICsinput.split(",");
    for (let j=0; j<xdim; j++) {
        xinit[j] = Number(ICsworking[j]);
    }
        console.log("xinit: "+xinit);
    return ;
});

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

// RUN section==================================================================
btnRUN.addEventListener('click', function () {
    doRun();
})
// Called directly by button RUN: Make run from TR1 to TR2 ---------------------
function doRun() {
    // get the solution in xsav, structured as 2d array  
    doRunReset();
    doPlotReset();
    canvasp1.style.display = "none";    // hide
    canvasp2.style.display = "none";    // hide
    PlotOn = false;
    containerMaxMin.style.display = "none";
    containerTable.style.display = "none";
    
    let TRinput = document.getElementById("textRun").value;
    [TR1,TR2] = TRinput.split(",");
        //console.log("doRun TR1,TR2: "+TR1+", "+TR2);
    TP1 = TR1; TP2 = TR2;    

    // get the solution  
    let [xsav] = doEuler(xinit,nsteps,TR1,TR2);

    // trim the solution to precision 'p' --------------------------------------
    for (let i=0; i<=nsteps; i++) {
        xprec[i] = [];
        for (let j=0; j<xdim; j++) {
            xprec[i][j] = xsav[i][j].toPrecision(p);
        }
    }
    // find max and min of each variable ---------------------------------------
    for (let j=0; j<xdim; j++) {
        let v = [];
        for (let i=0; i<=nsteps; i++) {
            v[i] = xprec[i][j];
        }    
        Maxj[j] = Math.max(... v);      // spread operator
        Minj[j] = Math.min(... v);
    }
    document.getElementById("spanRUN").innerHTML = "Success.";
    // set up for plotting and Table once per RUN
    doPlotSetup();
    doTableSetup();     // renew Tdata
    doMMTSetup();       // renew MaxMin Table data (MMTdata)
    return ;
}    

// doPlotSetup (done once for a RUN) ===========================================
function doPlotSetup() {
    // get plotting scale data for each vbl ------------------------------------
    // Note. sctype, schi, sclo, scxp a re arrays (xdim)
    [sctype,schi,scmid,sclo,scxp] = getScaleData(Maxj,Minj);
    // scale the xprec data as ytp for plotting --------------------------------
    for (let i=0; i<=nsteps; i++) {
        ytp[i] = [];
        for (let j=0; j<xdim; j++) {
            ytp[i][j] = 0;
        }
    }
    let xprecij = 0;
    for (let j=0; j<xdim; j++) {
        let pxpu = getpxpu(j);
        if (sctype[j] === +1) {
            for (let i=0; i<=nsteps; i++) {
                ytp[i][j] = cvsgh -xprec[i][j]*pxpu;
            }
        } else if (sctype[j] === -1) {
            for (let i=0; i<=nsteps; i++) {
                ytp[i][j] = -1*xprec[i][j]*pxpu;   // n.b. xprec is neg
            }
        } else if (sctype[j] === 0) {
            for (let i=0; i<=nsteps; i++) {
                xprecij = xprec[i][j];
                if (xprecij >= 0) {
                    ytp[i][j] = cvsgh/2 -xprecij*pxpu;
                } else if (xprecij < 0) {
                    ytp[i][j] = cvsgh/2 -1*xprecij*pxpu; 
                }
           }    
        }
    }  
    return ;
}
// get pixels per unit ---------------------------------------------------------
function getpxpu(j) {
    let pxpu = 0;
    let absscval = 1;
    let mult10 = 10**scxp[j];
    if (sctype[j] === 0) {
        absscval = schi[j];
        pxpu = (cvsgh/2)/absscval;
    } else if (sctype[j] === 1) {
        absscval = schi[j];
        pxpu = cvsgh/absscval;
    } else if (sctype[j] === -1) {
        absscval = -1*sclo[j];
        pxpu = cvsgh/absscval;
    }
    return pxpu;
}

// PLOT button calls this function ============================================
btnPLOT.addEventListener('click', function () {
    if (!PlotOn) {
        PlotOn = true;
        btnPLOT.style.backgroundColor = colorOn;
        canvasp1.style.display = "block";    // show
        canvasp2.style.display = "block";    // show
        doPlot();
    } else {
        PlotOn = false;
        btnPLOT.style.backgroundColor = colorOff;
        canvasp1.style.display = "none";    // hide
        canvasp2.style.display = "none";    // hide
    }
});

// doPlot ----------------------------------------------------------------------
function doPlot() {  
    doPlotReset();      // clears canvas and draws grid
    // get variables to plot ---------------------------------------------------
    const inputDisplay = document.getElementById("textDisplay");
    let DisplayList = inputDisplay.value;
    let Dlist = DisplayList.split(",");
    let dlist = [];
    for (let i=0; i<Dlist.length; i++) {
        dlist[i] = Dlist[i].trim();
    }
    let xlabels = [];
    for (let j=0; j<xdim; j++) {
        //xlabels[j] = Xlabels[j].trim().toLowerCase();
        xlabels[j] = Xlabels[j].trim();
    }
    // do one plot at a time ---------------------------------------------------
    for (let i=0; i<2; i++) {
        let dli = dlist[i];
        let vpix = xlabels.indexOf(dli);
        if (vpix === -1) { vpix = 0; }      // *** set bad entry to 0
           //console.log('i,dli,vpix: '+i+', '+dli+', '+vpix);
        let vp = [];
//        let ytpn =0;
        for (let n=0; n<=nsteps; n++) {
            vp[n] = ytp[n][vpix];
//            vp[n] = ytpn.toPrecision(3);
        }       
        if (i===0) {
            doLabelPlot(ctxp1,schi[vpix],scmid[vpix],sclo[vpix],TP1,TP2,dli);    
            doDraw(ctxp1,vp,"blue");         
        } else if (i === 1) {
            doLabelPlot(ctxp2,schi[vpix],scmid[vpix],sclo[vpix],TP1,TP2,dli);   
            doDraw(ctxp2,vp,"green");            
        }
    }
    return ;
}

// MaxMin Table section ======================================================== 
btnMaxMin.addEventListener('click', function () {
    if (!RunOn) {
        RunOn = true;
        btnRUN.style.backgroundColor = colorOn;
        containerMaxMin.style.display = "block";    // show
    } else {
        RunOn = false;
        btnRUN.style.backgroundColor = colorOff;
        containerMaxMin.style.display = "none";    // hide
    }
})

// TABLE section ===============================================================
btnTABLE.addEventListener('click', function () {
    if (!TableOn) {
        TableOn = true;
        btnTABLE.style.backgroundColor = colorOn;      
        //containerTable.replaceChildren(buildTable(mrows,ncols,datav,headers));
        containerTable.style.display = "block";    // show
        
    } else {
        TableOn = false;
        btnTABLE.style.backgroundColor = colorOff;
        containerTable.style.display = "none";    // hide
    }
})

// ref on how to build a table =============================================
// https://www.freecodecamp.org/news/how-to-create-and-style-tables-with-vanilla-javascript/

// end of file ************************************************************** //
