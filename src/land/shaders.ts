/** What the graphics card runs. The land and the water share the light and the air. */
const AIR = `
uniform vec3 eye, sun, sunColour, skyLow, skyHigh;
uniform float reach, story;
vec3 skyAt(vec3 d) {
  float up = clamp(d.y, 0.0, 1.0);
  vec3 c = mix(skyLow, skyHigh, pow(up, 0.55));
  float near = max(dot(d, sun), 0.0);
  return c + sunColour * (0.30 * pow(near, 6.0) + 0.5 * pow(near, 60.0)) * (1.0 - 0.6 * up);
}
vec3 throughAir(vec3 c, vec3 way, float far) {
  float haze = 1.0 - exp(-far / (reach * 0.62));
  haze = max(haze, smoothstep(reach * 0.72, reach, far));
  vec3 d = way / max(far, 0.001);
  return mix(c, skyAt(vec3(d.x, max(d.y, 0.0) * 0.6, d.z)), haze);
}
float hash(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
`;

export const LAND_VERTEX = `
precision highp float;
attribute vec2 grid;
attribute vec2 rise;
attribute vec4 slope;
uniform mat4 view;
uniform vec4 piece;
uniform vec3 eye;
varying vec3 at, normal;
varying float metres, wet, icy;
void main() {
  metres = rise.x * 0.25;
  wet = rise.y;
  icy = slope.w;
  normal = slope.xyz;
  at = vec3(piece.x + min(grid.x, 32.0) * piece.z, metres * 0.001, piece.y + grid.y * piece.z);
  gl_Position = view * vec4(at - eye, 1.0);
}`;

