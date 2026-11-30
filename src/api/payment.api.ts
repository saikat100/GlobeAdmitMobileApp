import apiClient from './client';
import type { Payment, PaymentMethod } from '../types';

export const getMyPayments = () => apiClient.get<{ data: Payment[] }>('/payments/my').then(r => r.data.data);

export const createPayment = (
  bookingId: number,
  data: { method: PaymentMethod; transactionId?: string; metadata?: Record<string, unknown> },
) => apiClient.post<{ data: Payment }>(`/payments/bookings/${bookingId}`, data).then(r => r.data.data);

export const getBookingPayment = (bookingId: number) =>
  apiClient.get<{ data: Payment | null }>(`/payments/bookings/${bookingId}`).then(r => r.data.data);
