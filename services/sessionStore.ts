export type SessionStorage = {
  username: string;
  secureWord: string;
  issuedAt: number;
  mfaCode?: string;
  mfaAttempts?: number;
  locked?: boolean;
};

const globalStore = global as typeof global & {
  sessionStore?: Map<string, SessionStorage>;
};

export const sessionStore =
  globalStore.sessionStore || new Map<string, SessionStorage>();

if (!globalStore.sessionStore) {
  globalStore.sessionStore = sessionStore;
}

export function getSession(username: string) {
  return sessionStore.get(username);
}

export function setSession(username: string, data: SessionStorage) {
  sessionStore.set(username, data);
}

export function clearSession(username: string) {
  sessionStore.delete(username);
}
