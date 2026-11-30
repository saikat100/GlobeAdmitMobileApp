import apiClient from './client';
import type { User } from '../types';

export const getProfile = async (): Promise<User> => {
  const res = await apiClient.get('/users/profile');
  return res.data?.data;
};

export const updateProfile = async (data: { name?: string; phone?: string }): Promise<User> => {
  const res = await apiClient.put('/users/profile', data);
  return res.data?.data;
};

export const getDashboard = async (): Promise<any> => {
  const res = await apiClient.get('/users/dashboard');
  return res.data?.data;
};

export interface PickedFile {
  uri: string;
  name: string;
  type: string;
}

export const updateAvatar = async (file: PickedFile): Promise<string> => {
  const formData = new FormData();
  // @ts-expect-error RN's FormData accepts {uri,name,type} objects, unlike the DOM lib.d.ts signature
  formData.append('avatar', { uri: file.uri, name: file.name, type: file.type });
  const res = await apiClient.post<{ data: { avatar: string } }>('/users/avatar', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data.data.avatar;
};

export const changePassword = async (currentPassword: string, newPassword: string): Promise<void> => {
  await apiClient.patch('/users/me/password', { currentPassword, newPassword });
};
