"use client"

import dynamic from "next/dynamic"
import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { MorphingText } from "@/components/ui/liquid-text"
import { MouseFollowingEyes } from "@/components/ui/mouse-following-eyes"

const SmoothScrollHero = dynamic(() => import("@/components/ui/smooth-scroll-hero"), { ssr: false })
const NeuralBackground = dynamic(() => import("@/components/ui/flow-field-background"), { ssr: false })
const RainEffect = dynamic(() => import("@/components/ui/rain-effect").then(m => m.RainEffect), { ssr: false })

export default function LandingPage() {
  const router = useRouter()
  const [phase, setPhase] = useState<"idle" | "loading" | "sweeping">("idle")
  const [progress, setProgress] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const [showLoading, setShowLoading] = useState(true)
  const [exclamationClicks, setExclamationClicks] = useState(0)

  useEffect(() => {
    const skipIntro = sessionStorage.getItem("skipIntro")
    if (skipIntro === "true") {
      sessionStorage.removeItem("skipIntro")
      setShowLoading(false)
    } else {
      const timer = setTimeout(() => {
        setShowLoading(false)
      }, 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  const [targetRoute, setTargetRoute] = useState<string>("")

  const handleExclamationClick = (e: React.MouseEvent) => {
    e.preventDefault()
    handleTransition(e, "/hub/home")
  }

  const handleTransition = (e: React.MouseEvent, route: string) => {
    e.preventDefault()
    if (phase !== "idle") return
    setTargetRoute(route)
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
            router.push(route)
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
      {/* Smooth scroll background */}
      <SmoothScrollHero />

      {/* Rain overlay */}
      <RainEffect />

      {/* Neural flow overlay — appears during loading */}
      <div
        className="fixed inset-0 z-20 pointer-events-none"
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
        className="fixed bottom-10 left-1/2 z-30 pointer-events-none"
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
        className="fixed inset-0 z-40 bg-black"
        style={{
          transform: phase === "sweeping" ? "translateX(0)" : "translateX(-100%)",
          transition: phase === "sweeping"
            ? "transform 0.85s cubic-bezier(0.76, 0, 0.24, 1)"
            : "none",
        }}
      />

      {/* Text overlay */}
      <div className="fixed inset-0 z-10 flex flex-col items-center justify-center text-center pointer-events-none">
        <div className="pointer-events-auto h-16 w-full max-w-sm mb-6 mt-[-2rem]">
          <MorphingText 
            texts={["valentin", "grandstoob"]} 
            className="text-white font-mono font-light tracking-[0.05em] text-[clamp(1.2rem,3vw,2.5rem)] h-full flex items-center justify-center"
          />
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={(e) => handleTransition(e, "/hub/secret")}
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
          <button
            onClick={handleExclamationClick}
            className="text-white font-mono pointer-events-auto bg-transparent border-none cursor-pointer"
            style={{
              fontSize: "clamp(1.2rem, 4vw, 3rem)",
              fontWeight: 300,
              letterSpacing: "0.1em",
              opacity: phase === "idle" ? 0.6 : 0.3,
              transition: "opacity 0.3s ease",
            }}
          >
            !
          </button>
        </div>
      </div>

      {/* Loading Intro Sequence */}
      <AnimatePresence>
        {showLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-xl pointer-events-auto"
          >
            <MouseFollowingEyes />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
