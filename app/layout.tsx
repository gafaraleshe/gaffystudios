import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Same faces as gafaraleshe.com: Geist + Geist Mono, Archivo for titles.
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gaffy Studios",
  description:
    "Gaffy Studios Ltd — film and photography by Gafar Aleshe. Based in Portsmouth, UK.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Gaffy Studios",
    description: "Film and photography by Gafar Aleshe. Portsmouth, UK.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geist.variable} ${geistMono.variable} ${archivo.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
