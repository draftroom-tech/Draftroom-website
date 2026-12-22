/**
 * The hero's grid tunnel, in plain WebGL 2.
 *
 * Same shader, bloom and colour fringe as the earlier three.js + postprocessing version
 * (135 KB gzipped), reproduced pass by pass so it looks identical for a few KB:
 *   scene -> 8-level mipmap blur (bloom) -> colour fringe, screen-blended bloom, sRGB encode.
 * Every buffer is sRGB, as in the original. Framework-free: `createGridScan` returns a stop function.
 */

const VERT = `#version 300 es
in vec2 p;
out vec2 vUv;
void main(){ vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }
`;

const HEAD = `#version 300 es
precision highp float;
`;

const SCENE = HEAD + `uniform vec3 iResolution;
uniform float iTime;
uniform vec2 uSkew;
uniform float uTilt;
uniform float uYaw;
uniform float uLineThickness;
uniform vec3 uLinesColor;
uniform vec3 uScanColor;
uniform float uGridScale;
uniform float uLineJitter;
uniform float uScanOpacity;
uniform float uNoise;
uniform float uBloomOpacity;
uniform float uScanGlow;
uniform float uScanSoftness;
uniform float uPhaseTaper;
uniform float uScanDuration;
uniform float uScanDelay;
in vec2 vUv;
out vec4 outColor;

float smoother01(float a, float b, float x){
  float t = clamp((x - a) / max(1e-5, (b - a)), 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

void mainImage(out vec4 fragColor, in vec2 fragCoord)
{
    vec2 p = (2.0 * fragCoord - iResolution.xy) / iResolution.y;

    vec3 ro = vec3(0.0);
    vec3 rd = normalize(vec3(p, 2.0));

    float cR = cos(uTilt), sR = sin(uTilt);
    rd.xy = mat2(cR, -sR, sR, cR) * rd.xy;

    float cY = cos(uYaw), sY = sin(uYaw);
    rd.xz = mat2(cY, -sY, sY, cY) * rd.xz;

    vec2 skew = clamp(uSkew, vec2(-0.7), vec2(0.7));
    rd.xy += skew * rd.z;

    vec3 color = vec3(0.0);
  float minT = 1e20;
  float gridScale = max(1e-5, uGridScale);
    float fadeStrength = 2.0;
    vec2 gridUV = vec2(0.0);

  float hitIsY = 1.0;
    for (int i = 0; i < 4; i++)
    {
        float isY = float(i < 2);
        float pos = mix(-0.2, 0.2, float(i)) * isY + mix(-0.5, 0.5, float(i - 2)) * (1.0 - isY);
        float num = pos - (isY * ro.y + (1.0 - isY) * ro.x);
        float den = isY * rd.y + (1.0 - isY) * rd.x;
        float t = num / den;
        vec3 h = ro + rd * t;

        float depthBoost = smoothstep(0.0, 3.0, h.z);
        h.xy += skew * 0.15 * depthBoost;

    bool use = t > 0.0 && t < minT;
    gridUV = use ? mix(h.zy, h.xz, isY) / gridScale : gridUV;
    minT = use ? t : minT;
    hitIsY = use ? isY : hitIsY;
    }

    vec3 hit = ro + rd * minT;
    float dist = length(hit - ro);

  float jitterAmt = clamp(uLineJitter, 0.0, 1.0);
  if (jitterAmt > 0.0) {
    vec2 j = vec2(
      sin(gridUV.y * 2.7 + iTime * 1.8),
      cos(gridUV.x * 2.3 - iTime * 1.6)
    ) * (0.15 * jitterAmt);
    gridUV += j;
  }
  float fx = fract(gridUV.x);
  float fy = fract(gridUV.y);
  float ax = min(fx, 1.0 - fx);
  float ay = min(fy, 1.0 - fy);
  float wx = fwidth(gridUV.x);
  float wy = fwidth(gridUV.y);
  float halfPx = max(0.0, uLineThickness) * 0.5;

  float tx = halfPx * wx;
  float ty = halfPx * wy;

  float aax = wx;
  float aay = wy;

  float lineX = 1.0 - smoothstep(tx, tx + aax, ax);
  float lineY = 1.0 - smoothstep(ty, ty + aay, ay);
  float primaryMask = max(lineX, lineY);

  vec2 gridUV2 = (hitIsY > 0.5 ? hit.xz : hit.zy) / gridScale;
  if (jitterAmt > 0.0) {
    vec2 j2 = vec2(
      cos(gridUV2.y * 2.1 - iTime * 1.4),
      sin(gridUV2.x * 2.5 + iTime * 1.7)
    ) * (0.15 * jitterAmt);
    gridUV2 += j2;
  }
  float fx2 = fract(gridUV2.x);
  float fy2 = fract(gridUV2.y);
  float ax2 = min(fx2, 1.0 - fx2);
  float ay2 = min(fy2, 1.0 - fy2);
  float wx2 = fwidth(gridUV2.x);
  float wy2 = fwidth(gridUV2.y);
  float tx2 = halfPx * wx2;
  float ty2 = halfPx * wy2;
  float aax2 = wx2;
  float aay2 = wy2;
  float lineX2 = 1.0 - smoothstep(tx2, tx2 + aax2, ax2);
  float lineY2 = 1.0 - smoothstep(ty2, ty2 + aay2, ay2);
    float altMask = max(lineX2, lineY2);

    float edgeDistX = min(abs(hit.x - (-0.5)), abs(hit.x - 0.5));
    float edgeDistY = min(abs(hit.y - (-0.2)), abs(hit.y - 0.2));
    float edgeDist = mix(edgeDistY, edgeDistX, hitIsY);
    float edgeGate = 1.0 - smoothstep(gridScale * 0.5, gridScale * 2.0, edgeDist);
    altMask *= edgeGate;

  float lineMask = max(primaryMask, altMask);

    float fade = exp(-dist * fadeStrength);

    float dur = max(0.05, uScanDuration);
    float del = max(0.0, uScanDelay);
    float scanZMax = 2.0;
    float widthScale = max(0.1, uScanGlow);
    float sigma = max(0.001, 0.18 * widthScale * uScanSoftness);
    float sigmaA = sigma * 2.0;

    float combinedPulse = 0.0;
    float combinedAura = 0.0;

    float t2 = mod(max(0.0, iTime - del), 2.0 * dur);
    float phase = (t2 < dur) ? (t2 / dur) : (1.0 - (t2 - dur) / dur);
    float scanZ = phase * scanZMax;
    float dz = abs(hit.z - scanZ);
    float lineBand = exp(-0.5 * (dz * dz) / (sigma * sigma));
    float taper = clamp(uPhaseTaper, 0.0, 0.49);
    float headW = taper;
    float tailW = taper;
    float headFade = smoother01(0.0, headW, phase);
    float tailFade = 1.0 - smoother01(1.0 - tailW, 1.0, phase);
    float phaseWindow = headFade * tailFade;
    float pulseBase = lineBand * phaseWindow;
    combinedPulse += pulseBase * clamp(uScanOpacity, 0.0, 1.0);
    float auraBand = exp(-0.5 * (dz * dz) / (sigmaA * sigmaA));
    combinedAura += (auraBand * 0.25) * phaseWindow * clamp(uScanOpacity, 0.0, 1.0);

  float lineVis = lineMask;
  vec3 gridCol = uLinesColor * lineVis * fade;
  vec3 scanCol = uScanColor * combinedPulse;
  vec3 scanAura = uScanColor * combinedAura;

    color = gridCol + scanCol + scanAura;

  float n = fract(sin(dot(gl_FragCoord.xy + vec2(iTime * 123.4), vec2(12.9898,78.233))) * 43758.5453123);
  color += (n - 0.5) * uNoise;
  color = clamp(color, 0.0, 1.0);
  float alpha = clamp(max(lineVis, combinedPulse), 0.0, 1.0);
  float gx = 1.0 - smoothstep(tx * 2.0, tx * 2.0 + aax * 2.0, ax);
  float gy = 1.0 - smoothstep(ty * 2.0, ty * 2.0 + aay * 2.0, ay);
  float halo = max(gx, gy) * fade;
  alpha = max(alpha, halo * clamp(uBloomOpacity, 0.0, 1.0));
  fragColor = vec4(color, alpha);
}

void main(){
  vec4 c;
  mainImage(c, vUv * iResolution.xy);
  // premultiplied: the bloom works on colour already weighted by its alpha
  outColor = vec4(c.rgb * c.a, 1.0);
}
`;

