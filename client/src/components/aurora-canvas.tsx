import { useEffect, useRef } from "react";

interface Blob {
  baseX: number;
  baseY: number;
  radiusX: number;
  radiusY: number;
  color: string;
  speedX: number;
  speedY: number;
  phaseX: number;
  phaseY: number;
  amplitudeX: number;
  amplitudeY: number;
}

const BLOBS: Blob[] = [
  {
    baseX: 0.65,
    baseY: 0.3,
    radiusX: 0.45,
    radiusY: 0.35,
    color: "rgba(196, 168, 212, 0.72)",
    speedX: 0.00018,
    speedY: 0.00014,
    phaseX: 0,
    phaseY: 0.5,
    amplitudeX: 0.08,
    amplitudeY: 0.06,
  },
  {
    baseX: 0.3,
    baseY: 0.5,
    radiusX: 0.5,
    radiusY: 0.4,
    color: "rgba(88, 105, 175, 0.55)",
    speedX: 0.00012,
    speedY: 0.00016,
    phaseX: 1.2,
    phaseY: 0.8,
    amplitudeX: 0.1,
    amplitudeY: 0.07,
  },
  {
    baseX: 0.5,
    baseY: 0.7,
    radiusX: 0.42,
    radiusY: 0.36,
    color: "rgba(185, 155, 200, 0.60)",
    speedX: 0.00015,
    speedY: 0.0001,
    phaseX: 2.4,
    phaseY: 1.6,
    amplitudeX: 0.07,
    amplitudeY: 0.09,
  },
  {
    baseX: 0.25,
    baseY: 0.25,
    radiusX: 0.38,
    radiusY: 0.32,
    color: "rgba(148, 162, 215, 0.50)",
    speedX: 0.0001,
    speedY: 0.00013,
    phaseX: 3.6,
    phaseY: 2.2,
    amplitudeX: 0.09,
    amplitudeY: 0.06,
  },
  {
    baseX: 0.7,
    baseY: 0.55,
    radiusX: 0.4,
    radiusY: 0.3,
    color: "rgba(175, 145, 195, 0.48)",
    speedX: 0.00014,
    speedY: 0.00011,
    phaseX: 4.8,
    phaseY: 3.0,
    amplitudeX: 0.06,
    amplitudeY: 0.08,
  },
];

export default function AuroraCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = 0;
    let height = 0;

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      ctx!.scale(dpr, dpr);
    }

    function draw(time: number) {
      ctx!.fillStyle = "rgb(113, 126, 190)";
      ctx!.fillRect(0, 0, width, height);

      for (const blob of BLOBS) {
        const cx = (blob.baseX + Math.sin(time * blob.speedX + blob.phaseX) * blob.amplitudeX) * width;
        const cy = (blob.baseY + Math.sin(time * blob.speedY + blob.phaseY) * blob.amplitudeY) * height;
        const rx = blob.radiusX * width;
        const ry = blob.radiusY * height;

        ctx!.save();
        ctx!.translate(cx, cy);
        ctx!.scale(1, ry / rx);

        const gradient = ctx!.createRadialGradient(0, 0, 0, 0, 0, rx);
        gradient.addColorStop(0, blob.color);
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx!.fillStyle = gradient;
        ctx!.beginPath();
        ctx!.arc(0, 0, rx, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.restore();
      }

      animationId = requestAnimationFrame(draw);
    }

    resize();
    animationId = requestAnimationFrame(draw);

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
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
