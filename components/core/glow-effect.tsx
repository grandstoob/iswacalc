"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface GlowEffectProps {
  colors?: string[];
  mode?: "colorShift" | "static" | "breathe" | "flow";
  blur?: "soft" | "medium" | "strong";
  duration?: number;
  scale?: number;
  className?: string;
}

export const GlowEffect: React.FC<GlowEffectProps> = ({
  colors = ["#2563eb", "#3b82f6", "#1d4ed8", "#60a5fa"],
  mode = "colorShift",
  blur = "soft",
  duration = 4,
  scale = 0.88,
  className = "",
}) => {
  const blurMap = {
    soft: "blur-md",
    medium: "blur-lg",
    strong: "blur-2xl",
  };

  const gradient = `linear-gradient(90deg, ${colors.join(", ")}, ${colors[0]})`;

  return (
    <div
      className={cn(
        "absolute inset-0 pointer-events-none rounded-full transition-all -z-10 opacity-55",
        blurMap[blur] || "blur-md",
        mode === "colorShift" ? "animate-rainbow" : "",
        className
      )}
      style={{
        backgroundImage: gradient,
        backgroundSize: "300% 300%",
        transform: `scale(${scale})`,
        animationDuration: `${duration}s`,
      }}
    />
  );
};
