"use client";
import { useEffect, useRef } from "react";
type Point = { x: number; y: number; radius: number; alpha: number; phase: number; depth: number; warm: boolean };
export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0, height = 0, frame = 0;
    let points: Point[] = [];
    const pointer = { x: 0, y: 0 }, position = { x: 0, y: 0 };
    let nextMeteor = performance.now() + 26000;
    let meteor: { start: number; x: number; y: number } | null = null;
    const draw = (now: number) => {
      if (document.hidden) { frame = 0; return; }
      context.clearRect(0, 0, width, height);
      position.x += (pointer.x - position.x) * 0.035;
      position.y += (pointer.y - position.y) * 0.035;
      for (const point of points) {
        const twinkle = motion.matches ? 0.8 : 0.78 + Math.sin(now * 0.00045 + point.phase) * 0.22;
        context.globalAlpha = point.alpha * twinkle;
        context.fillStyle = point.warm ? "#f2c46d" : "#f1e8dc";
        const x = point.x + (motion.matches ? 0 : position.x * point.depth);
        const y = point.y + (motion.matches ? 0 : position.y * point.depth);
        context.beginPath(); context.arc(x, y, point.radius, 0, Math.PI * 2); context.fill();
        if (point.radius > 1.2) { context.globalAlpha *= 0.28; context.fillRect(x - 3.5, y - 0.3, 7, 0.6); context.fillRect(x - 0.3, y - 3.5, 0.6, 7); }
      }
      if (!motion.matches && now > nextMeteor) { meteor = { start: now, x: width * (0.35 + Math.random() * 0.5), y: height * 0.1 }; nextMeteor = now + 35000 + Math.random() * 25000; }
      if (meteor && !motion.matches) {
        const progress = (now - meteor.start) / 1100;
        if (progress >= 1) meteor = null;
        else {
          const x = meteor.x - progress * 230, y = meteor.y + progress * 100;
          const gradient = context.createLinearGradient(x, y, x + 65, y - 28);
          gradient.addColorStop(0, "#f2c46d"); gradient.addColorStop(1, "transparent");
          context.globalAlpha = Math.sin(progress * Math.PI) * 0.45; context.strokeStyle = gradient; context.lineWidth = 1;
          context.beginPath(); context.moveTo(x, y); context.lineTo(x + 65, y - 28); context.stroke();
        }
      }
      context.globalAlpha = 1;
      frame = motion.matches ? 0 : requestAnimationFrame(draw);
    };
    const resize = () => {
      width = window.innerWidth; height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio; canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      points = Array.from({ length: Math.min(390, Math.floor(width * height / 3900)) }, () => ({ x: Math.random() * width, y: Math.random() * height, radius: 0.35 + Math.random() ** 3 * 1.1, alpha: 0.18 + Math.random() * 0.55, phase: Math.random() * Math.PI * 2, depth: 0.4 + Math.random() * 1.6, warm: Math.random() > 0.4 }));
      cancelAnimationFrame(frame); draw(performance.now());
    };
    const move = (event: PointerEvent) => { if (event.pointerType === "mouse") { pointer.x = (event.clientX / width - 0.5) * 12; pointer.y = (event.clientY / height - 0.5) * 12; } };
    const resume = () => { cancelAnimationFrame(frame); frame = 0; if (!document.hidden) draw(performance.now()); };
    resize(); window.addEventListener("resize", resize); window.addEventListener("pointermove", move, { passive: true }); document.addEventListener("visibilitychange", resume); motion.addEventListener("change", resume);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", move); document.removeEventListener("visibilitychange", resume); motion.removeEventListener("change", resume); };
  }, []);
  return <canvas className="starfield" ref={canvasRef} aria-hidden="true" />;
}
