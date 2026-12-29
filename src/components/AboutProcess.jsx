import { Check, ChevronDown } from 'lucide-react';
import { useEffect } from 'react';
import { useApp } from '../lib/app-context';
import Pricing from './Pricing';
import Reveal from './Reveal';

export default function AboutProcess() {
  const { t } = useApp();
  const { process, about, ownership, faq } = t;

  useEffect(() => {
    const hash = window.location.hash;
    if (!['#process', '#about', '#ownership', '#faq'].includes(hash)) return undefined;

    let active = true;
    document.fonts.ready.then(() => {
      if (active && window.location.hash === hash) {
        document.querySelector(hash)?.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    });

    return () => { active = false; };
  }, []);

  return (
    <div className="wrap pb-section">
      <Pricing />

      <section id="process" aria-labelledby="process-title" className="mt-section border-t border-line pt-stack">
        <Reveal>
          <p className="mono-label text-accent-dark">{process.label}</p>
          <h2 id="process-title" className="mt-4 text-h2 text-ink">{process.title}</h2>
        </Reveal>

        <ol role="list" className="mt-stack grid gap-x-8 gap-y-5 sm:grid-cols-2 sm:gap-y-8 lg:grid-cols-3">
          {Object.entries(process.steps).map(([key, step], index) => (
            <Reveal
              as="li"
              key={key}
              className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-4 border-t border-line-strong pt-5"
            >
              <span className="mono-label text-accent-dark" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-h3 text-ink">{step.title}</h3>
                <p className="mt-2 max-w-[38ch] text-body text-muted">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section id="about" aria-labelledby="about-title" className="mt-section border-t border-line pt-stack">
        <Reveal className="grid gap-5 lg:grid-cols-12 lg:gap-grid">
          <div className="lg:col-span-6">
            <p className="mono-label text-accent-dark">{about.label}</p>
            <h2 id="about-title" className="mt-4 max-w-[14em] text-h2 text-balance text-ink">{about.title}</h2>
          </div>
          <div className="max-w-[52ch] space-y-4 lg:col-span-5 lg:col-start-8 lg:pt-8">
            <p className="text-lead text-ink">{about.intro}</p>
            <p className="text-body text-muted">{about.approach}</p>
            <p className="text-body text-muted">{about.responsibility}</p>
          </div>
        </Reveal>
      </section>

      <section id="ownership" aria-labelledby="ownership-title" className="mt-section">
        <Reveal className="grid gap-8 border-t border-accent bg-sand p-card lg:grid-cols-12 lg:gap-grid">
          <div className="lg:col-span-6">
            <p className="mono-label text-accent-dark">{ownership.label}</p>
            <h2 id="ownership-title" className="mt-4 max-w-[13em] text-h2 text-balance text-ink">{ownership.title}</h2>
            <p className="mt-4 max-w-[41ch] text-body text-muted">{ownership.intro}</p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <ul role="list" className="divide-y divide-line-strong border-y border-line-strong">
              {ownership.items.map((item) => (
                <li key={item} className="flex items-start gap-3 py-3 text-body text-ink">
                  <Check size={18} strokeWidth={1.6} className="mt-1 shrink-0 text-accent-dark" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-small text-muted">{ownership.note}</p>
          </div>
        </Reveal>
      </section>

      <section id="faq" aria-labelledby="faq-title" className="mt-section border-t border-line pt-stack">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-grid">
          <Reveal className="lg:col-span-4">
            <h2 id="faq-title" className="max-w-[10em] text-h2 text-ink">{faq.title}</h2>
          </Reveal>

          <Reveal className="divide-y divide-line border-y border-line-strong lg:col-span-8">
            {Object.entries(faq.items).map(([key, item]) => (
              <details key={key} name="portfolio-faq" className="group open:bg-paper">
                <summary className="grid min-h-14 cursor-pointer list-none scroll-mt-24 scroll-mb-6 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-3 py-4 text-body font-semibold text-ink hover:text-accent-dark focus-visible:-outline-offset-2 focus-visible:outline-accent-dark sm:px-5 [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronDown size={20} strokeWidth={1.6} className="text-accent-dark group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="max-w-[66ch] px-3 pb-5 text-body text-muted sm:px-5">{item.answer}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
