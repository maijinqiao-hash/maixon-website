// Real-time GPU WebGL flowing obsidian & champagne-gold fine silk-sand shader
// Smooth analytical wind-carved sand dunes + sharp fine laminar ripples + advected golden micro-sand currents.

const VERTEX_SHADER_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SRC = `
precision highp float;

varying vec2 v_uv;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_pointer;

// Deterministic hash for micro-sand sparkle (NEVER fed into surface normal!)
float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

// Smooth quintic value noise
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

const mat2 ROT = mat2(0.80, -0.60, 0.60, 0.80);

float fbm4(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = ROT * p * 2.02 + vec2(11.3, 7.1);
    a *= 0.5;
  }
  return v;
}

// Asymmetric wind-blown desert ripple profile: gentle windward rise, crisp razor ridge, clean shadow slipface
float windWave(float phase) {
  float s = sin(phase + 0.42 * sin(phase));
  return pow(0.5 + 0.5 * s, 1.85);
}

// Evaluate warped laminar stream field + smooth sculptural sand heightfield
// Returns vec4(height, ridgeCrest, streamX, streamY)
vec4 sandField(vec2 uv, float t, vec2 ptr) {
  // Diagonal sweeping coordinate frame (ascending gracefully from lower-left to upper-right)
  mat2 align = mat2(0.88, -0.47, 0.47, 0.88);
  vec2 sp = align * (uv - 0.5);

  // Continuous, never-stopping laminar current
  vec2 drift1 = vec2(-t * 0.26, -t * 0.05);
  vec2 drift2 = vec2(-t * 0.38,  t * 0.04);

  vec2 p = sp * vec2(1.95, 2.35) + drift1;

  // Gentle interactive wake near cursor
  vec2 dp = uv - ptr;
  float ptrDist = length(dp);
  p += dp * exp(-ptrDist * 4.2) * 0.14;

  // Smooth double domain warp — silky S-curve fluid currents
  vec2 q = vec2(
    fbm4(p * 0.92 + vec2(0.0, 0.0) + drift1 * 0.45),
    fbm4(p * 0.92 + vec2(4.7, 1.9) + drift2 * 0.35)
  );

  vec2 r = vec2(
    fbm4(p * 1.18 + 1.85 * q + vec2(2.3, 8.1) + drift2 * 0.55),
    fbm4(p * 1.18 + 1.85 * q + vec2(7.4, 3.2) + drift1 * 0.50)
  );

  vec2 w = p + 1.35 * r;

  // 1) Broad sculptural macro dunes (deep velvety valleys + bold luminous crests)
  float macroPhase = w.y * 2.15 + w.x * 0.65 - t * 0.55;
  float macroDune = 0.5 + 0.5 * sin(macroPhase + 0.55 * sin(macroPhase));
  macroDune = pow(macroDune, 1.35);

  // 2) Crisp fine wind-carved sand ripples streaming continuously along the flow lines
  float ripplePhase = w.y * 16.5 + w.x * 2.6 + (q.x - q.y) * 5.6 - t * 1.95;
  float fineRipple = windWave(ripplePhase);

  // 3) Ultra-fine secondary silk striations riding across the crests
  float microPhase = w.y * 36.0 + w.x * 5.8 + r.x * 7.2 - t * 3.15;
  float microStriation = windWave(microPhase);

  // Smooth modulation so ripples shine sharpest on sculpted dune ridges and breathe gently in deep valleys
  float ridgeMask = smoothstep(0.16, 0.88, macroDune);
  float height = macroDune * 0.64
               + fineRipple * (0.18 + 0.24 * ridgeMask)
               + microStriation * (0.05 + 0.11 * ridgeMask);

  float crest = pow(fineRipple, 2.2) * (0.38 + 0.62 * ridgeMask) + pow(microStriation, 3.0) * 0.22 * ridgeMask;
  return vec4(height, crest, w.x, w.y);
}

// Ultra-fine advected luminous quartz-gold micro-sand grains streaming strictly along the flow coordinates
float flowingSandGrains(vec2 streamCoord, float t, float scale, float speed, float threshold) {
  vec2 advected = streamCoord * scale + vec2(t * speed, -t * speed * 0.12);
  vec2 cell = floor(advected);
  vec2 local = fract(advected) - 0.5;

  float rnd = hash21(cell);
  // Jitter grain center slightly inside cell so it never looks like a grid
  vec2 offset = vec2(hash21(cell + 17.3), hash21(cell + 41.9)) - 0.5;
  float d = length(local - offset * 0.58);

  // Ultra-fine pinpoint crystal sand grain (never chunky blobs)
  float dotMask = smoothstep(0.22, 0.025, d);
  // Subtle twinkle as grain glides under studio light
  float twinkle = 0.58 + 0.42 * sin(t * 4.4 + rnd * 62.8318);
  return smoothstep(threshold, 0.998, rnd) * dotMask * twinkle;
}

void main() {
  vec2 res = max(u_resolution, vec2(1.0));
  float aspect = res.x / res.y;
  vec2 uv = (v_uv - 0.5) * vec2(aspect, 1.0) + 0.5;
  vec2 ptr = (u_pointer - 0.5) * vec2(aspect, 1.0) + 0.5;
  float t = u_time;

  // Purely smooth analytical finite-difference normal (ZERO carpet/sandpaper noise!)
  float eps = 0.0022;
  vec4 fC = sandField(uv, t, ptr);
  vec4 fX = sandField(uv + vec2(eps, 0.0), t, ptr);
  vec4 fY = sandField(uv + vec2(0.0, eps), t, ptr);

  float hC = fC.x;
  float crest = fC.y;
  vec2 streamCoord = fC.zw;

  vec3 normal = normalize(vec3((hC - fX.x) * 4.4, (hC - fY.x) * 4.4, 1.0));

  // Dramatic low-angle luxury studio key light + soft cool-warm rim light
  vec3 keyLight = normalize(vec3(0.46 + 0.07 * sin(t * 0.28), 0.72, 0.51));
  vec3 rimLight = normalize(vec3(-0.62, -0.45, 0.64));
  vec3 viewDir  = vec3(0.0, 0.0, 1.0);

  float diffKey = max(dot(normal, keyLight), 0.0);
  float diffRim = max(dot(normal, rimLight), 0.0);

  vec3 halfKey = normalize(keyLight + viewDir);
  float specSilky = pow(max(dot(normal, halfKey), 0.0), 14.0);
  float specRazor = pow(max(dot(normal, halfKey), 0.0), 58.0);

  // Luxury obsidian-to-champagne-gold chiaroscuro palette
  vec3 colObsidian  = vec3(0.022, 0.022, 0.029);
  vec3 colEspresso  = vec3(0.088, 0.068, 0.046);
  vec3 colBronze    = vec3(0.34,  0.245, 0.125);
  vec3 colChampagne = vec3(0.86,  0.68,  0.35);
  vec3 colSilkGold  = vec3(1.00,  0.91,  0.70);

  // Deep velvety shadows in valleys, luminous sculpted bronze & gold along windward crests
  float slopeMask = smoothstep(0.18, 0.92, hC);
  vec3 col = mix(colObsidian, colEspresso, smoothstep(0.22, 0.72, hC) * (0.35 + 0.65 * diffKey));
  col = mix(col, colBronze, smoothstep(0.46, 0.98, hC) * pow(diffKey, 1.25) * 0.92);

  // Crisp satin sheen along sweeping sand ridges
  col += colBronze    * pow(diffKey, 1.8) * slopeMask * 0.36;
  col += vec3(0.11, 0.095, 0.082) * diffRim * slopeMask * 0.34;
  col += colChampagne * specSilky * (0.28 + 0.72 * crest) * 0.62;
  col += colSilkGold  * specRazor * (0.35 + 0.65 * crest) * 0.56;

  // Razor-sharp golden crest ribbons for unmistakable clarity & visual luxury
  float goldFilament = smoothstep(0.42, 0.96, crest) * smoothstep(0.32, 0.88, diffKey);
  col += colChampagne * goldFilament * 0.34;

  // Multi-layer advected ultra-fine gold-mineral sand particles flowing continuously along the current
  float litSlope = smoothstep(0.24, 0.84, diffKey) * smoothstep(0.24, 0.88, hC);
  float grainsFine   = flowingSandGrains(streamCoord, t, 145.0, 4.20, 0.875);
  float grainsMedium = flowingSandGrains(streamCoord, t,  98.0, 3.10, 0.915);
  float grainsGlint  = flowingSandGrains(streamCoord, t, 220.0, 5.40, 0.925);

  float sandShimmer = (grainsFine * 0.52 + grainsMedium * 0.38 + grainsGlint * 0.80) * litSlope;
  col += mix(colChampagne, colSilkGold, 0.70) * sandShimmer * 0.92;

  // Ultra-fine velvet mineral shimmer strictly inside lit ridges (never in obsidian shadows)
  float microDust = (vnoise(streamCoord * 240.0 + vec2(t * 5.8, -t * 0.8)) - 0.5) * 0.05;
  col += colChampagne * microDust * litSlope;

  // Editorial legibility breath directly behind the headline & subtitle zone (v_uv.y ~ 0.77)
  // Keeps white & gold typography razor-sharp on every frame while surrounding dunes gleam boldly
  vec2 headCenter = (v_uv - vec2(0.5, 0.76)) * vec2(1.42, 3.10);
  float headBreath = exp(-dot(headCenter, headCenter) * 2.2);
  col *= mix(1.0, 0.44, headBreath);

  // Clean vertical framing: soft nav protection at top, seamless obsidian fade into page below
  float topGuard = smoothstep(0.0, 0.11, 1.0 - v_uv.y);
  float bottomFade = smoothstep(0.0, 0.16, v_uv.y);
  col *= (0.58 + 0.42 * topGuard);
  col = mix(vec3(0.035, 0.035, 0.047), col, bottomFade);

  // Filmic ACES-like highlight rolloff for velvety blacks and rich liquid-gold highlights
  col = (col * (2.35 * col + 0.04)) / (col * (2.25 * col + 0.52) + 0.04);
  col = pow(max(col, 0.0), vec3(0.95));

  gl_FragColor = vec4(col, 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function initHeroSandFlow(): void {
  const canvases = Array.from(document.querySelectorAll<HTMLCanvasElement>('[data-mx-sand-canvas]'));
  if (!canvases.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  canvases.forEach((canvas) => {
    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });
    if (!gl) {
      canvas.hidden = true;
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
    if (!vs || !fs) {
      canvas.hidden = true;
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      canvas.hidden = true;
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.hidden = true;
      return;
    }

    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'u_resolution');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uPointer = gl.getUniformLocation(program, 'u_pointer');

    let width = 1;
    let height = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.max(1, Math.round(rect.width * dpr));
      const nextH = Math.max(1, Math.round(rect.height * dpr));
      if (nextW === width && nextH === height) return;
      width = nextW;
      height = nextH;
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    };

    let targetPtrX = 0.5;
    let targetPtrY = 0.5;
    let ptrX = 0.5;
    let ptrY = 0.5;

    const hostSection = canvas.closest('section') || canvas.parentElement;
    if (hostSection) {
      hostSection.addEventListener(
        'pointermove',
        (event: PointerEvent) => {
          const rect = canvas.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          targetPtrX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
          targetPtrY = Math.min(1, Math.max(0, 1 - (event.clientY - rect.top) / rect.height));
        },
        { passive: true }
      );
    }

    let rafId = 0;
    let inView = true;
    let startTime = performance.now();
    let elapsed = 14.5;

    const renderFrame = (now: number) => {
      rafId = 0;
      resize();
      const dt = Math.min(0.05, Math.max(0, (now - startTime) * 0.001));
      startTime = now;
      if (!reduceMotion.matches) {
        elapsed += dt;
      }

      ptrX += (targetPtrX - ptrX) * 0.05;
      ptrY += (targetPtrY - ptrY) * 0.05;

      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uPointer, ptrX, ptrY);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (inView && !document.hidden && !reduceMotion.matches) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const start = () => {
      if (rafId) return;
      startTime = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    };

    const stop = () => {
      if (!rafId) return;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          inView = entries.some((entry) => entry.isIntersecting);
          if (inView && !document.hidden) start();
          else stop();
        },
        { threshold: 0.02 }
      );
      observer.observe(hostSection || canvas);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else if (inView) start();
    });

    window.addEventListener('resize', resize, { passive: true });
    reduceMotion.addEventListener?.('change', () => {
      if (reduceMotion.matches) {
        stop();
        renderFrame(performance.now());
      } else if (inView && !document.hidden) {
        start();
      }
    });

    canvas.dataset.sandReady = 'true';
    renderFrame(performance.now());
  });
}
