import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Consultor de Negocios y Marketing Digital | Estrategias que Transforman",
  description:
    "Experto en consultoría de negocios y marketing digital. Ayudo a empresas a crecer con estrategias personalizadas, análisis de mercado y optimización de procesos. Resultados garantizados.",
  keywords:
    "consultor de negocios, marketing digital, estrategias empresariales, crecimiento empresarial, consultoría, análisis de mercado",
  authors: [{ name: "Consultor Profesional" }],
  creator: "Consultor de Negocios",
  publisher: "Consultoría Profesional",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://consultornegocios.com",
    title: "Consultor de Negocios y Marketing Digital | Estrategias que Transforman",
    description:
      "Experto en consultoría de negocios y marketing digital. Ayudo a empresas a crecer con estrategias personalizadas.",
    siteName: "Consultor de Negocios",
  },
  twitter: {
    card: "summary_large_image",
    title: "Consultor de Negocios y Marketing Digital",
    description: "Estrategias empresariales que transforman negocios y generan resultados.",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
