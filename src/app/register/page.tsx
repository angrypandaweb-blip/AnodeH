import { RegisterForm } from "@/components/RegisterForm";
import { Mark } from "@/components/Mark";
import { safePlan } from "@/lib/auth";
import { formatStandardQuote, quotesFor } from "@/lib/billing";
import { allUsdRates, countryChoices, currencyForCountry, rateOrFallback } from "@/lib/residence-currency";
import { recaptchaSiteKey } from "@/lib/recaptcha";
import { pageMeta } from "@/lib/seo";
import { visitorIp, visitorPlace } from "@/lib/visitor-country";

export const dynamic = "force-dynamic";

export const metadata = pageMeta("/register");

function quote(currency: string, rates: Record<string, number>) {
  const rate = rateOrFallback(currency, currency === "USD" ? 1 : rates[currency]);
  if (!rate) return { currency: "USD", text: formatStandardQuote("USD", 1) };
  return { currency, text: formatStandardQuote(currency, rate) };
}

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string; error?: string }>;
}) {
  const params = await searchParams;
  const plan = safePlan(params.plan);
  const [place, ip] = await Promise.all([visitorPlace(), visitorIp()]);
  const back = plan ? `/register?plan=${plan}` : "/register";
  const countries = countryChoices();
  const rates = await allUsdRates();
  const quotes: Record<string, { currency: string; standard: string }> = {};
  for (const country of countries) {
    const currency = currencyForCountry(country.code);
    const standard = quote(currency, rates);
    quotes[country.code] = {
      currency: standard.currency,
      standard: standard.text,
    };
  }
  const seeded = (place.country && quotes[place.country]) || quotes.US || (await quotesFor("", place.country || "US"));
  const fallback = {
    currency: seeded.currency,
    standard: seeded.standard,
  };

  return (
    <div className="site">
      <header className="site-bar">
        <a className="brand" href="/">
          <Mark />
          <span className="brand-name">AnodeH</span>
        </a>
        <nav className="site-nav">
          <a href="/login">Log in</a>
          <a href="/support">Support</a>
        </nav>
      </header>
      <section className="hero" style={{ textAlign: "left", maxWidth: 480 }}>
        <p className="kicker">Create an account</p>
        <h1>Create your account.</h1>
        <RegisterForm
          plan={plan}
          back={back}
          error={params.error}
          countries={countries}
          quotes={quotes}
          fallback={fallback}
          detectedCountry={place.country}
          detectedName={place.name}
          ip={ip}
          siteKey={recaptchaSiteKey()}
        />
      </section>
    </div>
  );
}
