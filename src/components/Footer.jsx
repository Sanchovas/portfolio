import { ArrowUp, ArrowUpRight, Send } from 'lucide-react';
import { useApp } from '../lib/app-context';
import {
  GITHUB_HANDLE,
  GITHUB_URL,
  NAV_LINKS,
  TELEGRAM_HANDLE,
  TELEGRAM_URL,
} from '../lib/constants';
import BrandLogo from './BrandLogo';
import { GithubIcon } from './icons';
import Reveal from './Reveal';
import SectionLabel from './SectionLabel';

export default function Footer() {
  const { t } = useApp();
  const f = t.footer;
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-t-2 border-accent-fixed bg-[#141414] text-[#F7F6F2]"
    >
      <div aria-hidden="true" className="bg-drafting-dark pointer-events-none absolute inset-0" />

      <div className="wrap relative flex w-full flex-1 flex-col justify-between gap-12 py-section">
        <div className="space-y-10 lg:space-y-12">
          <Reveal className="flex flex-wrap items-center justify-between gap-4">
            <SectionLabel index="04" light>
              {f.label}
            </SectionLabel>
            <span className="mono-label inline-flex items-center gap-2.5 border border-white/15 px-3 py-2 text-white/65">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-fixed" aria-hidden="true" />
              {f.status}
            </span>
          </Reveal>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
            <Reveal className="lg:col-span-7">
              <h2 className="text-h2 text-[#F7F6F2]">
                {f.title1}
                <br />
                <span className="text-accent-fixed">{f.title2}</span>
              </h2>
            </Reveal>

            <Reveal className="lg:col-span-5 lg:pb-1" delay={100}>
              <p className="max-w-[27rem] text-body text-white/65">{f.text}</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent group w-full px-4 sm:w-auto"
                >
                  <Send
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-150 ease-out-expo motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  />
                  {f.telegramCta} @{TELEGRAM_HANDLE}
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost-light w-full px-4 sm:w-auto"
                >
                  <GithubIcon size={17} />
                  GitHub — {GITHUB_HANDLE}
                </a>
              </div>

              <div className="mono-label mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-white/55">
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-150 ease-out-expo hover:text-accent-fixed"
                >
                  t.me/{TELEGRAM_HANDLE}
                </a>
                <span className="hidden h-3 w-px bg-white/15 sm:block" aria-hidden="true" />
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-150 ease-out-expo hover:text-accent-fixed"
                >
                  github.com/{GITHUB_HANDLE}
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <nav aria-label={f.quickNavAria}>
            <div className="flex items-baseline justify-between gap-4">
              <p className="mono-label text-white/60">
                {f.quickNav}
              </p>
              <span className="mono-label text-accent-fixed/80">
                {f.quickNavIndex}
              </span>
            </div>
            <ul className="mt-4 grid gap-px overflow-hidden border-y border-white/12 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
              {NAV_LINKS.map((item, index) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group flex h-full items-center justify-between gap-3 bg-[#141414] px-4 py-4 transition-colors duration-150 ease-out-expo hover:bg-[#1E1E1E] sm:px-5"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="mono-label text-accent-fixed">
                        0{index + 1}
                      </span>
                      <span className="text-body font-medium text-white/85 transition-colors duration-150 ease-out-expo group-hover:text-white">
                        {t.nav[item.key]}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-white/35 transition-[translate,color] duration-150 ease-out-expo motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 group-hover:text-accent-fixed"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>

        <div className="flex flex-col gap-5 border-t border-white/12 pt-6 text-caption text-white/55 lg:flex-row lg:items-center lg:justify-between">
          <a
            href="#top"
            className="group inline-flex items-center gap-2.5 self-start text-[#F7F6F2] transition-colors duration-150 ease-out-expo hover:text-white max-[359px]:gap-1.5"
            aria-label={f.logoAria}
          >
            <BrandLogo className="h-6" />
            <span className="text-small font-semibold tracking-[-0.01em] text-[#F7F6F2]">
              {t.brand.name}
            </span>
            <span className="mono-label text-white/60">
              {t.brand.tagline}
            </span>
          </a>

          <p className="leading-relaxed">{f.rights(year)}</p>

          <a
            href="#top"
            className="mono-label group inline-flex items-center gap-2 self-start text-white/60 transition-colors duration-150 ease-out-expo hover:text-white lg:self-auto"
          >
            {f.backToTop}
            <ArrowUp
              size={14}
              aria-hidden="true"
              className="transition-transform duration-150 ease-out-expo motion-safe:group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
