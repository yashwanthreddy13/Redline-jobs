import { UserProfile, UserSettings } from '../types';
import { INITIAL_USER_PROFILE, INITIAL_USER_SETTINGS } from '../data/mockJobs';

const AUTH_USER_KEY = 'redline_auth_user';
const USER_PROFILE_KEY = 'redline_user_profile';
const USER_SETTINGS_KEY = 'redline_user_settings';

export interface AuthSession {
  isAuthenticated: boolean;
  user: {
    id: string;
    email: string;
    name: string;
    token: string;
  } | null;
}

export const authService = {
  /**
   * Simulate user login
   */
  async login(email: string, _password?: string): Promise<{ success: boolean; token: string; user: { name: string; email: string } }> {
    await new Promise((res) => setTimeout(res, 400));
    
    const user = {
      id: 'usr-001',
      name: email.split('@')[0] || 'Rider',
      email: email,
      token: 'redline_jwt_mock_token_' + Date.now(),
    };

    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
    return {
      success: true,
      token: user.token,
      user: { name: user.name, email: user.email },
    };
  },

  /**
   * Simulate user signup
   */
  async signup(name: string, email: string, _password?: string): Promise<{ success: boolean; token: string; user: { name: string; email: string } }> {
    await new Promise((res) => setTimeout(res, 450));

    const user = {
      id: 'usr-' + Date.now().toString().slice(-4),
      name: name || 'Rider',
      email: email,
      token: 'redline_jwt_mock_token_' + Date.now(),
    };

    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));

    // Update profile name
    const profile = authService.getProfile();
    profile.fullName = name;
    profile.email = email;
    authService.saveProfile(profile);

    return {
      success: true,
      token: user.token,
      user: { name: user.name, email: user.email },
    };
  },

  /**
   * Check current session
   */
  getSession(): AuthSession {
    try {
      const stored = localStorage.getItem(AUTH_USER_KEY);
      if (stored) {
        return {
          isAuthenticated: true,
          user: JSON.parse(stored),
        };
      }
    } catch (e) {
      console.error('Error reading auth session', e);
    }
    // Default logged in as Rider for frictionless preview
    const defaultUser = {
      id: 'usr-001',
      name: 'Rider',
      email: 'rider@redline.dev',
      token: 'redline_mock_token_active',
    };
    return {
      isAuthenticated: true,
      user: defaultUser,
    };
  },

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    await new Promise((res) => setTimeout(res, 100));
    localStorage.removeItem(AUTH_USER_KEY);
  },

  /**
   * Retrieve User Profile
   */
  getProfile(): UserProfile {
    try {
      const saved = localStorage.getItem(USER_PROFILE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error reading profile', e);
    }
    localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(INITIAL_USER_PROFILE));
    return INITIAL_USER_PROFILE;
  },

  /**
   * Save User Profile
   */
  saveProfile(profile: UserProfile): UserProfile {
    localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profile));
    return profile;
  },

  /**
   * Retrieve User Settings
   */
  getSettings(): UserSettings {
    try {
      const saved = localStorage.getItem(USER_SETTINGS_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error reading settings', e);
    }
    localStorage.setItem(USER_SETTINGS_KEY, JSON.stringify(INITIAL_USER_SETTINGS));
    return INITIAL_USER_SETTINGS;
  },

  /**
   * Save User Settings
   */
  saveSettings(settings: UserSettings): UserSettings {
    localStorage.setItem(USER_SETTINGS_KEY, JSON.stringify(settings));
    return settings;
  }
};
