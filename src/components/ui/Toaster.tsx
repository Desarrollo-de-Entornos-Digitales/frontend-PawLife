'use client';

import { useEffect, useState } from 'react';
import {
  useNotificationsStore,
  type Notification,
} from '@/store/notifications.store';

// En Tailwind 4 `translate-y-*` cambia la propiedad `translate`: es la que se anima.
function Toast({ notification }: { notification: Notification }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const enter = requestAnimationFrame(() => setVisible(true));
    // empieza a salir 300 ms antes de que el store lo elimine (a los 4000 ms)
    const leave = setTimeout(() => setVisible(false), 3700);
    return () => {
      cancelAnimationFrame(enter);
      clearTimeout(leave);
    };
  }, []);

  const isError = notification.kind === 'error';

  return (
    <div
      className={`
        rounded-lg px-4 py-3 text-sm font-semibold shadow-card
        transition-[translate,opacity] duration-300 ease-out-strong
        ${visible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}
        ${isError ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}
      `}
    >
      {notification.message}
    </div>
  );
}

export function Toaster() {
  const notifications = useNotificationsStore((s) => s.notifications);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col gap-2"
    >
      {notifications.map((n) => (
        <Toast key={n.id} notification={n} />
      ))}
    </div>
  );
}
