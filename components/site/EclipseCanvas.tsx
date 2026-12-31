"use client";

import { useEffect, useRef, type RefObject } from "react";

export interface EclipseState {
  /** 0–1: how much of the ring has caught light. */
  ignite: number;
  /** Extra radius in CSS pixels, used by the scroll transition. */
  grow: number;
  flare: number;
  pointerX: number;
  pointerY: number;
}

/** Where the ring sits, in CSS pixels relative to the stage. */
export function eclipseGeometry(anchor: HTMLElement, stageWidth: number) {
  return {
    x: anchor.offsetLeft + anchor.offsetWidth / 2,
    y: anchor.offsetTop + anchor.offsetWidth * 0.46,
    radius: Math.min(anchor.offsetWidth * 0.46, stageWidth * 0.45),
  };
}

const VERTEX = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAGMENT = `
precision highp float;
uniform vec2 uRes, uCenter, uPointer;
uniform float uRadius, uTime, uIgnite, uFlare, uScale;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){ float v = 0.0, a = 0.5; for(int i = 0; i < 4; i++){ v += a * noise(p); p = p * 2.03 + 17.1; a *= 0.5; } return v; }

float motes(vec2 p, float size, float speed){
  p.y -= uTime * speed; vec2 id = floor(p / size), f = fract(p / size) - 0.5;
  float r = hash(id); vec2 o = (vec2(r, hash(id + 7.0)) - 0.5) * 0.7;
  float twinkle = 0.5 + 0.5 * sin(uTime * (0.6 + r) + r * 40.0);
  return smoothstep(0.045, 0.0, length(f - o)) * twinkle * step(0.72, r);
}

void main(){
  vec2 p = (gl_FragCoord.xy - uCenter) / uScale;
  float r = uRadius / uScale, d = length(p), a = atan(p.x, p.y);
  vec2 dir = p / max(d, 0.001);
  vec3 base = vec3(0.008, 0.075, 0.098), teal = vec3(0.05, 0.42, 0.48), ice = vec3(0.62, 0.97, 1.0), gold = vec3(1.0, 0.78, 0.42);

  // The ring lights from the top down both sides.
  float lit = smoothstep(0.0, 0.35, uIgnite * 3.6 - abs(a));

  vec2 hot = normalize(vec2(-0.75, 0.62) + uPointer * 0.7), hot2 = normalize(vec2(0.86, 0.36) + uPointer * 0.5);
  float beam = 0.2 + 1.1 * pow(max(dot(dir, hot), 0.0), 7.0) + 0.75 * pow(max(dot(dir, hot2), 0.0), 10.0);
  float wisps = fbm(vec2(a * 3.0 + uTime * 0.05, d * 5.0 - uTime * 0.13));
  float gap = d - r, away = abs(gap);

  float core = exp(-away * 420.0) * beam * 1.7;
  float bloom = exp(-away * 34.0) * beam * 0.62;
  float corona = smoothstep(-0.01, 0.02, gap) * exp(-max(gap, 0.0) * 6.5) * (0.18 + wisps * wisps * 2.2) * beam;
  float body = smoothstep(r * 1.25, 0.0, d) * 0.62;
  float haze = exp(-d * 1.7) * 0.32 + fbm(p * 2.2 + uTime * 0.03) * 0.07;

  vec3 color = base;
  color += teal * (body + haze) * (0.35 + 0.65 * uIgnite);
  color += lit * (ice * core + mix(teal, ice, 0.45) * bloom + mix(teal, ice, 0.25) * corona);
  color += lit * gold * exp(-away * 60.0) * pow(max(dot(dir, hot2), 0.0), 26.0) * 0.6;
  color += (ice * motes(p, 0.075, 0.012) * 0.55 + gold * motes(p + 3.3, 0.13, 0.02) * 0.6) * uIgnite * smoothstep(1.3, 0.2, d);
  color += ice * uFlare * exp(-away * 9.0) * 0.8;

  float falloff = smoothstep(1.25, 0.35, d);
  color = mix(base * 0.55, color, falloff);
  color += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 128.0;
  gl_FragColor = vec4(color, 1.0);
}`;

function createProgram(gl: WebGLRenderingContext): WebGLProgram | null {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

interface EclipseCanvasProps {
  state: RefObject<EclipseState>;
  /** The ring centres itself behind this element. */
  anchor: RefObject<HTMLElement | null>;
}

/** The halo behind the portrait. Falls back to a CSS glow when WebGL is missing. */
export function EclipseCanvas({ state, anchor }: EclipseCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
    if (!canvas || !gl) return;
    const program = createProgram(gl);
    if (!program) return;

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const u = {
      res: at("uRes"), center: at("uCenter"), pointer: at("uPointer"), radius: at("uRadius"),
      time: at("uTime"), ignite: at("uIgnite"), flare: at("uFlare"), scale: at("uScale"),
    };

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ratio = 1;
    let layout = { x: 0, y: 0, radius: 0, height: 0 };
    let request = 0;
    let visible = false;

    const render = (time: number) => {
      const s = state.current;
      gl.uniform2f(u.res, canvas.width, canvas.height);
      gl.uniform2f(u.center, layout.x * ratio, canvas.height - layout.y * ratio);
      gl.uniform2f(u.pointer, s.pointerX, -s.pointerY);
      gl.uniform1f(u.radius, (layout.radius + s.grow) * ratio);
      gl.uniform1f(u.scale, layout.height * ratio);
      gl.uniform1f(u.time, still ? 8 : time / 1000);
      gl.uniform1f(u.ignite, s.ignite);
      gl.uniform1f(u.flare, s.flare);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && !still) request = requestAnimationFrame(render);
    };

    const resize = () => {
      const target = anchor.current;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!target || !width || !height) return;
      ratio = Math.min(window.devicePixelRatio, 1.25);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      layout = {
        ...eclipseGeometry(target, width),
        height: Math.min(height, target.offsetWidth * 1.15),
      };
      if (!visible || still) render(performance.now());
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(request);
      if (visible) request = requestAnimationFrame(render);
    });
    views.observe(canvas);

    return () => {
      cancelAnimationFrame(request);
      sizes.disconnect();
      views.disconnect();
    };
  }, [state, anchor]);

  return <canvas ref={canvasRef} className="eclipse-fallback absolute inset-0 size-full" aria-hidden="true" />;
}
