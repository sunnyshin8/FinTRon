import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://fintron.vercel.app"),
  title: "FinTRon - AI Banking Assistant",
  description: "Revolutionizing banking with AI-powered assistance. Get instant help with your financial needs through our intelligent chat assistant made with AI agent on IBM watsonx Orchestrate Agent.",
  keywords: ["banking", "AI", "assistant", "fintech", "watson", "financial services"],
  authors: [{ name: "FinTRon Team" }],
  creator: "FinTRon",
  publisher: "FinTRon",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_BASE_URL || "https://fintron.vercel.app",
    siteName: "FinTRon AI Banking Assistant",
    title: "FinTRon - AI Banking Assistant",
    description: "Revolutionizing banking with AI-powered assistance. Get instant help with your financial needs through our intelligent chat assistant made with AI agent on IBM watsonx Orchestrate Agent.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FinTRon AI Banking Assistant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FinTRon - AI Banking Assistant",
    description: "Revolutionizing banking with AI-powered assistance. Get instant help with your financial needs through our intelligent chat assistant made with AI agent on IBM watsonx Orchestrate Agent.",
    images: ["/og-image.jpg"],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#1e40af" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-32x32.png" />
        <link rel="apple-touch-icon" href="/favicon-32x32.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className={inter.className} suppressHydrationWarning={true}>
        <noscript>
          <div style={{padding: '20px', textAlign: 'center', backgroundColor: '#f3f4f6'}}>
            This application requires JavaScript to run properly.
          </div>
        </noscript>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
