import { Cable, Calculator, Package, Send } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useApp } from '../lib/app-context';
import Reveal from './Reveal';

const automationIcons = {
  calculators: Calculator,
  leads: Send,
  catalog: Package,
  integrations: Cable,
};

export default function Advantages() {
  const { t } = useApp();
  const { services, automation } = t.advantages;
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.location.hash !== '#advantages') return undefined;

    // Wait for the client-rendered page and its fonts to settle before linking to the section.
    let active = true;
    document.fonts.ready.then(() => {
      if (active && window.location.hash === '#advantages') {
        sectionRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    });

    return () => { active = false; };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="advantages"
      className="border-t border-line py-section"
      aria-labelledby="advantages-title"
    >
      <div className="wrap">
        <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <p className="mono-label text-accent-dark">{services.label}</p>
            <h2 id="advantages-title" className="mt-4 max-w-[13em] text-h2 text-ink">
              {services.title}
            </h2>
          </div>

          <ul role="list" className="divide-y divide-line border-y border-line-strong">
            {Object.entries(services.items).map(([key, { title, description }]) => (
              <li
                key={key}
                className="grid gap-2 py-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:items-baseline sm:gap-6 sm:py-6"
              >
                <h3 className="text-h3 text-ink">{title}</h3>
                <p className="text-body text-muted">{description}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-stack grid gap-8 border-t border-accent bg-sand p-card lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <Reveal>
            <p className="mono-label text-accent-dark">{automation.label}</p>
            <h2 className="mt-4 max-w-[10em] text-h2 text-ink">{automation.title}</h2>
            <p className="mt-4 max-w-[28ch] text-body text-muted">{automation.intro}</p>
          </Reveal>

          <Reveal>
            <ul role="list" className="divide-y divide-line-strong">
              {Object.entries(automation.items).map(([key, { title, description }]) => {
                const Icon = automationIcons[key];

                return (
                  <li key={key} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 py-4 first:pt-0 last:pb-0 sm:gap-x-5">
                    <Icon size={20} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 text-accent-dark" />
                    <div>
                      <h3 className="text-body font-semibold text-ink">{title}</h3>
                      <p className="mt-1 text-body text-muted">{description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
