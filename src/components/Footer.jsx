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
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-t-2 border-accent bg-[#1C1B1A] text-[#F9F8F6]"
    >
      <div aria-hidden="true" className="bg-drafting-dark pointer-events-none absolute inset-0" />

      <div className="wrap relative flex w-full flex-1 flex-col justify-between gap-12 py-16 sm:py-20 lg:py-24">
        <div className="space-y-10 lg:space-y-12">
          <Reveal className="flex flex-wrap items-center justify-between gap-4">
            <SectionLabel index="04" light>
              {f.label}
            </SectionLabel>
            <span className="inline-flex items-center gap-2.5 border border-white/15 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/65">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {f.status}
            </span>
          </Reveal>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
            <Reveal className="lg:col-span-7">
              <h2 className="text-[clamp(2.25rem,4.8vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#F9F8F6]">
                {f.title1}
                <br />
                <span className="text-accent">{f.title2}</span>
              </h2>
            </Reveal>

            <Reveal className="lg:col-span-5 lg:pb-1" delay={100}>
              <p className="max-w-[27rem] text-[15.5px] leading-[1.7] text-white/65">{f.text}</p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent group w-full px-4 text-[14px] sm:w-auto"
                >
                  <Send
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                  {f.telegramCta} @{TELEGRAM_HANDLE}
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost-light w-full px-4 text-[14px] sm:w-auto"
                >
                  <GithubIcon size={17} />
                  GitHub — {GITHUB_HANDLE}
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-300 hover:text-accent"
                >
                  t.me/{TELEGRAM_HANDLE}
                </a>
                <span className="hidden h-3 w-px bg-white/15 sm:block" aria-hidden="true" />
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-300 hover:text-accent"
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
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                {f.quickNav}
              </p>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent/80">
                {f.quickNavIndex}
              </span>
            </div>
            <ul className="mt-4 grid gap-px overflow-hidden border-y border-white/12 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
              {NAV_LINKS.map((item, index) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group flex h-full items-center justify-between gap-3 bg-[#1C1B1A] px-4 py-4 transition-colors duration-300 hover:bg-[#242321] sm:px-5"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[10px] font-medium text-accent">
                        0{index + 1}
                      </span>
                      <span className="text-[15px] font-medium tracking-[-0.01em] text-white/85 transition-colors duration-300 group-hover:text-white">
                        {t.nav[item.key]}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-white/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>

        <div className="flex flex-col gap-5 border-t border-white/12 pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-white/40 lg:flex-row lg:items-center lg:justify-between">
          <a
            href="#top"
            className="group inline-flex items-center gap-2.5 self-start text-white/75 transition-colors duration-300 hover:text-white"
            aria-label={f.logoAria}
          >
            <BrandLogo className="h-10 w-10" />
            <span className="font-sans text-[13px] font-bold tracking-[-0.01em] text-[#F9F8F6]">
              {t.brand.name}
            </span>
            <span className="font-mono text-[9px] tracking-[0.08em] text-white/45">
              {t.brand.tagline}
            </span>
          </a>

          <p className="leading-relaxed">{f.rights(year)}</p>

          <a
            href="#top"
            className="group inline-flex items-center gap-2 self-start text-white/60 transition-colors duration-300 hover:text-white lg:self-auto"
          >
            {f.backToTop}
            <ArrowUp
              size={14}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
