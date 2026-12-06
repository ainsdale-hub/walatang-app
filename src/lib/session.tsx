import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import type { Profile } from './api';

type Session = {
  /** Full number in E.164, e.g. +60180098787, set after the phone step. */
  phone: string | null;
  profile: Profile | null;
  setPhone: (p: string) => void;
  setProfile: (p: Profile | null) => void;
  /** Clears the signed-in user; the app stays usable as a guest. */
  signOut: () => void;
};

const Ctx = createContext<Session | null>(null);

/** In-memory session for the mock flow; persistence comes with the real auth backend. */
export function SessionProvider({ children }: { children: ReactNode }) {
  const [phone, setPhone] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const value = useMemo(
    () => ({
      phone,
      profile,
      setPhone,
      setProfile,
      signOut: () => {
        setPhone(null);
        setProfile(null);
      },
    }),
    [phone, profile],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSession() {
  const s = useContext(Ctx);
  if (!s) throw new Error('useSession outside SessionProvider');
  return s;
}

/** "+60180098787" → "+60-180098787", as written in the Verification Code subtitle. */
export const formatPhone = (e164: string) => e164.replace(/^\+60/, '+60-');
