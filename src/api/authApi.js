import { apiRequest } from './client.js';

export function signIn(credentials) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: credentials,
  });
}
