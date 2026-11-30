import apiClient from './client';
import type { Notification, PaginatedResponse } from '../types';

export const getNotifications = (params: { page?: number; limit?: number } = {}) =>
  apiClient.get<PaginatedResponse<Notification>>('/notifications', { params }).then(r => r.data);

export const getUnreadCount = () =>
  apiClient.get<{ data: { count: number } }>('/notifications/unread-count').then(r => r.data.data.count);

export const markAsRead = (id: number) => apiClient.patch<{ data: null }>(`/notifications/${id}/read`);

export const markAllRead = () => apiClient.patch<{ data: null }>('/notifications/read-all');
