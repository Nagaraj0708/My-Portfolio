"use client";

import { useEffect, useRef, type RefObject } from "react";

export interface RouteState {
  /** 0–3: whole numbers are landings. */
  flown: number;
}

type LatLon = readonly [number, number];
interface Projected { x: number; y: number; depth: number }

const CITIES: { name: string; at: LatLon; side: -1 | 1 }[] = [
  { name: "Chennai", at: [13.08, 80.27], side: 1 },
  { name: "Delhi", at: [28.61, 77.2], side: 1 },
  { name: "Mumbai", at: [19.07, 72.88], side: -1 },
];
const RAD = Math.PI / 180;
const MIDDLE_LON = 77;
const STEPS = 60;

const GRID: LatLon[] = [];
for (let lat = -16; lat <= 78; lat += 2.1) {
  for (let lon = -56; lon <= 56; lon += 2.1) GRID.push([lat, MIDDLE_LON + lon]);
}

/** Canvas globe seen over its horizon, with the trip's arcs drawn as far as `flown`. */
export function RouteGlobe({ state }: { state: RefObject<RouteState> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = getComputedStyle(canvas).fontFamily;
    let width = 0;
    let height = 0;
    /** Marks grow with the desktop type scale, so they match on large monitors. */
    let mark = 1;
    let request = 0;
    let visible = false;

    const draw = (time: number) => {
      const small = width < 640;
      const radius = Math.max(height * (small ? 3.1 : 2.05), width * 0.85);
      const top = height * 0.13;
      const cx = width / 2;
      const cy = top + radius;
      const flown = state.current.flown;
      const tilt = CITIES[0].at[0] * RAD - Math.asin((cy - height * (small ? 0.86 : 0.8)) / radius);
      const spin = still ? 0 : (flown - 1.5) * 0.9 * RAD;
      const sin = Math.sin(tilt);
      const cos = Math.cos(tilt);

      const project = ([lat, lon]: LatLon, lift = 0): Projected => {
        const a = lat * RAD;
        const o = (lon - MIDDLE_LON) * RAD + spin;
        const x = Math.cos(a) * Math.sin(o);
        const y = Math.sin(a);
        const z = Math.cos(a) * Math.cos(o);
        const r = radius * (1 + lift);
        return { x: cx + r * x, y: cy - r * (y * cos - z * sin), depth: y * sin + z * cos };
      };

      ctx.clearRect(0, 0, width, height);

      const air = ctx.createRadialGradient(cx, cy, radius * 0.94, cx, cy, radius * 1.09);
      air.addColorStop(0, "rgba(20,110,125,0)");
      air.addColorStop(0.38, "rgba(40,160,176,0.34)");
      air.addColorStop(0.4, "rgba(150,240,250,0.55)");
      air.addColorStop(0.46, "rgba(40,160,176,0.26)");
      air.addColorStop(1, "rgba(20,110,125,0)");
      ctx.fillStyle = air;
      ctx.fillRect(0, 0, width, height);

      ctx.beginPath();
      ctx.arc(cx, cy, radius, Math.PI * 1.15, Math.PI * 1.85);
      ctx.strokeStyle = "rgba(214,250,255,0.85)";
      ctx.lineWidth = 1.5 * mark;
      ctx.stroke();

      for (const point of GRID) {
        const p = project(point);
        if (p.depth < 0.03 || p.x < -4 || p.x > width + 4 || p.y > height + 4) continue;
        const wave = still ? 0.5 : 0.5 + 0.5 * Math.sin(time / 900 + point[0] * 0.35 + point[1] * 0.22);
        ctx.globalAlpha = 0.2 + wave * 0.38;
        ctx.fillStyle = "#7fd3de";
        const size = (1 + wave * 0.9) * mark;
        ctx.fillRect(p.x - size / 2, p.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;

      CITIES.forEach((city, leg) => {
        const from = city.at;
        const to = CITIES[(leg + 1) % CITIES.length].at;
        const at = (t: number) =>
          project([from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t], Math.sin(t * Math.PI) * 0.045);
        const line = (until: number) => {
          ctx.beginPath();
          for (let i = 0; i <= STEPS; i++) {
            const p = at((i / STEPS) * until);
            if (i) ctx.lineTo(p.x, p.y);
            else ctx.moveTo(p.x, p.y);
          }
        };
        ctx.setLineDash([2 * mark, 7 * mark]);
        ctx.strokeStyle = "rgba(169,196,201,0.4)";
        ctx.lineWidth = 1.25 * mark;
        line(1);
        ctx.stroke();
        ctx.setLineDash([]);

        const done = Math.min(1, Math.max(0, flown - leg));
        if (!done) return;
        for (const [w, color] of [[11, "rgba(236,194,106,0.13)"], [5, "rgba(236,194,106,0.3)"], [2.25, "#ffdf9a"]] as const) {
          ctx.lineWidth = w * mark;
          ctx.strokeStyle = color;
          ctx.lineCap = "round";
          line(done);
          ctx.stroke();
        }
        if (done < 1) {
          const nose = at(done);
          const tail = at(Math.max(0, done - 0.03));
          const ahead = done < 0.03 ? at(done + 0.03) : nose;
          const back = done < 0.03 ? nose : tail;
          ctx.save();
          ctx.translate(nose.x, nose.y);
          ctx.rotate(Math.atan2(ahead.y - back.y, ahead.x - back.x));
          ctx.scale(mark, mark);
          ctx.fillStyle = "white";
          ctx.shadowColor = "#ffdf9a";
          ctx.shadowBlur = 22;
          ctx.fill(new Path2D("M15 0 L4 -3 L-3 -14 L-7 -14 L-3 -3 L-10 -2.4 L-13 -6 L-16 -6 L-14 0 L-16 6 L-13 6 L-10 2.4 L-3 3 L-7 14 L-3 14 L4 3 Z"));
          ctx.restore();
        }
      });

      ctx.font = `600 ${(small ? 14 : 16) * mark}px ${font}`;
      ctx.textBaseline = "middle";
      CITIES.forEach((city, index) => {
        const p = project(city.at);
        const reached = index === 0 || flown >= index;
        const pulse = still ? 0.4 : (time / 1800 + index * 0.33) % 1;
        if (reached) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, (6 + pulse * 20) * mark, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(236,194,106,${(1 - pulse) * 0.8})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5 * mark, 0, Math.PI * 2);
        ctx.fillStyle = reached ? "#ecc26a" : "#a9c4c9";
        ctx.fill();
        ctx.fillStyle = "white";
        ctx.textAlign = city.side > 0 ? "left" : "right";
        ctx.fillText(city.name, p.x + city.side * 18 * mark, p.y);
      });

      if (visible && !still) request = requestAnimationFrame(draw);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      mark = window.innerWidth >= 1024 ? Math.max(1, parseFloat(getComputedStyle(document.documentElement).fontSize) / 12.8) : 1;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (!visible || still) draw(performance.now());
    });
    resize.observe(canvas);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(request);
      if (visible) request = requestAnimationFrame(draw);
    });
    view.observe(canvas);
    return () => {
      cancelAnimationFrame(request);
      resize.disconnect();
      view.disconnect();
    };
  }, [state]);

  return <canvas ref={ref} className="absolute inset-0 size-full" role="img" aria-label="A three-leg trip drawn on a globe: Chennai to Delhi, Delhi to Mumbai, Mumbai to Chennai" />;
}
