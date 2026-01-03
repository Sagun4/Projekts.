import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "@/components/ui/common/header";
import Footer from "@/components/ui/common/footer";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/sonner";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Projekts. - Discover Amazing Products",
    template: "%s | Projekts.",
  },
  description: "Discover, vote, and share amazing products from the community. A product discovery platform for innovators and creators.",
  keywords: ["products", "discovery", "voting", "community", "innovation", "startups"],
  authors: [{ name: "Projekts. Team" }],
  creator: "Projekts.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Projekts. - Discover Amazing Products",
    description: "Discover, vote, and share amazing products from the community.",
    siteName: "Projekts.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projekts. - Discover Amazing Products",
    description: "Discover, vote, and share amazing products from the community.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('theme');
                  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  const isDark = theme === 'dark' || (theme === null && prefersDark);
                  if (isDark) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })()
            `,
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Suspense fallback={
          <div className="min-h-screen flex flex-col">
            <div className="h-16 w-full border-b bg-background animate-pulse" />
            <div className="flex-1" />
            <div className="w-full h-64 bg-muted animate-pulse" />
          </div>
        }>
          <ClerkProvider>
            <Header />
            <main>{children}</main>
            <Footer />
            <Toaster position="top-right" richColors closeButton />
          </ClerkProvider>
        </Suspense>
      </body>
    </html>
  );
}
