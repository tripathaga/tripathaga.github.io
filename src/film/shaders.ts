/** All the film's shaders. A line is a ribbon a little wider than itself, whose edge is softened in the fragment shader. */

const LINE_V = `
varying float vAcross; varying float vHalf;
/** Moves a point sideways by half a line's width. Lines thinner than a pixel stay a pixel wide and grow faint instead. */
vec2 widen(vec2 p, vec2 along, float side, float width) {
  float half_ = width * 0.5 * uView.z;
  vHalf = half_;
  float reach = max(half_, 0.5) + 0.75;
  vAcross = side * reach;
  vec2 d = along / max(length(along), 1e-5);
  return p + vec2(-d.y, d.x) * side * reach / uView.z;
}`;
const LINE_F = `
varying float vAcross; varying float vHalf;
float line() { return clamp(max(vHalf, 0.5) + 0.5 - abs(vAcross), 0.0, 1.0) * min(1.0, vHalf * 2.0); }`;

const NOISE = `
float hash(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }`;

/** Plain colour: skies, silhouettes, water. */
export const FLAT = {
  inputs: [['aAt', 2], ['aColour', 4]] as const,
  v: `attribute vec2 aAt; attribute vec4 aColour; uniform vec4 uFog; uniform float uAlpha; varying vec4 vColour;
void main() { gl_Position = screen(place(aAt)); vColour = vec4(mix(aColour.rgb, uFog.rgb, uFog.a), 1.0) * aColour.a * uAlpha; }`,
  f: 'varying vec4 vColour; void main() { gl_FragColor = vColour; }',
};

/** The background: five colours from top to bottom. */
export const SKY = {
  inputs: [['aAt', 2]] as const,
  v: 'attribute vec2 aAt; varying float vY; void main() { gl_Position = vec4(aAt, 0.0, 1.0); vY = 0.5 - aAt.y * 0.5; }',
  f: `varying float vY; uniform vec3 uColour[5]; uniform vec3 uStops;
void main() {
  vec3 c = mix(uColour[0], uColour[1], clamp(vY / uStops.x, 0.0, 1.0));
  c = mix(c, uColour[2], clamp((vY - uStops.x) / (uStops.y - uStops.x), 0.0, 1.0));
  c = mix(c, uColour[3], clamp((vY - uStops.y) / (uStops.z - uStops.y), 0.0, 1.0));
  c = mix(c, uColour[4], clamp((vY - uStops.z) / (1.0 - uStops.z), 0.0, 1.0));
  gl_FragColor = vec4(c, 1.0);
}`,
};

/** A painted plate. */
export const PLATE = {
  inputs: [['aAt', 2]] as const,
  v: `attribute vec2 aAt; uniform vec4 uBox; uniform vec4 uCut; varying vec2 vUv; varying vec2 vIn;
void main() { gl_Position = screen(place(uBox.xy + aAt * uBox.zw)); vIn = aAt; vUv = uCut.xy + aAt * uCut.zw; }`,
  f: `uniform sampler2D uPicture; uniform vec4 uFog; uniform vec2 uAlpha; uniform vec3 uShow; varying vec2 vUv; varying vec2 vIn;
void main() {
  vec4 c = texture2D(uPicture, vUv);
  c.rgb = mix(c.rgb, uFog.rgb * c.a, uFog.a);
  float seen = uAlpha.x * (1.0 - smoothstep(uShow.z * 0.7, uShow.z, distance(vIn, uShow.xy)));
  gl_FragColor = vec4(c.rgb, c.a * uAlpha.y) * seen;
}`,
};

