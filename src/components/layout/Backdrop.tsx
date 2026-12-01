import Image from 'next/image';

/**
 * Fondo decorativo de TODAS las pantallas, públicas y privadas.
 *
 * En el Figma las tres piezas están en el mismo sitio en cada frame de 1280 px:
 * resplandor («Ellipse 1»), formas («Group 28») y gato. Por eso hay un solo
 * componente: las posiciones se miden desde el centro de la pantalla para que
 * acompañen al panel central en ventanas más anchas o más angostas.
 *
 * Es solo visual: va con aria-hidden y sin eventos de puntero. En móvil no hay
 * decoración, igual que en el diseño.
 */
export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-[calc(50%-495px)] top-[420px] hidden size-[433px] rounded-full bg-gold-300/30 blur-[100px] md:block" />

      <Image
        src="/decor-blob.webp"
        alt=""
        width={562}
        height={631}
        priority
        className="absolute left-[calc(50%+135px)] top-[-50px] hidden w-[562px] max-w-none md:block"
      />

      {/* El gato solo aparece cuando cabe a la izquierda del panel sin taparlo. */}
      <Image
        src="/agenda/cat.svg"
        alt=""
        width={96}
        height={167}
        className="absolute bottom-6 left-[29px] hidden min-[1200px]:block dark:min-[1200px]:hidden"
      />
      <Image
        src="/agenda/cat-dark.svg"
        alt=""
        width={96}
        height={167}
        className="absolute bottom-6 left-[29px] hidden dark:min-[1200px]:block"
      />
    </div>
  );
}
