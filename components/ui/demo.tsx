"use client"

import { MeshGradient } from "@paper-design/shaders-react"

export default function DemoOne() {
  return (
    <div className="w-full h-screen bg-black relative overflow-hidden">
      <MeshGradient
        className="w-full h-full absolute inset-0"
        colors={["#000000", "#1a1a1a", "#333333", "#ffffff"]}
        speed={0.4}
      />
    </div>
  )
}
