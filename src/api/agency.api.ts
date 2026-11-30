import apiClient from './client';
import type { Agency } from '../types';

export interface AgencyQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  city?: string;
  country?: string;
  isVerified?: boolean;
  sortBy?: string;
}

export interface PaginatedAgencies {
  data: Agency[];
  meta: { total: number; page: number; limit: number; totalPages: number };
}

export const getAgencies = async (params: AgencyQueryParams = {}): Promise<PaginatedAgencies> => {
  const res = await apiClient.get<PaginatedAgencies>('/agencies', { params });
  return {
    data: res.data?.data ?? [],
    meta: res.data?.meta ?? { total: 0, page: 1, limit: 10, totalPages: 0 },
  };
};

export const getAgencyBySlug = async (slug: string): Promise<Agency> => {
  const res = await apiClient.get(`/agencies/${slug}`);
  return res.data?.data;
};

