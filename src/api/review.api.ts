import apiClient from './client';
import type { Review, PaginatedResponse } from '../types';

export const getServiceReviews = (serviceId: number, params: { page?: number; limit?: number } = {}) =>
  apiClient
    .get<PaginatedResponse<Review>>(`/reviews/services/${serviceId}`, { params })
    .then(r => r.data);

export const getAgencyReviews = (agencyId: number, params: { page?: number; limit?: number } = {}) =>
  apiClient
    .get<PaginatedResponse<Review>>(`/reviews/agencies/${agencyId}`, { params })
    .then(r => r.data);

export const createReview = (bookingId: number, data: { rating: number; comment?: string }) =>
  apiClient.post<{ data: Review }>(`/reviews/bookings/${bookingId}`, data).then(r => r.data.data);

export const replyToReview = (reviewId: number, reply: string) =>
  apiClient.patch<{ data: Review }>(`/reviews/${reviewId}/reply`, { reply }).then(r => r.data.data);
