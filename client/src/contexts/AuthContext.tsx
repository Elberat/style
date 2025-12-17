import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  gender: 'male' | 'female';
  preferences: {
    favoriteColors: string[];
    defaultWeather: 'hot' | 'warm' | 'cool' | 'cold';
  };
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, gender: 'male' | 'female') => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('stylemix_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  const login = async (email: string, _password: string) => {
    // todo: remove mock functionality - replace with actual API call
    const mockUser: User = {
      id: '1',
      email,
      gender: 'female',
      preferences: {
        favoriteColors: ['black', 'white', 'blue'],
        defaultWeather: 'warm'
      }
    };
    setUser(mockUser);
    localStorage.setItem('stylemix_user', JSON.stringify(mockUser));
  };

  const register = async (email: string, _password: string, gender: 'male' | 'female') => {
    // todo: remove mock functionality - replace with actual API call
    const mockUser: User = {
      id: '1',
      email,
      gender,
      preferences: {
        favoriteColors: [],
        defaultWeather: 'warm'
      }
    };
    setUser(mockUser);
    localStorage.setItem('stylemix_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('stylemix_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
