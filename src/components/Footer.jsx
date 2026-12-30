import { ArrowUpRight, Send } from 'lucide-react';
import { useApp } from '../lib/app-context';
import { GITHUB_URL, NAV_LINKS, TELEGRAM_URL } from '../lib/constants';
import BrandLogo from './BrandLogo';
import Reveal from './Reveal';

export default function Footer({ inert }) {
  const { t } = useApp();
  const f = t.footer;
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      tabIndex={-1}
      inert={inert}
      aria-hidden={inert || undefined}
      className="dark border-t border-accent bg-canvas text-ink"
    >
      <div className="wrap">
        <Reveal
          as="section"
          aria-labelledby="contact-title"
          className="grid gap-6 py-section lg:grid-cols-12 lg:items-end lg:gap-grid"
        >
          <h2 id="contact-title" className="max-w-[16ch] text-h1 text-balance lg:col-span-6">
            {f.title}
          </h2>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="max-w-[43ch] text-lead text-ink-soft">{f.text}</p>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent group mt-6 w-full whitespace-normal text-center sm:w-auto"
            >
              <Send
                size={16}
                aria-hidden="true"
                className="shrink-0 transition-transform duration-150 ease-out-expo motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
              {f.telegramCta}
            </a>
            <p className="mt-3 text-small text-muted">{f.note}</p>
          </div>
        </Reveal>

        <div className="grid items-center gap-x-6 gap-y-3 border-t border-line-strong py-6 lg:grid-cols-[auto_1fr_auto]">
          <a
            href="#top"
            className="inline-flex min-h-11 w-fit items-center gap-2.5 hover:text-accent-dark"
            aria-description={t.header.backToTop}
          >
            <BrandLogo className="h-5" />
            <span className="text-small font-semibold">{t.brand.name}</span>
          </a>

          <nav aria-label={f.navAria} className="lg:justify-self-center">
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="nav-link inline-flex min-h-11 items-center">
                    {t.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link inline-flex min-h-11 w-fit items-center gap-1.5"
          >
            GitHub
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          <p className="text-caption text-muted lg:col-span-full">{f.rights(year)}</p>
        </div>
      </div>
    </footer>
  );
}
