import type { Metadata } from "next";
import Link from "next/link";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Proctor - Autonomous AI Debugging",
  description: "AI-powered autonomous debugging for production systems",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${jetBrainsMono.variable} antialiased`}>
        <header className="sticky top-0 z-40 border-b border-[#222222]/80 bg-[#0A0A0A]/90 backdrop-blur-xl">
          <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between px-4 sm:px-6">
            <Link href="/" className="flex items-center gap-2 text-sm font-semibold tracking-tight text-[#F9FAFB]">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#7C3AED] text-xs font-bold text-white">
                F
              </span>
              Proctor
            </Link>
            <nav className="flex items-center gap-4 text-sm text-[#9CA3AF]">
              <Link href="/analyze" className="transition-colors hover:text-[#F9FAFB]">
                New Analysis
              </Link>
              <Link href="/history" className="transition-colors hover:text-[#F9FAFB]">
                History
              </Link>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
