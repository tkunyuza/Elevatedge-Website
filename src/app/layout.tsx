import React from "react"
import type { Metadata } from "next"
import { Manrope } from "next/font/google"
import "./styles.css"
import { Footer, Header, WhatsAppButton } from "@/components/SiteShell"

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" })

const title = "Elevate Edge | Workplace Training & Professional Development"
const description =
    "Professional workplace training, seminars, conventions and organisational development across South Africa."

export const metadata: Metadata = {
    metadataBase: new URL(
        process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    ),
    title,
    description,
    openGraph: {
        title,
        description,
        type: "website",
        locale: "en_ZA",
        siteName: "Elevate Edge",
        images: [
            {
                url: "/images/og-image.jpg",
                width: 1200,
                height: 630,
                alt: "Elevate Edge: Empowering people. Transforming workplaces.",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["/images/og-image.jpg"],
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body
                className={`${manrope.variable} min-h-screen bg-white text-[#102d3d] antialiased`}
            >
                <div id="root">
                    <Header />
                    {children}
                    <Footer />
                </div>
                <WhatsAppButton />
            </body>
        </html>
    )
}