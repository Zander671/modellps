 'use strict';
// Utilities_drawComponents --- 04/19/26 ---------------------------------------
// Contents
// 1. drawSpring(ctx, xs,ys, xe,ye, w,lw)
// 2. drawDamper(ctx,xs,ys,xe,ye,w,lw)
// 3. drawSpringDamper(ctx,xs,ys,xe,ye,w,lw)
// 4. drawMass(ctx,x,y,w,h,color,line)
// 5. drawForce(ctx, xs,ys, xe,ye, width, color)
// 6. drawGravity(ctx,xC,yC)
// 7. drawSupport(ctx,xs,ys,xe,ye, h, loc)

// drawSpring ==================================================================
function drawSpring(ctx, xs,ys, xe,ye, w,lw) {
    ctx.strokeStyle = "black";
    const w2 = w/2;        // half width
    const dx = xe-xs;
    const dy = ye-ys;
    const d= Math.sqrt(dx*dx+dy*dy);
    const sina = dx/d;
    const cosa = dy/d;
    // draw end rods -----------------------------------------------------------
    const xa = xs +0.25*dx;
    const ya = ys +0.25*dy;
    const xb = xs +0.75*dx;
    const yb = ys +0.75*dy; 

    ctx.lineWidth = lw+1;
    ctx.lineCap = "square";
    ctx.beginPath();
    ctx.moveTo(xs, ys);
    ctx.lineTo(xa, ya);
    ctx.moveTo(xb, yb);
    ctx.lineTo(xe, ye);
    ctx.stroke();
    ctx.closePath();
 
    // draw spring end bars ----------------------------------------------------
    const xaL = xa -w2*cosa;
    const yaL = ya +w2*sina;
    const xaR = xa +w2*cosa;
    const yaR = ya -w2*sina;
    const xbL = xb -w2*cosa;
    const ybL = yb +w2*sina;
    const xbR = xb +w2*cosa;
    const ybR = yb -w2*sina;

    ctx.lineCap = "square";
    ctx.lineWidth = lw +2;
    ctx.moveTo(xaL,yaL);
    ctx.lineTo(xaR,yaR);
    ctx.moveTo(xbL,ybL);
    ctx.lineTo(xbR,ybR);
    ctx.stroke();

    // draw diagonal coil lines ------------------------------------------------
    const nc = 8;   // number of coils
    const dxc = 0.5*dx/nc;
    const dyc = 0.5*dy/nc;
    let xfL = xaL;
    let yfL = yaL;
    let xtR = xaR +dxc;
    let ytR = yaR +dyc;
    ctx.beginPath();
    for (let i=0; i<nc; i++) {
        ctx.moveTo(xfL,yfL);
        ctx.lineTo(xtR,ytR);
        xfL = xfL +dxc;
        yfL = yfL +dyc;
        xtR = xtR +dxc;
        ytR = ytR +dyc;
    }
    ctx.lineWidth = lw;
    ctx.lineCap = "round";
    ctx.stroke();
}

// drawDamper ==================================================================
function drawDamper(ctx,xs,ys,xe,ye,w,lw) {
    ctx.strokeStyle = "black";
    ctx.lineCap = "round";            
    ctx.lineWidth = lw;
    const w2 = w/2;        // half width
    const dx = xe-xs;
    const dy = ye-ys;
    const d= Math.sqrt(dx*dx+dy*dy);

    const sina = dx/d;
    const cosa = dy/d;
    // points along main axis
    const x1 = 0.25*dx +xs;
    const y1 = 0.25*dy +ys;
    const xm = 0.5*dx +xs;      // middle crossbar
    const ym = 0.5*dy +ys;
    const x2 = 0.75*dx +xs;
    const y2 = 0.75*dy +ys;
    // points at corners
    const x11 = x1 -w2*cosa;
    const y11 = y1 +w2*sina;
    const x12 = x1 +w2*cosa;
    const y12 = y1 -w2*sina;

    const x21 = x2 -w2*cosa;
    const y21 = y2 +w2*sina;
    const x22 = x2 +w2*cosa;
    const y22 = y2 -w2*sina;

    const xm1 = xm -w2*cosa;
    const ym1 = ym +w2*sina;
    const xm2 = xm +w2*cosa;
    const ym2 = ym -w2*sina;

    ctx.beginPath();        // main rods
    ctx.moveTo(xs, ys);
    ctx.lineTo(x1, y1);
    ctx.closePath();
    ctx.lineWidth = lw +1;  // heavier line
    ctx.stroke();
    ctx.moveTo(xm, ym);
    ctx.lineTo(xe, ye);
    ctx.closePath();
    ctx.stroke();

    ctx.beginPath();        // 'open cylinder'
    ctx.moveTo(x22,y22);    
    ctx.lineTo(x12,y12);
    ctx.lineTo(x11,y11);
    ctx.lineTo(x21,y21);
    ctx.lineWidth = lw;     // outline specified by input
    ctx.stroke();
    ctx.beginPath();        // middle crossbar
    ctx.moveTo(xm1,ym1);
    ctx.lineTo(xm2,ym2);
    ctx.stroke();
}

