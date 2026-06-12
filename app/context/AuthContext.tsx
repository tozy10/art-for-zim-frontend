'use client';

import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { User, LoginFormData, RegisterFormData } from '../types';
import { authApi } from '../lib/authApi';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
}

type AuthAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_PROFILE'; payload: Partial<User> };

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'LOGIN':
      return { user: action.payload, isAuthenticated: true, loading: false };
    case 'LOGOUT':
      return { user: null, isAuthenticated: false, loading: false };
    case 'UPDATE_PROFILE':
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null,
      };
    default:
      return state;
  }
}

interface AuthContextValue extends AuthState {
  login: (data: LoginFormData) => Promise<void>;
  register: (data: RegisterFormData) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    isAuthenticated: false,
    loading: true,
  });

  useEffect(() => {
    authApi
      .getMe()
      .then((user) => dispatch({ type: 'LOGIN', payload: user }))
      .catch(() => dispatch({ type: 'SET_LOADING', payload: false }));
  }, []);

  async function login(data: LoginFormData) {
    await authApi.login(data);
    const user = await authApi.getMe();
    dispatch({ type: 'LOGIN', payload: user });
  }

  async function register(data: RegisterFormData) {
    await authApi.register(data);
    const user = await authApi.getMe();
    dispatch({ type: 'LOGIN', payload: user });
  }

  async function logout() {
    await authApi.logout();
    dispatch({ type: 'LOGOUT' });
  }

  function updateProfile(data: Partial<User>) {
    dispatch({ type: 'UPDATE_PROFILE', payload: data });
  }

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
