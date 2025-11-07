import type React from "react"
import type { Metadata } from "next"
import { Lora, Raleway } from "next/font/google"
import "./globals.css"
import WhatsappButton from "@/components/whatsapp-button"

const lora = Lora({ subsets: ["latin"], variable: "--font-serif" })
const raleway = Raleway({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: "SweetSpeed Logistics - Global Logistics & RMB Payment Solutions",
  description:
    "Seamless global logistics and hassle-free supplier payments. Sea freight, air freight, local transport, and RMB payment solutions for businesses.",
  keywords: "logistics, freight, shipping, RMB payment, WeChat Pay, Alipay, Ghana, West Africa",
  authors: [{ name: "SweetSpeed Logistics" }],
  openGraph: {
    title: "SweetSpeed Logistics - Global Logistics & RMB Payment Solutions",
    description: "Seamless global logistics and hassle-free supplier payments.",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${raleway.variable} ${lora.variable} font-sans bg-white dark:bg-black text-black dark:text-white`}
      >
        {children}
        <WhatsappButton />
      </body>
    </html>
  )
}
