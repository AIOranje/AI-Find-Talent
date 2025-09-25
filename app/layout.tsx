import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { LocaleProvider } from "@/components/locale-provider"
import { Suspense } from "react"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "AI-findtalent.com For Sale – €25,000",
  description: "Premium domain for AI recruitment or HR-tech. Asking price €25,000.",
  keywords: ["domain for sale", "AI recruitment", "HR tech", "premium domain"],
  authors: [{ name: "AI FindTalent" }],
  creator: "AI FindTalent",
  publisher: "AI FindTalent",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://aifindtalent.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "AI-findtalent.com For Sale – €25,000",
    description: "Premium domain for AI recruitment or HR-tech. Asking price €25,000.",
    siteName: "AI FindTalent",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI-findtalent.com For Sale – €25,000",
    description: "Premium domain for AI recruitment or HR-tech. Asking price €25,000.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              name: "AI-findtalent.com Domain",
              description: "Premium domain for AI recruitment or HR-tech platforms",
              offers: {
                "@type": "Offer",
                price: "25000",
                priceCurrency: "EUR",
                availability: "https://schema.org/InStock",
              },
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <Suspense fallback={null}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            <LocaleProvider>
              {children}
              <Toaster />
            </LocaleProvider>
          </ThemeProvider>
        </Suspense>
      </body>
    </html>
  )
}
