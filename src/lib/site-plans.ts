import { FALLBACK_USD_RATES } from "@/lib/residence-currency";

/** South Africa list price for the single 1-website plan. */
export const STANDARD_ZAR = 650;
/** PayPal USD cents ≈ STANDARD_ZAR at the ZAR fallback rate (18). ZA UI pins to STANDARD_ZAR. */
export const STANDARD_CENTS = Math.round((STANDARD_ZAR / FALLBACK_USD_RATES.ZAR) * 100);
/** Legacy half-price intro for old 1-website checkouts (no longer sold). */
export const INTRO_CENTS = Math.round(STANDARD_CENTS / 2);
/** Previous public prices — still accepted when syncing existing PayPal subscriptions. */
export const LEGACY_STANDARD_CENTS = 6900;
export const LEGACY_INTRO_CENTS = 3450;

/** Legacy multi-site package amounts — still recognized for existing PayPal subscriptions. */
export const SITES_10_CENTS = 18900;
export const SITES_20_CENTS = 28900;
export const SITES_10_INTRO_CENTS = SITES_10_CENTS / 2;
export const SITES_20_INTRO_CENTS = SITES_20_CENTS / 2;

/** Public checkout only offers the 1-website monthly plan. */
export type CheckoutChoice = "month";

export function checkoutChoice(_value?: string): CheckoutChoice {
  return "month";
}

export function sitesCovered(plan: string | undefined, paidCents = 0): 1 | 10 | 20 {
  if (plan === "sites20" || paidCents === SITES_20_CENTS || paidCents === SITES_20_INTRO_CENTS) return 20;
  if (plan === "sites10" || paidCents === SITES_10_CENTS || paidCents === SITES_10_INTRO_CENTS) return 10;
  return 1;
}

export function storedSites(value: string | undefined): 1 | 10 | 20 {
  if (value === "10") return 10;
  if (value === "20") return 20;
  return 1;
}
