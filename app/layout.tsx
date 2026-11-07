import type { Metadata } from "next"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { siteConfig } from "@/lib/config"
import "./styles/globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Mr.FardinAlgo | Custom Trading Software Development",
    template: "%s | Mr.FardinAlgo",
  },
  alternates: {
    canonical: "/",
  },
  description:
    "Custom trading software development: MT4/MT5 Expert Advisors, Pine Script to MQL4/MQL5 conversion, custom indicators, EA debugging, and backtesting.",
  keywords: [
    "MT4 Expert Advisor",
    "MT5 Expert Advisor",
    "MQL4",
    "MQL5",
    "TradingView Pine Script",
    "Trading Software Development",
    "EA Development",
    "Trading Automation",
    "Backtesting",
    "VPS Installation",
  ],
  authors: [{ name: "Mr.FardinAlgo" }],
  creator: "Mr.FardinAlgo",
  openGraph: {
    type: "website",
    title: "Mr.FardinAlgo | Custom Trading Software Development",
    description:
      "Custom trading software development: MT4/MT5 Expert Advisors, Pine Script to MQL4/MQL5 conversion, custom indicators, EA debugging, and backtesting.",
    url: "/",
    siteName: "Mr.FardinAlgo",
  },
  twitter: {
    card: "summary",
    title: "Mr.FardinAlgo | Custom Trading Software Development",
    description:
      "Custom trading software development: MT4/MT5 Expert Advisors, Pine Script to MQL4/MQL5 conversion, custom indicators, EA debugging, and backtesting.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-navy text-white antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