/** Light around a point. */
export const GLOW = {
  inputs: [['aAt', 2]] as const,
  v: `attribute vec2 aAt; uniform vec4 uBox; varying vec2 vIn;
void main() { vIn = aAt * 2.0 - 1.0; gl_Position = screen(place(uBox.xy + vIn * uBox.zw)); }`,
  f: `uniform vec4 uColour; uniform float uCore; varying vec2 vIn;
void main() { float r = length(vIn); float l = max(0.0, 1.0 - r); l = l * l * (0.35 + 0.65 * l * l) + uCore * 0.55 * exp(-r * r * 60.0) * step(r, 1.0); gl_FragColor = vec4(uColour.rgb * l * uColour.a, 0.0); }`,
};

/** Lines that do not change shape. */
export const STROKE = {
  inputs: [['aAt', 2], ['aAlong', 2], ['aWidth', 1], ['aColour', 4], ['aSide', 1]] as const,
  v: `${LINE_V}
attribute vec2 aAt; attribute vec2 aAlong; attribute float aWidth; attribute vec4 aColour; attribute float aSide;
uniform vec4 uFog; uniform vec2 uAlpha; varying vec4 vColour;
void main() {
  gl_Position = screen(widen(place(aAt), aAlong * uAt.zw, aSide, aWidth * abs(uAt.w)));
  vColour = vec4(mix(aColour.rgb, uFog.rgb, uFog.a), uAlpha.y) * aColour.a * uAlpha.x;
}`,
  f: `${LINE_F} varying vec4 vColour; void main() { gl_FragColor = vColour * line(); }`,
};

/**
 * The fall, in depth. The eye hangs at the middle and everything that lies along the way down rushes up past it.
 * Two kinds of line: a star, which is drawn out by its own speed, and a thread of her, which reaches from far above to far below.
 */
export const RUSH = {
  inputs: [['aPlace', 4], ['aGo', 1], ['aSide', 1]] as const,
  v: `${LINE_V}
attribute vec4 aPlace; attribute float aGo; attribute float aSide;
uniform vec4 uFall; uniform vec4 uAxis; uniform vec4 uEye; varying vec4 vColour; // fallen, tilt, streak, time; her middle, her width, 1 for her; sideways, lens, strength, height of the middle
vec3 world(float go) {
  if (uAxis.w < 0.5) return vec3(aPlace.x, mod(aPlace.y + uFall.x, 150.0) - 130.0 - go * uFall.z, aPlace.z);
  float y = 24.0 - 190.0 * go * go, a = aPlace.x * 6.2832 + y * 0.16 + uFall.x * 0.05;
  float along = y - uFall.x;
  float r = uAxis.z * (0.25 + 0.75 * aPlace.y) * (1.0 + 0.3 * sin(along * 0.23 + aPlace.w * 6.0));
  return vec3(uAxis.x + cos(a) * r + sin(along * 0.07) * 0.9, y, uAxis.y + sin(a) * r + cos(along * 0.055) * 0.7);
}
vec3 seen(vec3 p) { float c = cos(uFall.y), s = sin(uFall.y); return vec3(p.x - uEye.x, p.y * c + p.z * s, p.z * c - p.y * s); }
void main() {
  vec3 a = seen(world(aGo)), b = seen(world(aGo + 0.02));
  float d = a.z;
  vec2 way = b.xy * a.z - a.xy * b.z; way.y = -way.y;
  float width = (uAxis.w < 0.5 ? 0.012 + aPlace.w * aPlace.w * 0.05 : 0.005 + aPlace.w * aPlace.w * 0.02) * uEye.y / max(d, 0.6);
  // What lies behind the eye is left undivided, so that the card itself cuts the line where it passes.
  vec2 aside = widen(vec2(0.0), way, aSide, min(width, 9.0));
  gl_Position = vec4((uEye.y * a.x + aside.x * d) / uView.x, (uEye.y * a.y - aside.y * d) / uView.y + (1.0 - uEye.w / uView.y) * d, 0.0, d);
  float light;
  vec3 c;
  if (uAxis.w < 0.5) {
    light = (0.4 + 0.6 * aPlace.w) * smoothstep(130.0, 70.0, -world(0.0).y) * mix(1.0, 0.25, aGo) * smoothstep(0.3, 2.0, d);
    c = fract(aPlace.w * 17.0) < 0.2 ? vec3(1.0, 0.86, 0.66) : vec3(0.74, 0.85, 1.0);
  } else {
    // Light runs down in her, faster than the eye falls.
    float run = 0.5 + 0.5 * sin((a.z * 0.22 - uFall.w * (5.0 + aPlace.z * 6.0)) + aPlace.w * 40.0);
    light = (0.22 + 0.9 * run * run * run) * smoothstep(0.5, 3.0, d) * smoothstep(0.0, 0.1, 1.0 - aGo);
    float pick = fract(aPlace.w * 13.7);
    c = pick < 0.45 ? vec3(1.0, 0.965, 0.863) : pick < 0.65 ? vec3(0.957, 0.824, 0.478) : vec3(0.624, 0.847, 0.9);
  }
  vColour = vec4(c * light * uEye.z, 0.0);
}`,
  f: `${LINE_F} varying vec4 vColour; void main() { gl_FragColor = vColour * line(); }`,
};

