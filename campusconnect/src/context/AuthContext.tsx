import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  token: string | null;
  role: string | null;
  userName: string | null;
  userId: number | null;
  karmaPoints: number;
  setKarmaPoints: (points: number) => void;
  login: (token: string, role: string, name: string, id: number) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const [role, setRole] = useState<string | null>(() => localStorage.getItem('role'));
  const [userName, setUserName] = useState<string | null>(() => localStorage.getItem('userName'));
  const [userId, setUserId] = useState<number | null>(() => {
    const id = localStorage.getItem('userId');
    return id ? Number(id) : null;
  });
  const [karmaPoints, setKarmaPoints] = useState<number>(0);

  const login = (newToken: string, newRole: string, newName: string, newId: number) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('role', newRole);
    localStorage.setItem('userName', newName);
    localStorage.setItem('userId', String(newId));
    setToken(newToken);
    setRole(newRole);
    setUserName(newName);
    setUserId(newId);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('userName');
    localStorage.removeItem('userId');
    setToken(null);
    setRole(null);
    setUserName(null);
    setUserId(null);
  };

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated: !!token, 
      token, 
      role, 
      userName, 
      userId,
      karmaPoints, 
      setKarmaPoints,
      login, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
