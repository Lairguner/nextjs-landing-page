import type { Metadata } from "next";
import { Bodoni_Moda, Public_Sans } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  weight: ["200", "300", "400", "700"],
});

export const metadata: Metadata = {
  title: "VANGUARD Marketing Holding",
  description: "Estrategia y Dominancia de Marca",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${bodoni.variable} ${publicSans.variable}`}>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