/** Her: a bundle of threads of light along a path of eight points, each with its width. */
export const HER = {
  inputs: [['aThread', 4], ['aGo', 1], ['aSide', 1]] as const,
  v: `${LINE_V}
attribute vec4 aThread; attribute float aGo; attribute float aSide; // across, phase, where it starts, seed
uniform vec3 uPath[8]; uniform vec4 uHow; uniform vec2 uShow; varying vec4 vColour; // time, curl, alpha, line width; how far she has come, whole
vec3 along(float s) {
  float t = clamp(s, 0.0, 1.0) * 6.9999; int i = int(t); float f = t - float(i);
  vec3 a = uPath[i > 0 ? i - 1 : 0], b = uPath[i], c = uPath[i + 1], d = uPath[i < 6 ? i + 2 : 7];
  return 0.5 * (2.0 * b + (c - a) * f + (2.0 * a - 5.0 * b + 4.0 * c - d) * f * f + (3.0 * b - a - 3.0 * c + d) * f * f * f);
}
vec2 thread(float s) {
  vec3 p = along(s); vec2 d = along(s + 0.01).xy - along(s - 0.01).xy; d /= max(length(d), 1e-4);
  float off = (aThread.x * 0.8 + 0.25 * sin(s * uHow.y + aThread.y * 6.3 - uHow.x * 2.0)) * max(p.z, 0.0) * 0.5;
  return p.xy + vec2(-d.y, d.x) * off;
}
void main() {
  float from = mix(aThread.z * 0.6, 0.0, uShow.y), to = mix(min(1.0, from + 0.28 + aThread.w * 0.6), 1.0, uShow.y);
  float s = mix(from, to, aGo);
  float come = uShow.y > 0.5 || uShow.x > 0.999 ? uShow.x : uShow.x * mix(0.7, 1.04, aThread.w * aThread.w);
  float far = min(s, come);
  vec2 p = thread(far);
  float fine = uHow.w * (0.5 + fract(aThread.w * 7.3) * 1.3) * uAt.z;
  gl_Position = screen(widen(place(p), (thread(far + 0.006) - thread(far - 0.006)), aSide, fine));
  float ends = smoothstep(0.0, 0.07, aGo) * (1.0 - smoothstep(0.86, 1.0, aGo));
  float a = uHow.z * (0.35 + 0.65 * (1.0 - abs(aThread.x))) * mix(ends, 1.0, uShow.y) * (uShow.y > 0.5 || uShow.x > 0.999 ? step(s, come + 0.02) : 1.0 - smoothstep(come * 0.8, come, s));
  float pick = fract(aThread.w * 13.7);
  vec3 c = pick < 0.4 ? vec3(1.0, 0.965, 0.863) : pick < 0.65 ? vec3(0.957, 0.824, 0.478) : pick < 0.9 ? vec3(0.624, 0.847, 0.878) : vec3(0.914, 0.706, 0.298);
  // Light runs along every thread, each at its own pace: she is never still.
  float run = 0.5 + 0.5 * sin(s * (9.0 + aThread.w * 12.0) - uHow.x * (4.0 + aThread.y * 5.0) + aThread.w * 50.0);
  a *= 0.55 + 1.1 * run * run * run;
  vColour = vec4(c * a, 0.0);
}`,
  f: `${LINE_F} varying vec4 vColour; void main() { gl_FragColor = vColour * line(); }`,
};

