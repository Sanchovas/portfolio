import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useApp } from '../lib/app-context';
import KitchenCalculator from './KitchenCalculator';

export default function Hero() {
  const { t } = useApp();
  const h = t.hero;

  return (
    <section id="top" tabIndex={-1} className="hero-section border-b border-line" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-layout">
          <div className="hero-copy min-w-0">
            <p className="mono-label flex items-start gap-3 text-accent-dark">
              <span aria-hidden="true" className="mt-[0.57em] h-px w-5 shrink-0 bg-accent sm:w-8" />
              {h.eyebrow}
            </p>

            <h1 id="hero-title" className="hero-title mt-5 text-h1 text-ink sm:mt-6">
              {h.title}{' '}<span className="text-accent-dark">{h.specialty}</span>
            </h1>

            <p className="hero-intro max-w-[34rem] text-body text-muted min-[1200px]:text-lead">
              {h.intro}
            </p>

            <div className="hero-actions flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-6">
              <a href="#contact" className="btn btn-primary group px-4 sm:px-5">
                {h.ctaPrimary}
                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-150 ease-out-expo motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                />
              </a>
              <a href="#work" className="nav-link group inline-flex min-h-11 items-center gap-2">
                {h.ctaSecondary}
                <ArrowDown
                  size={15}
                  aria-hidden="true"
                  className="text-accent-dark transition-transform duration-150 ease-out-expo motion-safe:group-hover:translate-y-0.5"
                />
              </a>
            </div>

            <ul className="hero-terms flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line-strong pt-4 text-small text-ink-soft" role="list">
              {h.terms.map((term) => (
                <li key={term} className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-1 w-1 bg-accent" />
                  {term}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-demo min-w-0">
            <KitchenCalculator />
          </div>
        </div>
      </div>
    </section>
  );
}
