import type React from "react"
import type { Metadata } from "next"
// Self-hosted Geist (official `geist` package) — no Google Fonts fetch and no
// Turbopack font-loader, so `next build` works on every platform.
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import "./globals.css"
import {cvData} from "@/utils/cv-data";

export const metadata: Metadata = {
    title: `${cvData.personal.firstName} ${cvData.personal.lastName} - ${cvData.personal.title}`,
    description: `Professional resume for ${cvData.personal.firstName} ${cvData.personal.lastName}, ${cvData.personal.title}`,
}

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" dir="ltr">
        <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased`}>
            {children}
            <Analytics />
            <SpeedInsights />
        </body>
        </html>
    )
}