/** The edge of the opening: of the hair that closes over her, and of the ice that lets her go. */
const MOUTH = `
uniform vec4 uMouth; // middle, size, how much it is the ice mouth
float mouth(float a) {
  float s = sin(a), t = clamp((0.5 - s) / 0.9, 0.0, 1.0); t = t * t * (3.0 - 2.0 * t);
  float ice = mix(96.0, 152.0, t) * (1.0 + 0.13 * sin(a * 3.0 + 1.0) + 0.07 * sin(a * 7.0));
  return mix(130.0 * (1.0 + 0.05 * sin(a * 2.0 + 1.0)), ice, uMouth.w) * uMouth.z;
}`;

/** Shiva's hair, which is one field of spirals. Turning it and going into it are the same movement. Straightened, it is the cave at Gomukh. */
export const HAIR = {
  inputs: [['aStrand', 4], ['aKind', 2], ['aGo', 1], ['aSide', 1]] as const,
  v: `${LINE_V}${NOISE}${MOUTH}
attribute vec4 aStrand; attribute vec2 aKind; attribute float aGo; attribute float aSide; // where out, angle, length, seed; shade, fineness
uniform vec4 uField; uniform vec3 uLook; uniform vec4 uWarm; varying vec4 vColour; // going in, twist, turn, straightness; ice, alpha, floor; another colour, and how much of it
const float INNER = 2.1; const float SPAN = 5.1;
vec2 strand(float l) {
  float a = aStrand.y - uField.y * (l - 5.3) + uField.z, r = exp(l);
  float n = noise(vec2(l * 2.3 + 3.0, sin(a) * 1.2 + 5.0)) - 0.5;
  a += uField.w * (0.16 * sin(l * 3.1 + a * 4.0) + 0.1 * sin(l * 1.7 + 2.0));
  return uMouth.xy + vec2(cos(a), sin(a) * mix(1.12, 1.03, uField.w)) * r * (1.0 + n * 0.16);
}
void main() {
  float out_ = fract(aStrand.x + uField.x / SPAN);
  float l0 = INNER + out_ * SPAN, len = aStrand.z * mix(1.0, 1.05, uField.w);
  float l = l0 - len * aGo;
  vec2 p = strand(l), d = strand(l - 0.02) - strand(l + 0.02), from = p - uMouth.xy;
  float r = length(from), a = atan(from.y, from.x), edge = mouth(a);
  float fine = aKind.y > 0.5 ? 0.5 + aStrand.w * 0.8 : 1.8 + aStrand.w * 4.2;
  fine *= mix(pow(r / 210.0, 0.75), pow(r / 230.0, 0.5), uField.w);
  gl_Position = screen(widen(p, d, aSide, fine * (0.35 + 0.65 * sin(aGo * 3.0 + 0.07))));
  float ice = uLook.x * (1.0 - smoothstep(1.1, 3.1, r / max(edge, 1.0) + aStrand.w * 0.5));
  float k = aKind.x * 5.0;
  vec3 hair = aKind.y > 0.5 ? mix(vec3(0.43, 0.55, 0.68), vec3(0.66, 0.75, 0.84), step(0.66, aKind.x))
    : k < 1.0 ? vec3(0.047, 0.078, 0.141) : k < 2.0 ? vec3(0.086, 0.141, 0.235) : k < 3.0 ? vec3(0.149, 0.235, 0.361) : k < 4.0 ? vec3(0.247, 0.361, 0.502) : vec3(0.039, 0.059, 0.11);
  vec3 cold = mix(vec3(0.145, 0.314, 0.43), mix(vec3(0.44, 0.69, 0.8), vec3(0.93, 0.98, 1.0), smoothstep(0.55, 0.95, ice)), smoothstep(0.1, 0.6, ice));
  cold *= 0.7 + 0.35 * fract(aStrand.w * 5.7); hair *= 1.18;
  vec3 c = mix(hair, cold, smoothstep(0.02, 0.3, ice));
  c = mix(c, uWarm.rgb * dot(c, vec3(0.9)), uWarm.a);
  float alpha = mix(aKind.y > 0.5 ? 0.4 : 0.78, 0.8, ice) * uLook.y;
  alpha *= smoothstep(0.0, 0.06, out_) * (1.0 - smoothstep(0.97, 1.0, out_)) * smoothstep(0.985, 1.05, r / max(edge, 0.001));
  alpha *= 1.0 - uLook.z * smoothstep(0.3, 0.5, sin(a));
  vColour = vec4(c, 1.0) * alpha;
}`,
  f: `${LINE_F} varying vec4 vColour; void main() { gl_FragColor = vColour * line(); }`,
};

