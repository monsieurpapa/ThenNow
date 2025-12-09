
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Plan, AuthContextType } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Limits
const LIMITS = {
  free: 3,
  pro: 1000,
  enterprise: 10000
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize from LocalStorage
  useEffect(() => {
    const stored = localStorage.getItem('tn_user_session');
    if (stored) {
      try {
        const parsedUser = JSON.parse(stored);
        // Reset daily count if date changed
        const today = new Date().toISOString().split('T')[0];
        if (parsedUser.lastSearchDate !== today) {
           parsedUser.dailySearches = 0;
           parsedUser.lastSearchDate = today;
           localStorage.setItem('tn_user_session', JSON.stringify(parsedUser));
        }
        setUser(parsedUser);
      } catch (e) {
        localStorage.removeItem('tn_user_session');
      }
    }
    setIsLoading(false);
  }, []);

  const saveUser = (u: User) => {
    setUser(u);
    localStorage.setItem('tn_user_session', JSON.stringify(u));
  };

  const login = async (email: string) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        // Mock Login - in real app, verify credentials
        // We create a mock user if one doesn't "exist" for this demo
        const mockUser: User = {
          id: 'user_' + Math.random().toString(36).substr(2, 9),
          name: email.split('@')[0],
          email,
          plan: 'free',
          dailySearches: 0,
          lastSearchDate: new Date().toISOString().split('T')[0],
          joinedDate: new Date().toISOString()
        };
        saveUser(mockUser);
        resolve();
      }, 800);
    });
  };

  const register = async (name: string, email: string) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        const newUser: User = {
          id: 'user_' + Math.random().toString(36).substr(2, 9),
          name,
          email,
          plan: 'free',
          dailySearches: 0,
          lastSearchDate: new Date().toISOString().split('T')[0],
          joinedDate: new Date().toISOString()
        };
        saveUser(newUser);
        resolve();
      }, 800);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('tn_user_session');
  };

  const upgradePlan = async (plan: Plan) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        if (user) {
          const updated = { ...user, plan };
          saveUser(updated);
        }
        resolve();
      }, 1000);
    });
  };

  const incrementSearchCount = (): boolean => {
    if (!user) return false;

    const today = new Date().toISOString().split('T')[0];
    let currentCount = user.dailySearches;

    // Reset if new day
    if (user.lastSearchDate !== today) {
      currentCount = 0;
    }

    const limit = LIMITS[user.plan];
    
    if (currentCount >= limit) {
      return false;
    }

    const updatedUser = {
      ...user,
      dailySearches: currentCount + 1,
      lastSearchDate: today
    };
    saveUser(updatedUser);
    return true;
  };

  const remainingSearches = user ? Math.max(0, LIMITS[user.plan] - user.dailySearches) : 0;

  return (
    <AuthContext.Provider value={{ user, login, register, logout, upgradePlan, incrementSearchCount, remainingSearches, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
