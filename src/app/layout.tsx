import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { RootLayoutContent } from "@/components/RootLayoutContent"
import { GoogleOAuthProviderClient } from "@/components/GoogleOAuthProviderClient"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "SIPHAN",
  description: "Sistem Pengendali Hawa Nafsu: harm reduction dan kesejahteraan digital remaja dengan deteksi konten lokal",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" data-scroll-behavior="smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-slate-950 text-slate-50 antialiased`}
      >
        <GoogleOAuthProviderClient>
          <RootLayoutContent>{children}</RootLayoutContent>
        </GoogleOAuthProviderClient>
      </body>
    </html>
  )
}
