import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Your Brand",
  description: "Welcome to our platform",
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#12692F", // Primary brand color
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-bg-light">
      <body className={`${inter.variable} font-sans h-full text-foreground antialiased`}>
        <div id="dropdown-portal" />
        <div className="min-h-full flex flex-col">
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
