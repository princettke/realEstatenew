import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User as SupabaseUser, Session } from "@supabase/supabase-js";

interface AuthUser {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  avatar?: string;
  favorites: string[];
  createdAt: string;
}

interface AuthState {
  user: AuthUser | null;
  session: Session | null;
  loading: boolean;
}

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  loginWithOtp: (email: string) => Promise<void>;
  verifyOtp: (email: string, token: string) => Promise<void>;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const mapSupabaseUser = (user: SupabaseUser): AuthUser => ({
  _id: user.id,
  name: user.user_metadata?.name || user.email?.split("@")[0] || "User",
  email: user.email || "",
  role: "user",
  avatar: user.user_metadata?.avatar_url,
  favorites: [],
  createdAt: user.created_at,
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    session: null,
    loading: true,
  });

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setState({
        user: session?.user ? mapSupabaseUser(session.user) : null,
        session,
        loading: false,
      });
    });

    // THEN check existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setState({
        user: session?.user ? mapSupabaseUser(session.user) : null,
        session,
        loading: false,
      });
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    console.log("[Auth] Login attempt:", normalizedEmail);
    const { data, error } = await supabase.auth.signInWithPassword({
      email: normalizedEmail,
      password,
    });
    if (error) {
      console.error("[Auth] Login error:", error.message);
      throw error;
    }
    console.log("[Auth] Login success:", data.user?.id);
  }, []);

  const register = useCallback(async (name: string, email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    console.log("[Auth] Register attempt:", normalizedEmail);
    const { data, error } = await supabase.auth.signUp({
      email: normalizedEmail,
      password,
      options: {
        data: { name: name.trim() },
        emailRedirectTo: `${window.location.origin}/`,
      },
    });
    if (error) {
      console.error("[Auth] Register error:", error.message);
      throw error;
    }
    console.log("[Auth] Register success:", data.user?.id);
  }, []);

  const loginWithOtp = useCallback(async (email: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const { error } = await supabase.auth.signInWithOtp({
      email: normalizedEmail,
      options: { emailRedirectTo: `${window.location.origin}/` },
    });
    if (error) throw error;
  }, []);

  const verifyOtp = useCallback(async (email: string, token: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const { error } = await supabase.auth.verifyOtp({
      email: normalizedEmail,
      token: token.trim(),
      type: "email",
    });
    if (error) throw error;
  }, []);

  const logout = useCallback(async () => {
    await supabase.auth.signOut();
    setState({ user: null, session: null, loading: false });
  }, []);

  return (
    <AuthContext.Provider
      value={{ ...state, login, register, loginWithOtp, verifyOtp, logout, isAdmin: state.user?.role === "admin" }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
