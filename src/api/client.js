import { createRequestOptions } from '../middleware/requestMiddleware.js';
import { parseApiResponse } from '../middleware/responseMiddleware.js';
import ApiError from './ApiError.js';

export async function apiRequest(path, { method = 'GET', body, signal } = {}) {
  const baseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

  if (!baseUrl) {
    throw new ApiError(
      'The API is not configured yet. Set VITE_API_BASE_URL in your .env file to connect a backend.',
    );
  }

  const normalizedBaseUrl = baseUrl.replace(/\/+$/, '');
  const normalizedPath = path.replace(/^\/+/, '');
  const requestOptions = createRequestOptions({ method, body });
  const response = await fetch(`${normalizedBaseUrl}/${normalizedPath}`, {
    ...requestOptions,
    signal,
  });

  return parseApiResponse(response);
}
