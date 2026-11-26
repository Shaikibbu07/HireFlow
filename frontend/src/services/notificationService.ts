import api from './api';
import { ApiResponse, Notification, PagedResponse } from '../types';
import { demoStore } from './demoStore';

export const notificationService = {
  getNotifications: async (params?: any): Promise<PagedResponse<Notification>> => {
    try {
      const res = await api.get<PagedResponse<Notification>>('/notifications', { params });
      return res.data;
    } catch (err: any) {
      const notifs = demoStore.getNotifications();
      return {
        content: notifs,
        page: 0,
        size: 10,
        totalElements: notifs.length,
        totalPages: 1,
        last: true,
      };
    }
  },

  getUnreadCount: async (): Promise<number> => {
    try {
      const res = await api.get<ApiResponse<{ unreadCount: number }>>('/notifications/unread-count');
      return res.data.data.unreadCount;
    } catch (err: any) {
      return demoStore.getNotifications().filter(n => !n.isRead).length;
    }
  },

  markAsRead: async (id: number): Promise<void> => {
    try {
      await api.patch(`/notifications/${id}/read`);
    } catch (err: any) {
      demoStore.markNotificationRead(id);
    }
  },

  markAllAsRead: async (): Promise<void> => {
    try {
      await api.patch('/notifications/read-all');
    } catch (err: any) {
      demoStore.markAllNotificationsRead();
    }
  },
};
