import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Fredoka, Poppins, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SessionHydrator } from "@/components/auth/SessionHydrator";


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

// Leer la cookie del tema hace que toda la app dependa de la petición. Con
// cacheComponents activado hay que declararlo, o el build falla al prerenderizar.
export const instant = false;

export const metadata: Metadata = {
  title: "PawLife",
  description: "Gestión de la información de tus mascotas: vacunas, citas y más.",
};

export const instant = false;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // El tema vive en una cookie que se lee en el servidor: así el HTML ya sale
  // con la clase puesta y la pantalla no parpadea al cargar.
  const isDark = (await cookies()).get("theme")?.value === "dark";

  return (
    <html
      lang="es"
      className={`${fredoka.variable} ${poppins.variable} ${geistMono.variable} h-full antialiased ${isDark ? "dark" : ""}`}
    >
      <body className="min-h-full flex flex-col"><SessionHydrator />{children}</body>

    </html>
  );
}