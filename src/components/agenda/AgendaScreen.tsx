import Image from 'next/image';
import { Icon } from './icons';
import { buttons, pageText } from './styles';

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

/** Pantalla de formulario: enlace para volver, panel de vidrio y tarjeta. */
export function FormScreen({
  backLabel,
  onBack,
  title,
  subtitle,
  children,
}: {
  backLabel: string;
  onBack: () => void;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-start gap-5 md:gap-[65px]">
      <button
        type="button"
        onClick={onBack}
        className={`inline-flex items-center gap-1 text-sm leading-[22px] ${pageText.secondary}`}
      >
        <Icon name="chevronLeft" />
        {backLabel}
      </button>

      <div className={`flex w-full flex-col items-center justify-center md:min-h-[630px] md:px-8 md:py-10 ${GLASS}`}>
        <div className="flex w-full max-w-[640px] flex-col gap-4 rounded-lg bg-white p-6 text-navy-900 shadow-[0_4px_16px_rgb(33_57_67/0.10)] md:rounded-xl md:p-8 dark:bg-navy-900 dark:text-white">
          <header className="flex flex-col gap-1">
            <h1 className="font-display text-2xl font-medium leading-8">{title}</h1>
            <p className={`text-sm leading-[22px] ${pageText.secondary}`}>{subtitle}</p>
          </header>
          {children}
        </div>
      </div>
    </div>
  );
}

/** Aviso rojo dentro de los formularios. */
export function FormAlert({ children }: { children: React.ReactNode }) {
  return (
    <p
      role="alert"
      className="flex items-center gap-3 rounded-md border-[1.5px] border-red-500 bg-red-100 px-4 py-3.5 text-sm leading-[22px] text-red-600"
    >
      <Icon name="alert" />
      <span>{children}</span>
    </p>
  );
}

/** «Descartar» y la acción principal. En móvil la principal va arriba. */
export function FormActions({
  submitLabel,
  savingLabel,
  saving,
  onDiscard,
}: {
  submitLabel: string;
  savingLabel: string;
  saving: boolean;
  onDiscard: () => void;
}) {
  return (
    <div className="flex flex-col-reverse gap-3 md:flex-row md:justify-end md:border-t md:border-navy-100 md:pt-4 md:dark:border-white/20">
      <button
        type="button"
        onClick={onDiscard}
        disabled={saving}
        className={`${buttons.outline} dark:border-cream-100 dark:text-cream-100 dark:hover:bg-navy-700`}
      >
        Descartar
      </button>
      <button type="submit" disabled={saving} aria-busy={saving} className={buttons.primaryOnPage}>
        {saving && (
          <span
            aria-hidden="true"
            className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          />
        )}
        {saving ? savingLabel : submitLabel}
      </button>
    </div>
  );
}
