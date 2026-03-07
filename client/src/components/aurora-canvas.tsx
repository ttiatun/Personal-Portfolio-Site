import { useEffect, useRef } from "react";

interface Blob {
  baseX: number;
  baseY: number;
  radiusX: number;
  radiusY: number;
  color: [number, number, number, number];
  speedX: number;
  speedY: number;
  phaseX: number;
  phaseY: number;
  ampX: number;
  ampY: number;
}

const BLOBS: Blob[] = [
  {
    baseX: 0.35,
    baseY: 0.3,
    radiusX: 0.55,
    radiusY: 0.45,
    color: [153, 129, 182, 0.7],
    speedX: 0.00008,
    speedY: 0.00006,
    phaseX: 0,
    phaseY: 1.2,
    ampX: 0.12,
    ampY: 0.08,
  },
  {
    baseX: 0.2,
    baseY: 0.5,
    radiusX: 0.5,
    radiusY: 0.4,
    color: [49, 100, 151, 0.55],
    speedX: 0.00006,
    speedY: 0.00007,
    phaseX: 2.1,
    phaseY: 0.5,
    ampX: 0.15,
    ampY: 0.1,
  },
  {
    baseX: 0.55,
    baseY: 0.7,
    radiusX: 0.5,
    radiusY: 0.38,
    color: [104, 115, 167, 0.6],
    speedX: 0.00005,
    speedY: 0.00008,
    phaseX: 4.0,
    phaseY: 2.8,
    ampX: 0.1,
    ampY: 0.12,
  },
  {
    baseX: 0.25,
    baseY: 0.25,
    radiusX: 0.45,
    radiusY: 0.35,
    color: [88, 110, 162, 0.5],
    speedX: 0.00007,
    speedY: 0.00005,
    phaseX: 1.5,
    phaseY: 3.7,
    ampX: 0.13,
    ampY: 0.09,
  },
  {
    baseX: 0.7,
    baseY: 0.45,
    radiusX: 0.48,
    radiusY: 0.36,
    color: [153, 129, 182, 0.45],
    speedX: 0.00004,
    speedY: 0.00006,
    phaseX: 3.2,
    phaseY: 0.8,
    ampX: 0.11,
    ampY: 0.1,
  },
];

export default function AuroraCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;

    function resize() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx!.scale(dpr, dpr);
    }

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    function drawBlob(blob: Blob, time: number) {
      if (!ctx) return;

      const cx = (blob.baseX + Math.sin(time * blob.speedX + blob.phaseX) * blob.ampX) * width;
      const cy = (blob.baseY + Math.sin(time * blob.speedY + blob.phaseY) * blob.ampY) * height;
      const rx = blob.radiusX * width;
      const ry = blob.radiusY * height;

      const [r, g, b, a] = blob.color;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);

      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${a})`);
      grad.addColorStop(0.4, `rgba(${r}, ${g}, ${b}, ${a * 0.6})`);
      grad.addColorStop(0.7, `rgba(${r}, ${g}, ${b}, ${a * 0.2})`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function animate(time: number) {
      if (!ctx) return;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.scale(dpr, dpr);

      ctx.fillStyle = "rgb(99, 114, 166)";
      ctx.fillRect(0, 0, width, height);

      for (const blob of BLOBS) {
        drawBlob(blob, time);
      }

      animRef.current = requestAnimationFrame(animate);
    }

    animRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animRef.current);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 0 }}
      data-testid="aurora-canvas"
    />
  );
}