// drawSpringDamper ============================================================
function drawSpringDamper(ctx,xs,ys,xe,ye,w,lw) {
    ctx.strokeStyle = "black";
    ctx.lineCap = "round";            
    ctx.lineWidth = lw;
    const w2 = w/2;        // half width
    const dx = xe-xs;
    const dy = ye-ys;
    const d= Math.sqrt(dx*dx+dy*dy);
    const sina = dx/d;
    const cosa = dy/d;
    // points along main axis
    const x1 = 0.2*dx +xs;
    const y1 = 0.2*dy +ys;
    const x2 = 0.8*dx +xs;
    const y2 = 0.8*dy +ys;
    // points at corners
    const x11 = x1 -w2*cosa;
    const y11 = y1 +w2*sina;
    const x12 = x1 +w2*cosa;
    const y12 = y1 -w2*sina;
    const x21 = x2 -w2*cosa;
    const y21 = y2 +w2*sina;
    const x22 = x2 +w2*cosa;
    const y22 = y2 -w2*sina;

    ctx.beginPath();        // main rod
    ctx.moveTo(xs, ys);
    ctx.lineTo(xe, ye);
    ctx.closePath();
    ctx.lineWidth = lw +1;  // heavier line
    ctx.stroke();
  
    ctx.beginPath();        // 'cylinder'
    ctx.moveTo(x11,y11);
    ctx.lineTo(x12,y12);
    ctx.lineTo(x22,y22);
    ctx.lineTo(x21,y21);
    ctx.closePath();
    ctx.fillStyle = 'skyblue';
    ctx.fill();
    ctx.lineWidth = lw;     // outline specified by input
    ctx.stroke();
}

// drawMass ====================================================================
function drawMass(ctx,x,y,w,h,color,line) {
    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.fillRect(x,y,w,h);    
    // border
    ctx.lineWidth = line;
    ctx.strokeStyle = "black";
    ctx.rect(x,y,w,h);
    ctx.stroke();
}

// drawForce ===================================================================
function drawForce(ctx, xs,ys, xe,ye, width, color) {
    // using x+ right, y+ down as coordinates
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    const ang = Math.atan2(ye-ys, xe-xs);     // basic angle
    ctx.lineCap = "butt";
    ctx.beginPath();            // draw force body
    ctx.moveTo( xs,ys );
    ctx.lineTo( xe,ye );
    ctx.stroke();

    // Draw the two feathers at the end point
    let ang1 = ang -Math.PI/6;
    let ang2 = ang +Math.PI/6;
    let dx = xe-xs;     // signed
    let dy = ye-ys;     // signed
    let d = Math.sqrt(dx*dx+dy*dy);
    let r = 0.25*d;      // feather length
    let x1 = xe -r*Math.cos(ang1);
    let y1 = ye -r*Math.sin(ang1);    
    let x2 = xe -r*Math.cos(ang2);
    let y2 = ye -r*Math.sin(ang2);
    // draw triangle tip end
    let xt = xe + width*Math.cos(ang);
    let yt = ye + width*Math.sin(ang);
    ctx.fillStyle = "black"
    ctx.beginPath();
    ctx.moveTo(xt,yt);
    ctx.lineTo(x1,y1);
    ctx.lineTo(x2,y2);
    ctx.closePath();
    ctx.fill();
}

// drawGravity =================================================================
function drawGravity(ctx,xC,yC) {
    drawArrow(ctx,xC,yC,xC,yC+40, 1.5,"black",9);
    ctx.beginPath();
    ctx.arc(xC,yC,3,0,2*Math.PI,true);
    ctx.fillStyle = 'black';
    ctx.fill();
    ctx.textAlign = "right";
    ctx.font = "bold 14px Arial";
    ctx.fillStyle = "black";
    ctx.fillText("g",xC-5,yC+20);
}

// drawSupport =================================================================
function drawSupport(ctx,xs,ys,xe,ye, h, loc) {
    // h: ht of gray line, loc: t/b for top/bottom
    ctx.strokeStyle = 'black';       // support base line fixed at 4
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(xs,ys);
    ctx.lineTo(xe,ye);
    ctx.stroke();

    let offset = 2 +h/2;     // default is bottom
    if (loc === 't'){ offset = -1*offset; }
    ctx.strokeStyle = 'gray';       // support height is 'h'
    ctx.lineCap = "butt";
    ctx.lineWidth = h;
    ctx.beginPath();
    ctx.moveTo(xs,ys +offset);
    ctx.lineTo(xe,ye +offset);
    ctx.stroke();
}

// end of file =============================================================== /
