import { ArrowUpRight, Check } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useApp } from '../lib/app-context';
import Reveal from './Reveal';

const startingPrices = { landing: 30_000, corporate: 50_000, catalog: 65_000 };
const priceFormat = { style: 'currency', currency: 'RUB', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 };

export default function Pricing() {
  const { lang, t } = useApp();
  const pricing = t.pricing;
  const sectionRef = useRef(null);
  const formatPrice = new Intl.NumberFormat(lang, priceFormat);

  useEffect(() => {
    if (window.location.hash !== '#pricing') return undefined;

    let active = true;
    document.fonts.ready.then(() => {
      if (active && window.location.hash === '#pricing') {
        sectionRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    });

    return () => { active = false; };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="pricing"
      aria-labelledby="pricing-title"
      className="mt-section border-t border-line pt-12 lg:pt-16"
    >
      <Reveal className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-grid">
        <div className="lg:col-span-8">
          <p className="mono-label text-accent-dark">{pricing.label}</p>
          <h2 id="pricing-title" className="mt-4 max-w-[16em] text-h2 text-ink">
            {pricing.title}
          </h2>
        </div>
        <p className="max-w-[35ch] text-body text-muted lg:col-span-4 lg:pb-1">
          {pricing.intro}
        </p>
      </Reveal>

      <ul
        role="list"
        className="mt-stack grid gap-px border-y border-accent bg-line-strong lg:grid-cols-3"
      >
        {Object.entries(pricing.plans).map(([key, plan]) => (
          <Reveal
            as="li"
            key={key}
            className="grid min-w-0 content-start gap-5 bg-paper p-card-sm lg:row-span-3 lg:grid-rows-subgrid"
          >
            <h3 className="text-h3 text-ink">{plan.title}</h3>
            <div className="border-y border-line py-4">
              <p className="flex flex-wrap items-baseline gap-x-2">
                <span className="mono-label text-accent-dark">{pricing.from}</span>
                <span className="whitespace-nowrap text-h2 tabular-nums text-ink">
                  {formatPrice.format(startingPrices[key])}
                </span>
              </p>
              <p className="mt-2 text-small text-muted">{plan.duration}</p>
            </div>
            <ul role="list" className="space-y-2 text-small text-ink">
              {plan.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-[0.65em] h-1 w-1 shrink-0 bg-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-4 grid gap-5 border-t border-line-strong bg-sand p-card-sm lg:grid-cols-3 lg:gap-grid">
        <h3 className="text-h3 text-ink">{pricing.includedTitle}</h3>
        <ul role="list" className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:col-span-2">
          {pricing.includedItems.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-small text-ink">
              <Check size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-accent-dark" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-stack">
        <h3 className="text-h3 text-ink">{pricing.termsTitle}</h3>
        <dl className="mt-5 grid gap-px border-y border-line-strong bg-line-strong lg:grid-cols-3">
          {pricing.terms.map(({ title, description }) => (
            <div key={title} className="bg-canvas px-1 py-4 lg:px-5 lg:py-5">
              <dt className="text-body font-semibold text-ink">{title}</dt>
              <dd className="mt-1.5 max-w-[46ch] text-small text-muted">{description}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <div className="mt-6 flex justify-end">
        <a href="#contact" className="btn btn-primary group w-full sm:w-auto">
          {pricing.cta}
          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-150 ease-out-expo motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </section>
  );
}