export const LAND_FRAGMENT = `
precision highp float;
varying vec3 at, normal;
varying float metres, wet, icy;
uniform float sunLine, time;
${AIR}
void main() {
  vec3 way = at - eye;
  float far = length(way);
  vec3 n = normalize(normal);
  float rough = noise(at.xz * 7.0) * 0.6 + noise(at.xz * 23.0) * 0.4;
  float fine = far < 9.0 ? noise(at.xz * 70.0) : 0.5;
  // Close by, a grain of trees and stones, which the measured land is too coarse to show.
  float grain = far < 4.0 ? mix(noise(mat2(0.80, 0.60, -0.60, 0.80) * at.xz * 130.0) * 0.55 + noise(mat2(0.39, 0.92, -0.92, 0.39) * at.xz * 290.0) * 0.45, 0.5, smoothstep(0.8, 4.0, far)) : 0.5;
  float steep = 1.0 - n.y;
  float h = metres + (rough - 0.5) * 420.0;

  // The plain is laid out in plots.
  vec2 plots = mat2(0.93, 0.36, -0.36, 0.93) * at.xz * vec2(5.0, 8.0);
  float plot = far < 14.0 ? mix(hash(floor(plots)), 0.5, smoothstep(5.0, 14.0, far)) : 0.5;
  vec3 plain = mix(vec3(0.33, 0.40, 0.20), vec3(0.62, 0.55, 0.34), plot);
  vec3 low = vec3(0.33, 0.355, 0.215);
  vec3 wood = vec3(0.13, 0.185, 0.125);
  vec3 pasture = vec3(0.44, 0.40, 0.26);
  vec3 rock = vec3(0.40, 0.365, 0.335);
  vec3 snow = vec3(0.93, 0.95, 0.99);
  vec3 c = mix(plain, low, smoothstep(300.0, 460.0, metres + (rough - 0.5) * 60.0));
  float trees = smoothstep(500.0, 1500.0, h) * (1.0 - smoothstep(3250.0, 3800.0, h));
  c = mix(c, wood, trees * smoothstep(0.30, 0.62, rough + steep * 0.5 + trees * 0.12));
  c = mix(c, pasture, smoothstep(3200.0, 3800.0, h));
  c = mix(c, rock, max(smoothstep(0.34, 0.60, steep + (fine - 0.5) * 0.16), smoothstep(3900.0, 4500.0, h)));
  c *= (0.80 + 0.40 * fine) * (0.70 + 0.60 * grain);
  float white = smoothstep(4500.0, 5200.0, h) * (1.0 - smoothstep(0.42, 0.72, steep - (rough - 0.5) * 0.3));
  c = mix(c, snow, white);
  float ice = smoothstep(0.25, 0.8, icy);
  float dirt = noise(at.xz * vec2(17.0, 13.0) + fine);
  c = mix(c, mix(vec3(0.44, 0.45, 0.47), vec3(0.80, 0.87, 0.92), dirt * 0.8 + fine * 0.3), ice);

  float face = max(dot(n, sun), 0.0);
  float touched = smoothstep(sunLine - 260.0, sunLine + 260.0, metres);
  vec3 above = mix(skyLow, skyHigh, 0.55);
  vec3 light = sunColour * face * touched * 1.25 + above * (0.42 + 0.34 * n.y) + skyLow * 0.10;
  vec3 seen = c * light;

  float lake = smoothstep(0.42, 0.58, wet);
  if (lake > 0.0) {
    vec3 d = way / far;
    float ripple = (noise(at.xz * 30.0 + time * 0.12) - 0.5) * 0.05;
    vec3 r = reflect(d, normalize(vec3(ripple, 1.0, ripple)));
    float skin = 0.10 + 0.75 * pow(1.0 - max(-d.y, 0.0), 4.0);
    vec3 water = mix(vec3(0.05, 0.27, 0.28) * (above * 0.9 + sunColour * 0.35 * touched), skyAt(r), skin);
    seen = mix(seen, water, lake);
  }
  vec3 real = throughAir(seen, way, far);

  if (story > 0.0) {
    // The scroll: flat colours in bands, with a dark line where one meets the next.
    float bands = metres / 260.0 + (rough - 0.5) * 0.10;
    float step1 = floor(bands);
    float pick = mod(step1, 4.0);
    vec3 flat1 = pick < 1.0 ? vec3(0.36, 0.45, 0.30) : pick < 2.0 ? vec3(0.72, 0.52, 0.24) : pick < 3.0 ? vec3(0.27, 0.40, 0.37) : vec3(0.62, 0.34, 0.22);
    if (metres > 4700.0) flat1 = vec3(0.95, 0.92, 0.84);
    flat1 = mix(flat1, vec3(0.953, 0.918, 0.847), 0.10);
    flat1 *= face * touched > 0.42 ? 1.08 : 0.82;
    float edge = fract(bands);
    float inked = smoothstep(0.012, 0.022 + far * 0.006, edge) * smoothstep(0.012, 0.022 + far * 0.006, 1.0 - edge);
    flat1 = mix(vec3(0.11, 0.10, 0.14), flat1, mix(inked, 1.0, smoothstep(5.0, 14.0, far)));
    vec3 paper = mix(vec3(0.953, 0.918, 0.847), vec3(0.914, 0.706, 0.298), 0.25);
    flat1 = mix(flat1, paper, smoothstep(reach * 0.25, reach * 0.95, far));
    real = mix(real, flat1, story);
  }
  gl_FragColor = vec4(real, 1.0);
}`;

export const WATER_VERTEX = `
precision highp float;
attribute vec3 spot;
attribute vec4 run;
attribute vec3 tint;
uniform mat4 view;
uniform vec3 eye;
varying vec3 at, colour;
varying float along, across, quick, wide;
void main() {
  at = spot;
  colour = tint;
  along = run.x; across = run.y; quick = run.z; wide = run.w;
  gl_Position = view * vec4(at - eye, 1.0);
}`;

