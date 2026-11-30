import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export type Notification = {
  id: string;
  kind: 'success' | 'error';
  message: string;
};

type NotificationsState = {
  notifications: Notification[];
  addNotification: (kind: Notification['kind'], message: string) => void;
  removeNotification: (id: string) => void;
};

const remove = (id: string) => (state: NotificationsState) => ({
  notifications: state.notifications.filter((n) => n.id !== id),
});

export const useNotificationsStore = create<NotificationsState>()(
  devtools((set) => ({
    notifications: [],
    addNotification: (kind, message) => {
      const id = crypto.randomUUID();

      set(
        (state) => ({ notifications: [...state.notifications, { id, kind, message }] }),
        false,
        'notifications/add',
      );
      setTimeout(() => set(remove(id), false, 'notifications/expire'), 4000);
    },
    removeNotification: (id) => set(remove(id), false, 'notifications/remove'),
  })),
);