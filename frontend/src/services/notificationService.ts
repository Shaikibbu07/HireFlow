import api from './api';
import { ApiResponse, Notification, PagedResponse } from '../types';

export const notificationService = {
  getNotifications: async (params?: any): Promise<PagedResponse<Notification>> => {
    const res = await api.get<PagedResponse<Notification>>('/notifications', { params });
    return res.data;
  },
  getUnreadCount: async (): Promise<number> => {
    const res = await api.get<ApiResponse<{ unreadCount: number }>>('/notifications/unread-count');
    return res.data.data.unreadCount;
  },
  markAsRead: async (id: number): Promise<void> => {
    await api.patch(`/notifications/${id}/read`);
  },
  markAllAsRead: async (): Promise<void> => {
    await api.patch('/notifications/read-all');
  },
};
