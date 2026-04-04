"use client"

import dynamic from "next/dynamic"
import { useState, useRef } from "react"
import { useRouter } from "next/navigation"

const SpiralDemo = dynamic(
  () => import("@/components/ui/spiral-demo").then((m) => m.SpiralDemo),
  { ssr: false }
)
const MorseCube = dynamic(
  () => import("@/components/ui/morse-cube").then((m) => m.MorseCube),
  { ssr: false }
)
const Entropy = dynamic(
  () => import("@/components/ui/entropy").then((m) => m.Entropy),
  { ssr: false }
)

export default function SecretPage() {
  const router = useRouter()
  const [phase, setPhase] = useState<"idle" | "loading" | "sweeping">("idle")
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleCubeClick = () => {
    if (phase !== "idle") return
    setPhase("loading")
    timeoutRef.current = setTimeout(() => {
      setPhase("sweeping")
      setTimeout(() => router.push("/landing"), 1100)
    }, 2500)
  }

  return (
    <div className="relative w-full h-screen overflow-hidden">

      {/* SVG filter definition for liquid wipe edge */}
      <svg style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
        <defs>
          <filter id="liquidWipe" x="-30%" y="-30%" width="160%" height="160%"
            color-interpolation-filters="sRGB">
            <feTurbulence
              type="turbulence"
              baseFrequency="0.012 0.018"
              numOctaves="3"
              seed="4"
              result="noise"
            >
              {phase === "sweeping" && (
                <animate attributeName="seed" from="2" to="12" dur="1.1s" fill="freeze" />
              )}
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="80"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <SpiralDemo />

      {/* Cube — only the cube itself is clickable */}
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
        <div
          className="pointer-events-auto"
          style={{ cursor: phase === "idle" ? "pointer" : "default" }}
          onClick={handleCubeClick}
        >
          <MorseCube />
        </div>
      </div>

      {/* Entropy loading overlay */}
      <div
        className="absolute inset-0 z-20 bg-black flex flex-col items-center justify-center gap-6"
        style={{
          opacity: phase === "loading" || phase === "sweeping" ? 1 : 0,
          pointerEvents: phase === "idle" ? "none" : "auto",
          transition: "opacity 0.5s ease",
        }}
      >
        {phase !== "idle" && (
          <>
            <Entropy size={280} className="rounded-sm" />
            <p
              className="font-mono text-white/50 tracking-widest text-xs"
              style={{ letterSpacing: "0.3em" }}
            >
              533 u 500n
            </p>
          </>
        )}
      </div>

      {/* Liquid sweep panel — slides in from right with organic wobbly edge */}
      <div
        className="absolute inset-0 z-30 bg-black"
        style={{
          transform: phase === "sweeping" ? "translateX(0%)" : "translateX(105%)",
          transition: phase === "sweeping"
            ? "transform 1.1s cubic-bezier(0.65, 0, 0.35, 1)"
            : "none",
          filter: phase === "sweeping" ? "url(#liquidWipe)" : "none",
        }}
      />
    </div>
  )
}
