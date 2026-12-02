import axios from 'axios';

export function toApiError(error: unknown): Error {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return new Error(error.response?.data?.message ?? 'No pudimos conectar con el servidor');
  }
  return error instanceof Error ? error : new Error('Error desconocido');
}