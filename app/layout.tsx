import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

export const metadata: Metadata = {
  title: "Thiệp Mời Tốt Nghiệp 2025",
  description: "Thiệp mời tham dự lễ tốt nghiệp",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="antialiased min-h-screen grid place-items-center">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="w-full max-w-4xl">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
