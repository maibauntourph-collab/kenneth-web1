import { apiRequest } from "./queryClient";

interface LoginCredentials {
  email: string;
  password: string;
}

interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface LoginResponse {
  token: string;
  user: AuthUser;
}

export const login = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  const response = await apiRequest("POST", "/api/auth/login", credentials);
  const data = await response.json();
  localStorage.setItem("auth_token", data.token);
  return data;
};

export const logout = (): void => {
  localStorage.removeItem("auth_token");
};

export const getAuthToken = (): string | null => {
  return localStorage.getItem("auth_token");
};

export const isAuthenticated = (): boolean => {
  return !!getAuthToken();
};

export const verifyToken = async (): Promise<{ valid: boolean; user?: AuthUser }> => {
  try {
    const token = getAuthToken();
    if (!token) return { valid: false };

    const response = await fetch("/api/auth/verify", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.ok) {
      const data = await response.json();
      return { valid: true, user: data.user };
    }
    return { valid: false };
  } catch {
    return { valid: false };
  }
};
