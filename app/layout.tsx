import type { Metadata } from "next"
import "./globals.css"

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
        </div>
      </body>
    </html>
  )
}
