"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";

import {
  apiFetch,
  getStoredToken,
  setStoredToken,
  type UserMe,
} from "@/lib/api";

export type { UserMe };

type AuthContextValue = {
  token: string | null;
  user: UserMe | null;
  loading: boolean;
  setSession: (token: string, user: UserMe) => void;
  logout: () => void;
  refreshMe: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function isAppPath(path: string) {
  const roots = [
    "/dashboard",
    "/onboarding",
    "/plan",
    "/check-in",
    "/leaderboard",
    "/profile",
  ];
  return roots.some((r) => path === r || path.startsWith(r + "/"));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<UserMe | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshMe = useCallback(async (t?: string | null) => {
    const tok = t ?? getStoredToken();
    if (!tok) {
      setUser(null);
      setToken(null);
      return;
    }
    try {
      const { data } = await apiFetch<UserMe>("/me", { token: tok });
      setUser(data);
      setToken(tok);
    } catch {
      setStoredToken(null);
      setUser(null);
      setToken(null);
    }
  }, []);

  useEffect(() => {
    const stored = getStoredToken();
    setToken(stored);
    refreshMe(stored).finally(() => setLoading(false));
  }, [refreshMe]);

  useEffect(() => {
    if (loading) return;
    const path = pathname || "/";
    if (!token && isAppPath(path)) router.replace("/signin");
    if (
      token &&
      (path === "/signin" || path === "/signup") &&
      user
    ) {
      if (!user.onboarding_completed) router.replace("/onboarding");
      else router.replace("/dashboard");
    }
  }, [loading, token, user, pathname, router]);

  const setSession = useCallback((newToken: string, u: UserMe) => {
    setStoredToken(newToken);
    setToken(newToken);
    setUser(u);
  }, []);

  const logout = useCallback(() => {
    setStoredToken(null);
    setToken(null);
    setUser(null);
    router.replace("/signin");
  }, [router]);

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      setSession,
      logout,
      refreshMe: () => refreshMe(),
    }),
    [token, user, loading, setSession, logout, refreshMe]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
