/**
 * Decoración de fondo de las pantallas públicas, según el Figma.
 *
 * Son elementos puramente visuales: van marcados como aria-hidden para que
 * los lectores de pantalla los ignoren y sin eventos de puntero para que no
 * tapen el formulario.
 */
export function AuthBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Resplandor dorado de la izquierda (en el Figma es un círculo de 433 px). */}
      <div className="absolute left-[-6%] top-1/2 h-[433px] w-[433px] -translate-y-1/2 rounded-full bg-gold-300 opacity-45 blur-[90px] sm:left-[4%]" />

      {/* Reflejo cálido que sube hacia el centro. */}
      <div className="absolute bottom-[-10%] left-1/4 h-[320px] w-[320px] rounded-full bg-gold-100 opacity-60 blur-[80px]" />
    </div>
  );
}
