import type { Metadata } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { GsapPluginBootstrap } from "@/components/GsapPluginBootstrap";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "700", "800", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin", "latin-ext"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "PixelHub — Kreativní web studio",
  description: "Web design, vývoj, SEO, AI obsah, foto & video. Plzeň & remote.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs" className={`${inter.variable} ${jetbrainsMono.variable} ${anton.variable} h-full antialiased`}>
      <body className="font-sans min-h-full">
        <GsapPluginBootstrap />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
