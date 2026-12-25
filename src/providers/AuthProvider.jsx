import { createContext, useCallback, useMemo, useState } from 'react';
import { signIn } from '../api/authApi.js';
import { setAccessToken } from '../auth/session.js';
import { authResponseSchema } from '../schemas/authSchemas.js';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = useCallback(async (credentials) => {
    const response = await signIn(credentials);
    const result = authResponseSchema.safeParse(response);

    if (!result.success) {
      throw new Error('The login response did not match the expected API format.');
    }

    setAccessToken(result.data.accessToken);
    setUser(result.data.user);
  }, []);

  const logout = useCallback(() => {
    setAccessToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), login, logout }),
    [user, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
