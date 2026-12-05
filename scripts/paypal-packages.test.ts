import assert from "node:assert/strict";
import {
  PERIOD_DAYS,
  STANDARD_CENTS,
  TRIAL_CENTS,
  TRIAL_DAYS,
  paypalPackagePlans,
  paypalPayeePreferred,
} from "../src/lib/billing";
import { checkoutChoice, sitesCovered } from "../src/lib/site-plans";

const intro = paypalPackagePlans(true);
const full = paypalPackagePlans(false);
const monthly = (STANDARD_CENTS / 100).toFixed(2);

assert.equal(paypalPayeePreferred(TRIAL_CENTS, true), "UNRESTRICTED");
assert.equal(paypalPayeePreferred(STANDARD_CENTS, false), "IMMEDIATE_PAYMENT_REQUIRED");

assert.equal(checkoutChoice("month"), "month");
assert.equal(checkoutChoice("sites10"), "month");
assert.equal(checkoutChoice("sites20"), "month");

// 1 website — 7-day free trial then standard (free trial omits pricing_scheme)
assert.equal(intro.month.keyName, "trial7_r650");
assert.equal(intro.month.sites, 1);
assert.equal(intro.month.cycles.length, 2);
assert.equal(intro.month.cycles[0].tenure_type, "TRIAL");
assert.equal(intro.month.cycles[0].frequency.interval_count, TRIAL_DAYS);
assert.equal("pricing_scheme" in intro.month.cycles[0], false);
assert.equal(intro.month.cycles[1].tenure_type, "REGULAR");
assert.equal(intro.month.cycles[1].pricing_scheme?.fixed_price.value, monthly);
assert.equal(intro.month.fullCents, STANDARD_CENTS);
assert.equal(intro.month.introCents, TRIAL_CENTS);
assert.equal(sitesCovered("month", STANDARD_CENTS), 1);
assert.equal(sitesCovered("intro", TRIAL_CENTS), 1);

assert.equal(full.month.keyName, "month_r650");
assert.equal(full.month.cycles.length, 1);
assert.equal(full.month.cycles[0].tenure_type, "REGULAR");
assert.equal(full.month.cycles[0].pricing_scheme?.fixed_price.value, monthly);

assert.equal(Object.keys(intro).join(","), "month");
assert.equal(Object.keys(full).join(","), "month");

// Legacy multi-site amounts still map for existing accounts
assert.equal(sitesCovered("sites10", 18900), 10);
assert.equal(sitesCovered("sites20", 28900), 20);

for (const pack of [intro.month, full.month]) {
  const regular = pack.cycles.find((cycle) => cycle.tenure_type === "REGULAR");
  assert.ok(regular, pack.keyName);
  assert.equal(regular?.total_cycles, 0);
  assert.equal(regular?.frequency.interval_count, PERIOD_DAYS);
  assert.equal(regular?.pricing_scheme?.fixed_price.currency_code, "USD");
}

console.log("paypal package tests passed");
