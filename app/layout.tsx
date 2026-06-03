import type { Metadata } from "next"
import "./globals.css"
import DemoOne from "@/components/ui/demo"

export const metadata: Metadata = {
  title: "valentin",
  description: "grandstoob",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black overflow-hidden">
        <div className="relative h-screen w-screen overflow-hidden">
          {children}
          
          {/* Global floating breadcrumb navigation */}
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[150] flex items-center justify-center pointer-events-auto">
            <DemoOne />
          </div>
        </div>
      </body>
    </html>
  )
}
