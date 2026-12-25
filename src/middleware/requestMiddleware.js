import { getAccessToken } from '../auth/session.js';

export function createRequestOptions({ method, body }) {
  const headers = new Headers({
    Accept: 'application/json',
  });
  const accessToken = getAccessToken();

  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`);
  }

  const options = {
    method,
    headers,
  };

  if (body !== undefined) {
    headers.set('Content-Type', 'application/json');
    options.body = JSON.stringify(body);
  }

  return options;
}
