import Image from 'next/image';
import { buttons, pageText } from './styles';

const ART = {
  empty: { file: 'sleeping-cat', height: 127 },
  error: { file: 'alert-cat', height: 150 },
};

/** Estado vacío o de error: ilustración, frase y un botón. */
export function StateMessage({
  art,
  title,
  text,
  actionLabel,
  onAction,
}: {
  art: keyof typeof ART;
  title: string;
  text: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  const { file, height } = ART[art];

  return (
    <div
      role={art === 'error' ? 'alert' : 'status'}
      className="flex flex-col items-center gap-4 px-8 py-12 text-center"
    >
      <Image src={`/agenda/${file}.png`} alt="" width={170} height={height} className="dark:hidden" />
      <Image
        src={`/agenda/${file}-dark.png`}
        alt=""
        width={170}
        height={height}
        className="hidden dark:block"
      />
      <div className="flex flex-col items-center gap-2 pt-2">
        <h2 className={`font-display text-2xl font-medium leading-8 ${pageText.title}`}>{title}</h2>
        <p className={`max-w-[360px] text-base leading-[26px] ${pageText.secondary}`}>{text}</p>
      </div>
      {actionLabel && onAction && (
        <button type="button" onClick={onAction} className={`mt-2 ${buttons.primaryOnPage}`}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
