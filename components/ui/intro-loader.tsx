"use client"

import React, { useState, useEffect } from "react"
import { motion, useMotionValue, useTransform, animate, AnimatePresence } from "framer-motion"

interface IntroLoaderProps {
  onComplete: () => void
}

export default function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [planeAngle, setPlaneAngle] = useState(45)
  const [isAnimationFinished, setIsAnimationFinished] = useState(false)
  const [axis, setAxis] = useState({ x: 1, y: -1, z: 0 })

  // Framer Motion motion value for the 3D page flip angle
  const flipAngle = useMotionValue(0)
  
  // Transform the motion value into a 3D rotation string aligned with the viewport diagonal
  const pageTransform = useTransform(
    flipAngle,
    (a) => `translate3d(-50%, -50%, 0) rotate3d(${axis.x}, ${axis.y}, 0, ${a}deg)`
  )

  // Calculate plane flight angle and 3D rotation axis dynamically based on viewport dimensions
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      const length = Math.sqrt(w * w + h * h)
      
      // Calculate plane angle (degrees clockwise from 12 o'clock)
      const pAngle = Math.atan2(w, h) * (180 / Math.PI)
      setPlaneAngle(pAngle)

      // Calculate 3D axis vector running from bottom-left to top-right
      setAxis({ x: w / length, y: -h / length, z: 0 })
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Start the page flip and plane animation on mount
  useEffect(() => {
    // Animate the page flip angle from 0 to -180 degrees (folding over the diagonal)
    const controls = animate(flipAngle, -180, {
      duration: 2.6,
      ease: [0.76, 0, 0.24, 1], // Premium Apple-style cubic bezier ease
    })

    // Unmount the loader after the flip animation completes
    const timer = setTimeout(() => {
      setIsAnimationFinished(true)
      onComplete()
    }, 2700) // 2.6s animation duration + 100ms buffer

    return () => {
      controls.stop()
      clearTimeout(timer)
    }
  }, [flipAngle, onComplete])

  return (
    <AnimatePresence>
      {!isAnimationFinished && (
        <div 
          className="fixed inset-0 z-50 overflow-hidden pointer-events-none select-none flex items-center justify-center bg-transparent"
          style={{ perspective: "2000px" }}
        >
          {/* A. 3D Page Shadow Layer (rotates underneath the white page to cast a realistic diagonal crease shadow) */}
          <motion.div
            style={{ 
              transform: pageTransform,
              transformOrigin: "0% 100%", // Bottom-left corner of the viewport
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
            className="absolute left-[50%] top-[50%] w-[100vw] h-[100vh] bg-black/12 blur-[20px] pointer-events-none"
          />

          {/* B. The 3D Flipping Page (Solid white canvas sheet that flips over the diagonal) */}
          <motion.div
            style={{ 
              transform: pageTransform,
              transformOrigin: "0% 100%", // Bottom-left corner of the viewport
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
            className="absolute left-[50%] top-[50%] w-[100vw] h-[100vh] bg-white pointer-events-auto shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]"
          />

          {/* C. The Flying Airplane (Emoji-style ✈️ leading the page flip diagonally) */}
          <motion.div
            initial={{ left: "-15%", top: "115%" }}
            animate={{ left: "115%", top: "-15%" }}
            transition={{ duration: 2.6, ease: [0.76, 0, 0.24, 1] }}
            className="absolute z-50 pointer-events-none flex items-center justify-center"
            style={{ x: "-50%", y: "-50%", rotate: planeAngle }}
          >
            {/* Local translation: centers the plane icon exactly at the fold crease tip */}
            <div style={{ transform: "translateY(-48px)" }} className="relative flex items-center justify-center">
              
              {/* Twin Engine Fire Trails (glowing blue thrust) */}
              <div className="absolute top-[68%] left-[23%] w-2 h-7 bg-cyan-400 rounded-full blur-[3px] opacity-90" />
              <div className="absolute top-[68%] left-[24.5%] w-1 h-4 bg-white rounded-full blur-[1px] opacity-90" />

              <div className="absolute top-[68%] left-[71%] w-2 h-7 bg-cyan-400 rounded-full blur-[3px] opacity-90" />
              <div className="absolute top-[68%] left-[72.5%] w-1 h-4 bg-white rounded-full blur-[1px] opacity-90" />

              {/* Cartoon Passenger Plane (styled like the ✈️ emoji: bright blue body, white wings, thick outlines) */}
              <svg
                viewBox="0 0 100 100"
                className="w-24 h-24 drop-shadow-[0_12px_16px_rgba(0,0,0,0.3)]"
              >
                <defs>
                  {/* Body gradient for metallic 3D sheen */}
                  <linearGradient id="fuselageGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#2563eb" />
                    <stop offset="30%" stopColor="#3b82f6" />
                    <stop offset="70%" stopColor="#60a5fa" />
                    <stop offset="100%" stopColor="#1d4ed8" />
                  </linearGradient>
                  <linearGradient id="wingGradLeft" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#d1d5db" />
                    <stop offset="100%" stopColor="#f3f4f6" />
                  </linearGradient>
                  <linearGradient id="wingGradRight" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#f3f4f6" />
                    <stop offset="100%" stopColor="#d1d5db" />
                  </linearGradient>
                </defs>

                {/* Left Wing */}
                <path 
                  d="M 46 45 L 8 60 C 5 61 5 65 9 65 L 46 56 Z" 
                  fill="url(#wingGradLeft)" 
                  stroke="#1d4ed8" 
                  strokeWidth="3" 
                  strokeLinejoin="round" 
                />
                
                {/* Right Wing */}
                <path 
                  d="M 54 45 L 92 60 C 95 61 95 65 91 65 L 54 56 Z" 
                  fill="url(#wingGradRight)" 
                  stroke="#1d4ed8" 
                  strokeWidth="3" 
                  strokeLinejoin="round" 
                />

                {/* Left Tail Wing */}
                <path 
                  d="M 47 80 L 22 88 C 20 89 20 91 23 91 L 47 87 Z" 
                  fill="url(#wingGradLeft)" 
                  stroke="#1d4ed8" 
                  strokeWidth="2.5" 
                  strokeLinejoin="round" 
                />
                
                {/* Right Tail Wing */}
                <path 
                  d="M 53 80 L 78 88 C 80 89 80 91 77 91 L 53 87 Z" 
                  fill="url(#wingGradRight)" 
                  stroke="#1d4ed8" 
                  strokeWidth="2.5" 
                  strokeLinejoin="round" 
                />

                {/* Left Engine Pod */}
                <rect x="23" y="52" width="6" height="15" rx="3" fill="#1e40af" stroke="#1d4ed8" strokeWidth="2" />
                {/* Right Engine Pod */}
                <rect x="71" y="52" width="6" height="15" rx="3" fill="#1e40af" stroke="#1d4ed8" strokeWidth="2" />

                {/* Fuselage (Body) */}
                <path 
                  d="M 45 86 L 45 28 C 45 12 50 6 50 6 C 50 6 55 12 55 28 L 55 86 C 55 91 50 93 50 93 C 50 93 45 91 45 86 Z" 
                  fill="url(#fuselageGrad)" 
                  stroke="#1d4ed8" 
                  strokeWidth="3.5" 
                  strokeLinejoin="round" 
                />

                {/* Cockpit Window */}
                <path d="M 47 22 Q 50 20 53 22 L 53.5 24 Q 50 23 46.5 24 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />

                {/* Passenger Windows */}
                <circle cx="48" cy="34" r="0.8" fill="#ffffff" />
                <circle cx="48" cy="40" r="0.8" fill="#ffffff" />
                <circle cx="48" cy="46" r="0.8" fill="#ffffff" />
                <circle cx="48" cy="52" r="0.8" fill="#ffffff" />
                <circle cx="48" cy="58" r="0.8" fill="#ffffff" />

                <circle cx="52" cy="34" r="0.8" fill="#ffffff" />
                <circle cx="52" cy="40" r="0.8" fill="#ffffff" />
                <circle cx="52" cy="46" r="0.8" fill="#ffffff" />
                <circle cx="52" cy="52" r="0.8" fill="#ffffff" />
                <circle cx="52" cy="58" r="0.8" fill="#ffffff" />

                {/* Wingtip Navigation Lights */}
                <circle cx="8" cy="62.5" r="2" fill="#ef4444" />
                <circle cx="92" cy="62.5" r="2" fill="#22c55e" />
              </svg>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
