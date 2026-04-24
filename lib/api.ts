const TOKEN_KEY = "sdp_access_token";

export type UserMe = {
  id: string;
  email: string;
  display_name: string;
  timezone: string;
  leaderboard_opt_in: boolean;
  onboarding_completed: boolean;
  goal: string | null;
  questionnaire?: Record<string, string | undefined> | null;
  has_active_plan?: boolean;
};

export function getApiBase(): string {
  return (
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
    "http://localhost:5000"
  );
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string | null) {
  if (typeof window === "undefined") return;
  if (token) sessionStorage.setItem(TOKEN_KEY, token);
  else sessionStorage.removeItem(TOKEN_KEY);
}

export type ApiError = { error: string; status: number };

export async function apiFetch<T>(
  path: string,
  options: RequestInit & { token?: string | null } = {}
): Promise<{ data: T; status: number }> {
  const { token, headers, ...rest } = options;
  const auth =
    token === undefined ? getStoredToken() : token === null ? null : token;
  const res = await fetch(`${getApiBase()}${path}`, {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(auth ? { Authorization: `Bearer ${auth}` } : {}),
      ...(headers as Record<string, string>),
    },
    credentials: "omit",
  });
  const text = await res.text();
  let body: unknown = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = { error: text || "Invalid response" };
  }
  if (!res.ok) {
    const err = (body as { error?: string })?.error || res.statusText;
    throw { error: err, status: res.status } satisfies ApiError;
  }
  return { data: body as T, status: res.status };
}
