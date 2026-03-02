import React, { createContext, useContext, useEffect, useState } from 'react';
import { AuthState, AuthUser, UserRole } from '@/types';
import { apiClient } from '@/services/api';
import { toast } from 'sonner';

interface AuthContextType extends AuthState {
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  setRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    role: null,
    loading: true,
    error: null,
  });

  // Initialize auth from localStorage
  useEffect(() => {
    const credentials = localStorage.getItem('auth_credentials');
    const role = localStorage.getItem('user_role') as UserRole | null;
    const username = localStorage.getItem('auth_username');

    if (credentials && username) {
      const [user, pass] = atob(credentials).split(':');
      apiClient.setAuth(user, pass);
      setAuthState({
        isAuthenticated: true,
        user: { username, role: role || null },
        role: role || null,
        loading: false,
        error: null,
      });
    } else {
      setAuthState((prev) => ({ ...prev, loading: false }));
    }
  }, []);

  const login = async (username: string, password: string) => {
    setAuthState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      // Set auth in API client
      apiClient.setAuth(username, password);

      // Try to access admin endpoint to determine role
      let detectedRole: UserRole = 'AGENCY';

      try {
        const response = await apiClient.get('/locations');
        if (response.status === 200) {
          detectedRole = 'ADMIN';
        }
      } catch (error: any) {
        if (error.response?.status === 403) {
          detectedRole = 'AGENCY';
        } else if (error.response?.status === 401) {
          throw new Error('Invalid username or password');
        } else {
          throw error;
        }
      }

      // Store auth data
      const credentials = btoa(`${username}:${password}`);
      localStorage.setItem('auth_credentials', credentials);
      localStorage.setItem('auth_username', username);
      localStorage.setItem('user_role', detectedRole);

      setAuthState({
        isAuthenticated: true,
        user: { username, role: detectedRole },
        role: detectedRole,
        loading: false,
        error: null,
      });

      toast.success(`Welcome, ${username}!`);
    } catch (error: any) {
      const errorMessage = error.message || 'Login failed. Please try again.';
      setAuthState((prev) => ({
        ...prev,
        loading: false,
        error: errorMessage,
        isAuthenticated: false,
        user: null,
        role: null,
      }));
      apiClient.clearAuth();
      toast.error(errorMessage);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('auth_credentials');
    localStorage.removeItem('auth_username');
    localStorage.removeItem('user_role');
    apiClient.clearAuth();
    setAuthState({
      isAuthenticated: false,
      user: null,
      role: null,
      loading: false,
      error: null,
    });
    toast.success('Logged out successfully');
  };

  const setRole = (role: UserRole) => {
    localStorage.setItem('user_role', role || '');
    setAuthState((prev) => ({ ...prev, role }));
  };

  const value: AuthContextType = {
    ...authState,
    login,
    logout,
    setRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
