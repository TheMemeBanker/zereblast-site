"use client";

import { useEffect, useRef } from "react";

/**
 * Rising embers behind the hero. Plain 2D canvas, ~70 particles, paused when
 * off-screen or the tab is hidden, and skipped entirely for reduced motion.
 */
export default function Embers({ density = 70 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const cols = ["255,59,15", "255,138,31", "255,216,74", "255,243,194"];
    type P = { x: number; y: number; vy: number; vx: number; r: number; life: number; max: number; c: string; ph: number };
    const spawn = (anywhere: boolean): P => {
      const max = 4 + Math.random() * 6;
      return { x: Math.random() * w, y: anywhere ? Math.random() * h : h + 10, vy: 18 + Math.random() * 46, vx: (Math.random() - 0.5) * 10, r: 0.6 + Math.random() * 1.9, life: anywhere ? Math.random() * max : 0, max, c: cols[Math.floor(Math.random() * cols.length)], ph: Math.random() * 6.28 };
    };
    const ps: P[] = Array.from({ length: density }, () => spawn(true));
    let raf = 0;
    let last = performance.now();
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(cv);
    function loop(t: number) {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      ctx!.clearRect(0, 0, w, h);
      ctx!.globalCompositeOperation = "lighter";
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        p.life += dt;
        p.y -= p.vy * dt;
        p.x += (p.vx + Math.sin(t / 900 + p.ph) * 8) * dt;
        const k = p.life / p.max;
        if (k >= 1 || p.y < -10) {
          ps[i] = spawn(false);
          continue;
        }
        const a = Math.sin(Math.PI * k) * 0.9;
        ctx!.fillStyle = `rgba(${p.c},${a})`;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, 6.283);
        ctx!.fill();
        ctx!.fillStyle = `rgba(${p.c},${a * 0.18})`;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r * 4, 0, 6.283);
        ctx!.fill();
      }
      raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
    }
    raf = requestAnimationFrame(loop);
    const onVis = () => {
      if (!document.hidden && visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", resize);
    };
  }, [density]);
  return <canvas ref={ref} className="embers" aria-hidden="true" />;
}
