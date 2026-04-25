import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "KRSNA | Connect with Kṛṣṇa Within",
  description: "A digital bhakti ecosystem for meditation, chanting, and spiritual learning.",
};

import { SettingsProvider } from "@/components/SettingsProvider";
import { AuthProvider } from "@/components/AuthProvider";
import GlobalSettingsModal from "@/components/GlobalSettingsModal";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${outfit.variable} ${playfair.variable} antialiased selection:bg-primary selection:text-white`}
      >
        <AuthProvider>
          <SettingsProvider>
            <div className="particles" />
            <GlobalSettingsModal />
            <main className="relative z-10">{children}</main>

          </SettingsProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