/** She, in the hair: one spiral of threads. Unwound, she is the river that runs out of the cave. */
export const COIL = {
  inputs: [['aThread', 4], ['aGo', 1], ['aSide', 1]] as const,
  v: `${LINE_V}${NOISE}
attribute vec4 aThread; attribute float aGo; attribute float aSide;
uniform vec2 uMiddle; uniform vec4 uCoil; uniform vec4 uLook; varying vec4 vColour; // twist, turn, spread, straightness; inner end, outer end, alpha, time
vec2 at(float l) {
  float r = exp(l), a = uCoil.y - uCoil.x * (l - 5.3);
  float n = noise(vec2(l * 2.3 + 3.0, sin(a) * 1.2 + 5.0)) - 0.5;
  float w = aThread.x + 0.16 * sin(l * 5.0 + aThread.y * 6.3 - uLook.w * 1.5);
  // Coiled, the spread is across the turn. Straight, it is the width of the river.
  float rr = r * (1.0 + w * 0.055 * (1.0 - uCoil.w)) * (1.0 + n * 0.16 * (1.0 - uCoil.w));
  vec2 p = vec2(cos(a), sin(a) * mix(1.12, 1.0, uCoil.w)) * rr;
  return uMiddle + p + vec2(w * r * uCoil.z, 0.0) * uCoil.w;
}
void main() {
  float l = mix(uLook.x, uLook.y, pow(aGo, 0.6));
  vec2 p = at(l); float r = exp(l);
  gl_Position = screen(widen(p, at(l + 0.01) - at(l - 0.01), aSide, (0.5 + aThread.w * 0.8) * clamp(pow(r / 200.0, 0.5), 0.35, 2.2)));
  float pick = fract(aThread.w * 9.1);
  vec3 c = pick < 0.4 ? vec3(1.0, 0.953, 0.816) : pick < 0.7 ? vec3(0.957, 0.812, 0.47) : vec3(0.56, 0.83, 0.88);
  float run = 0.5 + 0.5 * sin(l * 9.0 + uLook.w * (5.0 + aThread.y * 4.0) + aThread.w * 30.0);
  vColour = vec4(c * (0.5 + 1.2 * run * run * run) * uLook.z * smoothstep(0.0, 0.05, aGo) * (1.0 - smoothstep(0.97, 1.0, aGo)), 0.0);
}`,
  f: `${LINE_F} varying vec4 vColour; void main() { gl_FragColor = vColour * line(); }`,
};

