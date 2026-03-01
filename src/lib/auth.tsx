"use client";

import { createContext, use, useEffect, useState, ReactNode } from "react";
import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "./supabase/types";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  role: "owner" | "customer";
  avatar: string;
  phone?: string;
  joinedDate?: string;
}

interface AuthResult {
  success: boolean;
  error?: string;
  role?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<AuthResult>;
  register: (data: {
    password: string;
    name: string;
    email: string;
    role: "owner" | "customer";
  }) => Promise<AuthResult>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
}

// ─── Supabase client (lazy, browser-only) ────────────────────────────────────

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createBrowserClient(url, key);
}

function mapUser(
  sbUser: { id: string; email?: string },
  profile: Database["public"]["Tables"]["profiles"]["Row"] | null,
): User {
  return {
    id: sbUser.id,
    email: sbUser.email ?? "",
    name: profile?.full_name ?? sbUser.email?.split("@")[0] ?? "User",
    role: (profile?.role as "owner" | "customer") ?? "customer",
    avatar:
      profile?.avatar_url ??
      `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
        profile?.full_name ?? sbUser.email ?? "U",
      )}`,
    phone: profile?.phone ?? undefined,
    joinedDate: profile?.created_at
      ? new Date(profile.created_at).getFullYear().toString()
      : undefined,
  };
}

// ─── Dev-fallback mock users (used when Supabase env vars are absent) ─────────

const MOCK_USERS: { email: string; password: string; user: User }[] = [
  {
    email: "owner@demo.com",
    password: "admin",
    user: {
      id: "u1",
      name: "Edwin (Demo)",
      email: "owner@demo.com",
      role: "owner" as const,
      avatar: "",
      phone: "+46 70 123 4567",
      joinedDate: "2021",
    },
  },
  {
    email: "customer@demo.com",
    password: "pass123",
    user: {
      id: "u2",
      name: "Sarah (Demo)",
      email: "customer@demo.com",
      role: "customer" as const,
      avatar: "",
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
  login: async () => ({ success: false }),
  register: async () => ({ success: false }),
  logout: async () => {},
  updateProfile: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore session on mount
  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) {
      try {
        const stored = localStorage.getItem("bookafeast_user");
        if (stored) setUser(JSON.parse(stored));
      } catch {}
      setIsLoading(false);
      return;
    }

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", session.user.id)
          .single();
        setUser(mapUser(session.user, profile));
      }
      setIsLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_, session) => {
      if (session?.user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", session.user.id)
          .single();
        setUser(mapUser(session.user, profile));
      } else {
        setUser(null);
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  async function login(email: string, password: string): Promise<AuthResult> {
    const supabase = getSupabase();
    if (!supabase) {
      const match = MOCK_USERS.find(
        (u) => u.email === email && u.password === password,
      );
      if (!match) return { success: false, error: "Invalid credentials" };
      setUser(match.user);
      localStorage.setItem("bookafeast_user", JSON.stringify(match.user));
      return { success: true, role: match.user.role };
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) return { success: false, error: error.message };
    const { data: profile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", data.user.id)
      .single();
    const appUser = mapUser(data.user, profile);
    setUser(appUser);
    return { success: true, role: appUser.role };
  }

  async function register(data: {
    password: string;
    name: string;
    email: string;
    role: "owner" | "customer";
  }): Promise<AuthResult> {
    const supabase = getSupabase();
    if (!supabase) {
      const newUser: User = {
        id: `u${Date.now()}`,
        name: data.name,
        email: data.email,
        role: data.role,
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.name)}`,
        joinedDate: new Date().getFullYear().toString(),
      };
      MOCK_USERS.push({
        email: data.email,
        password: data.password,
        user: newUser,
      });
      setUser(newUser);
      localStorage.setItem("bookafeast_user", JSON.stringify(newUser));
      return { success: true, role: newUser.role };
    }
    const { data: authData, error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: { data: { full_name: data.name, role: data.role } },
    });
    if (error) return { success: false, error: error.message };
    if (!authData.user) return { success: false, error: "Sign-up failed" };
    const { data: profile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", authData.user.id)
      .single();
    const appUser = mapUser(authData.user, profile);
    setUser(appUser);
    return { success: true, role: appUser.role };
  }

  async function logout(): Promise<void> {
    const supabase = getSupabase();
    if (supabase) {
      await supabase.auth.signOut();
    } else {
      localStorage.removeItem("bookafeast_user");
    }
    setUser(null);
  }

  async function updateProfile(data: Partial<User>): Promise<void> {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    const supabase = getSupabase();
    if (!supabase) {
      localStorage.setItem("bookafeast_user", JSON.stringify(updated));
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase.from("profiles") as any)
      .update({
        full_name: updated.name,
        phone: updated.phone ?? null,
        avatar_url: updated.avatar ?? null,
      })
      .eq("id", user.id);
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
