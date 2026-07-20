import { createContext, useEffect, useState } from "react";
import { getCurrentUser, loginUser } from "../api";
import {
  clearStoredAuth,
  getStoredToken,
  getStoredUser,
  storeAuthSession,
} from "../utils/authStorage";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => getStoredToken());
  const [user, setUser] = useState(() => getStoredUser());
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      const storedToken = getStoredToken();

      if (!storedToken) {
        clearStoredAuth();
        setToken(null);
        setUser(null);
        setIsBootstrapping(false);
        return;
      }

      try {
        const currentUser = await getCurrentUser(storedToken);
        storeAuthSession(storedToken, currentUser);
        setToken(storedToken);
        setUser(currentUser);
      } catch {
        clearStoredAuth();
        setToken(null);
        setUser(null);
      } finally {
        setIsBootstrapping(false);
      }
    };

    restoreSession();
  }, []);

  const login = async (credentials) => {
    const data = await loginUser(credentials.username, credentials.password);
    storeAuthSession(data.access_token, data.user);
    setToken(data.access_token);
    setUser(data.user);
    return data.user;
  };

  const refreshUser = async () => {
    const activeToken = getStoredToken();

    if (!activeToken) {
      throw new Error("Authentication failed. No active session found.");
    }

    const currentUser = await getCurrentUser(activeToken);
    storeAuthSession(activeToken, currentUser);
    setToken(activeToken);
    setUser(currentUser);
    return currentUser;
  };

  const logout = () => {
    clearStoredAuth();
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: Boolean(token && user),
        isBootstrapping,
        login,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
