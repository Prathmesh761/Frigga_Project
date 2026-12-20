/* eslint-disable react/prop-types */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ROLES, STORAGE_KEYS, apiRequest, loadState, saveState } from '../services/api.js';

const AuthContext = createContext(null);

const getToken = (payload) => payload?.token;
const getUser = (payload) => payload?.user;

const normalizeUser = (user) => {
  if (!user) return null;
  const role = String(user.role || '').toLowerCase();
  return {
    ...user,
    id: user.id ?? user._id,
    role: role === ROLES.ADMIN ? ROLES.ADMIN : role === ROLES.STUDENT ? ROLES.STUDENT : role,
  };
};

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() =>
    loadState(STORAGE_KEYS.session, null)
  );
  const [token, setToken] = useState(() => loadState(STORAGE_KEYS.token, null));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const clearAuth = useCallback(() => {
    setToken(null);
    setCurrentUser(null);
    saveState(STORAGE_KEYS.token, null);
    saveState(STORAGE_KEYS.session, null);
  }, []);

  const storeAuth = useCallback((payload) => {
    const nextToken = getToken(payload);
    const nextUser = normalizeUser(getUser(payload));
    if (!nextToken || !nextUser) {
      throw new Error('The server returned an incomplete authentication response.');
    }
    setToken(nextToken);
    setCurrentUser(nextUser);
    saveState(STORAGE_KEYS.token, nextToken);
    saveState(STORAGE_KEYS.session, nextUser);
    setError('');
    return nextUser;
  }, []);

  useEffect(() => {
    let active = true;

    const validateSession = async () => {
      if (!token) {
        if (active) setLoading(false);
        return;
      }
      try {
        const payload = await apiRequest('/auth/me', { token });
        const validatedUser = normalizeUser(payload?.user);
        if (!active) return;
        if (!validatedUser) throw new Error('The server did not return a user.');
        setCurrentUser(validatedUser);
        saveState(STORAGE_KEYS.session, validatedUser);
      } catch (validationError) {
        if (
          active &&
          (validationError.status === 401 || validationError.status === 403)
        ) {
          clearAuth();
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    validateSession();
    return () => {
      active = false;
    };
  }, [clearAuth, token]);

  const login = useCallback(async ({ email, password, role }) => {
    setError('');
    try {
      const endpoint = role === ROLES.ADMIN ? '/auth/login/admin' : '/auth/login/student';
      const payload = await apiRequest(endpoint, {
        method: 'POST',
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const user = storeAuth(payload);
      if (role && user.role !== role) {
        clearAuth();
        throw new Error('This account is not authorized for the selected login.');
      }
      return user;
    } catch (requestError) {
      setError(requestError.message || 'Login failed. Please try again.');
      return null;
    }
  }, [clearAuth, storeAuth]);

  const signup = useCallback(async ({ name, email, password }) => {
    setError('');
    try {
      const payload = await apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name: name.trim(), email: email.trim(), password }),
      });
      const user = storeAuth(payload);
      if (user.role !== ROLES.STUDENT) {
        clearAuth();
        throw new Error('Registration did not create a student account.');
      }
      return user;
    } catch (requestError) {
      setError(requestError.message || 'Registration failed. Please try again.');
      return null;
    }
  }, [clearAuth, storeAuth]);

  const logout = useCallback(() => {
    clearAuth();
  }, [clearAuth]);

  const value = useMemo(
    () => ({ currentUser, token, loading, error, setError, login, signup, logout }),
    [currentUser, token, loading, error, login, signup, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
