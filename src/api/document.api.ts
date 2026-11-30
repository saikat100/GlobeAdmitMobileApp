import apiClient from './client';
import type { BookingDocument } from '../types';
import type { PickedFile } from './user.api';

export const getBookingDocuments = async (bookingId: number): Promise<BookingDocument[]> => {
  const res = await apiClient.get<{ data: BookingDocument[] }>(`/documents/booking/${bookingId}`);
  return res.data?.data ?? [];
};

export const uploadBookingDocument = async (
  bookingId: number,
  file: PickedFile,
  name?: string,
): Promise<BookingDocument> => {
  const formData = new FormData();
  // @ts-expect-error RN's FormData accepts {uri,name,type} objects
  formData.append('document', { uri: file.uri, name: file.name, type: file.type });
  if (name) formData.append('name', name);
  const res = await apiClient.post<{ data: BookingDocument }>(`/documents/booking/${bookingId}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data.data;
};

export const deleteBookingDocument = async (id: number): Promise<void> => {
  await apiClient.delete(`/documents/${id}`);
};
