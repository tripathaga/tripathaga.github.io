/** The little of WebGL 1 that the film needs: programs, buffers and textures. Everything is blended premultiplied, so that light can be added (alpha 0) and paint laid over (alpha 1) without a change of state. */
export type Rgb = readonly [number, number, number];

const known = new Map<string, Rgb>();
export function rgb(hex: string): Rgb {
  let c = known.get(hex);
  if (!c) {
    const n = parseInt(hex.slice(1), 16);
    c = [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
    known.set(hex, c);
  }
  return c;
}
export const blend = (a: Rgb, b: Rgb, t: number): Rgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/** A layer's place in the picture: every point is scaled, then moved. Units are those of the drawings, 844 from top to bottom. */
export interface At { x: number; y: number; sx: number; sy: number }
export const HERE: At = { x: 0, y: 0, sx: 1, sy: 1 };
/** Grows or shrinks around one point that stays where it is, then moves. */
export const around = (px: number, py: number, scale: number, dx = 0, dy = 0): At => ({ x: px * (1 - scale) + dx, y: py * (1 - scale) + dy, sx: scale, sy: scale });
/** First `inner`, then `outer`. */
export const within = (outer: At, inner: At): At => ({ x: outer.x + inner.x * outer.sx, y: outer.y + inner.y * outer.sy, sx: inner.sx * outer.sx, sy: inner.sy * outer.sy });

export interface Mesh { buffer: WebGLBuffer; count: number; strip: boolean }
export interface Picture { texture: WebGLTexture; x: number; y: number; w: number; h: number; /** How many bytes it takes. */ room: number }

const HEAD = `precision highp float;
uniform vec4 uAt; uniform vec3 uView; // half the width, half the height, pixels for each unit
uniform vec3 uCamera; // moved by, and how much larger
vec2 place(vec2 p) { return p * uAt.zw + uAt.xy; }
vec4 screen(vec2 p) { p = (p - vec2(195.0, 422.0)) * uCamera.z + vec2(195.0, 422.0) + uCamera.xy; return vec4((p.x - 195.0) / uView.x, 1.0 - p.y / uView.y, 0.0, 1.0); }
`;

export class Program {
  private readonly places = new Map<string, WebGLUniformLocation | null>();
  private readonly inputs: { at: number; size: number; offset: number }[] = [];
  private stride = 0;
  readonly program: WebGLProgram;

  constructor(private readonly gl: WebGLRenderingContext, vertex: string, fragment: string, inputs: readonly (readonly [string, number])[]) {
    const program = gl.createProgram();
    for (const [type, text] of [[gl.VERTEX_SHADER, HEAD + vertex], [gl.FRAGMENT_SHADER, `#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n${fragment}`]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, text);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(shader) ?? 'shader');
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(program) ?? 'program');
    this.program = program;
    for (const [name, size] of inputs) {
      this.inputs.push({ at: gl.getAttribLocation(program, name), size, offset: this.stride });
      this.stride += size * 4;
    }
  }

  use(mesh: Mesh): this {
    const { gl } = this;
    gl.useProgram(this.program);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buffer);
    for (let i = 0; i < 8; i++) gl.disableVertexAttribArray(i);
    for (const { at, size, offset } of this.inputs) {
      if (at < 0) continue;
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, size, gl.FLOAT, false, this.stride, offset);
    }
    return this;
  }

  set(name: string, ...v: number[]): this {
    const { gl } = this;
    const at = this.find(name);
    if (v.length === 1) gl.uniform1f(at, v[0]!);
    else if (v.length === 2) gl.uniform2f(at, v[0]!, v[1]!);
    else if (v.length === 3) gl.uniform3f(at, v[0]!, v[1]!, v[2]!);
    else gl.uniform4f(at, v[0]!, v[1]!, v[2]!, v[3]!);
    return this;
  }
  whole(name: string, v: number): this { this.gl.uniform1i(this.find(name), v); return this; }
  setAll(name: string, v: Float32Array): this { this.gl.uniform3fv(this.find(name), v); return this; }
  place(at: At): this { return this.set('uAt', at.x, at.y, at.sx, at.sy); }

  draw(mesh: Mesh, part = 1): void {
    const { gl } = this;
    const count = mesh.strip ? mesh.count : Math.floor((mesh.count * part) / 6) * 6;
    gl.drawArrays(mesh.strip ? gl.TRIANGLE_STRIP : gl.TRIANGLES, 0, count);
  }

  private find(name: string): WebGLUniformLocation | null {
    let at = this.places.get(name);
    if (at === undefined) {
      at = this.gl.getUniformLocation(this.program, name);
      this.places.set(name, at);
    }
    return at;
  }
}

export function mesh(gl: WebGLRenderingContext, data: readonly number[] | Float32Array, size: number, strip = false): Mesh {
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data instanceof Float32Array ? data : new Float32Array(data), gl.STATIC_DRAW);
  return { buffer, count: data.length / size, strip };
}

/** One ribbon as triangles. `row` gives the numbers at each of its points, and the side (-1 or 1) is put after them. */
export function ribbon(out: number[], points: number, row: (i: number) => readonly number[]): void {
  let before = row(0);
  for (let i = 1; i < points; i++) {
    const now = row(i);
    out.push(...before, -1, ...before, 1, ...now, -1, ...now, -1, ...before, 1, ...now, 1);
    before = now;
  }
}

export function texture(gl: WebGLRenderingContext, from: TexImageSource, repeat = false): WebGLTexture {
  const made = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, made);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, from);
  const { width, height } = from as HTMLCanvasElement;
  const even = (width & (width - 1)) === 0 && (height & (height - 1)) === 0;
  if (even) gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, even ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  for (const way of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, way, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE);
  return made;
}
