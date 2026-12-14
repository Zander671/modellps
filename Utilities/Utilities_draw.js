 'use strict';
// Utilities_draw --- 04/19/26 ------------------------------------------------
// Contents
// 1. drawArrow -- new internal version, no change in calling sequence
//      Avoids rotation of plane, computes directly
// 2. drawArc
// 3. drawBox -- filled or outline
// 4. drawDot -- includes border
// 5. drawLabel -- sets font style for model element labels
// 6. drawLine -- optional 'cap' argument added 2/9/26
// 7. drawText -- preferred (2/18/26)

// drawArrow -------------------------------------------------------------------
function drawArrow(ctx, fromX,fromY, toX,toY, arrowWidth,arrowColor,headlen) {
    ctx.lineWidth = arrowWidth;
    ctx.strokeStyle = arrowColor;
    const angle = Math.atan2(toY - fromY, toX - fromX);
    const anglePI6 = Math.PI/6;
    // draw main line
    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(toX, toY);
    ctx.stroke();
    if (headlen === 0) { return ;}  // no arrowheads needed

    ctx.lineWidth = 1.5;   // arrowhead thickness  
    // Draw the two lines that form the arrowhead at to point
    let head1 = Math.abs(headlen);
    ctx.lineTo(toX - head1 * Math.cos(angle - anglePI6), toY - head1 * Math.sin(angle - anglePI6));
    ctx.moveTo(toX, toY);
    ctx.lineTo(toX - head1 * Math.cos(angle + anglePI6), toY - head1 * Math.sin(angle + anglePI6));
    ctx.stroke();

    // Draw the two lines that form the arrowhead at from point
    if (headlen < 0) {
        let angle2 = angle - Math.PI;
        ctx.beginPath();            // draw main line
        ctx.moveTo(fromX, fromY);
        ctx.lineTo(fromX - head1 * Math.cos(angle2 - anglePI6), fromY - head1 * Math.sin(angle2 - anglePI6));
        ctx.moveTo(fromX, fromY);
        ctx.lineTo(fromX - head1 * Math.cos(angle2 + anglePI6), fromY - head1 * Math.sin(angle2 + anglePI6));
        ctx.stroke();
    }
    return ;
}
// drawArc ---------------------------------------------------------------------
function drawArc(ctx, xC,yC, radius,width,color, startAng,endAng,ccw, headLen) {
    // angle direction is positive cw, because y points down: canvas coords
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.arc(xC,yC, radius, startAng,endAng,ccw);    // draw unadorned arc
    ctx.stroke();
    if (headLen === 0) { return ; }
    
    let head = Math.abs(headLen);
    let wedgeAng = head/radius;     // length aspect
    let dr = 0.3*head;              // width aspect

    let ke = -1;    // if (ccw) false
    let ks = +1;    // if (ccw) false
    if (ccw) {
        ke = +1;
        ks = -1;
    }

    // arrowhead at end point
    let xend = xC + radius*Math.cos(endAng);
    let yend = yC + radius*Math.sin(endAng);
    let x1 = xC + (radius + dr) *Math.cos(endAng + ke*wedgeAng);
    let y1 = yC + (radius + dr) *Math.sin(endAng + ke*wedgeAng);
    let x2 = xC + (radius - dr) *Math.cos(endAng + ke*wedgeAng);
    let y2 = yC + (radius - dr) *Math.sin(endAng + ke*wedgeAng);
    ctx.beginPath();
    ctx.moveTo(x1,y1);
    ctx.lineTo(xend,yend);
    ctx.stroke();
    //ctx.moveTo(x2,y2);
    ctx.lineTo(x2,y2);
    ctx.stroke();
    if (headLen > 0) { return ; }

   // arrowhead at start point
    xend = xC + radius*Math.cos(startAng);
    yend = yC + radius*Math.sin(startAng);
    x1 = xC + (radius + dr) *Math.cos(startAng + ks*wedgeAng);
    y1 = yC + (radius + dr) *Math.sin(startAng + ks*wedgeAng);
    x2 = xC + (radius - dr) *Math.cos(startAng + ks*wedgeAng);
    y2 = yC + (radius - dr) *Math.sin(startAng + ks*wedgeAng);
    ctx.beginPath();
    ctx.moveTo(x1,y1);
    ctx.lineTo(xend,yend);
    ctx.stroke();
    //ctx.moveTo(x2,y2);
    ctx.lineTo(x2,y2);
    ctx.stroke();
    return ;
}
// drawBox ---------------------------------------------------------------------
function drawBox(ctx,x,y,w,h,color,line) {
    ctx.beginPath();
    if (line > 0) {
        ctx.lineWidth = line;
        ctx.strokeStyle = color;
        ctx.rect(x,y,w,h);
        ctx.stroke();
    } else {
        ctx.fillStyle = color;
        ctx.fillRect(x,y,w,h);
    }
    return ;
}
// drawDot ---------------------------------------------------------------------
function drawDot(ctx, xc,yc, r1, color1, r2, color2) {
    ctx.beginPath();
    ctx.arc(xc,yc,r1,0,2*Math.PI,true);
    ctx.fillStyle = color1;
    ctx.fill();
    if (r2>0) {
        ctx.beginPath();
        ctx.arc(xc,yc,r2,0,2*Math.PI,true);
        ctx.fillStyle = color2;
        ctx.fill();
    }
    return;
}
// drawLabel -------------------------------------------------------------------
function drawLabel(ctx,label,xs,yb,type) {
    // type: "model" or "coord"
    ctx.textAlign = "left";
    if (type=="model") {
        ctx.font = "14px Times New Roman";
    } else {
        ctx.font = "14px Arial";
    }
    ctx.fillStyle = "black";
    ctx.beginPath();
    ctx.fillText(label,xs,yb);
    return ;
}
// drawLine --------------------------------------------------------------------
function drawLine(ctx, xs, ys, xe, ye, W, color, cap) {
    let arglen = arguments.length;
    //console.log('arglen: '+arglen);
    if (arguments.length === 7) {
        ctx.lineCap = "butt";         // default
    } else {
        ctx.lineCap = cap;             // butt, square, round
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = W;
    ctx.beginPath();
    ctx.moveTo(xs, ys);
    ctx.lineTo(xe, ye);
    ctx.closePath();
    ctx.stroke();
}

// drawText --------------------------------------------------------------------
function drawText(ctx,text,x,y,textColor,backColor,h) {
    // x,y: lower left of text string; w,h: text width, height
    let w = ctx.measureText(text).width;
    //console.log('drawText text w h: '+text+', '+w+', '+h);
    ctx.clearRect( x-4,y-h-3,w+8,h+9 );
    ctx.beginPath();
    ctx.fillStyle = backColor;
    ctx.fillRect( x-4,y-h-3,w+8,h+9 );    // create space above and below
    ctx.fillStyle = textColor;
    ctx.fillText(text,x,y);
}

// end of file =============================================================== /
