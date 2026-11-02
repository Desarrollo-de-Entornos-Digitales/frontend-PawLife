import type { Metadata } from "next";
import { Fredoka, Poppins, Geist_Mono } from "next/font/google";
import "./globals.css";

// Tipografías de la guía de estilos de PawLife:
// Fredoka para títulos, Poppins para subtítulos, cuerpo y texto pequeño.
const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PawLife",
  description: "Gestión de la información de tus mascotas: vacunas, citas y más.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${fredoka.variable} ${poppins.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}