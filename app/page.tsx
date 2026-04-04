"use client"

import dynamic from "next/dynamic"
import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { AwardBadge } from "@/components/ui/award-badge"

const DemoOne = dynamic(() => import("@/components/ui/demo"), { ssr: false })
const NeuralBackground = dynamic(() => import("@/components/ui/flow-field-background"), { ssr: false })

export default function LandingPage() {
  const router = useRouter()
  const [phase, setPhase] = useState<"idle" | "loading" | "sweeping">("idle")
  const [progress, setProgress] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const handleQuestionClick = (e: React.MouseEvent) => {
    e.preventDefault()
    if (phase !== "idle") return
    setPhase("loading")
    setProgress(0)

    let prog = 0
    intervalRef.current = setInterval(() => {
      prog += 1.8
      setProgress(Math.min(prog, 100))
      if (prog >= 100) {
        if (intervalRef.current) clearInterval(intervalRef.current)
        setTimeout(() => {
          setPhase("sweeping")
          setTimeout(() => {
            router.push("/secret")
          }, 850)
        }, 150)
      }
    }, 35)
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  return (
    <>
      {/* Mesh gradient background */}
      <DemoOne />

      {/* Neural flow overlay — appears during loading */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          opacity: phase === "loading" ? 0.35 : 0,
          transition: "opacity 0.6s ease",
        }}
      >
        {phase !== "idle" && (
          <NeuralBackground
            color="#ffffff"
            trailOpacity={0.04}
            particleCount={350}
            speed={1.1}
            className="bg-transparent"
          />
        )}
      </div>

      {/* Progress bar */}
      <div
        className="absolute bottom-10 left-1/2 z-30 pointer-events-none"
        style={{
          width: "80px",
          transform: "translateX(-50%)",
          opacity: phase === "loading" ? 1 : 0,
          transition: "opacity 0.4s ease",
        }}
      >
        <div className="w-full" style={{ height: "1px", background: "rgba(255,255,255,0.15)" }}>
          <div
            style={{
              height: "1px",
              background: "rgba(255,255,255,0.8)",
              width: `${progress}%`,
              transition: "width 35ms linear",
            }}
          />
        </div>
      </div>

      {/* Black sweep panel */}
      <div
        className="absolute inset-0 z-40 bg-black"
        style={{
          transform: phase === "sweeping" ? "translateX(0)" : "translateX(-100%)",
          transition: phase === "sweeping"
            ? "transform 0.85s cubic-bezier(0.76, 0, 0.24, 1)"
            : "none",
        }}
      />

      {/* Text overlay */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center pointer-events-none">
        <h1
          className="text-white font-mono"
          style={{
            fontSize: "clamp(1.2rem, 3vw, 2.5rem)",
            fontWeight: 300,
            letterSpacing: "0.05em",
            lineHeight: 1.1,
            marginBottom: "0.4em",
          }}
        >
          valentin
        </h1>
        <div className="pointer-events-auto" style={{ marginBottom: "0.5em", opacity: 0.9 }}>
          <AwardBadge type="golden-kitty" customLabel="grandstoob" />
        </div>
        <button
          onClick={handleQuestionClick}
          className="text-white font-mono pointer-events-auto bg-transparent border-none cursor-pointer"
          style={{
            fontSize: "clamp(1.2rem, 4vw, 3rem)",
            fontWeight: 300,
            letterSpacing: "0.1em",
            opacity: phase === "idle" ? 0.6 : 0.3,
            transition: "opacity 0.3s ease",
          }}
        >
          ?
        </button>
      </div>
    </>
  )
}
