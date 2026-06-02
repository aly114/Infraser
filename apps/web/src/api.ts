import type {
  AuthResponse,
  Credentials,
  PublicUser,
  ResourceDetail,
  ResourceSummary,
  ResourceType,
  SubscriptionStatus,
} from "@infraser/shared";

const TOKEN_KEY = "infraser_token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null): void {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`/api${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({ error: res.statusText }))) as { error?: string };
    throw new ApiError(res.status, data.error ?? "Request failed");
  }
  return (await res.json()) as T;
}

export const api = {
  register: (body: Credentials) =>
    request<AuthResponse>("/auth/register", { method: "POST", body: JSON.stringify(body) }),
  login: (body: Credentials) =>
    request<AuthResponse>("/auth/login", { method: "POST", body: JSON.stringify(body) }),
  me: () => request<PublicUser>("/auth/me"),
  listResources: (type?: ResourceType) =>
    request<ResourceSummary[]>(`/resources${type ? `?type=${type}` : ""}`),
  getResource: (slug: string) => request<ResourceDetail>(`/resources/${slug}`),
  subscribe: () => request<SubscriptionStatus>("/subscription/checkout", { method: "POST" }),
};
