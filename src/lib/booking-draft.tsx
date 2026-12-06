import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import type { Address, PaymentMethod, ServiceId, Slot, Voucher } from './booking';

/** Everything the customer picks on the way to checkout. Lives for one booking. */
export type Draft = {
  serviceId: ServiceId | null;
  units: number;
  hp: string | null;
  ladder: string | null;
  addOns: string[];
  address: Address | null;
  slot: Slot | null;
  voucher: Voucher | null;
  payment: PaymentMethod | null;
};

const EMPTY: Draft = { serviceId: null, units: 0, hp: null, ladder: null, addOns: [], address: null, slot: null, voucher: null, payment: null };

type Ctx = { draft: Draft; update: (patch: Partial<Draft>) => void; reset: () => void };
const DraftCtx = createContext<Ctx | null>(null);

export function BookingDraftProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const value = useMemo<Ctx>(
    () => ({ draft, update: (patch) => setDraft((d) => ({ ...d, ...patch })), reset: () => setDraft(EMPTY) }),
    [draft],
  );
  return <DraftCtx.Provider value={value}>{children}</DraftCtx.Provider>;
}

export function useBookingDraft() {
  const c = useContext(DraftCtx);
  if (!c) throw new Error('useBookingDraft outside BookingDraftProvider');
  return c;
}
