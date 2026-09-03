import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Casio fx-CG50: IB MYP Guide",
  description: "Official IB MYP Mathematics GDC Calculator Manual",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white dark:bg-black text-black dark:text-white antialiased">
        {children}
      </body>
    </html>
  )
}


