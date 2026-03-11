import React, { createContext, useContext, useState, useCallback } from "react";

export type UserRole = "buyer" | "builder" | "admin";
export type AccountStatus = "active" | "suspended" | "pending" | "approved" | "rejected";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  status: AccountStatus;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => void;
  logout: () => void;
  register: (data: Partial<User> & { role: UserRole }) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo users for each role
const demoUsers: Record<UserRole, User> = {
  buyer: { id: "b1", name: "Rahul Sharma", email: "buyer@gullyplots.com", phone: "+91 98765 43210", role: "buyer", status: "active" },
  builder: { id: "bl1", name: "Skyline Developers", email: "builder@gullyplots.com", phone: "+91 98765 43211", role: "builder", status: "approved" },
  admin: { id: "a1", name: "Admin User", email: "admin@gullyplots.com", phone: "+91 98765 43212", role: "admin", status: "active" },
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback((email: string, _password: string, role: UserRole) => {
    setUser(demoUsers[role]);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const register = useCallback((data: Partial<User> & { role: UserRole }) => {
    setUser({ ...demoUsers[data.role], ...data, id: crypto.randomUUID() });
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
