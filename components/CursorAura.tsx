"use client";

import { useEffect, useRef } from "react";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";

type Point = { x: number; y: number };

// Pointer updates stay outside React's render cycle.
export default function CursorAura() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduceMotion) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const pointerQuery = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const points: Point[] = [];
    let target: Point = { x: 0, y: 0 };
    let frame = 0;
    let lastMove = 0;
    let previousTime = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    function clear() {
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      points.length = 0;
      context!.clearRect(0, 0, width, height);
    }

    function resize() {
      clear();
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas!.width = Math.round(width * ratio);
      canvas!.height = Math.round(height * ratio);
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function glow(point: Point, radius: number, alpha: number) {
      const gradient = context!.createRadialGradient(point.x, point.y, 0, point.x, point.y, radius);
      gradient.addColorStop(0, `rgba(5, 228, 72, ${alpha})`);
      gradient.addColorStop(0.35, `rgba(5, 228, 72, ${alpha * 0.35})`);
      gradient.addColorStop(1, "rgba(5, 228, 72, 0)");
      context!.fillStyle = gradient;
      context!.fillRect(point.x - radius, point.y - radius, radius * 2, radius * 2);
    }

    function draw(time: number) {
      frame = 0;
      const fade = Math.max(0, 1 - Math.max(0, time - lastMove - 80) / 650);
      context!.clearRect(0, 0, width, height);
      if (!fade || !points.length) {
        clear();
        return;
      }

      const elapsed = Math.min(previousTime ? time - previousTime : 16.67, 50);
      previousTime = time;
      const follow = 1 - Math.pow(0.62, elapsed / 16.67);
      for (let index = 0; index < points.length; index++) {
        const ahead = index === 0 ? target : points[index - 1];
        points[index].x += (ahead.x - points[index].x) * follow;
        points[index].y += (ahead.y - points[index].y) * follow;
      }

      glow(points[0], 115, 0.065 * fade);
      for (let index = points.length - 1; index >= 0; index--) {
        const strength = 1 - index / points.length;
        glow(points[index], 5 + strength * 13, strength * 0.11 * fade);
      }
      glow(points[0], 5, 0.45 * fade);
      frame = requestAnimationFrame(draw);
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !pointerQuery.matches || document.hidden) return;
      target = { x: event.clientX, y: event.clientY };
      lastMove = performance.now();
      if (!points.length) {
        for (let index = 0; index < 18; index++) points.push({ ...target });
      }
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function onLeave(event: PointerEvent) {
      if (!event.relatedTarget) clear();
    }

    resize();
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerout", onLeave, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("blur", clear);
    document.addEventListener("visibilitychange", clear);
    pointerQuery.addEventListener("change", clear);
    return () => {
      clear();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onLeave);
      window.removeEventListener("resize", resize);
      window.removeEventListener("blur", clear);
      document.removeEventListener("visibilitychange", clear);
      pointerQuery.removeEventListener("change", clear);
    };
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] h-full w-full mix-blend-screen" />;
}
