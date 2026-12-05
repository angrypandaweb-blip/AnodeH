import assert from "node:assert/strict";
import { formatStandardQuote, STANDARD_CENTS, STANDARD_ZAR } from "../src/lib/billing";
import {
  convertUsdCents,
  countryFromEmail,
  currencyForCountry,
  formatMoney,
  placeFor,
  rateOrFallback,
  reportCurrency,
} from "../src/lib/residence-currency";

assert.equal(placeFor("ZA", "owner@gmail.com").currency, "ZAR");
assert.equal(placeFor("ZA", "owner@gmail.com").timeZone, "Africa/Johannesburg");
assert.equal(placeFor("", "info@haggies.co.za").currency, "ZAR");
assert.equal(countryFromEmail("info@haggies.co.za"), "ZA");
assert.equal(currencyForCountry("ZA"), "ZAR");
assert.equal(countryFromEmail("owner@example.com"), "US");
assert.equal(currencyForCountry("US"), "USD");
assert.equal(countryFromEmail("owner@shop.co.uk"), "GB");
assert.equal(convertUsdCents(3450, 18), 621);
assert.match(formatMoney(convertUsdCents(3450, 18), "ZAR"), /621/);
assert.match(formatMoney(21, "ZAR"), /R/);
assert.match(formatMoney(21, "USD"), /\$/);
assert.equal(formatMoney(4180, "USD", 0), "$4,180");
assert.equal(formatMoney(Math.round(642 * 18), "ZAR", 0).replace(/\u00a0|\u202f/g, " "), "R 11 556");
assert.equal(rateOrFallback("ZAR", null), 18);
assert.equal(rateOrFallback("USD", null), 1);
assert.equal(STANDARD_ZAR, 650);
assert.equal(STANDARD_CENTS, Math.round((650 / 18) * 100));
assert.equal(formatStandardQuote("ZAR", 18).replace(/\u00a0|\u202f/g, " "), "R 650");
assert.match(formatStandardQuote("USD", 1), /\$36\.11/);

async function main() {
  const za = await reportCurrency("info@haggies.co.za", "");
  assert.equal(za.currency, "ZAR");
  assert.ok(za.rate > 1);
  console.log("residence currency tests passed");
}

main();
