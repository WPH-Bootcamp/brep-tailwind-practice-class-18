import { createContext, useContext } from 'react';

export type User = {
  name: string;
};

type AuthContextValue = {
  user: User | null;
  login: () => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined
);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth harus digunakan');
  }

  return context;
}
