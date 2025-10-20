import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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
  title: "Next.js | SSR, SSG y Cliente",
  description: "Ejemplo práctico de los tres tipos de renderizado en Next.js 13+",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{ fontFamily: "sans-serif", padding: "20px" }}
      >
        {/* 🔗 Menú de navegación */}
        <nav
          style={{
            marginBottom: "20px",
            display: "flex",
            gap: "15px",
            alignItems: "center",
          }}
        >
          <Link href="/">🏠 Inicio</Link>
          <Link href="/ssr">🔄 SSR</Link>
          <Link href="/ssg">📦 SSG</Link>
          <Link href="/client">💻 Cliente</Link>
        </nav>

        <hr style={{ marginBottom: "20px" }} />

        {children}
      </body>
    </html>
  );
}
