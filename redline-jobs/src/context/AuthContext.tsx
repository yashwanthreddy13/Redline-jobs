import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authService, AuthSession } from '../services/auth';
import { UserProfile, UserSettings } from '../types';

interface AuthContextType {
  session: AuthSession;
  profile: UserProfile;
  settings: UserSettings;
  login: (email: string, password?: string) => Promise<boolean>;
  signup: (name: string, email: string, password?: string) => Promise<boolean>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => void;
  updateSettings: (updates: Partial<UserSettings>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<AuthSession>(() => authService.getSession());
  const [profile, setProfile] = useState<UserProfile>(() => authService.getProfile());
  const [settings, setSettings] = useState<UserSettings>(() => authService.getSettings());

  useEffect(() => {
    setProfile(authService.getProfile());
    setSettings(authService.getSettings());
  }, []);

  const login = async (email: string, password?: string): Promise<boolean> => {
    const res = await authService.login(email, password);
    if (res.success) {
      setSession(authService.getSession());
      setProfile(authService.getProfile());
      return true;
    }
    return false;
  };

  const signup = async (name: string, email: string, password?: string): Promise<boolean> => {
    const res = await authService.signup(name, email, password);
    if (res.success) {
      setSession(authService.getSession());
      setProfile(authService.getProfile());
      return true;
    }
    return false;
  };

  const logout = async () => {
    await authService.logout();
    setSession({ isAuthenticated: false, user: null });
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    const updated = { ...profile, ...updates };
    authService.saveProfile(updated);
    setProfile(updated);
  };

  const updateSettings = (updates: Partial<UserSettings>) => {
    const updated = { ...settings, ...updates };
    authService.saveSettings(updated);
    setSettings(updated);
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        profile,
        settings,
        login,
        signup,
        logout,
        updateProfile,
        updateSettings,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
