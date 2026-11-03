/**
 * Layout de las pantallas públicas (login y registro).
 *
 * Solo centra el contenido: la tarjeta la pone cada pantalla con su propio
 * tono, porque en el Figma el login es navy y el registro es blanco.
 */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-10">{children}</main>
  );
}
