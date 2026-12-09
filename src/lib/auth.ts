export const STATIC_AUTH_EMAIL = 's4sengineeringsolution@gmail.com';
export const STATIC_AUTH_PASSWORD = 'Admin$4321';

const AUTH_STORAGE_KEY = 's4s_auth_session';
export const AUTH_CHANGE_EVENT = 's4s-auth-changed';

export interface AuthSession {
  email: string;
  loggedInAt: string;
}

export function validateCredentials(email: string, password: string): boolean {
  return (
    email.trim().toLowerCase() === STATIC_AUTH_EMAIL.toLowerCase() &&
    password === STATIC_AUTH_PASSWORD
  );
}

export function loginLocal(email: string, password: string): boolean {
  if (!validateCredentials(email, password)) {
    return false;
  }
  if (typeof window !== 'undefined') {
    const session: AuthSession = {
      email: STATIC_AUTH_EMAIL,
      loggedInAt: new Date().toISOString(),
    };
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  }
  return true;
}

export function getAuthSession(): AuthSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthSession;
    if (parsed?.email?.toLowerCase() === STATIC_AUTH_EMAIL.toLowerCase()) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  return getAuthSession() !== null;
}

export function logoutLocal(): void {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  }
}
