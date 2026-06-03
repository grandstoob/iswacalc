"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MouseFollowingEyes } from "@/components/ui/mouse-following-eyes"

export default function BlankCanvas() {
  const [showLoading, setShowLoading] = useState(true)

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

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      {/* Dog background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        playsInline
        muted
        loop
        preload="auto"
        autoPlay
      >
        <source src="/dog-background.mp4" type="video/mp4" />
      </video>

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
    </div>
  )
}
