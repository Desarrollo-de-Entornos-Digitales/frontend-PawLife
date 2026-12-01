import Link from 'next/link';
import { Icon } from '@/components/agenda/icons';
import { pageText } from '@/components/agenda/styles';

/** «‹ Volver al detalle de Luna»: enlace de regreso sobre el panel de la pantalla. */
export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={`mb-5 inline-flex items-center gap-1 text-sm leading-[22px] transition-opacity duration-150 hover:opacity-70 ${pageText.secondary}`}
    >
      <Icon name="chevronLeft" />
      {children}
    </Link>
  );
}