export const WATER_FRAGMENT = `
precision highp float;
varying vec3 at, colour;
varying float along, across, quick, wide;
uniform float time, sunLine, front, stroke;
uniform vec3 other;
uniform float meets, side;
${AIR}
void main() {
  vec3 way = at - eye;
  float far = length(way);
  vec3 d = way / far;
  if (quick < 0.0) discard;
  float bank = (noise(vec2(along * 14.0, side)) - 0.5) * 0.34;
  float edge = 1.0 - smoothstep(0.62, 0.92, abs(across) + bank * 0.7);
  if (edge < 0.02) discard;
  // Below the meeting the two run side by side for a while, then mix.
  vec3 body = colour;
  if (meets > 0.0 && along > meets) {
    float mixed = smoothstep(0.0, 4.5, along - meets);
    float share = smoothstep(-0.18, 0.18, across * side + (noise(vec2(along * 6.0 - time * 0.25, 3.0)) - 0.5) * 0.7 * (0.3 + mixed));
    body = mix(mix(other, colour, share), mix(other, colour, 0.5), mixed);
  }
  float speed = time * (0.35 + quick * 0.9);
  float run1 = noise(vec2(along * 26.0 - speed * 3.0, across * wide * 40.0));
  float run2 = noise(vec2(along * 9.0 - speed * 1.4, across * 2.5 + 7.0));
  float foam = smoothstep(0.62 - quick * 0.34, 0.95, run1 * 0.6 + run2 * 0.5) * (0.25 + quick * 0.9);
  float touched = smoothstep(sunLine - 260.0, sunLine + 260.0, at.y * 1000.0);
  vec3 above = mix(skyLow, skyHigh, 0.55);
  vec3 light = above * 1.05 + sunColour * (0.15 + 0.45 * touched);
  float skin = 0.08 + 0.72 * pow(1.0 - max(-d.y, 0.0), 4.0);
  vec3 r = reflect(d, normalize(vec3((run1 - 0.5) * 0.25, 1.0, (run2 - 0.5) * 0.25)));
  vec3 seen = mix(body * light * (0.80 + 0.4 * run2), skyAt(r), skin * (1.0 - foam));
  seen = mix(seen, vec3(0.95) * (light * 0.8 + 0.12), clamp(foam, 0.0, 0.85));
  // One stroke of light that runs down the water, to show the way.
  float lit = exp(-pow((along - stroke) * 5.0, 2.0)) * (1.0 - abs(across));
  seen += vec3(1.0, 0.86, 0.55) * lit * 0.6;
  vec3 c = throughAir(seen, way, far);
  if (story > 0.0) {
    float wave = sin(along * 90.0 - time * 1.6 + sin(across * 5.0) * 1.7);
    vec3 painted = mix(vec3(0.078, 0.34, 0.42), vec3(0.953, 0.918, 0.847), smoothstep(0.72, 0.86, wave));
    painted = mix(painted, vec3(0.11, 0.10, 0.14), smoothstep(0.66, 0.76, abs(across)));
    vec3 dry = mix(vec3(0.80, 0.68, 0.46), vec3(0.62, 0.50, 0.32), step(0.62, noise(vec2(along * 40.0, across * 6.0))));
    dry = mix(dry, vec3(0.11, 0.10, 0.14), smoothstep(0.70, 0.78, abs(across)));
    float full = smoothstep(0.03, -0.03, along - front + (noise(vec2(across * 4.0, time * 2.0)) - 0.5) * 0.12);
    float lip = exp(-pow((along - front + 0.03) * 16.0, 2.0));
    painted = mix(painted, vec3(0.98, 0.96, 0.90), lip);
    c = mix(c, mix(dry, painted, full), story);
  }
  gl_FragColor = vec4(c, edge);
}`;

export const SKY_VERTEX = `
precision highp float;
attribute vec2 corner;
uniform vec3 right, up, ahead;
varying vec3 way;
void main() {
  way = ahead + right * corner.x + up * corner.y;
  gl_Position = vec4(corner, 0.9999, 1.0);
}`;

export const SKY_FRAGMENT = `
precision highp float;
varying vec3 way;
${AIR}
void main() {
  vec3 d = normalize(way);
  vec3 c = skyAt(d);
  if (story > 0.0) {
    vec3 paper = mix(vec3(0.953, 0.918, 0.847), vec3(0.914, 0.706, 0.298), 0.25 + 0.35 * smoothstep(0.02, 0.5, d.y));
    c = mix(c, paper, story);
  }
  // Fine grain, so that the dawn does not show as steps.
  c += (hash(gl_FragCoord.xy * 0.017) - 0.5) / 200.0;
  gl_FragColor = vec4(c, 1.0);
}`;
