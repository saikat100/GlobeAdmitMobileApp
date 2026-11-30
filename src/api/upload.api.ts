import apiClient from './client';
import type { PickedFile } from './user.api';

export const uploadImage = async (file: PickedFile): Promise<string> => {
  const formData = new FormData();
  // @ts-expect-error RN's FormData accepts {uri,name,type} objects
  formData.append('image', { uri: file.uri, name: file.name, type: file.type });
  const res = await apiClient.post<{ data: { url: string } }>('/uploads', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data.data.url;
};
