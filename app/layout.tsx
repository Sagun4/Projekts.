import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "@/components/ui/common/header";
import Footer from "@/components/ui/common/footer";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/sonner";

import { Plus_Jakarta_Sans, Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Projekts. — Showcase Websites & Community Upvotes",
    template: "%s | Projekts.",
  },
  description:
    "Discover curated websites, upvote your favorites, and share your web creations with a community of builders and designers.",
  keywords: [
    "website showcase",
    "web design directory",
    "product discovery",
    "community voting",
    "upvote",
    "startups",
  ],
  authors: [{ name: "Projekts. Team" }],
  creator: "Projekts.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  ),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Projekts. — Showcase Websites & Community Upvotes",
    description:
      "Discover curated websites, upvote your favorites, and share your web creations with the community.",
    siteName: "Projekts.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projekts. — Showcase Websites & Community Upvotes",
    description:
      "Discover curated websites, upvote your favorites, and share your web creations with the community.",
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
      <body
        className={`${plusJakartaSans.variable} ${inter.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground selection:bg-primary/15 selection:text-primary`}
      >
        <Suspense
          fallback={
            <div className="min-h-screen flex flex-col">
              <div className="h-16 w-full border-b bg-background animate-pulse" />
              <div className="flex-1" />
              <div className="w-full h-48 bg-muted animate-pulse" />
            </div>
          }
        >
          <ClerkProvider>
            <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <Toaster position="top-right" richColors closeButton />
          </ClerkProvider>
        </Suspense>
      </body>
    </html>
  );
}
