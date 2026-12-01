/* eslint-disable @next/next/no-img-element */

/** Fondo decorativo de las pantallas privadas (formas, resplandor y gato del Figma). */
export function PageBackground() {
    return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Resplandor amarillo, abajo a la izquierda */}
        <div className="absolute bottom-0 left-[145px] hidden size-[433px] rounded-full bg-gold-300/50 blur-3xl md:block" />

      {/* Formas grandes, arriba a la derecha (mismo tamaño que en Citas) */}
        <img
        alt=""
        src="/decor-blob.webp"
        className="absolute right-[65px] top-0 hidden h-auto w-[561px] max-w-none md:block"
        />

      {/* Gato sentado, abajo a la izquierda (claro y oscuro) */}
        <img
        alt=""
        src="/agenda/cat.svg"
        className="absolute bottom-6 left-8 hidden h-auto w-24 md:block dark:md:hidden"
        />
        <img
        alt=""
        src="/agenda/cat-dark.svg"
        className="absolute bottom-6 left-8 hidden h-auto w-24 dark:md:block"
        />
    </div>
    );
}