/**
 * MAIXON Happy New Year 2027 — GPU-smooth champagne-gold effervescence & subtle firework rings
 * Renders gentle ascending golden champagne motes and restrained expanding radial firework rings
 * on a fixed pointer-events-none canvas without interfering with layout or readability.
 * Strict visual rule: zero star/sparkle polygons — strictly soft circular bokeh & delicate arc filaments.
 */

interface Mote {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  swayAmp: number;
  swaySpeed: number;
  alpha: number;
  tone: 'champagne' | 'warmGold' | 'vermilion';
}

interface FireworkRing {
  x: number;
  y: number;
  age: number;
  life: number;
  maxRadius: number;
  spokes: number;
  tone: 'champagne' | 'amber';
}

export function initNewYear2027(): void {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-mx-ny27-canvas]');
  if (!canvas || canvas.dataset.ny27Bound === 'true') return;
  canvas.dataset.ny27Bound = 'true';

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
  let motes: Mote[] = [];
  let rings: FireworkRing[] = [];
  let rafId = 0;
  let lastTs = 0;
  let ringCooldown = 1.4;
  let paused = document.hidden;

  const makeMote = (randomY: boolean): Mote => {
    const roll = Math.random();
    const tone: Mote['tone'] = roll < 0.62 ? 'champagne' : roll < 0.9 ? 'warmGold' : 'vermilion';
    return {
      x: Math.random() * Math.max(width, 1),
      y: randomY ? Math.random() * Math.max(height, 1) : height + 12 + Math.random() * 48,
      r: tone === 'vermilion' ? 1.15 + Math.random() * 1.1 : 1.0 + Math.random() * 1.9,
      vy: -(12 + Math.random() * 20),
      vx: -3 + Math.random() * 6,
      phase: Math.random() * Math.PI * 2,
      swayAmp: 5 + Math.random() * 10,
      swaySpeed: 0.45 + Math.random() * 0.65,
      alpha: tone === 'vermilion' ? 0.16 + Math.random() * 0.16 : 0.18 + Math.random() * 0.28,
      tone
    };
  };

  const spawnRing = (): FireworkRing => {
    // Keep subtle celebration rings near upper-left / upper-right flanks so center text stays pristine
    const onLeft = Math.random() < 0.5;
    const x = onLeft
      ? width * (0.06 + Math.random() * 0.18)
      : width * (0.76 + Math.random() * 0.18);
    const y = height * (0.12 + Math.random() * 0.3);
    return {
      x,
      y,
      age: 0,
      life: 2.6 + Math.random() * 1.2,
      maxRadius: width <= 700 ? 34 + Math.random() * 20 : 48 + Math.random() * 34,
      spokes: 12 + Math.floor(Math.random() * 5) * 2,
      tone: Math.random() < 0.72 ? 'champagne' : 'amber'
    };
  };

  const targetCount = () => {
    const w = window.innerWidth;
    if (w <= 640) return 24;
    if (w <= 1080) return 36;
    return 48;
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
    if (motes.length === 0) {
      motes = Array.from({ length: desired }, () => makeMote(true));
    } else if (motes.length < desired) {
      while (motes.length < desired) motes.push(makeMote(true));
    } else if (motes.length > desired) {
      motes.length = desired;
    }
  };

  const drawMote = (m: Mote) => {
    const radius = m.r * 1.75;
    const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, radius);
    if (m.tone === 'champagne') {
      grad.addColorStop(0, `rgba(250, 234, 192, ${m.alpha.toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(229, 195, 122, ${(m.alpha * 0.45).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(229, 195, 122, 0)');
    } else if (m.tone === 'warmGold') {
      grad.addColorStop(0, `rgba(240, 204, 126, ${m.alpha.toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(201, 161, 85, ${(m.alpha * 0.42).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(201, 161, 85, 0)');
    } else {
      grad.addColorStop(0, `rgba(216, 74, 86, ${m.alpha.toFixed(3)})`);
      grad.addColorStop(0.58, `rgba(176, 40, 52, ${(m.alpha * 0.35).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(176, 40, 52, 0)');
    }
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(m.x, m.y, radius, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawRing = (ring: FireworkRing) => {
    const p = ring.age / ring.life;
    const ease = 1 - Math.pow(1 - p, 2.4);
    const fade = p < 0.2 ? p / 0.2 : Math.max(0, 1 - (p - 0.2) / 0.8);
    const alpha = fade * 0.26;
    if (alpha <= 0.005) return;

    const rOuter = ring.maxRadius * ease;
    const rInner = Math.max(4, rOuter * 0.56);
    const rgb = ring.tone === 'champagne' ? '244, 220, 160' : '229, 185, 102';

    ctx.save();
    ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
    ctx.lineWidth = 0.9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i < ring.spokes; i++) {
      const a = (i / ring.spokes) * Math.PI * 2;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      ctx.moveTo(ring.x + cos * rInner, ring.y + sin * rInner);
      ctx.lineTo(ring.x + cos * rOuter, ring.y + sin * rOuter);
    }
    ctx.stroke();

    ctx.fillStyle = `rgba(${rgb}, ${(alpha * 1.25).toFixed(3)})`;
    for (let i = 0; i < ring.spokes; i++) {
      const a = (i / ring.spokes) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(ring.x + Math.cos(a) * rOuter, ring.y + Math.sin(a) * rOuter, 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  const frame = (ts: number) => {
    if (paused || reduceMotion.matches) {
      rafId = 0;
      return;
    }

    const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
    lastTs = ts;

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      m.phase += m.swaySpeed * dt;
      m.y += m.vy * dt;
      m.x += (m.vx + Math.sin(m.phase) * m.swayAmp) * dt;

      if (m.y < -18) {
        motes[i] = makeMote(false);
        continue;
      }
      if (m.x < -16) m.x = width + 14;
      else if (m.x > width + 16) m.x = -14;

      drawMote(m);
    }

    ringCooldown -= dt;
    if (ringCooldown <= 0 && rings.length < 2 && width >= 900 && window.scrollY < height * 0.85) {
      rings.push(spawnRing());
      ringCooldown = 3.2 + Math.random() * 2.8;
    }

    for (let i = rings.length - 1; i >= 0; i--) {
      rings[i].age += dt;
      if (rings[i].age >= rings[i].life) {
        rings.splice(i, 1);
      } else {
        drawRing(rings[i]);
      }
    }

    rafId = requestAnimationFrame(frame);
  };

  const start = () => {
    if (rafId || paused || reduceMotion.matches) return;
    lastTs = 0;
    rafId = requestAnimationFrame(frame);
  };

  resize();
  canvas.dataset.ny27Ready = 'true';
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
