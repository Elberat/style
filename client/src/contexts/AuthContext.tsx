import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { apiRequest } from '@/lib/queryClient';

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
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, gender: 'male' | 'female') => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function mapApiUserToUser(apiUser: any): User {
  return {
    id: apiUser.id,
    email: apiUser.email,
    gender: apiUser.gender,
    preferences: {
      favoriteColors: apiUser.favoriteColors || [],
      defaultWeather: apiUser.defaultWeather || 'warm'
    }
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/me', { credentials: 'include' });
        if (response.ok) {
          const apiUser = await response.json();
          setUser(mapApiUserToUser(apiUser));
        }
      } catch (error) {
        // User not authenticated, that's expected
      } finally {
        setIsLoading(false);
      }
    };
    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    const response = await apiRequest('POST', '/api/auth/login', { email, password });
    const apiUser = await response.json();
    setUser(mapApiUserToUser(apiUser));
  };

  const register = async (email: string, password: string, gender: 'male' | 'female') => {
    const response = await apiRequest('POST', '/api/auth/register', { email, password, gender });
    const apiUser = await response.json();
    setUser(mapApiUserToUser(apiUser));
  };

  const logout = async () => {
    await apiRequest('POST', '/api/auth/logout');
    setUser(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, register, logout }}>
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