/** The dark around the opening. */
export const CAVE = {
  inputs: [['aTurn', 2]] as const,
  v: `${MOUTH} attribute vec2 aTurn; uniform vec4 uColour; varying float vOut;
void main() { float m = mouth(aTurn.x); vOut = aTurn.y; gl_Position = screen(uMouth.xy + vec2(cos(aTurn.x), sin(aTurn.x)) * mix(m, 2400.0 + m, aTurn.y)); }`,
  f: 'uniform vec4 uColour; varying float vOut; void main() { gl_FragColor = vec4(uColour.rgb, 1.0) * uColour.a * clamp(vOut * 900.0, 0.0, 1.0); }',
};

/** Icicles over the arch. */
export const ICE = {
  inputs: [['aIce', 4], ['aTip', 1]] as const,
  v: `${MOUTH} attribute vec4 aIce; attribute float aTip; uniform float uAlpha; varying vec4 vColour; // angle, sideways, length, shade
void main() {
  float m = mouth(aIce.x);
  vec2 p = uMouth.xy + vec2(cos(aIce.x), sin(aIce.x)) * m + vec2(aIce.y, mix(-9.0, aIce.z, aTip)) * uMouth.z;
  gl_Position = screen(p);
  vColour = vec4(mix(vec3(0.42, 0.68, 0.8), vec3(1.0), clamp(aTip * 0.8 + aIce.w * 0.3, 0.0, 1.0)), 1.0) * uAlpha * 0.9;
}`,
  f: 'varying vec4 vColour; void main() { gl_FragColor = vColour; }',
};

/** Marks on a level ground or water that comes towards you. */
export const GROUND = {
  inputs: [['aMark', 4], ['aGo', 1], ['aSide', 1]] as const,
  v: `${LINE_V}
attribute vec4 aMark; attribute float aGo; attribute float aSide; // across, far, length, seed
uniform vec4 uEye; uniform vec4 uRun; uniform vec3 uDark; uniform vec3 uLight; uniform vec2 uAlpha; varying vec4 vColour;
// vanishing point, height of the eye, half width of the bed; how far gone, far end, near end, lines along (1) or across (0)
vec2 ground(float x, float z) { return vec2(uEye.x + x * uEye.w / z, uEye.y + uEye.z / z); }
void main() {
  float span = uRun.y - uRun.z;
  float z = uRun.z + mod(aMark.y * span - uRun.x, span);
  float n = z;
  vec2 p, q;
  if (uRun.w > 0.5) { float zz = z + aGo * aMark.z * 0.9; p = ground(aMark.x, zz); q = ground(aMark.x, zz + 0.03); }
  else { float x = aMark.x + (aGo - 0.5) * aMark.z * 0.5; p = ground(x, z + 0.02 * sin(aGo * 9.0 + aMark.w * 30.0)); q = p + vec2(1.0, 0.0); }
  gl_Position = screen(widen(p, q - p, aSide, (0.5 + aMark.w * 1.1) * clamp(1.5 / z, 0.35, 3.2)));
  float a = smoothstep(0.0, 0.25, aGo) * (1.0 - smoothstep(0.75, 1.0, aGo)) * smoothstep(uRun.y, uRun.y * 0.55, n) * smoothstep(0.0, 0.12, n - uRun.z);
  vColour = vec4(aMark.w > 0.5 ? uLight : uDark, uAlpha.y) * a * uAlpha.x;
}`,
  f: `${LINE_F} varying vec4 vColour; void main() { gl_FragColor = vColour * line(); }`,
};

