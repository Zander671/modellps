 'use strict';
// Utilities_sim_v1 --- 11/17/2026 ------------------------------------------ //
/* Contents.
    doRunReset
    doEuler

    doPlotReset    
    doGrid
    getScaleData
    niceNum
    doLabelPlot
    doDraw

    doTableSetup
    doMMTSetup
    buildTable
*/
// RUN section =================================================================
// doRunReset ------------------------------------------------------------------
function doRunReset() {
    document.getElementById("spanRUN").innerHTML = "";
    for (let i=0; i<=nsteps; i++) {
        xprec[i] = [];
        for (let j=0; j<xdim; j++) {
            xprec[i][j] = 0;
        }
    }
    for (let j=0; j<xdim; j++) {
        Maxj[j] = 0;
        Minj[j] = 0;
        schi[j] = 0;
        sclo[j] = 0;
        scxp[j] = 0;
        sctype[j] = 0;
    }
    //document.querySelector('#textRun').value = Rundefault;  // TR1,TR2
    document.querySelector('#pRunmsg1').innerHTML = '';
    document.querySelector('#pPlotmsg1').innerHTML = '';
    document.querySelector('#pPlotmsg2').innerHTML = '';
    TP1= TR1; TP2 = TR2;  
    TT1 = TR1; TT2 = TR2;
    return ;  
}

// doEuler integrates state equations ------------------------------------------
function doEuler(xinit,nsteps,TR1,TR2) {
    // find dtcalc for integration
    let dtsav = (TR2 - TR1)/nsteps;
    let dtcalc = dtsav;         // trial value
    let i = 0;
    while (dtcalc > dtmax) {
        dtcalc = 0.1*dtcalc;
        i++;
    }
    let ncalc = 10**i;    
    let xsavi  = [];
    for (let i=0; i<=nsteps; i++) {
        xsavi[i] = [];
        for (let j=0; j<xdim; j++) { xsavi[i][j] = 0; }
    }
    for (let j=0; j<xdim; j++) { xsavi[0][j] = xinit[j]; }

    // now get to work calculating
    let xi = [];
    for (let j=0; j<xdim; j++) { xi[j] = xinit[j]; }
    let dxi = 0;
    let xidot = [];
    for (let j=0; j<xdim; j++) { xidot[j] = 0; }
    let t = TR1;    // to allow for time-varying inputs
    for (let n=1; n<=nsteps; n++) {
        // calculate data in this loop
        for (let i=1; i<=ncalc; i++) {
            let [xidot] = myEqns(xi,t);
            // update the state xi
            for (let j=0; j<xdim; j++) {
                dxi = xidot[j]*dtcalc;
                xi[j] = xi[j] + dxi;
            }  
            t = t+dtcalc;
        }
        // save data periodically
        for (let j=0; j<xdim; j++) {xsavi[n][j] = xi[j];}
    }
        //console.log('Euler xsavi[nsteps]: '+xsavi[nsteps]);   // for checking
    return [xsavi];
}

