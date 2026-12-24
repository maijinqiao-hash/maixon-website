/**
 * MAIXON 2026 Christmas Edition — GPU-smooth multi-depth winter snowfall
 * Renders delicate crystalline snowflakes and champagne-frost snow flurries
 * over a fixed pointer-events-none canvas without touching existing UI.
 */

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  swayAmp: number;
  swaySpeed: number;
  alpha: number;
  angle: number;
  spin: number;
  kind: 'crystal' | 'soft' | 'gold';
}

export function initChristmasSnow(): void {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-mx-snow-canvas]');
  if (!canvas || canvas.dataset.snowBound === 'true') return;
  canvas.dataset.snowBound = 'true';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduceMotion.matches) {
    canvas.style.display = 'none';
    return;
  }

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let flakes: Flake[] = [];
  let rafId = 0;
  let lastTs = 0;
  let paused = document.hidden;

  const makeFlake = (randomY: boolean): Flake => {
    const roll = Math.random();
    const kind: Flake['kind'] = roll < 0.24 ? 'crystal' : roll < 0.8 ? 'soft' : 'gold';
    const isNear = kind === 'crystal';
    const r = isNear
      ? 3.2 + Math.random() * 2.8
      : kind === 'gold'
        ? 1.1 + Math.random() * 1.5
        : 1.4 + Math.random() * 2.1;

    return {
      x: Math.random() * Math.max(width, 1),
      y: randomY ? Math.random() * Math.max(height, 1) : -14 - Math.random() * 60,
      r,
      vy: isNear ? 28 + Math.random() * 24 : 14 + Math.random() * 22,
      vx: -4 + Math.random() * 14,
      phase: Math.random() * Math.PI * 2,
      swayAmp: 8 + Math.random() * 16,
      swaySpeed: 0.45 + Math.random() * 0.65,
      alpha: isNear
        ? 0.42 + Math.random() * 0.3
        : kind === 'gold'
          ? 0.22 + Math.random() * 0.26
          : 0.26 + Math.random() * 0.34,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.55,
      kind,
    };
  };

  const targetCount = () => {
    const w = window.innerWidth;
    if (w <= 640) return 32;
    if (w <= 1080) return 52;
    return 72;
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const desired = targetCount();
    if (flakes.length === 0) {
      flakes = Array.from({ length: desired }, () => makeFlake(true));
    } else if (flakes.length < desired) {
      while (flakes.length < desired) flakes.push(makeFlake(true));
    } else if (flakes.length > desired) {
      flakes.length = desired;
    }
  };

  const drawCrystal = (f: Flake) => {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.angle);
    ctx.strokeStyle = `rgba(248, 249, 252, ${f.alpha.toFixed(3)})`;
    ctx.lineWidth = Math.max(0.75, f.r * 0.16);
    ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(20, 22, 30, 0.24)';
    ctx.shadowBlur = 2.5;

    const arm = f.r;
    const branchStart = arm * 0.55;
    const branchLen = arm * 0.34;

    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      ctx.moveTo(0, 0);
      ctx.lineTo(cos * arm, sin * arm);

      const bx = cos * branchStart;
      const by = sin * branchStart;
      const a1 = a + 0.58;
      const a2 = a - 0.58;
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(a1) * branchLen, by + Math.sin(a1) * branchLen);
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(a2) * branchLen, by + Math.sin(a2) * branchLen);
    }
    ctx.stroke();

    ctx.fillStyle = `rgba(255, 252, 244, ${(f.alpha * 0.85).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(0.7, f.r * 0.18), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const drawSoft = (f: Flake) => {
    const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.65);
    if (f.kind === 'gold') {
      grad.addColorStop(0, `rgba(244, 219, 158, ${f.alpha.toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(229, 195, 122, ${(f.alpha * 0.45).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(229, 195, 122, 0)');
    } else {
      grad.addColorStop(0, `rgba(255, 255, 255, ${f.alpha.toFixed(3)})`);
      grad.addColorStop(0.58, `rgba(236, 240, 248, ${(f.alpha * 0.48).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(236, 240, 248, 0)');
    }
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r * 1.65, 0, Math.PI * 2);
    ctx.fill();
  };

  const frame = (ts: number) => {
    if (paused || reduceMotion.matches) {
      rafId = 0;
      return;
    }

    const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
    lastTs = ts;

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.phase += f.swaySpeed * dt;
      f.y += f.vy * dt;
      f.x += (f.vx + Math.sin(f.phase) * f.swayAmp) * dt;
      f.angle += f.spin * dt;

      if (f.y > height + 18) {
        flakes[i] = makeFlake(false);
        continue;
      }
      if (f.x < -20) f.x = width + 16;
      else if (f.x > width + 20) f.x = -16;

      if (f.kind === 'crystal') drawCrystal(f);
      else drawSoft(f);
    }

    rafId = requestAnimationFrame(frame);
  };

  const start = () => {
    if (rafId || paused || reduceMotion.matches) return;
    lastTs = 0;
    rafId = requestAnimationFrame(frame);
  };

  resize();
  canvas.dataset.snowReady = 'true';
  start();

  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    paused = document.hidden;
    if (!paused) start();
  });
  reduceMotion.addEventListener('change', () => {
    if (reduceMotion.matches) {
      canvas.style.display = 'none';
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    } else {
      canvas.style.display = '';
      start();
    }
  });
}
