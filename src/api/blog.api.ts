import apiClient from './client';
import type { Blog, PaginatedResponse } from '../types';

export const getBlogBySlug = (slug: string) =>
  apiClient.get<{ data: Blog }>(`/blogs/${slug}`).then(r => r.data.data);

export const getBlogs = (params: { page?: number; limit?: number } = {}) =>
  apiClient.get<PaginatedResponse<Blog>>('/blogs', { params }).then(r => r.data);
