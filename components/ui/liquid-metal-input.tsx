"use client";

import { liquidMetalFragmentShader, ShaderMount } from "@paper-design/shaders";
import { KeyRound } from "lucide-react";
import type React from "react";
import { useEffect, useRef } from "react";

interface LiquidMetalInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function LiquidMetalInput({
  value,
  onChange,
  placeholder = "Passcode...",
  disabled = false,
}: LiquidMetalInputProps) {
  const shaderRef = useRef<HTMLDivElement>(null);
  // biome-ignore lint/suspicious/noExplicitAny: External library without types
  const shaderMount = useRef<any>(null);

  useEffect(() => {
    const styleId = "shader-canvas-style-exploded";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.textContent = `
        .shader-container-exploded canvas {
          width: 100% !important;
          height: 100% !important;
          display: block !important;
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          border-radius: 100px !important;
        }
      `;
      document.head.appendChild(style);
    }

    const loadShader = async () => {
      try {
        if (shaderRef.current) {
          if (shaderMount.current?.destroy) {
            shaderMount.current.destroy();
          }

          shaderMount.current = new ShaderMount(
            shaderRef.current,
            liquidMetalFragmentShader,
            {
              u_repetition: 4,
              u_softness: 0.5,
              u_shiftRed: 0.3,
              u_shiftBlue: 0.3,
              u_distortion: 0,
              u_contour: 0,
              u_angle: 45,
              u_scale: 8,
              u_shape: 1,
              u_offsetX: 0.1,
              u_offsetY: -0.1,
            },
            undefined,
            0.6
          );
        }
      } catch (error) {
        console.error("[LiquidMetalInput] Failed to load shader:", error);
      }
    };

    loadShader();

    return () => {
      if (shaderMount.current?.destroy) {
        shaderMount.current.destroy();
        shaderMount.current = null;
      }
    };
  }, []);

  return (
    <div className="relative inline-block w-64 sm:w-80 h-[46px]">
      <div
        style={{
          perspective: "1000px",
          perspectiveOrigin: "50% 50%",
          width: "100%",
          height: "46px",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "46px",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Top Layer (Z=30): Key icon + Password Input */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "46px",
              display: "flex",
              alignItems: "center",
              paddingLeft: "16px",
              paddingRight: "16px",
              transformStyle: "preserve-3d",
              transform: "translateZ(20px)",
              zIndex: 30,
            }}
          >
            <KeyRound className="w-4 h-4 text-blue-400 flex-shrink-0 mr-2 z-30" />
            <input
              type="password"
              value={value}
              onChange={onChange}
              placeholder={placeholder}
              disabled={disabled}
              autoFocus
              className="w-full bg-transparent text-sm text-white placeholder-slate-500 text-center font-mono tracking-wider focus:outline-none z-30"
            />
          </div>

          {/* Middle Layer (Z=20): Inner Dark Pill Background */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "46px",
              transformStyle: "preserve-3d",
              transform: "translateZ(10px)",
              zIndex: 20,
            }}
          >
            <div
              style={{
                width: "calc(100% - 4px)",
                height: "42px",
                margin: "2px",
                borderRadius: "100px",
                background: "linear-gradient(180deg, #202020 0%, #000000 100%)",
              }}
            />
          </div>

          {/* Bottom Layer (Z=10): Shader Canvas Outer Ring */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "46px",
              transformStyle: "preserve-3d",
              transform: "translateZ(0px)",
              zIndex: 10,
            }}
          >
            <div
              style={{
                height: "46px",
                width: "100%",
                borderRadius: "100px",
                boxShadow:
                  "0px 0px 0px 1px rgba(0, 0, 0, 0.3), 0px 20px 12px 0px rgba(0, 0, 0, 0.08)",
                background: "rgb(0 0 0 / 0)",
              }}
            >
              <div
                ref={shaderRef}
                className="shader-container-exploded"
                style={{
                  borderRadius: "100px",
                  overflow: "hidden",
                  position: "relative",
                  width: "100%",
                  height: "46px",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
