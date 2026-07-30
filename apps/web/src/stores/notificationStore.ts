import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type NotificationType = 'payment' | 'system' | 'security' | 'group'

export interface Notification {
  id: string
  type: NotificationType
  title: string
  message: string
  time: string
  isRead: boolean
}

interface NotificationState {
  notifications: Notification[]
  addNotification: (notification: Omit<Notification, 'id' | 'time' | 'isRead'>) => void
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  clearAll: () => void
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set) => ({
      notifications: [
        {
          id: '1',
          type: 'group',
          title: 'Nouveau cycle',
          message: 'Le cycle 4 de "Amis de Cotonou" a commencé.',
          time: 'Il y a 2h',
          isRead: false,
        },
        {
          id: '2',
          type: 'payment',
          title: 'Paiement reçu',
          message: 'Mariam D. a payé sa contribution.',
          time: 'Il y a 5h',
          isRead: true,
        },
      ],

      addNotification: (n) =>
        set((state) => ({
          notifications: [
            {
              ...n,
              id: Math.random().toString(36).slice(2, 9),
              time: 'À l\'instant',
              isRead: false,
            },
            ...state.notifications,
          ],
        })),

      markAsRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, isRead: true } : n
          ),
        })),

      markAllAsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
        })),

      clearAll: () => set({ notifications: [] }),
    }),
    {
      name: 'onehand-notifications',
    }
  )
)
