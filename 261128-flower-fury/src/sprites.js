(function (FF) {
  'use strict';

  const S = FF.Sketch;

  // ------------------------------------------------------------------
  // 1. CUP-KID PLAYER (faithful to Graham's drawing)
  // ------------------------------------------------------------------
  function drawPlayer(ctx, p, time) {
    if (p.invulnTimer > 0 && Math.floor(time * 20) % 2 === 0 && !p.dashing) {
      ctx.save();
      ctx.globalAlpha = 0.42;
      renderPlayerBody(ctx, p, time);
      ctx.restore();
      return;
    }
    renderPlayerBody(ctx, p, time);
  }

  function renderPlayerBody(ctx, p, time) {
    const facing = p.facing || 1;
    const running = p.onGround && Math.abs(p.vx) > 20 && !p.aimLocked;
    const runCycle = running ? time * 14 : 0;
    const bobY = running ? Math.abs(Math.sin(runCycle)) * -4.5 : Math.sin(time * 4.5) * 1.6;
    const squashX = p.squashX || 1;
    const squashY = p.squashY || 1;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(squashX * 1.12, squashY * 1.12);

    // Subtle ground contact shadow when near ground
    if (p.onGround) {
      S.ellipse(ctx, 0, 2, 22, 5, {
        fill: 'rgba(22,22,22,0.14)',
        stroke: 'none',
        seed: 101
      });
    }

    // Dashing aerodynamic lines
    if (p.dashing) {
      for (let i = 0; i < 4; i++) {
        const ly = -18 - i * 18;
        S.line(ctx, -facing * 18, ly, -facing * (48 + i * 7), ly, {
          width: 2.6,
          seed: 120 + i
        });
      }
    }

    // --- Legs & Oval Shoes ---
    const legSwing = running ? Math.sin(runCycle) * 13 : (p.onGround ? 0 : 7);
    const leftHipX = -8;
    const rightHipX = 8;

    // Back leg
    drawLeg(ctx, leftHipX, -29 + bobY * 0.4, leftHipX - legSwing * 0.85, -3 + (running ? Math.max(0, -Math.cos(runCycle)) * -8 : 0), facing, 201);
    // Front leg
    drawLeg(ctx, rightHipX, -29 + bobY * 0.4, rightHipX + legSwing * 0.85, -3 + (running ? Math.max(0, Math.cos(runCycle)) * -8 : 0), facing, 211);

    // --- Back Arm (slightly bent behind body, just like the drawing) ---
    ctx.save();
    ctx.translate(-facing * 14, -50 + bobY);
    const backSwing = running ? Math.sin(runCycle + Math.PI) * 0.35 : Math.sin(time * 3.5) * 0.08;
    ctx.rotate(facing * (0.45 + backSwing));
    S.poly(
      ctx,
      [
        [0, -4],
        [-facing * 20, 4],
        [-facing * 24, 12],
        [-facing * 15, 16],
        [0, 6]
      ],
      { closed: true, fill: S.PAPER, width: 2.8, seed: 221 }
    );
    ctx.restore();

    // --- Torso (rounded bean/cup body) ---
    S.poly(
      ctx,
      [
        [-14, -60 + bobY],
        [14, -60 + bobY],
        [18, -42 + bobY],
        [13, -27 + bobY],
        [-13, -27 + bobY],
        [-18, -42 + bobY]
      ],
      { closed: true, fill: S.PAPER, width: 3.1, seed: 231, jitter: 1.3 }
    );

    // --- Cup Head + Bent Striped Straw ---
    const headY = -75 + bobY;
    const headTilt = p.dashing ? facing * 0.16 : (running ? Math.sin(runCycle * 2) * 0.03 : 0);

    ctx.save();
    ctx.translate(0, headY);
    ctx.rotate(headTilt);

    // Bent Striped Straw sticking out the top-back of the cup head (just like Graham's drawing!)
    drawStripedStraw(ctx, facing, time, running);

    // Cup Head silhouette: flat rim on top, rounded U-bowl bottom
    const cupPts = [
      [-23, -15],
      [23, -15],
      [22, -2],
      [17, 10],
      [8, 16],
      [-8, 16],
      [-17, 10],
      [-22, -2]
    ];
    S.poly(ctx, cupPts, { closed: true, fill: S.PAPER, width: 3.3, seed: 241, jitter: 1.2 });

    // Face details shifted slightly toward facing direction
    const faceOffX = facing * 3;
    if (p.hurtTimer > 0) {
      // Startled > < eyes and O mouth
      S.line(ctx, faceOffX - 10, -8, faceOffX - 4, -4, { width: 2.8, seed: 251 });
      S.line(ctx, faceOffX - 4, -4, faceOffX - 10, 0, { width: 2.8, seed: 252 });
      S.line(ctx, faceOffX + 10, -8, faceOffX + 4, -4, { width: 2.8, seed: 253 });
      S.line(ctx, faceOffX + 4, -4, faceOffX + 10, 0, { width: 2.8, seed: 254 });
      S.circle(ctx, faceOffX, 7, 5, { fill: S.PAPER, width: 2.6, seed: 255 });
    } else if (p.victory) {
      // Joyful cheering face!
      S.line(ctx, faceOffX - 6, -9, faceOffX - 6, -1, { width: 3, seed: 261 });
      S.line(ctx, faceOffX + 6, -9, faceOffX + 6, -1, { width: 3, seed: 262 });
      S.ellipse(ctx, faceOffX, 5, 11, 7, {
        startAngle: 0.05,
        endAngle: Math.PI - 0.05,
        closed: true,
        fill: S.INK,
        width: 2.6,
        seed: 263
      });
    } else {
      // Iconic vertical || eyes & big happy curved smile from the drawing!
      S.line(ctx, faceOffX - 6, -10, faceOffX - 6, -1, { width: 3.1, seed: 271, jitter: 0.6 });
      S.line(ctx, faceOffX + 6, -10, faceOffX + 6, -1, { width: 3.1, seed: 272, jitter: 0.6 });
      S.ellipse(ctx, faceOffX, 1, 13, 10, {
        startAngle: 0.2,
        endAngle: Math.PI - 0.2,
        width: 2.9,
        seed: 273,
        jitter: 0.7
      });
    }
    ctx.restore();

    // --- Finger-Gun Front Arm ---
    const aimAngle = p.aimAngle !== undefined ? p.aimAngle : (facing === 1 ? 0 : Math.PI);
    ctx.save();
    ctx.translate(facing * 12, -50 + bobY);
    ctx.rotate(aimAngle);
    // Keep thumb pointing up when aiming to the left!
    if (Math.cos(aimAngle) < 0) {
      ctx.scale(1, -1);
    }

    // Sleeve / arm extended
    S.poly(
      ctx,
      [
        [-2, -6],
        [24, -6],
        [26, -13], // thumb up!
        [30, -13],
        [30, -6],
        [39, -5],  // pointing index finger!
        [39, 0],
        [31, 1],
        [32, 6],   // curled middle/ring fingers
        [25, 8],
        [-2, 7]
      ],
      { closed: true, fill: S.PAPER, width: 2.8, seed: 281, jitter: 0.9 }
    );

    // Little fingertip muzzle flash ticks (exact match to Graham's drawing!)
    if (p.shootFlash > 0) {
      S.line(ctx, 43, -3, 52, -3, { width: 2.6, seed: 291, jitter: 0.7 });
      S.line(ctx, 42, -9, 50, -14, { width: 2.4, seed: 292, jitter: 0.7 });
      S.line(ctx, 42, 3, 50, 8, { width: 2.4, seed: 293, jitter: 0.7 });
    }
    ctx.restore();

    ctx.restore();
  }

  function drawLeg(ctx, hx, hy, fx, fy, facing, seed) {
    // Straight rectangular cartoon leg + oval shoe
    const dx = fx - hx;
    const dy = fy - hy;
    const len = Math.max(8, Math.hypot(dx, dy));
    const nx = (-dy / len) * 4.5;
    const ny = (dx / len) * 4.5;
    S.poly(
      ctx,
      [
        [hx - nx, hy - ny],
        [hx + nx, hy + ny],
        [fx + nx, fy + ny],
        [fx - nx, fy - ny]
      ],
      { closed: true, fill: S.PAPER, width: 2.8, seed: seed, jitter: 0.9 }
    );
    S.ellipse(ctx, fx + facing * 4, fy + 2, 11, 5.5, {
      fill: S.PAPER,
      width: 2.8,
      seed: seed + 5,
      jitter: 0.8
    });
  }

  function drawStripedStraw(ctx, facing, time, running) {
    // Sticks out top-back corner (top-right in drawing when facing left!)
    const dir = -facing; // back side of head like the drawing!
    const bob = Math.sin(time * (running ? 16 : 5)) * 1.4;
    const p0x = dir * 6;
    const p0y = -15;
    const p1x = dir * 19;
    const p1y = -32 + bob;
    const p2x = dir * 28;
    const p2y = -24 + bob;

    // Straw outer silhouette (two segments bent sharply)
    const w = 4.2;
    S.poly(
      ctx,
      [
        [p0x - w, p0y],
        [p1x - w * 0.5, p1y - w],
        [p1x + w * 0.8, p1y - w * 0.6],
        [p2x + w * 0.6, p2y - w * 0.7],
        [p2x - w * 0.6, p2y + w * 0.8],
        [p1x, p1y + w * 0.9],
        [p0x + w, p0y]
      ],
      { closed: true, fill: S.PAPER, width: 2.6, seed: 245, jitter: 0.8 }
    );

    // Candy-stripe bars across the straw
    for (let i = 1; i <= 3; i++) {
      const t = i / 4;
      const sx = p0x + (p1x - p0x) * t;
      const sy = p0y + (p1y - p0y) * t;
      S.line(ctx, sx - 3.6, sy - 2.4, sx + 3.6, sy + 2.4, { width: 2.2, seed: 246 + i, jitter: 0.4 });
    }
    const mx = (p1x + p2x) * 0.5;
    const my = (p1y + p2y) * 0.5;
    S.line(ctx, mx - 2.5, my - 3.5, mx + 2.5, my + 3.5, { width: 2.2, seed: 250, jitter: 0.4 });
  }

  // ------------------------------------------------------------------
  // 2. FINGER-GUN RECTANGLE DASH BULLETS & SUPER BLAST
  // ------------------------------------------------------------------
  function drawBullet(ctx, b) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(Math.atan2(b.vy, b.vx));

    if (b.isSuper) {
      // Giant hand-drawn Cuphead-style Mega Straw Blast!
      const pulse = 1 + Math.sin(b.age * 28) * 0.08;
      ctx.scale(pulse, pulse);
      // Outer shockwave rings
      S.ellipse(ctx, -18, 0, 14, 34, { fill: 'none', width: 2.8, seed: b.seed + 1 });
      S.ellipse(ctx, -36, 0, 10, 26, { fill: 'none', width: 2.2, seed: b.seed + 2 });
      // Giant hollow double-walled comet dash
      S.poly(
        ctx,
        [
          [-32, -24],
          [20, -22],
          [40, 0],
          [20, 22],
          [-32, 24],
          [-22, 0]
        ],
        { closed: true, fill: S.PAPER, width: 4, seed: b.seed + 3, jitter: 2.2 }
      );
      S.poly(
        ctx,
        [
          [-16, -11],
          [14, -10],
          [24, 0],
          [14, 10],
          [-16, 11]
        ],
        { closed: true, fill: S.INK, width: 2.5, seed: b.seed + 4 }
      );
      // Speed streaks
      S.line(ctx, -56, -16, -26, -16, { width: 2.5, seed: b.seed + 5 });
      S.line(ctx, -64, 0, -28, 0, { width: 3, seed: b.seed + 6 });
      S.line(ctx, -56, 16, -26, 16, { width: 2.5, seed: b.seed + 7 });
    } else {
      // Exact rectangular dash bullet from Graham's drawing!
      S.rect(ctx, -12, -4.5, 24, 9, {
        fill: S.PAPER,
        width: 2.7,
        seed: b.seed,
        jitter: 0.9
      });
      // Tiny trailing speed tick
      S.line(ctx, -20, 0, -15, 0, { width: 2, seed: b.seed + 11, jitter: 0.5 });
    }
    ctx.restore();
  }

  // ------------------------------------------------------------------
  // 3. FLOATING BOWL PLATFORM WITH '+' STEM (exact match!)
  // ------------------------------------------------------------------
  function drawBowlPlatform(ctx, plat, time) {
    const bob = plat.bobAmp ? Math.sin(time * (plat.bobSpeed || 2.1) + (plat.bobPhase || 0)) * plat.bobAmp : 0;
    const x = plat.x;
    const y = plat.y + bob;
    const w = plat.w;
    const cx = x + w * 0.5;
    const depth = plat.depth || 42;

    // Rounded D-bowl shape: flat top, smooth U-shaped bottom
    const pts = [[x, y], [x + w, y]];
    const steps = 12;
    for (let i = 1; i < steps; i++) {
      const a = (i / steps) * Math.PI;
      pts.push([
        cx + Math.cos(a) * (w * 0.5),
        y + Math.sin(a) * depth
      ]);
    }
    S.poly(ctx, pts, {
      closed: true,
      fill: S.PAPER,
      width: 3.4,
      seed: plat.seed || 301,
      jitter: 1.3
    });

    // Subtle double top rim so standable surface reads crisply
    S.line(ctx, x + 5, y + 3.5, x + w - 5, y + 3.5, {
      stroke: S.INK_MID,
      width: 1.6,
      seed: (plat.seed || 301) + 4,
      jitter: 0.7
    });

    // Iconic '+' stem hanging under the bowl!
    const stemTop = y + depth;
    const stemBot = stemTop + 26;
    S.line(ctx, cx, stemTop, cx, stemBot, { width: 3.1, seed: (plat.seed || 301) + 8, jitter: 0.9 });
    S.line(ctx, cx - 12, stemTop + 14, cx + 12, stemTop + 14, { width: 3.1, seed: (plat.seed || 301) + 12, jitter: 0.9 });
  }

  // ------------------------------------------------------------------
  // 4. FLOATING CHOMPER CUBE (jagged teeth box from drawing!)
  // ------------------------------------------------------------------
  function drawChomper(ctx, e, time) {
    const snap = Math.sin(time * 7.5 + (e.seed || 0));
    const openAmt = 0.35 + (snap + 1) * 0.32; // jaws open & shut
    const halfW = (e.w || 46) * 0.5;
    const halfH = (e.h || 44) * 0.5;
    const hit = e.hitFlash > 0;

    ctx.save();
    ctx.translate(e.x, e.y);
    ctx.rotate(Math.sin(time * 4 + e.seed) * 0.08);

    // Outer boxy rounded frame
    S.poly(
      ctx,
      [
        [-halfW, -halfH],
        [halfW, -halfH],
        [halfW + 3, 0],
        [halfW, halfH],
        [-halfW, halfH],
        [-halfW - 3, 0]
      ],
      {
        closed: true,
        fill: hit ? S.INK : S.PAPER,
        stroke: hit ? S.PAPER : S.INK,
        width: 3.2,
        seed: e.seed || 401,
        jitter: 1.3
      }
    );

    const strokeCol = hit ? S.PAPER : S.INK;
    // Top jagged teeth \/\/\/
    const toothCount = 3;
    const innerL = -halfW + 6;
    const innerR = halfW - 6;
    const span = innerR - innerL;
    const topY = -halfH + 4;
    const botY = halfH - 4;
    const biteDepth = 10 + (1 - openAmt) * 10;

    const topPts = [[innerL, topY]];
    for (let i = 0; i < toothCount; i++) {
      const xMid = innerL + ((i + 0.5) / toothCount) * span;
      const xEnd = innerL + ((i + 1) / toothCount) * span;
      topPts.push([xMid, topY + biteDepth]);
      topPts.push([xEnd, topY]);
    }
    S.poly(ctx, topPts, { stroke: strokeCol, width: 2.7, seed: e.seed + 10, jitter: 0.9 });

    // Bottom jagged teeth /\/\/\
    const botPts = [[innerL, botY]];
    for (let i = 0; i < toothCount; i++) {
      const xMid = innerL + ((i + 0.5) / toothCount) * span;
      const xEnd = innerL + ((i + 1) / toothCount) * span;
      botPts.push([xMid, botY - biteDepth]);
      botPts.push([xEnd, botY]);
    }
    S.poly(ctx, botPts, { stroke: strokeCol, width: 2.7, seed: e.seed + 20, jitter: 0.9 });

    // Little comic chomp accent lines when jaws snap shut
    if (openAmt < 0.48) {
      S.line(ctx, -halfW - 10, -8, -halfW - 5, -5, { width: 2, seed: e.seed + 31 });
      S.line(ctx, halfW + 10, 8, halfW + 5, 5, { width: 2, seed: e.seed + 32 });
    }

    ctx.restore();
  }

  // ------------------------------------------------------------------
  // 5. WINGED SEED POD / FLUTTER-NUT (top-center of drawing!)
  // ------------------------------------------------------------------
  function drawWingedSeed(ctx, e, time) {
    const flap = Math.sin(time * 12 + (e.seed || 0)) * 0.32;
    const hit = e.hitFlash > 0;
    const strokeCol = hit ? S.PAPER : S.INK;
    const fillCol = hit ? S.INK : S.PAPER;

    ctx.save();
    ctx.translate(e.x, e.y);

    // Left & Right Curved Striped Wings
    [-1, 1].forEach((side, idx) => {
      ctx.save();
      ctx.translate(side * 24, -4);
      ctx.rotate(side * (-0.52 + flap));
      // Wing blade shape
      S.poly(
        ctx,
        [
          [0, -6],
          [side * 28, -14],
          [side * 38, -22],
          [side * 36, -6],
          [side * 20, 4],
          [0, 6]
        ],
        {
          closed: true,
          fill: fillCol,
          stroke: strokeCol,
          width: 2.8,
          seed: (e.seed || 501) + idx * 17,
          jitter: 1.1
        }
      );
      // Stripes across wing (exact detail from drawing!)
      for (let s = 1; s <= 4; s++) {
        const t = s / 5;
        const wx = side * (t * 34);
        const wy = -t * 14;
        S.line(ctx, wx - side * 2, wy - 7, wx + side * 2, wy + 5, {
          stroke: strokeCol,
          width: 2.1,
          seed: (e.seed || 501) + idx * 40 + s,
          jitter: 0.6
        });
      }
      ctx.restore();
    });

    // Central cracked-vein oval seed pod body
    S.ellipse(ctx, 0, 0, 30, 17, {
      fill: fillCol,
      stroke: strokeCol,
      width: 3.1,
      seed: (e.seed || 501) + 99,
      jitter: 1.2
    });

    // Cracked shell vein lines inside the seed pod (straight from Graham's drawing!)
    S.poly(ctx, [[-24, -2], [-10, 5], [2, -4], [14, 4], [25, -3]], {
      stroke: strokeCol,
      width: 2.2,
      seed: (e.seed || 501) + 111,
      jitter: 0.8
    });
    S.poly(ctx, [[-12, -13], [-6, -2], [-12, 12]], {
      stroke: strokeCol,
      width: 1.9,
      seed: (e.seed || 501) + 115,
      jitter: 0.7
    });
    S.poly(ctx, [[10, -13], [5, 0], [12, 13]], {
      stroke: strokeCol,
      width: 1.9,
      seed: (e.seed || 501) + 119,
      jitter: 0.7
    });

    ctx.restore();
  }

  // ------------------------------------------------------------------
  // 6. SCRIBBLED DARK SPIKE / SHADOW-VINE PILLAR (left side of drawing!)
  // ------------------------------------------------------------------
  function drawScribbleSpire(ctx, spire, time) {
    const baseY = spire.baseY;
    const curH = spire.currentHeight !== undefined ? spire.currentHeight : spire.height;
    const halfW = (spire.width || 96) * 0.5;
    const cx = spire.x;

    // Telegraph rumble warning before erupting
    if (spire.state === 'warning') {
      const pulse = Math.sin(time * 24) * 0.5 + 0.5;
      // Dashed warning silhouette showing where spire will shoot up!
      ctx.save();
      ctx.setLineDash([9, 8]);
      ctx.strokeStyle = S.INK_MID;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx, baseY - spire.height * 0.72);
      ctx.lineTo(cx + halfW * 0.8, baseY);
      ctx.lineTo(cx - halfW * 0.8, baseY);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Bubbling ink scribble mound at the base
      const moundH = 20 + pulse * 14;
      S.scribbleTriangle(ctx, cx, baseY - moundH, cx - halfW * 0.75, cx + halfW * 0.75, baseY, {
        seed: spire.seed || 601,
        strokes: 16,
        scribbleWidth: 2.6
      });

      // Clear hand-drawn "!" badge above rumble
      S.circle(ctx, cx, baseY - 56 - pulse * 6, 16, { fill: S.PAPER, width: 2.8, seed: spire.seed + 5 });
      S.text(ctx, '!', cx, baseY - 55 - pulse * 6, { size: 22 });
      return;
    }

    if (curH <= 4) return;

    const hit = spire.hitFlash > 0;
    const apexX = cx + Math.sin(time * 9 + (spire.seed || 0)) * 4;
    const apexY = baseY - curH;

    S.scribbleTriangle(ctx, apexX, apexY, cx - halfW, cx + halfW, baseY, {
      seed: spire.seed || 601,
      strokes: Math.max(24, Math.floor(curH * 0.24)),
      scribbleWidth: hit ? 1.8 : 3.0,
      stroke: hit ? S.INK_MID : S.INK,
      underfill: hit ? 'rgba(246, 243, 234, 0.75)' : 'rgba(20, 20, 20, 0.28)'
    });

    // Optional crack indicators when a destructible bramble is damaged
    if (spire.destructible && spire.hp < spire.maxHp) {
      const dmgFrac = 1 - spire.hp / spire.maxHp;
      const crackCount = Math.ceil(dmgFrac * 3);
      for (let i = 0; i < crackCount; i++) {
        const cy = baseY - curH * (0.28 + i * 0.22);
        S.poly(
          ctx,
          [
            [cx - halfW * 0.45, cy - 8],
            [cx - 4, cy + 4],
            [cx + 6, cy - 5],
            [cx + halfW * 0.45, cy + 7]
          ],
          { stroke: S.PAPER, width: 3.4, seed: spire.seed + 70 + i }
        );
      }
    }
  }

  // ------------------------------------------------------------------
  // 7. WIGGLING CURVING VINE (beside sunflower in drawing!)
  // ------------------------------------------------------------------
  function drawWigglingVine(ctx, vine, time) {
    const h = vine.currentHeight !== undefined ? vine.currentHeight : vine.height;
    if (h <= 4) return;
    const sway = Math.sin(time * 3.4 + (vine.seed || 0)) * 16;
    const baseY = vine.baseY;
    const x = vine.x;
    const hit = vine.hitFlash > 0;
    const fill = hit ? S.INK : S.PAPER;
    const stroke = hit ? S.PAPER : S.INK;

    const leftSide = [];
    const rightSide = [];
    const segs = 10;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const vy = baseY - t * h;
      const curve = Math.sin(t * Math.PI * 1.65) * (sway + 12 * (vine.curveDir || 1)) + Math.sin(t * Math.PI) * (vine.curveDir || 1) * 16;
      const halfThick = (1 - t * 0.48) * 11;
      leftSide.push([x + curve - halfThick, vy]);
      rightSide.unshift([x + curve + halfThick, vy]);
    }
    // Rounded curled bud tip
    const tipX = x + Math.sin(1.65 * Math.PI) * (sway + 12 * (vine.curveDir || 1));
    const tipY = baseY - h;
    S.poly(ctx, leftSide.concat(rightSide), {
      closed: true,
      fill,
      stroke,
      width: 3,
      seed: vine.seed || 701,
      jitter: 1.1
    });
    S.circle(ctx, tipX, tipY - 3, 9, {
      fill,
      stroke,
      width: 2.8,
      seed: (vine.seed || 701) + 7
    });
  }

  // ------------------------------------------------------------------
  // 8. GIANT SUNFLOWER BOSS — "FLOWER FURY" (right side of drawing!)
  // ------------------------------------------------------------------
  function drawFlowerBoss(ctx, boss, time) {
    const baseX = boss.baseX;
    const baseY = boss.baseY;
    const headX = boss.headX;
    const headY = boss.headY;
    const headR = boss.headRadius || 76;
    const hit = boss.hitFlash > 0;
    const fillCol = hit ? S.INK : S.PAPER;
    const strokeCol = hit ? S.PAPER : S.INK;

    // --- Tall Thorny Stem connecting base to head ---
    const stemSegs = 10;
    const leftPts = [];
    const rightPts = [];
    const stemHalfW = 10;
    const ctrlX = (baseX + headX) * 0.5 + Math.sin(time * 2.8) * 14;
    const ctrlY = (baseY + headY) * 0.5;

    for (let i = 0; i <= stemSegs; i++) {
      const t = i / stemSegs;
      const inv = 1 - t;
      const sx = inv * inv * baseX + 2 * inv * t * ctrlX + t * t * headX;
      const sy = inv * inv * baseY + 2 * inv * t * ctrlY + t * t * headY;
      leftPts.push([sx - stemHalfW, sy]);
      rightPts.unshift([sx + stemHalfW, sy]);

      // Sharp triangular thorns sticking out the left side of the stem (EXACTLY like Graham's drawing!)
      if (i > 0 && i < stemSegs) {
        const thornLen = i % 2 === 0 ? 22 : 17;
        const side = -1; // pointing left toward player just like the drawing!
        S.poly(
          ctx,
          [
            [sx - stemHalfW, sy - 9],
            [sx - stemHalfW + side * thornLen, sy],
            [sx - stemHalfW, sy + 9]
          ],
          {
            closed: true,
            fill: fillCol,
            stroke: strokeCol,
            width: 2.7,
            seed: 810 + i * 7,
            jitter: 1.0
          }
        );
      }
    }
    S.poly(ctx, leftPts.concat(rightPts), {
      closed: true,
      fill: fillCol,
      stroke: strokeCol,
      width: 3.3,
      seed: 801,
      jitter: 1.3
    });

    // --- Scalloped Flower Petals around head ---
    ctx.save();
    ctx.translate(headX, headY);
    const petalRot = boss.state === 'ko'
      ? Math.sin(time * 3) * 0.1
      : Math.sin(time * 2.4) * 0.08;
    ctx.rotate(petalRot);

    const petalCount = 14;
    for (let i = 0; i < petalCount; i++) {
      const a = (i / petalCount) * Math.PI * 2;
      const droop = boss.state === 'ko' ? 0.82 : 1;
      const px = Math.cos(a) * (headR + 14) * droop;
      const py = Math.sin(a) * (headR + 14) * droop;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(a);
      S.ellipse(ctx, 4, 0, 24, 17, {
        fill: fillCol,
        stroke: strokeCol,
        width: 3.1,
        seed: 850 + i * 5,
        jitter: 1.2
      });
      ctx.restore();
    }

    // --- Big Round Face ---
    S.circle(ctx, 0, 0, headR, {
      fill: fillCol,
      stroke: strokeCol,
      width: 3.6,
      seed: 899,
      jitter: 1.4
    });

    // --- Expressive Face (always echoing Graham's iconic || eyes & wide grin!) ---
    const expr = boss.expression || 'happy';
    if (expr === 'ko') {
      // Dizzy cartoon spiral eyes (@ @) + wobbly tongue-out mouth!
      drawSpiral(ctx, -22, -16, 15, strokeCol, 910);
      drawSpiral(ctx, 20, -16, 15, strokeCol, 920);
      S.poly(
        ctx,
        [[-30, 22], [-15, 14], [0, 26], [15, 14], [30, 22]],
        { stroke: strokeCol, width: 3.4, seed: 930 }
      );
      // Orbiting dizzy stars above head
      for (let i = 0; i < 3; i++) {
        const sa = time * 4 + (i * Math.PI * 2) / 3;
        drawMiniStar(ctx, Math.cos(sa) * 58, -headR - 28 + Math.sin(sa) * 14, 11, S.INK, 940 + i);
      }
    } else if (expr === 'windup' || expr === 'spit') {
      // Mischievous tilted brows + open O mouth firing!
      S.line(ctx, -28, -32, -8, -22, { stroke: strokeCol, width: 3.6, seed: 951 });
      S.line(ctx, 28, -32, 8, -22, { stroke: strokeCol, width: 3.6, seed: 952 });
      S.line(ctx, -16, -20, -16, -2, { stroke: strokeCol, width: 4.2, seed: 953 });
      S.line(ctx, 16, -20, 16, -2, { stroke: strokeCol, width: 4.2, seed: 954 });
      S.ellipse(ctx, 0, 26, 22, 18, {
        fill: hit ? S.PAPER : S.INK,
        stroke: strokeCol,
        width: 3.2,
        seed: 955
      });
      // Action / windup comic burst lines around petals
      S.burst(ctx, 0, 0, headR + 40, headR + 58, 8, {
        stroke: S.INK,
        width: 2.6,
        rotation: time * 2,
        seed: 958
      });
    } else if (expr === 'phase2' || expr === 'lunge') {
      // Phase 2 mischievous grin: angled eyebrows + iconic || eyes + HUGE grinning mouth!
      S.line(ctx, -32, -32, -8, -24, { stroke: strokeCol, width: 3.6, seed: 961 });
      S.line(ctx, 32, -32, 8, -24, { stroke: strokeCol, width: 3.6, seed: 962 });
      S.line(ctx, -16, -22, -16, -2, { stroke: strokeCol, width: 4.4, seed: 963 });
      S.line(ctx, 16, -22, 16, -2, { stroke: strokeCol, width: 4.4, seed: 964 });
      // Huge wide mischievous grin with vertical smile lines
      S.ellipse(ctx, 0, 10, 44, 34, {
        startAngle: 0.12,
        endAngle: Math.PI - 0.12,
        closed: true,
        fill: hit ? S.INK : S.PAPER,
        stroke: strokeCol,
        width: 3.6,
        seed: 965
      });
      // Cartoon teeth lines
      S.line(ctx, -18, 13, -18, 40, { stroke: strokeCol, width: 2.2, seed: 966 });
      S.line(ctx, 0, 13, 0, 43, { stroke: strokeCol, width: 2.2, seed: 967 });
      S.line(ctx, 18, 13, 18, 40, { stroke: strokeCol, width: 2.2, seed: 968 });
    } else {
      // Iconic Happy Smiling Sunflower straight from Graham's drawing!
      S.line(ctx, -14, -26, -14, -4, { stroke: strokeCol, width: 4.4, seed: 971, jitter: 0.7 });
      S.line(ctx, 14, -26, 14, -4, { stroke: strokeCol, width: 4.4, seed: 972, jitter: 0.7 });
      S.ellipse(ctx, 0, 4, 42, 34, {
        startAngle: 0.15,
        endAngle: Math.PI - 0.15,
        stroke: strokeCol,
        width: 4,
        seed: 973,
        jitter: 1.0
      });
    }

    ctx.restore();
  }

  function drawSpiral(ctx, cx, cy, maxR, stroke, seed) {
    const pts = [];
    const steps = 22;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = t * Math.PI * 4.5;
      const r = t * maxR;
      pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    S.poly(ctx, pts, { stroke, width: 2.7, seed, jitter: 0.5 });
  }

  function drawMiniStar(ctx, cx, cy, r, fill, seed) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI * 0.5;
      const rad = i % 2 === 0 ? r : r * 0.44;
      pts.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad]);
    }
    S.poly(ctx, pts, { closed: true, fill: S.PAPER, stroke: fill || S.INK, width: 2.3, seed, jitter: 0.6 });
  }

  // ------------------------------------------------------------------
  // 9. PROJECTILES, PARRY STAR-SEEDS, COLLECTIBLES & STAGE PROPS
  // ------------------------------------------------------------------
  function drawEnemyProjectile(ctx, proj, time) {
    ctx.save();
    ctx.translate(proj.x, proj.y);

    if (proj.parryable) {
      // Unmistakable high-contrast B&W Parryable Star-Seed!
      const rot = time * 3.8 + (proj.seed || 0);
      const pulse = 1 + Math.sin(time * 10) * 0.1;
      ctx.scale(pulse, pulse);

      // Pulsing outer dashed halo
      ctx.save();
      ctx.rotate(-rot * 0.6);
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = S.INK;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, proj.r + 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Solid black star badge with bold white paper star core
      ctx.rotate(rot);
      const outer = [];
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const rad = i % 2 === 0 ? proj.r + 4 : proj.r * 0.56;
        outer.push([Math.cos(a) * rad, Math.sin(a) * rad]);
      }
      S.poly(ctx, outer, { closed: true, fill: S.INK, stroke: S.INK, width: 2.6, seed: proj.seed || 1001 });
      drawMiniStar(ctx, 0, 0, proj.r * 0.62, S.PAPER, (proj.seed || 1001) + 3);
    } else if (proj.kind === 'pollen') {
      // Fluffy hand-drawn dandelion/pollen puff
      S.circle(ctx, 0, 0, proj.r, { fill: S.PAPER, width: 2.6, seed: proj.seed || 1010 });
      S.burst(ctx, 0, 0, proj.r - 1, proj.r + 7, 8, {
        width: 1.9,
        rotation: time * 2,
        seed: (proj.seed || 1010) + 2
      });
      S.circle(ctx, 0, 0, 4, { fill: S.INK, stroke: 'none', seed: (proj.seed || 1010) + 4 });
    } else {
      // Falling hand-drawn seed teardrop
      const ang = Math.atan2(proj.vy, proj.vx) - Math.PI * 0.5;
      ctx.rotate(ang);
      S.poly(
        ctx,
        [
          [0, -proj.r - 4],
          [proj.r * 0.85, 2],
          [0, proj.r + 2],
          [-proj.r * 0.85, 2]
        ],
        { closed: true, fill: S.PAPER, width: 2.8, seed: proj.seed || 1020 }
      );
      S.line(ctx, 0, -proj.r + 2, 0, proj.r - 3, { width: 1.8, seed: (proj.seed || 1020) + 5 });
    }
    ctx.restore();
  }

  function drawCoin(ctx, c, time) {
    const bob = Math.sin(time * 4.5 + c.seed) * 5;
    const spinW = 0.55 + Math.abs(Math.cos(time * 3.2 + c.seed)) * 0.45;
    ctx.save();
    ctx.translate(c.x, c.y + bob);
    S.ellipse(ctx, 0, 0, 16 * spinW, 17, { fill: S.PAPER, width: 3, seed: c.seed });
    S.ellipse(ctx, 0, 0, 11 * spinW, 12, { fill: 'none', width: 1.6, seed: c.seed + 3 });
    if (spinW > 0.72) {
      drawMiniStar(ctx, 0, 0, 6.5, S.INK, c.seed + 7);
    }
    ctx.restore();
  }

  function drawHealCup(ctx, item, time) {
    const bob = Math.sin(time * 4 + item.seed) * 6;
    ctx.save();
    ctx.translate(item.x, item.y + bob);

    // Sparkle halo
    S.burst(ctx, 0, 0, 23, 30, 6, { width: 2, rotation: time * 1.4, seed: item.seed + 1 });
    // Mini Cup icon
    S.poly(
      ctx,
      [[-15, -11], [15, -11], [13, 6], [6, 13], [-6, 13], [-13, 6]],
      { closed: true, fill: S.PAPER, width: 2.9, seed: item.seed + 2 }
    );
    // Cute cup handle
    S.ellipse(ctx, 15, -2, 6, 7, { startAngle: -Math.PI * 0.5, endAngle: Math.PI * 0.5, width: 2.6, seed: item.seed + 3 });
    // Bold '+' heart cross inside
    S.line(ctx, 0, -6, 0, 7, { width: 3.2, seed: item.seed + 4 });
    S.line(ctx, -6, 0.5, 6, 0.5, { width: 3.2, seed: item.seed + 5 });

    ctx.restore();
  }

  function drawCheckpoint(ctx, cp, time) {
    const x = cp.x;
    const y = cp.y;
    // Wooden sketched flagpole
    S.line(ctx, x, y, x, y - 108, { width: 4, seed: 1101 });
    S.circle(ctx, x, y - 112, 6, { fill: S.PAPER, width: 2.6, seed: 1102 });

    const wave = cp.active ? Math.sin(time * 8) * 5 : 0;
    const flagY = cp.active ? y - 104 : y - 52;
    S.poly(
      ctx,
      [
        [x + 2, flagY],
        [x + 64, flagY + 14 + wave],
        [x + 2, flagY + 30]
      ],
      {
        closed: true,
        fill: cp.active ? S.INK : S.PAPER,
        width: 3,
        seed: 1105
      }
    );

    if (cp.active) {
      S.text(ctx, 'SAVE', x + 26, flagY + 15 + wave * 0.4, {
        size: 13,
        color: S.PAPER
      });
    }
  }

  // ------------------------------------------------------------------
  // 10. GROUND, THORNS & SKETCHBOOK BACKGROUND DOODLES
  // ------------------------------------------------------------------
  function drawBackground(ctx, w, h, camX, time, bossMode) {
    S.drawPaperBackground(ctx, w, h, camX);

    // Distant sketched notebook clouds (slow parallax 0.18)
    const cloudSpan = 420;
    const startCloud = Math.floor((camX * 0.18) / cloudSpan) - 1;
    for (let i = startCloud; i <= startCloud + 5; i++) {
      const cx = i * cloudSpan - camX * 0.18 + 160;
      const cy = 95 + ((Math.abs(i * 53) % 3) * 42) + Math.sin(time * 0.6 + i) * 4;
      drawDoodleCloud(ctx, cx, cy, 0.85 + (Math.abs(i * 17) % 3) * 0.18, 2000 + i * 11);
    }

    // Faint distant rolling sketchbook hills (parallax 0.35)
    const hillSpan = 520;
    const startHill = Math.floor((camX * 0.35) / hillSpan) - 1;
    ctx.save();
    for (let i = startHill; i <= startHill + 4; i++) {
      const hx = i * hillSpan - camX * 0.35;
      const hy = 590;
      const hh = 90 + (Math.abs(i * 37) % 3) * 34;
      S.ellipse(ctx, hx + hillSpan * 0.5, hy + 40, hillSpan * 0.56, hh + 40, {
        startAngle: Math.PI,
        endAngle: Math.PI * 2,
        stroke: S.INK_FAINT,
        width: 2.2,
        seed: 2200 + i * 13,
        jitter: 1.8
      });

      // Tiny background sketched wildflowers on hill crests
      const fx = hx + hillSpan * 0.5 + (i % 2 === 0 ? -40 : 60);
      const fy = hy - hh * 0.45;
      S.line(ctx, fx, fy + 24, fx, fy, { stroke: S.INK_FAINT, width: 1.7, seed: 2300 + i });
      S.circle(ctx, fx, fy - 4, 7, { stroke: S.INK_FAINT, width: 1.7, seed: 2301 + i });
    }

    // Midground faint wooden fence posts (parallax 0.55)
    if (!bossMode) {
      const postGap = 190;
      const startPost = Math.floor((camX * 0.55) / postGap) - 1;
      const fenceY = 582;
      S.line(ctx, 0, fenceY - 26, w, fenceY - 26, { stroke: S.INK_FAINT, width: 1.5, seed: 2401, jitter: 1.1 });
      S.line(ctx, 0, fenceY - 10, w, fenceY - 10, { stroke: S.INK_FAINT, width: 1.5, seed: 2402, jitter: 1.1 });
      for (let i = startPost; i <= startPost + 9; i++) {
        const px = i * postGap - camX * 0.55;
        S.rect(ctx, px - 5, fenceY - 40, 10, 44, {
          fill: 'none',
          stroke: S.INK_FAINT,
          width: 1.6,
          seed: 2420 + i
        });
      }
    }
    ctx.restore();
  }

  function drawDoodleCloud(ctx, cx, cy, scale, seed) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    S.poly(
      ctx,
      [
        [-58, 14],
        [-64, 0],
        [-48, -14],
        [-28, -12],
        [-14, -28],
        [14, -26],
        [28, -10],
        [52, -12],
        [62, 4],
        [50, 16],
        [-58, 14]
      ],
      {
        closed: true,
        fill: 'none',
        stroke: S.INK_FAINT,
        width: 2.2,
        seed,
        jitter: 1.5
      }
    );
    ctx.restore();
  }

  function drawGround(ctx, camX, viewW, groundY, thornZones, stageWidth) {
    const startX = Math.max(-100, Math.floor(camX / 80) * 80 - 80);
    const endX = Math.min(stageWidth + 200, camX + viewW + 160);

    // Fill paper below ground so underground parts stay crisp
    ctx.fillStyle = S.PAPER;
    ctx.fillRect(startX, groundY, endX - startX, 220);

    // Main wobbly hand-drawn ground line (matching bottom of Graham's drawing!)
    for (let x = startX; x < endX; x += 160) {
      S.line(ctx, x, groundY, x + 160, groundY, {
        width: 3.6,
        seed: 3000 + Math.floor(x / 160) * 7,
        jitter: 1.5
      });
    }

    // Subtle sketchbook grass tufts along safe ground
    for (let x = startX; x < endX; x += 44) {
      if (isInsideThorn(x, thornZones)) continue;
      const seed = 3400 + Math.floor(x / 44) * 13;
      const h = 11 + S.hash01(seed) * 11;
      const w = 12 + S.hash01(seed + 1) * 8;
      S.poly(
        ctx,
        [
          [x, groundY],
          [x + w * 0.5, groundY - h],
          [x + w, groundY]
        ],
        { stroke: S.INK_MID, width: 2.1, seed, jitter: 0.9 }
      );
    }

    // Spiky inked thorn patches (exact visual language of Graham's jagged ground spikes!)
    for (let z = 0; z < thornZones.length; z++) {
      const tz = thornZones[z];
      if (!tz.active) continue;
      if (tz.x2 < startX || tz.x1 > endX) continue;
      const grow = tz.grow !== undefined ? tz.grow : 1;
      if (grow <= 0.05) continue;

      const step = 28;
      const count = Math.max(2, Math.floor((tz.x2 - tz.x1) / step));
      const actualStep = (tz.x2 - tz.x1) / count;

      for (let i = 0; i < count; i++) {
        const tx = tz.x1 + i * actualStep;
        const seed = 3800 + z * 200 + i * 11;
        const th = (30 + S.hash01(seed) * 16) * grow;
        const lean = S.hashSigned(seed + 3) * 5;

        // Sharp dark-shaded thorn tooth
        S.poly(
          ctx,
          [
            [tx + 1, groundY],
            [tx + actualStep * 0.5 + lean, groundY - th],
            [tx + actualStep - 1, groundY]
          ],
          {
            closed: true,
            fill: S.PAPER,
            stroke: S.INK,
            width: 3.1,
            seed,
            jitter: 1.0
          }
        );
        // Dark inner hatch scribble inside each dangerous thorn so hazards pop from safe grass!
        S.line(ctx, tx + actualStep * 0.32, groundY - 3, tx + actualStep * 0.5 + lean * 0.7, groundY - th * 0.72, {
          width: 2.2,
          seed: seed + 19
        });
        S.line(ctx, tx + actualStep * 0.62, groundY - 3, tx + actualStep * 0.5 + lean * 0.7, groundY - th * 0.65, {
          width: 2.2,
          seed: seed + 23
        });
      }
    }

    // Subtle sketchy earth hash marks below the ground line
    for (let x = startX; x < endX; x += 68) {
      const seed = 4200 + Math.floor(x / 68) * 17;
      const yOff = 18 + S.hash01(seed) * 32;
      S.line(ctx, x, groundY + yOff, x + 22 + S.hash01(seed + 1) * 16, groundY + yOff + 2, {
        stroke: S.INK_FAINT,
        width: 1.6,
        seed
      });
    }
  }

  function isInsideThorn(x, thornZones) {
    for (let i = 0; i < thornZones.length; i++) {
      const tz = thornZones[i];
      if (tz.active && x >= tz.x1 - 14 && x <= tz.x2 + 14) return true;
    }
    return false;
  }

  function drawSignpost(ctx, sign) {
    const x = sign.x;
    const y = sign.y;
    const bw = sign.w || 195;
    const bh = sign.h || 58;
    // Wooden post
    S.line(ctx, x, y, x, y - 92, { width: 4, seed: sign.seed + 1 });
    // Sketchy wooden board
    S.rect(ctx, x - bw * 0.5, y - 92 - bh * 0.5, bw, bh, {
      fill: S.PAPER,
      width: 3,
      seed: sign.seed + 2
    });
    const lines = Array.isArray(sign.text) ? sign.text : [sign.text];
    lines.forEach((ln, idx) => {
      const ly = y - 92 + (idx - (lines.length - 1) * 0.5) * 20;
      S.text(ctx, ln, x, ly, { size: 15, color: S.INK });
    });
  }

  function drawSolidLedge(ctx, ledge) {
    // Elevated hand-drawn grassy earth shelf
    S.rect(ctx, ledge.x, ledge.y, ledge.w, ledge.h, {
      fill: S.PAPER,
      width: 3.4,
      seed: ledge.seed || 4500
    });
    S.hatchRect(ctx, ledge.x + 6, ledge.y + 12, ledge.w - 12, ledge.h - 18, {
      stroke: S.INK_FAINT,
      step: 16,
      width: 1.5,
      seed: (ledge.seed || 4500) + 5
    });
    // Little grass blades along ledge top
    for (let gx = ledge.x + 14; gx < ledge.x + ledge.w - 18; gx += 34) {
      S.poly(
        ctx,
        [
          [gx, ledge.y],
          [gx + 6, ledge.y - 11],
          [gx + 12, ledge.y]
        ],
        { stroke: S.INK_MID, width: 2, seed: 4600 + Math.floor(gx) }
      );
    }
  }

  FF.Sprites = {
    drawPlayer,
    drawBullet,
    drawBowlPlatform,
    drawChomper,
    drawWingedSeed,
    drawScribbleSpire,
    drawWigglingVine,
    drawFlowerBoss,
    drawEnemyProjectile,
    drawCoin,
    drawHealCup,
    drawCheckpoint,
    drawBackground,
    drawGround,
    drawSignpost,
    drawSolidLedge,
    drawMiniStar
  };
})(window.FlowerFury = window.FlowerFury || {});
