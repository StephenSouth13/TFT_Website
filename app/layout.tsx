import type React from "react"
import type { Metadata } from "next"
import { DM_Sans } from "next/font/google"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "TFT Arena Hub - Nơi Hội Tụ Chiến Lược Gia Đấu Trường Chân Lý",
  description:
    "Cộng đồng online dành cho những người yêu thích Đấu Trường Chân Lý, nơi bạn có thể xem tin tức, chia sẻ chiến thuật, tham gia giải đấu, và kết nối với các cao thủ từ khắp nơi.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" className={`${dmSans.variable} dark`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
