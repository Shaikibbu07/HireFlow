import api from './api';
import { ApiResponse, Notification, PagedResponse } from '../types';
import { mockNotifications } from './mockData';

let localNotifs = [...mockNotifications];

export const notificationService = {
  getNotifications: async (params?: any): Promise<PagedResponse<Notification>> => {
    try {
      const res = await api.get<PagedResponse<Notification>>('/notifications', { params });
      return res.data;
    } catch (err: any) {
      return {
        content: localNotifs,
        page: 0,
        size: 10,
        totalElements: localNotifs.length,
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
      return localNotifs.filter(n => !n.isRead).length;
    }
  },

  markAsRead: async (id: number): Promise<void> => {
    try {
      await api.patch(`/notifications/${id}/read`);
    } catch (err: any) {
      const n = localNotifs.find(item => item.id === id);
      if (n) n.isRead = true;
    }
  },

  markAllAsRead: async (): Promise<void> => {
    try {
      await api.patch('/notifications/read-all');
    } catch (err: any) {
      localNotifs.forEach(n => (n.isRead = true));
    }
  },
};
