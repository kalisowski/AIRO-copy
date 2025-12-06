import { createContext } from 'react';
import { AuthContextType } from './AuthContextType';

export const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  user: null,
  isLoading: true,
});
