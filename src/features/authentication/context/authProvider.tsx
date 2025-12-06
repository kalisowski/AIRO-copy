import { auth } from '@/app/firebase/firebase.config';
import { onAuthStateChanged, User } from 'firebase/auth';
import { useEffect, useMemo, useState } from 'react';
import { AuthContext } from './authContext';
import { AuthContextType } from './AuthContextType';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setIsLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const value = useMemo<AuthContextType>(() => {
    return {
      isAuthenticated: Boolean(user),
      user,
      isLoading,
    };
  }, [user, isLoading]);

  return <AuthContext {...{ value }}>{children}</AuthContext>;
}