// PLOT section ================================================================
// doPlotReset -----------------------------------------------------------------
function doPlotReset() {
    ctxp1.clearRect(0,0,cvspw,cvsph);
    ctxp2.clearRect(0,0,cvspw,cvsph);

    let markers = true;
    console.log("doGrid called");
    doGrid(ctxp1,markers);
    doGrid(ctxp2,markers);

    return ;
}
// doGrid fills plot area in canvasp with grid ---------------------------------
function doGrid(ctx,xmarkers) {
    // uses 0,0 as start point locally
    ctx.translate(xstart,ystart);
    // blank the canvas area
    ctx.fillStyle = 'white';
    ctx.fillRect(0,0, cvsgw,cvsgh);
    
    let del = 20;   // square grid increment
    ctx.strokeStyle = "gray";
    ctx.lineWidth = 0.5;        
    for (let x=0; x<cvsgw+5; x=x+del) {
        ctx.beginPath();
        ctx.moveTo(x,0);
        ctx.lineTo(x,cvsgh);
        ctx.stroke();
    }
    for (let y=0; y<cvsgh+5; y=y+del) {
        ctx.beginPath();
        ctx.moveTo(0,y);
        ctx.lineTo(cvsgw,y);
        ctx.stroke();
    }
    // add time markers on request
    if (xmarkers) {
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'grey';
        ctx.beginPath();
        for (let i=1; i<4; i++) {
            ctx.moveTo(i*100,0);
            ctx.lineTo(i*100,cvsgh);
            ctx.stroke();
        }
    }
    // draw border and midline
    ctx.strokeStyle= 'black';
    ctx.lineWidth = 1;
    ctx.strokeRect(0,0,cvsgw,cvsgh);      // border
    ctx.beginPath();
    ctx.moveTo(0,cvsgh/2);
    ctx.lineTo(cvsgw,cvsgh/2);
    ctx.stroke();

    ctx.translate(-xstart,-ystart);  // restores original context
    return;
}
// getScaleData identifies sctype and sets schi and sclo to nice numbers -------
// *** Does not handle the case of xptrue === false. ***
function getScaleData(Maxj,Minj) {       
    let sctype = [];
    let schi = [];
    let sclo = [];
    let scxp = [];
    let nnum = 0;
    let xp = 0;
    let scfac = 0;
    let xptrue = false;
    for (let j=0; j<Maxj.length; j++) {
        if (Maxj[j] > 0) {
            if (Minj[j] >= 0) {
                sctype[j] = +1;
                [scfac,xp,xptrue] = niceNum(Maxj[j]);
                schi[j] = scfac;
                scmid[j] = scfac/2;               
                sclo[j] = 0;
                scxp[j] = xp;
            } else if (Minj[j] < 0) {
                sctype[j] = 0;
                let locmax = Math.max(Maxj[j],-1*Minj[j]);
                [scfac,xp,xptrue] = niceNum(locmax);
                schi[j] = scfac;
                scmid[j] = 0;               
                sclo[j] = -1*scfac;
                scxp[j] = xp;
            }
        } else if (Maxj[j] < 0) {
            sctype[j] = -1;
            schi[j] = 0;
            [scfac,xp,xptrue] = niceNum(-1*Minj[j]);
            scmid[j] = -1*scfac/2;
            sclo[j] = -1*scfac;
            scxp[j] = xp;
        }
    }
    return [sctype,schi,scmid,sclo,scxp];     // array of arrays
}
// niceNum covers rawNum with a selected integer for plotting ------------------
function niceNum(rawnum) {
    //console.log('niceNum rawnum: '+rawnum);
    // find interval for scaled number and the scaling exponent xp -------------
    let snum = Math.abs(rawnum);
    let xp = 0;
    let xptrue = true;
    if (snum > 10 ) {
        while (snum > 10) {
            snum = snum/10;
            xp++;
        }    
    } else if (snum>1) {
        xp = 0;
    } else if (snum === 1) {
        snum = 10;    
        xp = -1;
    } else if (snum < 1) {
        do {
            snum = snum*10;
            xp--;
        } while (snum < 1)
    }
        //console.log('snum,xp: '+snum+', '+xp);
    // get nice plotscale number -----------------------------------------------
    let nnum = 0;
    if (snum <= 2) {
        nnum = 2;
    } else if (snum <= 4 ) {
        nnum = 4;
    } else if (snum <= 5 ) {
        nnum = 5;
    } else if (snum <= 8 ) {
        nnum = 8;
    } else {
        nnum = 10;
    }
    // get working scale factor based on xp ------------------------------------
    let scfac = 0;
    if ( -4<=xp<=4 ) {
        scfac = nnum *10**xp;
        xp = 0;
        xptrue = false;
    } else {
        scfac = nnum;        
    }
    return [scfac,xp,xptrue];
}
// doLabelPlot -----------------------------------------------------------------
function doLabelPlot( ctx,top,middle,bottom,TP1,TP2,dli) {
    // context.font = "italic small-caps bold 12px arial" :: example of options
    //ctxp1.fillText("text", x, y [, width]);  // max width optional
    //console.log('type,top,bottom: '+type+','+top+', '+bottom);
    ctx.textAlign = "right";
    ctx.font = "16px Arial";
    ctx.fillStyle = "black";
    ctx.fillText(top, xstart-8, ystart+6);              // top scale
    ctx.fillText(middle, xstart-8, ystart+cvsgh/2+6);   // mid scale
    ctx.fillText(bottom, xstart-8, ystart+cvsgh);       // bottom scale

    ctx.fillText(dli,xstart-26,ystart+60);
    // time data line __________________________________________________________
    let ytimepos = ystart+cvsgh+17;
    ctx.fillText(TP1, xstart+8, ytimepos);    
    ctx.fillText(TP2, xstart+cvsgw, ytimepos);
    let TP1num = Number(TP1);
    let TP2num = Number(TP2);
    let TPavg = (TP1num+TP2num)/2; //    console.log('TPavg: '+TPavg);
    ctx.fillText(TPavg, xstart+cvsgw/2+10, ytimepos);
    ctx.fillText('time', xstart+320, ytimepos);

    return;
}
// doDraw plots a single variable ----------------------------------------------
function doDraw(ctx,vp,color) {
    ctx.translate(xstart,ystart);

    ctx.beginPath();
    ctx.moveTo(0,vp[0]);
    for (let i=1; i<=nsteps; i++) {
        ctx.lineTo(i,vp[i]);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.translate(-xstart,-ystart);
    return ;
}
// find max,min of array and control precision ---------------------------------
function getMaxMin(v,p) {
    let Max = v[0];
    let Min = v[0];
    for (let i=0; i<=v.length; i++) {
        if (v[i]>Max) { Max = v[i] };
        if (v[i]<Min) { Min = v[i] };
    }
    let Maxp = parseFloat(Max).toPrecision(p);
    let Minp = parseFloat(Min).toPrecision(p);
    return [Maxp,Minp];
}
// places changing labels on plot ----------------------------------------------
function labelPlot( ctx,max,min,Tin,Tfin) {
    // context.font = "italic small-caps bold 12px arial" :: example of options
    //ctxp1.fillText("text", x, y [, width]);  // max width optional
    ctx.textAlign = "right";
    ctx.font = "16px Arial";
    ctx.fillStyle = "black";
    ctx.fillText(max, plotxs-4, plotys+6);
    ctx.fillText(min, plotxs-4, plotys+ploth);
    ctx.fillText(Tin, plotxs+8, plotys+ploth+17);
    ctx.fillText(Tfin, plotxs+plotw, plotys+ploth+17);
    return;
}

// TABLE section ===============================================================
// get Table data (done once for a RUN) ----------------------------------------
function doTableSetup() {  
    // headers row is fixed, doesn't need refreshing
    // refresh Times column data
    let value = Number(0);      // must force type for .toFixed() to work
    for (let i=0; i<5; i++) {
        value = Number( TR1 + (TR2-TR1)*i/4 );
        Ttimes[i] = value.toFixed(2);
    }
    // refresh Tdata from xprec
    let xvalue = Number(0);
    for (let i=0; i<5; i++) {
        Tdata[i] = [];
        Tdata[i][0] = Ttimes[i];
        let n = 100*i;
        for (let j=0; j<xdim; j++) {
            xvalue = Number(xprec[n][j]);
            Tdata[i][j+1] = xvalue;
        }
    }  
    // build new Table
    if (table) { table.remove(); }      // remove existing table first
    table = buildTable(Trows, Tcols, Tdata, Theaders); 
    document.getElementById("containerTable").appendChild(table);
}

// get MaxMin Table data (once for a RUN) --------------------------------------
function doMMTSetup() {  
    // headers row is fixed, doesn't need refreshing
    //value = Number(0);      // must force type for .toFixed() to work
    MMTdata[0] = [];
    MMTdata[0][0] = 'Max';
    for (let j=0; j<xdim; j++) {
        MMTdata[0][j+1] = Number(Maxj[j]);
    }    
    MMTdata[1][0] = 'Min';
    for (let j=0; j<xdim; j++) {
        MMTdata[1][j+1] = Number(Minj[j]);
    }
    //const MMTrows = MMTdata.length;     // # rows (n.i. header row)
    //const MMTcols = MMTheaders.length;  // # columns
    if (MMTtable) { MMTtable.remove(); }     // remove existing table first
    MMTtable = buildTable(MMTrows, MMTcols, MMTdata, MMTheaders); 
    document.getElementById("containerMaxMin").appendChild(MMTtable);
}

// build Table -----------------------------------------------------------------
// USAGE: table = buildTable(m, n, data, headers);
// header row, m data rows; n cols
function buildTable(m, n, data, headers) {
    const table = document.createElement("table");
    // Header row
    const headerRow = table.createTHead().insertRow();
    for (let c = 0; c < n; c++) {
        const th = document.createElement("th");
        th.textContent = headers && headers[c] !== undefined ? headers[c] : "Column " + (c + 1);
        headerRow.appendChild(th);
    }
    // m body rows, n columns each
    const tbody = table.createTBody();
    for (let r = 0; r < m; r++) {
        const row = tbody.insertRow();
        for (let c = 0; c < n; c++) {
            const value = data[r] && data[r][c] !== undefined ? data[r][c] : "";
            row.insertCell().textContent = value;
        }
    }
    return table;
}

// end of file ================================================================/
