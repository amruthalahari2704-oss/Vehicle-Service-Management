import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthUser, UserRole } from '../types';
import { DEMO_USERS } from '../data/authUsers';

interface AuthContextType {
  currentUser: AuthUser | null;
  isAuthenticated: boolean;
  activeRole: UserRole;
  selectedPortalRole: UserRole;
  setSelectedPortalRole: (role: UserRole) => void;
  login: (role: UserRole, email?: string, password?: string) => boolean;
  loginAsUser: (user: AuthUser) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

const AUTH_USER_KEY = 'ufo_auth_user_v1';
const AUTH_STATE_KEY = 'ufo_is_authenticated_v1';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedPortalRole, setSelectedPortalRole] = useState<UserRole>('customer');

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => {
    const saved = localStorage.getItem(AUTH_USER_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved user', e);
      }
    }
    // Default to initial guest/demo state: let's start with unauthenticated or default user
    return null;
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const saved = localStorage.getItem(AUTH_STATE_KEY);
    return saved ? saved === 'true' : false;
  });

  const activeRole: UserRole = currentUser ? currentUser.role : selectedPortalRole;

  useEffect(() => {
    if (currentUser && isAuthenticated) {
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(currentUser));
      localStorage.setItem(AUTH_STATE_KEY, 'true');
    } else {
      localStorage.removeItem(AUTH_USER_KEY);
      localStorage.setItem(AUTH_STATE_KEY, 'false');
    }
  }, [currentUser, isAuthenticated]);

  const loginAsUser = (user: AuthUser) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    setSelectedPortalRole(user.role);
  };

  const login = (role: UserRole, email?: string, _password?: string): boolean => {
    // Find matching demo user or fallback to first demo user in that role
    const usersInRole = DEMO_USERS[role];
    let matchedUser: AuthUser | undefined;

    if (email) {
      matchedUser = usersInRole.find(
        (u) => u.email.toLowerCase().trim() === email.toLowerCase().trim()
      );
    }

    if (!matchedUser && usersInRole.length > 0) {
      // If user typed custom email or default, pick the primary user or create profile
      matchedUser = {
        ...usersInRole[0],
        email: email || usersInRole[0].email,
      };
    }

    if (matchedUser) {
      setCurrentUser(matchedUser);
      setIsAuthenticated(true);
      setSelectedPortalRole(role);
      return true;
    }

    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  const switchRole = (role: UserRole) => {
    const defaultUser = DEMO_USERS[role][0];
    if (defaultUser) {
      setCurrentUser(defaultUser);
      setIsAuthenticated(true);
      setSelectedPortalRole(role);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated,
        activeRole,
        selectedPortalRole,
        setSelectedPortalRole,
        login,
        loginAsUser,
        logout,
        switchRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