const DOWN = HEAD + `
in vec2 vUv; out vec4 outColor;
uniform sampler2D uTex; uniform vec2 uTexel;
vec3 s(vec2 o){
  vec2 uv = vUv + uTexel * o;
  float inside = float(uv.x >= 0.0 && uv.x <= 1.0 && uv.y >= 0.0 && uv.y <= 1.0);
  return texture(uTex, uv).rgb * inside;
}
void main(){
  vec3 c = 0.125 * (s(vec2(-1,1)) + s(vec2(1,1)) + s(vec2(-1,-1)) + s(vec2(1,-1)));
  c += 0.0555555 * (s(vec2(-2,2)) + s(vec2(0,2)) + s(vec2(2,2)) + s(vec2(-2,0)) + s(vec2(2,0))
                  + s(vec2(-2,-2)) + s(vec2(0,-2)) + s(vec2(2,-2)) + s(vec2(0)));
  outColor = vec4(c, 1.0);
}
`;

const UP = HEAD + `
in vec2 vUv; out vec4 outColor;
uniform sampler2D uTex; uniform sampler2D uBase; uniform vec2 uTexel;
vec3 s(float x, float y){ return texture(uTex, vUv + uTexel * vec2(x, y)).rgb; }
void main(){
  vec3 c = 0.0625 * (s(-1.,1.) + s(1.,1.) + s(-1.,-1.) + s(1.,-1.))
         + 0.125 * (s(0.,1.) + s(-1.,0.) + s(1.,0.) + s(0.,-1.))
         + 0.25 * s(0.,0.);
  outColor = vec4(mix(texture(uBase, vUv).rgb, c, 0.85), 1.0);
}
`;