/** The front of her wave: her surface from close above it. */
const WAVE = `
uniform vec4 uWave; // time, how high she stands, where her crest is, going
float n1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(fract(sin(i * 127.1) * 437.58), fract(sin((i + 1.0) * 127.1) * 437.58), f); }
float front(float x) { return uWave.y + sin(x * 0.03 + uWave.x * 2.0) * 8.0 + (n1(x * 0.03 + uWave.x * 0.5) + 0.5 * n1(x * 0.071 - uWave.x * 0.6)) * 20.0 - exp(-pow((x - uWave.z) / 80.0, 2.0)) * 54.0 + pow(abs(x - uWave.z) / 420.0, 1.5) * 26.0; }
float row(float x, float j) { return front(x) + j * j * 0.34 + j * 2.6 + sin(x * 0.05 + j * 1.7 - uWave.x * 3.0) * (1.5 + j * 0.24); }`;
export const WATER = {
  inputs: [['aAt', 2]] as const,
  v: `${WAVE} attribute vec2 aAt; varying float vDeep;
void main() { float x = 195.0 + aAt.x * uView.x * 1.02; vDeep = aAt.y; gl_Position = screen(vec2(x, mix(front(x), 870.0, aAt.y))); }`,
  f: `varying float vDeep; void main() { vec3 c = vDeep < 0.42 ? mix(vec3(0.247, 0.576, 0.643), vec3(0.078, 0.341, 0.42), vDeep / 0.42) : mix(vec3(0.078, 0.341, 0.42), vec3(0.027, 0.125, 0.18), (vDeep - 0.42) / 0.58); gl_FragColor = vec4(c, 1.0); }`,
};
export const RIPPLE = {
  inputs: [['aAt', 2], ['aSide', 1]] as const,
  v: `${LINE_V}${WAVE} attribute vec2 aAt; attribute float aSide; varying vec4 vColour;
void main() {
  float x = 195.0 + aAt.x * uView.x * 1.02, j = aAt.y, y = row(x, j);
  gl_Position = screen(widen(vec2(x, y), vec2(4.0, row(x + 4.0, j) - y), aSide, j < 3.0 ? 2.6 - j * 0.6 : 0.5 + fract(j * 0.618)));
  vec3 c = mod(j, 3.0) < 0.5 ? vec3(1.0, 0.95, 0.8) : vec3(0.56, 0.815, 0.847);
  vColour = vec4(c, 1.0) * (j < 3.0 ? 0.95 : 0.4);
}`,
  f: `${LINE_F} varying vec4 vColour; void main() { gl_FragColor = vColour * line(); }`,
};
export const SPRAY = {
  inputs: [['aDrop', 4]] as const,
  v: `${WAVE} attribute vec4 aDrop; varying float vA;
void main() {
  float life = fract(aDrop.y + uWave.x * (0.25 + aDrop.z * 0.4)), x = 195.0 + aDrop.x * uView.x + (aDrop.w - 0.5) * 24.0 * life;
  float y = front(x) - sin(life * 3.14) * (6.0 + aDrop.z * aDrop.z * 42.0) * uWave.w;
  gl_Position = screen(vec2(x, y)); gl_PointSize = (1.0 + aDrop.w * 2.6) * uView.z + 1.0; vA = (0.35 + 0.6 * aDrop.w) * (1.0 - life * 0.7);
}`,
  f: 'varying float vA; void main() { float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(1.0, 0.98, 0.94, 1.0) * vA * clamp(2.5 - 2.5 * r, 0.0, 1.0); }',
};

/** Paper: a fine grain and a darker rim over the whole picture. */
export const PAPER = {
  inputs: [['aAt', 2]] as const,
  v: 'attribute vec2 aAt; varying vec2 vAt; void main() { vAt = aAt; gl_Position = vec4(aAt, 0.0, 1.0); }',
  f: `uniform sampler2D uPicture; uniform vec3 uPaper; uniform vec3 uView; varying vec2 vAt; // grain, rim, pixels for each tile
void main() {
  vec2 from = vec2(vAt.x * min(1.0, 195.0 / uView.x + 0.45), vAt.y + 0.08);
  float rim = smoothstep(0.55, 1.5, length(from)) * uPaper.y;
  float g = (texture2D(uPicture, gl_FragCoord.xy / uPaper.z).r - 0.5) * uPaper.x;
  gl_FragColor = vec4(vec3((0.5 + g) * (1.0 - rim)), 1.0);
}`,
};
