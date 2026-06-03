"use client";

import { useEffect, useRef } from "react";

export function RainEffect({ color = "rgba(255, 255, 255" }: { color?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const numDrops = 150;
    const drops: { x: number; y: number; speed: number; length: number; opacity: number }[] = [];

    for (let i = 0; i < numDrops; i++) {
      drops.push({
        x: Math.random() * width,
        y: Math.random() * height,
        speed: Math.random() * 15 + 10,
        length: Math.random() * 20 + 15,
        opacity: Math.random() * 0.4 + 0.1,
      });
    }

    let animationFrame: number;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      ctx.lineCap = "round";

      for (let i = 0; i < numDrops; i++) {
        const drop = drops[i];
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        // Add a slight angle to simulate wind
        ctx.lineTo(drop.x + drop.speed * 0.15, drop.y + drop.length);
        ctx.strokeStyle = `${color}, ${drop.opacity})`;
        ctx.lineWidth = drop.opacity * 3; // Thicker lines for closer drops
        ctx.stroke();

        drop.y += drop.speed;
        drop.x += drop.speed * 0.15; // wind drift

        if (drop.y > height) {
          drop.y = -drop.length;
          drop.x = Math.random() * width;
          // Slight chance to reset across the top randomly
          if (Math.random() > 0.5) {
            drop.x = Math.random() * width * 1.5 - width * 0.25;
          }
        }
      }

      animationFrame = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[6] pointer-events-none"
    />
  );
}
