(function (FF) {
  'use strict';

  // Stage 1 Finale Boss: "FLOWER FURY" (Giant Smiling Sunflower!)
  function createBoss(arenaX, groundY, difficulty) {
    const isClassic = difficulty === 'classic';
    const maxHp = isClassic ? 96 : 68;

    return {
      name: 'FLOWER FURY',
      arenaX,
      baseX: arenaX + 1090,
      baseY: groundY,
      restHeadX: arenaX + 1075,
      restHeadY: groundY - 268,
      headX: arenaX + 1075,
      headY: groundY + 120, // Rises up dramatically during intro!
      headRadius: 78,
      hp: maxHp,
      maxHp,
      phase: 1,
      state: 'dormant', // dormant | intro | idle | windup | attack | phase2_intro | ko
      expression: 'happy',
      stateTimer: 0,
      hitFlash: 0,
      lastAttack: '',
      attackName: '',
      attackData: {},
      difficulty: isClassic ? 'classic' : 'easy',
      phase2HealSpawned: false,
      active: false,
      koTimer: 0
    };
  }

  function startBoss(boss) {
    boss.active = true;
    boss.state = 'intro';
    boss.stateTimer = 1.6;
    boss.expression = 'happy';
  }

  function updateBoss(boss, dt, time, game) {
    if (!boss.active) return;
    if (boss.hitFlash > 0) boss.hitFlash = Math.max(0, boss.hitFlash - dt);

    const isClassic = boss.difficulty === 'classic';

    if (boss.state === 'ko') {
      boss.koTimer += dt;
      boss.expression = 'ko';
      // Gently droop downward
      const droopX = boss.restHeadX + Math.sin(time * 3.5) * 8;
      const droopY = Math.min(boss.baseY - 140, boss.restHeadY + 105);
      boss.headX += (droopX - boss.headX) * Math.min(1, dt * 3);
      boss.headY += (droopY - boss.headY) * Math.min(1, dt * 3);
      // Spawn cheerful floating petals occasionally
      if (Math.random() < dt * 7) {
        game.spawnPetal(
          boss.headX + (Math.random() - 0.5) * 140,
          boss.headY + (Math.random() - 0.5) * 100
        );
      }
      return;
    }

    // Check Phase 2 transition at 50% HP!
    if (boss.phase === 1 && boss.hp <= boss.maxHp * 0.5 && boss.state !== 'intro' && boss.state !== 'phase2_intro') {
      boss.phase = 2;
      boss.state = 'phase2_intro';
      boss.stateTimer = 1.55;
      boss.expression = 'phase2';
      boss.attackData = {};
      game.activateBossFloorThorns();
      game.addBanner('THORN FURY! HOP ON THE BOWLS!', 1.9);
      game.addShake(8, 0.35);
      FF.Audio.bossWarning();

      // Kid-friendly Easy mode bonus: toss a floating Heal Cup if player took damage
      if (!isClassic && !boss.phase2HealSpawned && game.player.hp < game.player.maxHp) {
        boss.phase2HealSpawned = true;
        game.stage.healCups.push({
          x: boss.arenaX + 488,
          y: 350,
          heal: 1,
          collected: false,
          seed: 7599
        });
      }
      return;
    }

    // Intro rise from the ground!
    if (boss.state === 'intro') {
      boss.stateTimer -= dt;
      const p = 1 - Math.max(0, boss.stateTimer / 1.6);
      const ease = 1 - Math.pow(1 - p, 3);
      boss.headX = boss.restHeadX;
      boss.headY = (boss.baseY + 110) + (boss.restHeadY - (boss.baseY + 110)) * ease;
      if (boss.stateTimer <= 0) {
        boss.state = 'idle';
        boss.stateTimer = isClassic ? 1.1 : 1.5;
      }
      return;
    }

    // Phase 2 transition celebration
    if (boss.state === 'phase2_intro') {
      boss.stateTimer -= dt;
      boss.headX = boss.restHeadX + Math.sin(time * 24) * 6;
      boss.headY = boss.restHeadY + Math.cos(time * 18) * 6;
      if (boss.stateTimer <= 0) {
        boss.state = 'idle';
        boss.stateTimer = isClassic ? 1.0 : 1.45;
      }
      return;
    }

    // Idle sway between attacks
    if (boss.state === 'idle') {
      boss.expression = boss.phase === 2 ? 'phase2' : 'happy';
      const swayX = boss.restHeadX + Math.sin(time * 2.1) * 18;
      const swayY = boss.restHeadY + Math.cos(time * 2.6) * 20;
      boss.headX += (swayX - boss.headX) * Math.min(1, dt * 6);
      boss.headY += (swayY - boss.headY) * Math.min(1, dt * 6);

      boss.stateTimer -= dt;
      if (boss.stateTimer <= 0) {
        chooseNextAttack(boss, game);
      }
      return;
    }

    // Windup telegraph
    if (boss.state === 'windup') {
      boss.stateTimer -= dt;
      runWindup(boss, dt, time, game);
      if (boss.stateTimer <= 0) {
        beginAttackExecution(boss, game);
      }
      return;
    }

    // Active attack execution
    if (boss.state === 'attack') {
      boss.stateTimer -= dt;
      runAttack(boss, dt, time, game);
      if (boss.stateTimer <= 0) {
        boss.state = 'idle';
        boss.stateTimer = isClassic
          ? (boss.phase === 2 ? 1.35 : 1.45)
          : (boss.phase === 2 ? 1.95 : 2.15);
      }
    }
  }

  function chooseNextAttack(boss, game) {
    const pool = boss.phase === 1
      ? ['spit_chompers', 'summon_winged', 'sunflower_lunge']
      : ['scribble_spire', 'pollen_wave', 'vine_and_chomper'];

    const candidates = pool.filter((a) => a !== boss.lastAttack);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
    boss.lastAttack = chosen;
    boss.attackName = chosen;
    boss.state = 'windup';
    boss.attackData = {};

    const isClassic = boss.difficulty === 'classic';

    if (chosen === 'spit_chompers') {
      boss.expression = 'windup';
      boss.stateTimer = isClassic ? 0.65 : 0.85;
      boss.attackData = { fired: 0, nextShot: 0 };
    } else if (chosen === 'summon_winged') {
      boss.expression = 'happy';
      boss.stateTimer = 0.65;
    } else if (chosen === 'sunflower_lunge') {
      boss.expression = 'windup';
      boss.stateTimer = isClassic ? 0.85 : 1.05;
      // Pick high lane or low lane (with clear lane preview!)
      const highLane = Math.random() < 0.5;
      boss.attackData = {
        targetY: highLane ? 345 : 515,
        targetX: boss.arenaX + 410,
        highLane
      };
      FF.Audio.bossWarning();
    } else if (chosen === 'scribble_spire') {
      boss.expression = 'phase2';
      boss.stateTimer = 0.55;
      // Target the bowl platform closest to the player (just like Graham's drawing!)
      const plats = game.stage.bowlPlatforms.filter((p) => p.arenaSlot !== undefined);
      let targetPlat = plats[0];
      let bestDist = Infinity;
      for (const p of plats) {
        const d = Math.abs(p.x + p.w * 0.5 - game.player.x);
        if (d < bestDist) {
          bestDist = d;
          targetPlat = p;
        }
      }
      boss.attackData = { targetPlat };
      FF.Audio.bossWarning();
    } else if (chosen === 'pollen_wave') {
      boss.expression = 'windup';
      boss.stateTimer = 0.7;
      boss.attackData = { fired: 0, nextShot: 0 };
    } else if (chosen === 'vine_and_chomper') {
      boss.expression = 'phase2';
      boss.stateTimer = 0.65;
    }
  }

  function runWindup(boss, dt, time) {
    if (boss.attackName === 'sunflower_lunge') {
      // Pull back & align with the target lane so player sees the exact attack height!
      const pullX = boss.restHeadX + 52;
      const pullY = boss.attackData.targetY;
      boss.headX += (pullX - boss.headX) * Math.min(1, dt * 7);
      boss.headY += (pullY - boss.headY) * Math.min(1, dt * 7);
    } else {
      boss.headX = boss.restHeadX + Math.sin(time * 26) * 5;
      boss.headY = boss.restHeadY + Math.cos(time * 22) * 5;
    }
  }

  function beginAttackExecution(boss, game) {
    boss.state = 'attack';
    const isClassic = boss.difficulty === 'classic';

    if (boss.attackName === 'spit_chompers') {
      boss.expression = 'spit';
      boss.stateTimer = 1.45;
      boss.attackData.fired = 0;
      boss.attackData.nextShot = 0.05;
    } else if (boss.attackName === 'summon_winged') {
      boss.expression = 'happy';
      boss.stateTimer = 0.9;
      // Spawn a Winged Seed Pod sweeping from top-right to left (top-center of drawing!)
      game.spawnBossWingedSeed(isClassic);
      FF.Audio.bossWarning();
    } else if (boss.attackName === 'sunflower_lunge') {
      boss.expression = 'lunge';
      boss.stateTimer = isClassic ? 1.55 : 1.75;
      boss.attackData.totalTime = boss.stateTimer;
      FF.Audio.dash();
    } else if (boss.attackName === 'scribble_spire') {
      boss.expression = 'phase2';
      boss.stateTimer = 1.1;
      const plat = boss.attackData.targetPlat;
      if (plat) {
        game.spawnBossScribbleSpire(plat.x + plat.w * 0.5, isClassic);
      }
    } else if (boss.attackName === 'pollen_wave') {
      boss.expression = 'spit';
      boss.stateTimer = 1.6;
      boss.attackData.fired = 0;
      boss.attackData.nextShot = 0.05;
    } else if (boss.attackName === 'vine_and_chomper') {
      boss.expression = 'phase2';
      boss.stateTimer = 1.15;
      game.spawnBossVine(boss.arenaX + 868);
      game.spawnBossChomper(boss.headX - 65, 425, isClassic ? -185 : -148);
      FF.Audio.bossWarning();
    }
  }

  function runAttack(boss, dt, time, game) {
    const isClassic = boss.difficulty === 'classic';

    if (boss.attackName === 'spit_chompers') {
      boss.attackData.nextShot -= dt;
      const maxShots = isClassic ? 3 : 2;
      if (boss.attackData.fired < maxShots && boss.attackData.nextShot <= 0) {
        const idx = boss.attackData.fired;
        const laneY = idx % 2 === 0 ? 450 : 355;
        game.spawnBossChomper(boss.headX - 65, laneY, isClassic ? -190 : -148);
        FF.Audio.shoot();
        boss.attackData.fired++;
        boss.attackData.nextShot = isClassic ? 0.52 : 0.72;
      }
      boss.headX = boss.restHeadX - Math.sin(time * 12) * 8;
      boss.headY = boss.restHeadY + Math.cos(time * 8) * 10;
    } else if (boss.attackName === 'sunflower_lunge') {
      const total = boss.attackData.totalTime || 1.7;
      const elapsed = total - Math.max(0, boss.stateTimer);
      const t = elapsed / total;
      // Smooth lunge forward (0..0.38), brief hold (0.38..0.58), smooth retract (0.58..1)
      let ext = 0;
      if (t < 0.38) {
        const u = t / 0.38;
        ext = 1 - Math.pow(1 - u, 3);
      } else if (t < 0.58) {
        ext = 1;
      } else {
        const u = (t - 0.58) / 0.42;
        ext = 1 - u * u;
      }
      const startX = boss.restHeadX + 45;
      boss.headX = startX + (boss.attackData.targetX - startX) * ext;
      boss.headY = boss.attackData.targetY + Math.sin(time * 14) * 5;
    } else if (boss.attackName === 'pollen_wave') {
      boss.attackData.nextShot -= dt;
      const totalPollen = isClassic ? 4 : 3;
      if (boss.attackData.fired < totalPollen && boss.attackData.nextShot <= 0) {
        const idx = boss.attackData.fired;
        const isParry = idx === 1; // Middle puff is always a parryable Star-Seed!
        const speed = isClassic ? -195 : -152;
        const startY = 345 + (idx % 3) * 68;
        game.spawnEnemyProjectile({
          x: boss.headX - 68,
          y: startY,
          vx: speed,
          vy: 0,
          waveAmp: 34,
          waveSpeed: 3.0,
          baseY: startY,
          r: isParry ? 17 : 13,
          kind: 'pollen',
          parryable: isParry,
          seed: 1300 + Math.floor(time * 100) + idx * 17
        });
        FF.Audio.shoot();
        boss.attackData.fired++;
        boss.attackData.nextShot = isClassic ? 0.42 : 0.56;
      }
      boss.headX = boss.restHeadX - Math.sin(time * 14) * 10;
      boss.headY = boss.restHeadY + Math.cos(time * 10) * 12;
    } else {
      boss.headX = boss.restHeadX + Math.sin(time * 5) * 12;
      boss.headY = boss.restHeadY + Math.cos(time * 4) * 12;
    }
  }

  function drawBossTelegraph(ctx, boss, time) {
    if (!boss.active || boss.state !== 'windup' || boss.attackName !== 'sunflower_lunge') return;
    const S = FF.Sketch;
    const laneY = boss.attackData.targetY;
    const leftX = boss.arenaX + 350;
    const rightX = boss.headX - 88;
    const pulse = 0.55 + Math.sin(time * 24) * 0.35;

    ctx.save();
    ctx.globalAlpha = pulse;
    ctx.setLineDash([14, 10]);
    ctx.strokeStyle = S.INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(rightX, laneY);
    ctx.lineTo(leftX, laneY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Hand-drawn arrowhead pointing left
    S.poly(
      ctx,
      [
        [leftX + 20, laneY - 14],
        [leftX - 4, laneY],
        [leftX + 20, laneY + 14]
      ],
      { stroke: S.INK, width: 3.2, seed: 991 }
    );
    ctx.restore();
  }

  FF.Boss = {
    create: createBoss,
    start: startBoss,
    update: updateBoss,
    drawTelegraph: drawBossTelegraph
  };
})(window.FlowerFury = window.FlowerFury || {});
