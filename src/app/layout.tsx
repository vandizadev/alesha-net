import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// Import Navbar dan Footer
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ALESHA NET - Internet Fiber Cepat & Stabil",
  description: "Provider internet terbaik untuk rumah dan bisnis. 100% Fiber Optic.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <Navbar />
        {children} {/* Ini adalah konten halaman (Home, About, dll) */}
        <Footer /> {/* Footer akan selalu ada di bawah sini */}
      </body>
    </html>
  );
}