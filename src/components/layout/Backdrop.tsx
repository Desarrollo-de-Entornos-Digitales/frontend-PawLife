import Image from 'next/image';

/**
 * Decoración de fondo de las pantallas públicas, según el Figma.
 *
 * Las posiciones salen del frame de 1280 x 797 del prototipo, pasadas a
 * porcentajes para que acompañen el tamaño de la ventana. En las pantallas
 * móviles del Figma no hay decoración, por eso solo aparece desde `md`.
 *
 * Todo esto es puramente visual: va con aria-hidden para que los lectores de
 * pantalla lo ignoren y sin eventos de puntero para que no tape el formulario.
 */
export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Resplandor dorado (Ellipse 1 del Figma: círculo de 433 px abajo a la izquierda). */}
      <div className="absolute left-[28%] top-[79%] h-[433px] w-[433px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-300 opacity-40 blur-[90px]" />

      {/* Mancha degradada de la esquina superior derecha (Group 28). */}
      <Image
        src="/decor-blob.webp"
        alt=""
        width={580}
        height={651}
        priority
        className="absolute right-[-6%] top-0 hidden w-[45%] max-w-[580px] -translate-y-[16%] md:block"
      />

      {/* Gato sentado abajo a la izquierda (Group 30). */}
      <SittingCat className="absolute bottom-[3%] left-[2%] hidden h-[139px] w-[96px] md:block dark:[&_circle]:fill-navy-100 dark:[&_path]:fill-navy-100" />
    </div>
  );
}

/** Gato decorativo del prototipo, exportado del Figma como vector. */
function SittingCat({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 95.8462 139.276"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M11.7854 99C17 92 34.2854 46.5 18.7854 34C13.6903 29.8333 5.10003 17.2 11.5 0H20C17.5 4.5 16.5 15.5 27 16C32.2739 16.2511 41.1 12.4 35.5 0H45C42.3334 4.83333 40.5 16.5 53.5 16.5C58 16.5 65.4 12 61 0H68.7854C70.2854 20.5 65.2854 28 58.2854 34C51.2854 40 55.2854 90 65.2854 99C73.2854 106.2 74.9521 120.667 74.7854 127C93.2854 112.5 81.7854 104 74.7854 90C69.1854 78.8 75.7854 78 79.7854 79C100.285 91 99.2854 121.5 87.2854 132C77.6854 140.4 32.9521 139.833 11.7854 138.5C-4.21462 133.5 6.29387 106.372 11.7854 99Z"
        fill="#344D57"
      />
      <circle cx="30" cy="6" r="3" fill="#344D57" />
      <circle cx="51" cy="6" r="3" fill="#344D57" />
      <path d="M0 12.3823C0 11.0151 6.5152 11.8127 9.7728 12.3823C9.94425 12.952 10.1843 14.1768 9.7728 14.5186C9.25844 14.9458 0 14.0913 0 12.3823Z" fill="#344D57" />
      <path d="M0.265866 20.5806C-0.215643 19.301 6.77278 17.5234 10.3272 16.7945C10.7043 17.2612 11.3828 18.3145 11.0795 18.7939C10.7005 19.393 0.867752 22.1801 0.265866 20.5806Z" fill="#344D57" />
      <path d="M2.43241 27.9197C1.64927 26.799 7.98058 23.3476 11.2441 21.7619C11.725 22.1208 12.643 22.9735 12.4678 23.513C12.2487 24.1873 3.41134 29.3205 2.43241 27.9197Z" fill="#344D57" />
      <path d="M77.265 12.7549C77.265 11.3877 70.7498 12.1852 67.4922 12.7549C67.3208 13.3246 67.0807 14.5493 67.4922 14.8911C68.0066 15.3184 77.265 14.4639 77.265 12.7549Z" fill="#344D57" />
      <path d="M77.009 20.9531C77.4727 19.6735 70.7422 17.8959 67.319 17.1671C66.9557 17.6338 66.3023 18.6871 66.5944 19.1664C66.9595 19.7656 76.4293 22.5526 77.009 20.9531Z" fill="#344D57" />
      <path d="M74.9224 28.2922C75.6766 27.1716 69.5789 23.7201 66.4358 22.1345C65.9727 22.4934 65.0886 23.3461 65.2574 23.8855C65.4683 24.5598 73.9796 29.6931 74.9224 28.2922Z" fill="#344D57" />
    </svg>
  );
}
