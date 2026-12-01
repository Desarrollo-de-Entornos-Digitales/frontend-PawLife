/**
 * Interruptor del Figma (44 x 24). Es solo el dibujo: el botón que lo contiene
 * lleva el clic y anuncia el estado a los lectores de pantalla.
 */
export function Switch({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-block h-6 w-11 shrink-0 rounded-full transition-colors duration-160 ease-out-strong ${
        on ? 'bg-gold-500' : 'bg-[#6b8591]'
      }`}
    >
      <span
        className={`absolute left-[3px] top-[3px] size-[18px] rounded-full bg-white transition-[translate] duration-160 ease-out-strong ${
          on ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </span>
  );
}
