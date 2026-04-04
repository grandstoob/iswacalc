'use client'

import { SpiralAnimation } from "@/components/ui/spiral-animation"

const SpiralDemo = () => {
  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden bg-black">
      <div className="absolute inset-0">
        <SpiralAnimation />
      </div>
    </div>
  )
}

export { SpiralDemo }
