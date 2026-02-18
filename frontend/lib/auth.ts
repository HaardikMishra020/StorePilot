import { User } from "./types";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("storepilot_token");
}

export function getUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem("storepilot_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveAuth(token: string, user: User) {
  // Write both new and legacy keys for a smooth migration
  localStorage.setItem("storepilot_token", token);
  localStorage.setItem("storepilot_user", JSON.stringify(user));
}

export function clearAuth() {
  localStorage.removeItem("storepilot_token");
  localStorage.removeItem("storepilot_user");
}

export function isAuthenticated(): boolean {
  return !!getToken();
}