const FINAL = HEAD + `
in vec2 vUv; out vec4 outColor;
uniform sampler2D uTex; uniform sampler2D uBloom;
uniform float uAspect; uniform float uFringe; uniform float uBloomAmount;
void main(){
  vec2 shift = uFringe * vec2(1.0, uAspect);
  float d = distance(vUv, vec2(0.5)) * 2.0;
  vec3 c = vec3(
    texture(uTex, vUv + shift * d).r,
    texture(uTex, vUv).g,
    texture(uTex, vUv - shift * d).b
  );
  vec3 b = texture(uBloom, vUv).rgb;
  c = mix(c, c + b - min(c * b, 1.0), uBloomAmount);
  c = mix(pow(c, vec3(0.41666)) * 1.055 - 0.055, c * 12.92, vec3(lessThanEqual(c, vec3(0.0031308))));
  outColor = vec4(c, 1.0);
}
`;

/** The look approved for the hero. */
const LOOK = {
  uLineThickness: 1,
  uGridScale: 0.1,
  uLineJitter: 0.1,
  uScanOpacity: 0.4,
  uNoise: 0.01,
  uBloomOpacity: 0.6,
  uScanGlow: 0.5,
  uScanSoftness: 2,
  uPhaseTaper: 0.9,
  uScanDuration: 2,
  uScanDelay: 2,
} as const;
const LINES = '#392e4e';
const SCAN = '#ff9ffc';
const FRINGE = 0.002;
const LEVELS = 8;

// How far the tunnel leans towards the pointer, and how quickly it follows.
const SENSITIVITY = 0.55;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const SKEW = lerp(0.06, 0.2, SENSITIVITY);
const Y_BOOST = lerp(1.2, 1.6, SENSITIVITY);
const SMOOTH_TIME = lerp(0.45, 0.12, SENSITIVITY);
const SNAP_BACK_MS = 250;

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
/** Converted twice on purpose: the original did, and the hero's colours depend on it. */
const colour = (hex: string) =>
  [1, 3, 5].map((i) => toLinear(toLinear(parseInt(hex.slice(i, i + 2), 16) / 255)));

