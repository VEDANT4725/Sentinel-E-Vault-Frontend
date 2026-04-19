import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { getCurrentUser, logoutApi } from '../Api';

const AuthContext = createContext(null);

const SESSION_CHECK_INTERVAL = 10_000; // 10 seconds

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const heartbeatRef = useRef(null);

  const loadUser = async (throwOnError = false) => {
    try {
      const userData = await getCurrentUser();
      // Store only necessary data
      setUser({
        name: userData.name || userData.email?.split('@')[0] || 'User',
        email: userData.email,
        profileImage: userData.profileImage
      });
      return true;
    } catch (error) {
      console.error('Failed to load user:', error);
      setUser(null);
      if (throwOnError) throw error;
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await logoutApi();
    } catch (error) {
      console.error('Logout API failed:', error);
    } finally {
      // Stop heartbeat on logout
      if (heartbeatRef.current) {
        clearInterval(heartbeatRef.current);
        heartbeatRef.current = null;
      }
      setUser(null);
      window.location.href = '/login'; // Optional, but usually good practice
    }
  };

  // Start/stop session heartbeat based on login state
  useEffect(() => {
    if (user) {
      // Poll backend every 10s — if session was revoked, authFetch returns 401 → auto-logout
      heartbeatRef.current = setInterval(() => {
        // Silent check — authFetch handles 401 automatically (redirects)
        getCurrentUser().catch(() => {});
      }, SESSION_CHECK_INTERVAL);
    }

    return () => {
      if (heartbeatRef.current) {
        clearInterval(heartbeatRef.current);
        heartbeatRef.current = null;
      }
    };
  }, [user]);

  useEffect(() => {
    loadUser().catch(() => {}); // Catch safely on mount
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, loadUser, refreshUser: loadUser, logout }}>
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
