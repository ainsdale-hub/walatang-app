/**
 * Mock booking API and catalogue for the Air Conditioning flow (Figma section 212:65225).
 * Copy and prices are the ones on the Figma frames. Screens only call these functions,
 * so the real backend replaces this file alone.
 */
import type { IconName } from '@/ds/icons/generated';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export type ServiceId = 'clean-filter' | 'basic' | 'deep' | 'overhaul';
export type Service = {
  id: ServiceId;
  title: string;
  /** Name used on checkout and receipts, e.g. "Basic Aircond Service". */
  fullName: string;
  pricePerUnit: number;
  icon: { name: IconName; style?: 'regular' | 'filled'; variant?: Record<string, string> };
};

export const SERVICES: Service[] = [
  { id: 'clean-filter', title: 'Clean Filter', fullName: 'Clean Filter Aircond Service', pricePerUnit: 30, icon: { name: 'fan', variant: { type: 'regular' } } },
  { id: 'basic', title: 'Basic Service', fullName: 'Basic Aircond Service', pricePerUnit: 80, icon: { name: 'airCondition', variant: { style: 'regular', variant: 'close' } } },
  { id: 'deep', title: 'Deep / Chemical', fullName: 'Deep / Chemical Aircond Service', pricePerUnit: 150, icon: { name: 'cloudWindy', style: 'filled' } },
  { id: 'overhaul', title: 'Overhaul', fullName: 'Overhaul Aircond Service', pricePerUnit: 200, icon: { name: 'bling' } },
];

export const HP_OPTIONS = ['1.0 HP', '1.5 HP', '2.0 HP', '2.5 HP+'] as const;
export const LADDER_OPTIONS = ['I have a ladder', 'Please provide a ladder'] as const;
export const ADD_ONS = [{ id: 'gas-refill', title: 'Gas Refill', note: 'Price upon inspection*' }] as const;

export type PropertyType = 'landed' | 'condo' | 'shop';
export const PROPERTY_LABEL: Record<PropertyType, string> = {
  landed: 'Landed Residential',
  condo: 'High-Rise Residential',
  shop: 'Commercial',
};

export type Address = {
  id: string;
  type: PropertyType;
  address: string;
  note: string;
  contact: { name: string; phone: string; email: string };
};

const SYED = { name: 'Syed Annuar', phone: '+60197761234', email: 'syed_annuar11@mail.com' };

export async function listAddresses(): Promise<Address[]> {
  await wait(150);
  return [
    { id: 'ss2', type: 'landed', address: 'No. 18, Jalan SS 2/43, SS 2, 47300 Petaling Jaya, Selangor, Malaysia', note: 'Corner Lot Unit', contact: SYED },
    { id: 'jaya-one', type: 'shop', address: 'Unit A-15-3, Jaya One Residences, Jalan Universiti, 46200 Petaling Jaya, Selangor', note: 'Yellow shop color', contact: SYED },
  ];
}

export type Slot = { date: Date; time: string };
export const TIME_SLOTS = ['9:00 AM', '3:00 PM', '4:30 PM'] as const;

/** Five days from today; mock rule: the 1st and 3rd are fully booked, as in the Figma strip. */
export function upcomingDays(from = new Date()) {
  return Array.from({ length: 5 }, (_, i) => {
    const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i);
    return { date: d, available: i !== 0 && i !== 2 };
  });
}

export function earliestSlot(now = new Date()): Slot {
  return { date: new Date(now.getFullYear(), now.getMonth(), now.getDate()), time: '2:30 PM' };
}

export type Voucher = { id: string; code: string; title: string; minSpend: number; discount: number; available: boolean };

export async function listVouchers(): Promise<Voucher[]> {
  await wait(150);
  return [
    { id: 'v1', code: 'FIRST100', title: 'RM100 Off for First Timer User', minSpend: 1000, discount: 100, available: true },
    { id: 'v2', code: 'WLT10', title: 'RM10 Off Aircond Service', minSpend: 0, discount: 10, available: true },
    { id: 'v3', code: 'SCHED50', title: 'RM50 Off for Scheduled Order', minSpend: 1000, discount: 50, available: false },
    { id: 'v4', code: 'FIRST100B', title: 'RM100 Off for First Timer User', minSpend: 2000, discount: 100, available: false },
  ];
}

/** Mock rule: only codes from the listing are valid; anything else is "Invalid or Expired". */
export async function redeemVoucher(code: string): Promise<Voucher | null> {
  const all = await listVouchers();
  return all.find((v) => v.available && v.code === code.trim().toUpperCase()) ?? null;
}

export type PaymentMethod = 'fpx' | 'ewallet' | 'card';
export const PAYMENT_METHODS: { id: PaymentMethod; label: string }[] = [
  { id: 'fpx', label: 'Online Banking (FPX)' },
  { id: 'ewallet', label: 'eWallet' },
  { id: 'card', label: 'Credit / Debit Card' },
];

export const FEES = { delivery: 15, additional: 10 };

export function priceBreakdown(service: Service, units: number, voucher: Voucher | null) {
  const voucherOff = voucher?.discount ?? 0;
  const subtotal = service.pricePerUnit * units - voucherOff;
  const total = subtotal + FEES.delivery + FEES.additional;
  return { unitPrice: service.pricePerUnit, voucherOff, subtotal, total, totalBeforeVoucher: total + voucherOff };
}

/**
 * Mock payment. Mock rule so both result screens can be reached:
 * Credit / Debit Card fails, the other methods succeed.
 */
export async function pay(amount: number, method: PaymentMethod): Promise<{ ok: boolean; transactionId: string; paidAt: Date }> {
  await wait(600);
  return { ok: method !== 'card', transactionId: String(Math.floor(1e11 + Math.random() * 9e11)), paidAt: new Date() };
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
export const monthName = (d: Date) => ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][d.getMonth()];

const isToday = (d: Date) => d.toDateString() === new Date().toDateString();
/** "Today, 16 May" or "Tue, 19 May". */
export const formatDay = (d: Date) => `${isToday(d) ? 'Today' : DAYS[d.getDay()][0] + DAYS[d.getDay()].slice(1).toLowerCase()}, ${d.getDate()} ${MONTHS[d.getMonth()]}`;
/** "Today, 16 May 2026 • 2:30 PM" (checkout). */
export const formatSlot = (s: Slot) => `${formatDay(s.date)} ${s.date.getFullYear()} • ${s.time}`;
/** "20 May, 2026 • 09:30" (receipt). */
export const formatPaidAt = (d: Date) =>
  `${d.getDate()} ${MONTHS[d.getMonth()]}, ${d.getFullYear()} • ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
export const money = (n: number) => n.toFixed(2);
export const unitsLabel = (n: number) => `${n} ${n === 1 ? 'Unit' : 'Units'}`;
