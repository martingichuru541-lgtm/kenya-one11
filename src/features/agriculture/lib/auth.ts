import { useState, useEffect } from 'react';

export interface UserSession {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export interface AuthError {
  message: string;
  code?: string;
}

const STORAGE_KEY = 'kenya_ag_user_session';

const DEFAULT_USER: UserSession = {
  user: {
    id: 'user_farmer_01',
    name: 'Wanjiku Kamau',
    email: 'wanjiku@agrikenya.co.ke',
    role: 'farmer'
  }
};

let currentSession: UserSession | null = (() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return DEFAULT_USER;
})();

const listeners = new Set<(s: UserSession | null) => void>();

function notify(s: UserSession | null) {
  currentSession = s;
  try {
    if (s) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {}
  listeners.forEach((fn) => fn(s));
}

export const authClient = {
  useSession: () => {
    const [session, setSession] = useState<UserSession | null>(currentSession);
    const [isPending] = useState(false);

    useEffect(() => {
      const handler = (s: UserSession | null) => setSession(s);
      listeners.add(handler);
      return () => {
        listeners.delete(handler);
      };
    }, []);

    return { data: session, isPending };
  },

  signIn: {
    email: async ({ email }: { email: string; password?: string }) => {
      try {
        const name = email.split('@')[0].replace(/[._]/g, ' ').replace(/^./, (c) => c.toUpperCase());
        const s: UserSession = {
          user: {
            id: 'user_' + Math.random().toString(36).slice(2, 8),
            name: name || 'Kenya Ag Producer',
            email,
            role: email.includes('admin') ? 'admin' : 'farmer'
          }
        };
        notify(s);
        return { data: s, error: null as AuthError | null };
      } catch (e: any) {
        return { data: null, error: { message: e?.message || 'Sign in failed' } as AuthError };
      }
    }
  },

  signUp: {
    email: async ({ email, name }: { email: string; password?: string; name?: string }) => {
      try {
        const s: UserSession = {
          user: {
            id: 'user_' + Math.random().toString(36).slice(2, 8),
            name: name || 'Kenya Ag Member',
            email,
            role: 'farmer'
          }
        };
        notify(s);
        return { data: s, error: null as AuthError | null };
      } catch (e: any) {
        return { data: null, error: { message: e?.message || 'Sign up failed' } as AuthError };
      }
    }
  },

  managedAuth: {
    signIn: async (_opts?: { provider?: string }) => {
      notify(DEFAULT_USER);
      return { data: DEFAULT_USER, error: null as AuthError | null };
    }
  },

  signOut: async () => {
    notify(null);
  }
};
