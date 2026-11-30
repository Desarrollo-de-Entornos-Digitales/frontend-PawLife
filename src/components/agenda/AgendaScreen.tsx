import Image from 'next/image';
import { Icon } from './icons';
import { pageText } from './styles';

/** Fondo de las pantallas de citas y recordatorios, según el Figma. */
export function AgendaBackdrop() {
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
      <Image
        src="/agenda/cat.svg"
        alt=""
        width={96}
        height={167}
        className="absolute bottom-6 left-[29px] hidden xl:block dark:xl:hidden"
      />
      <Image
        src="/agenda/cat-dark.svg"
        alt=""
        width={96}
        height={167}
        className="absolute bottom-6 left-[29px] hidden dark:xl:block"
      />
    </div>
  );
}

/** Lienzo de la pantalla: fondo, decoración y columna central. */
export function AgendaCanvas({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-cream-100 dark:bg-navy-900">
      <AgendaBackdrop />
      <div className="relative z-10 mx-auto w-full max-w-[991px] px-6 pb-14 pt-6">{children}</div>
    </div>
  );
}

const GLASS =
  'md:rounded-[9px] md:border md:border-white/40 md:bg-white/10 md:backdrop-blur-2xl md:dark:border-navy-300';

/** Panel de vidrio con el encabezado de la lista. En móvil no hay panel. */
export function AgendaSection({
  title,
  subtitle,
  action,
  notice,
  children,
}: {
  title: string;
  subtitle: string;
  action?: React.ReactNode;
  /** Aviso de éxito que aparece encima del panel. */
  notice?: string | null;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 md:gap-[34px]">
      {notice && (
        <p className="flex items-center gap-3 rounded-md border-[1.5px] border-green-500 bg-green-100 px-4 py-3.5 text-sm leading-[22px] text-green-600 transition-[opacity,translate] duration-200 ease-out-strong dark:text-[#00604a] starting:-translate-y-2 starting:opacity-0">
          <Icon name="check" />
          {notice}
        </p>
      )}

      <section className={`flex flex-col gap-5 md:min-h-[630px] md:gap-6 md:px-8 md:pb-10 md:pt-8 ${GLASS}`}>
        <header className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="flex flex-1 flex-col gap-1">
            <h1
              className={`font-display text-2xl font-medium leading-8 tracking-tight md:text-[32px] md:font-semibold md:leading-10 ${pageText.title}`}
            >
              {title}
            </h1>
            <p className={`text-sm leading-[22px] ${pageText.secondary}`}>{subtitle}</p>
          </div>
          {action}
        </header>
        {children}
      </section>
    </div>
  );
}
