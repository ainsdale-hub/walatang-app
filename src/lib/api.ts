/**
 * Mock auth API. The app talks only to these functions, so swapping in the real backend
 * later is a change to this file alone. Delays mimic network latency.
 */
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export type Profile = { name: string; email: string; phone: string };

/** Malaysian mobile numbers without the +60 prefix: 1x followed by 7–8 digits. */
export const isValidMyPhone = (local: string) => /^1\d{8,9}$/.test(local);
export const isValidEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());

export const OTP_LENGTH = 6;
/** "Resend code in 04:59" in Figma: a 5-minute cooldown. */
export const RESEND_SECONDS = 5 * 60;

export async function requestOtp(phone: string): Promise<void> {
  await wait(400);
  if (__DEV__) console.log(`[mock api] OTP for ${phone}: 123456`);
}

/** Mock rule: 123456 is the valid code. Returns whether this phone already has a profile. */
export async function verifyOtp(phone: string, code: string): Promise<{ ok: boolean; profile: Profile | null }> {
  await wait(400);
  return { ok: code === '123456', profile: null };
}

export async function saveProfile(profile: Profile): Promise<Profile> {
  await wait(400);
  return profile;
}
