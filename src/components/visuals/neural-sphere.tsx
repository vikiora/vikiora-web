"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight "neural sphere": a rotating constellation of connected nodes
 * rendered with Canvas 2D and simple perspective projection.
 *
 * Chosen over Three.js deliberately — it gives a convincing 3D effect at a
 * fraction of the bundle size and GPU cost. It pauses when off-screen or when
 * the tab is hidden, renders a single static frame for reduced-motion users,
 * and the surrounding composition still looks complete if canvas fails.
 */

type Vec3 = [number, number, number];

const INDIGO: [number, number, number] = [129, 140, 248];
const VIOLET: [number, number, number] = [167, 139, 250];
const CYAN: [number, number, number] = [56, 189, 248];

function mix(a: [number, number, number], b: [number, number, number], t: number) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t] as const;
}

function fibonacciSphere(n: number): Vec3[] {
  const pts: Vec3[] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  // Deterministic pseudo-random jitter so server/client and reloads match.
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) - 0.5;
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;
    const j = 1 + rand() * 0.12;
    pts.push([Math.cos(theta) * r * j, y * j, Math.sin(theta) * r * j]);
  }
  return pts;
}

function buildEdges(pts: Vec3[], k: number): [number, number][] {
  const set = new Set<string>();
  const edges: [number, number][] = [];
  for (let i = 0; i < pts.length; i++) {
    const d = pts
      .map((p, j) => ({ j, d: (p[0] - pts[i][0]) ** 2 + (p[1] - pts[i][1]) ** 2 + (p[2] - pts[i][2]) ** 2 }))
      .filter((x) => x.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, k);
    for (const { j } of d) {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!set.has(key)) {
        set.add(key);
        edges.push([i, j]);
      }
    }
  }
  return edges;
}

export default function NeuralSphere({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let pts: Vec3[] = [];
    let edges: [number, number][] = [];
    let raf = 0;
    let running = false;
    let visible = true;
    let last = performance.now();
    let rotY = 0.6;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const pulses: { e: number; t: number; s: number }[] = [];
    let pulseTimer = 0;

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = width < 420 ? 96 : 150;
      if (pts.length !== n) {
        pts = fibonacciSphere(n);
        edges = buildEdges(pts, 3);
        pulses.length = 0;
      }
    };

    const projected: { x: number; y: number; z: number }[] = [];

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const R = Math.min(width, height) * 0.4;
      const f = 2.8;

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      rotY += dt * 0.00012;
      const ay = rotY + pointer.x * 0.35;
      const ax = 0.32 + pointer.y * 0.25;
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);

      for (let i = 0; i < pts.length; i++) {
        const [x0, y0, z0] = pts[i];
        const x1 = x0 * cosY + z0 * sinY;
        const z1 = -x0 * sinY + z0 * cosY;
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX;
        const s = f / (f - z2);
        projected[i] = { x: cx + x1 * R * s, y: cy + y2 * R * s, z: z2 };
      }

      // Edges in 4 depth buckets — one path per bucket keeps draw calls low.
      const buckets: [number, number][][] = [[], [], [], []];
      for (let e = 0; e < edges.length; e++) {
        const [a, b] = edges[e];
        const z = (projected[a].z + projected[b].z) / 2;
        const bi = Math.min(3, Math.max(0, Math.floor(((z + 1) / 2) * 4)));
        buckets[bi].push(edges[e]);
      }
      ctx.lineWidth = 0.8;
      buckets.forEach((list, bi) => {
        const t = bi / 3;
        const [r, g, b] = mix(INDIGO, CYAN, t * 0.7);
        ctx.strokeStyle = `rgba(${r | 0},${g | 0},${b | 0},${0.05 + t * 0.26})`;
        ctx.beginPath();
        for (const [a, c] of list) {
          ctx.moveTo(projected[a].x, projected[a].y);
          ctx.lineTo(projected[c].x, projected[c].y);
        }
        ctx.stroke();
      });

      // Nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const t = (p.z + 1) / 2;
        const [r, g, b] = mix(VIOLET, CYAN, t);
        const radius = 0.7 + t * 1.7;
        ctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${0.25 + t * 0.7})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Signal pulses travelling along edges
      if (!reduceMotion) {
        pulseTimer += dt;
        if (pulseTimer > 180 && pulses.length < 16) {
          pulseTimer = 0;
          pulses.push({ e: (Math.random() * edges.length) | 0, t: 0, s: 0.0007 + Math.random() * 0.0009 });
        }
        for (let i = pulses.length - 1; i >= 0; i--) {
          const pulse = pulses[i];
          pulse.t += dt * pulse.s;
          if (pulse.t >= 1) {
            pulses.splice(i, 1);
            continue;
          }
          const [a, b] = edges[pulse.e];
          const pa = projected[a];
          const pb = projected[b];
          const x = pa.x + (pb.x - pa.x) * pulse.t;
          const y = pa.y + (pb.y - pa.y) * pulse.t;
          const depth = ((pa.z + pb.z) / 2 + 1) / 2;
          const fade = Math.sin(pulse.t * Math.PI);
          ctx.fillStyle = `rgba(125,211,252,${0.12 * fade * (0.4 + depth)})`;
          ctx.beginPath();
          ctx.arc(x, y, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(224,242,254,${fade * (0.5 + depth * 0.5)})`;
          ctx.beginPath();
          ctx.arc(x, y, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      draw(dt);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduceMotion) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    setup();
    draw(16);
    if (!reduceMotion) start();

    const ro = new ResizeObserver(() => {
      setup();
      draw(0);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !document.hidden) start();
      else stop();
    });
    io.observe(canvas);

    const onVisibility = () => (document.hidden || !visible ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