type Target = { fbo: WebGLFramebuffer; tex: WebGLTexture; w: number; h: number };
type Program = { program: WebGLProgram; u: (name: string) => WebGLUniformLocation | null };

/** Critically damped spring towards a target (no overshoot). */
function damp(axis: { value: number; velocity: number }, target: number, dt: number) {
  const omega = 2 / SMOOTH_TIME;
  const x = omega * dt;
  const exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const change = axis.value - target;
  const temp = (axis.velocity + omega * change) * dt;
  axis.velocity = (axis.velocity - omega * temp) * exp;
  axis.value = target + (change + temp) * exp;
}

export type GridScanOptions = {
  /** Draw one frame at this time (seconds) and stop. Used for reduced motion. */
  still?: number;
  /** Called once the first frame is on screen. */
  onReady?: () => void;
};

/** Starts the effect on `canvas`. Returns a cleanup function, or null when WebGL 2 is missing. */
export function createGridScan(canvas: HTMLCanvasElement, options: GridScanOptions = {}): (() => void) | null {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' });
  if (!gl) return null;

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };
  const link = (fragment: string): Program => {
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
    gl.bindAttribLocation(program, 0, 'p');
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
      throw new Error(`GridScan: ${gl.getProgramInfoLog(program)}`);
    }
    const cache = new Map<string, WebGLUniformLocation | null>();
    return {
      program,
      u: (name) => {
        if (!cache.has(name)) cache.set(name, gl.getUniformLocation(program, name));
        return cache.get(name)!;
      },
    };
  };

  const scene = link(SCENE);
  const down = link(DOWN);
  const up = link(UP);
  const final = link(FINAL);

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  gl.useProgram(scene.program);
  for (const [name, value] of Object.entries(LOOK)) gl.uniform1f(scene.u(name), value);
  gl.uniform3fv(scene.u('uLinesColor'), colour(LINES));
  gl.uniform3fv(scene.u('uScanColor'), colour(SCAN));
  gl.useProgram(up.program);
  gl.uniform1i(up.u('uBase'), 1);
  gl.useProgram(final.program);
  gl.uniform1i(final.u('uBloom'), 1);
  gl.uniform1f(final.u('uFringe'), FRINGE);
  gl.uniform1f(final.u('uBloomAmount'), LOOK.uBloomOpacity);

  const makeTarget = (w: number, h: number): Target => {
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.SRGB8_ALPHA8, w, h);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const fbo = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    return { fbo, tex, w, h };
  };

  let base: Target | null = null;
  let downs: Target[] = [];
  let ups: Target[] = [];
  const freeTargets = () => {
    for (const t of [base, ...downs, ...ups]) {
      if (!t) continue;
      gl.deleteFramebuffer(t.fbo);
      gl.deleteTexture(t.tex);
    }
    base = null;
    downs = [];
    ups = [];
  };

  let cssW = 0;
  let cssH = 0;
  // Lowered once or twice if the device cannot keep up (see `watchSpeed`).
  let quality = 1;
  const resize = () => {
    cssW = canvas.clientWidth;
    cssH = canvas.clientHeight;
    if (!cssW || !cssH) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2) * quality;
    const w = Math.max(1, Math.floor(cssW * dpr));
    const h = Math.max(1, Math.floor(cssH * dpr));
    if (base && base.w === w && base.h === h) return;
    canvas.width = w;
    canvas.height = h;
    freeTargets();
    base = makeTarget(w, h);
    let mw = w;
    let mh = h;
    for (let i = 0; i < LEVELS; i++) {
      mw = Math.max(1, Math.round(mw * 0.5));
      mh = Math.max(1, Math.round(mh * 0.5));
      downs.push(makeTarget(mw, mh));
      if (i < LEVELS - 1) ups.push(makeTarget(mw, mh));
    }
  };

  const bind = (unit: number, tex: WebGLTexture) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
  };
  const drawTo = (target: Target | null) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, target?.fbo ?? null);
    gl.viewport(0, 0, target?.w ?? canvas.width, target?.h ?? canvas.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const lookX = { value: 0, velocity: 0 };
  const lookY = { value: 0, velocity: 0 };
  const target = { x: 0, y: 0 };

  const draw = (time: number) => {
    if (!base) return;
    gl.useProgram(scene.program);
    gl.uniform3f(scene.u('iResolution'), cssW, cssH, 1);
    gl.uniform1f(scene.u('iTime'), time);
    gl.uniform2f(scene.u('uSkew'), lookX.value * SKEW, -lookY.value * Y_BOOST * SKEW);
    drawTo(base);

    gl.useProgram(down.program);
    let previous = base;
    for (const level of downs) {
      gl.uniform2f(down.u('uTexel'), 1 / previous.w, 1 / previous.h);
      bind(0, previous.tex);
      drawTo(level);
      previous = level;
    }

    gl.useProgram(up.program);
    for (let i = ups.length - 1; i >= 0; i--) {
      gl.uniform2f(up.u('uTexel'), 1 / previous.w, 1 / previous.h);
      bind(0, previous.tex);
      bind(1, downs[i].tex);
      drawTo(ups[i]);
      previous = ups[i];
    }

    gl.useProgram(final.program);
    gl.uniform1f(final.u('uAspect'), canvas.width / canvas.height);
    bind(0, base.tex);
    bind(1, previous.tex);
    drawTo(null);
  };

  let ready = false;
  const markReady = () => {
    if (ready) return;
    ready = true;
    options.onReady?.();
  };

  const still = options.still;
  if (still !== undefined) {
    const paint = () => {
      resize();
      draw(still);
      markReady();
    };
    paint();
    const observer = new ResizeObserver(paint);
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      freeTargets();
    };
  }

  let frame = 0;
  let last = 0;
  let slowFrames = 0;
  let sampled = 0;
  // Weak GPUs get a smaller canvas instead of a stuttering page.
  const watchSpeed = (ms: number) => {
    if (quality < 0.6 || ms > 200) return;
    sampled++;
    if (ms > 26) slowFrames++;
    if (sampled < 90) return;
    if (slowFrames > 45) {
      quality *= 0.7;
      resize();
    }
    sampled = 0;
    slowFrames = 0;
  };
  const tick = () => {
    const now = performance.now();
    const ms = now - last;
    last = now;
    watchSpeed(ms);
    const dt = Math.min(0.1, Math.max(0, ms / 1000));
    damp(lookX, target.x, dt);
    damp(lookY, target.y, dt);
    draw(now / 1000);
    markReady();
    frame = requestAnimationFrame(tick);
  };

  // Only draw while the hero is on screen and the tab is visible.
  let inView = true;
  const update = () => {
    const run = inView && !document.hidden;
    if (run && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    } else if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  let leaveTimer = 0;
  const area = canvas.parentElement ?? canvas;
  const onMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    clearTimeout(leaveTimer);
    const rect = canvas.getBoundingClientRect();
    target.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    target.y = 1 - ((e.clientY - rect.top) / rect.height) * 2;
  };
  const onLeave = () => {
    clearTimeout(leaveTimer);
    leaveTimer = window.setTimeout(() => {
      target.x = 0;
      target.y = 0;
    }, SNAP_BACK_MS);
  };
  const onLost = (e: Event) => {
    e.preventDefault();
    inView = false;
    update();
  };

  resize();
  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(canvas);
  const viewObserver = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    update();
  });
  viewObserver.observe(canvas);
  area.addEventListener('pointermove', onMove);
  area.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('webglcontextlost', onLost);
  document.addEventListener('visibilitychange', update);
  update();

  return () => {
    inView = false;
    update();
    clearTimeout(leaveTimer);
    sizeObserver.disconnect();
    viewObserver.disconnect();
    area.removeEventListener('pointermove', onMove);
    area.removeEventListener('pointerleave', onLeave);
    canvas.removeEventListener('webglcontextlost', onLost);
    document.removeEventListener('visibilitychange', update);
    freeTargets();
  };
}
