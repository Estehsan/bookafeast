"use client";

import { createContext, use, useState, ReactNode } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  username: string;
  name: string;
  email: string;
  role: "owner" | "customer";
  avatar: string;
  phone?: string;
  joinedDate?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (
    username: string,
    password: string,
  ) => { success: boolean; error?: string; role?: string };
  register: (data: {
    username: string;
    password: string;
    name: string;
    email: string;
    role: "owner" | "customer";
  }) => { success: boolean; error?: string; role?: string };
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

// ─── Mock Users ───────────────────────────────────────────────────────────────

const MOCK_USERS: { username: string; password: string; user: User }[] = [
  {
    username: "edwin",
    password: "admin",
    user: {
      id: "u1",
      username: "edwin",
      name: "Edwin",
      email: "edwin@bookafeast.com",
      role: "owner",
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB9IZMaly5FVB7nBRvHyW168dCYQZ53kWXRADle5VIkqTtz2whP-1vItgmvf-5NF8zhn0bw2TRvrmJkmbpht6XOrFfJLdG2uw6cVxA41oO7CMPTgjbqcB709FiVgZTp0QGwk9Ci4xH9gCaUEJne9zD0Q5q2B82lHCku7J1mBp5m6tXk3fP70XRIOfztH2GT09LId_cZsLd3nVbMH8i8yHoHsY1lqAJFyIEhDE6RtB1lROnu2V6xZEFgIYLxUKZdAz0iGRR1I4iaiR0",
      phone: "+46 70 123 4567",
      joinedDate: "2021",
    },
  },
  {
    username: "sarah",
    password: "pass123",
    user: {
      id: "u2",
      username: "sarah",
      name: "Sarah",
      email: "sarah@gmail.com",
      role: "customer",
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB9IZMaly5FVB7nBRvHyW168dCYQZ53kWXRADle5VIkqTtz2whP-1vItgmvf-5NF8zhn0bw2TRvrmJkmbpht6XOrFfJLdG2uw6cVxA41oO7CMPTgjbqcB709FiVgZTp0QGwk9Ci4xH9gCaUEJne9zD0Q5q2B82lHCku7J1mBp5m6tXk3fP70XRIOfztH2GT09LId_cZsLd3nVbMH8i8yHoHsY1lqAJFyIEhDE6RtB1lROnu2V6xZEFgIYLxUKZdAz0iGRR1I4iaiR0",
      phone: "+46 73 987 6543",
      joinedDate: "2024",
    },
  },
];

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  isAuthenticated: false,
  login: () => ({ success: false }),
  register: () => ({ success: false }),
  logout: () => {},
  updateProfile: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const stored = localStorage.getItem("bookafeast_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [isLoading] = useState(false);

  function login(username: string, password: string) {
    const match = MOCK_USERS.find(
      (u) =>
        u.username.toLowerCase() === username.toLowerCase() &&
        u.password === password,
    );
    if (!match)
      return { success: false, error: "Invalid username or password" };

    setUser(match.user);
    localStorage.setItem("bookafeast_user", JSON.stringify(match.user));
    return { success: true, role: match.user.role };
  }

  function register(data: {
    username: string;
    password: string;
    name: string;
    email: string;
    role: "owner" | "customer";
  }) {
    // Check if username exists
    const exists = MOCK_USERS.find(
      (u) => u.username.toLowerCase() === data.username.toLowerCase(),
    );
    if (exists) return { success: false, error: "Username already taken" };

    const newUser: User = {
      id: `u${Date.now()}`,
      username: data.username,
      name: data.name,
      email: data.email,
      role: data.role,
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB9IZMaly5FVB7nBRvHyW168dCYQZ53kWXRADle5VIkqTtz2whP-1vItgmvf-5NF8zhn0bw2TRvrmJkmbpht6XOrFfJLdG2uw6cVxA41oO7CMPTgjbqcB709FiVgZTp0QGwk9Ci4xH9gCaUEJne9zD0Q5q2B82lHCku7J1mBp5m6tXk3fP70XRIOfztH2GT09LId_cZsLd3nVbMH8i8yHoHsY1lqAJFyIEhDE6RtB1lROnu2V6xZEFgIYLxUKZdAz0iGRR1I4iaiR0",
      joinedDate: new Date().getFullYear().toString(),
    };

    // In a real app, push to MOCK_USERS — for demo, just set and persist
    MOCK_USERS.push({
      username: data.username,
      password: data.password,
      user: newUser,
    });
    setUser(newUser);
    localStorage.setItem("bookafeast_user", JSON.stringify(newUser));
    return { success: true, role: newUser.role };
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("bookafeast_user");
  }

  function updateProfile(data: Partial<User>) {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    localStorage.setItem("bookafeast_user", JSON.stringify(updated));
  }

  return (
    <AuthContext
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateProfile,
      }}>
      {children}
    </AuthContext>
  );
}

export function useAuth() {
  return use(AuthContext);
}
