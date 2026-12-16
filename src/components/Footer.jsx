import { ArrowUp, Send } from 'lucide-react';
import { GITHUB_HANDLE, GITHUB_URL, TELEGRAM_HANDLE, TELEGRAM_URL } from '../lib/constants';
import { GithubIcon } from './icons';
import Reveal from './Reveal';
import SectionLabel from './SectionLabel';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative overflow-hidden border-t-2 border-accent bg-ink text-canvas">
      <div aria-hidden="true" className="bg-drafting-dark pointer-events-none absolute inset-0" />

      <div className="wrap relative pb-8 pt-20 sm:pt-24 lg:pb-10 lg:pt-28">
        <Reveal className="flex flex-wrap items-center justify-between gap-4">
          <SectionLabel index="04" light>
            Контакты
          </SectionLabel>
          <span className="inline-flex items-center gap-2.5 border border-white/15 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/65">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Открыт для новых проектов
          </span>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-7">
            <h2 className="text-[clamp(2.25rem,4.8vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-canvas">
              Есть проект?
              <br />
              <span className="text-accent">Напишите в Telegram.</span>
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:pb-1" delay={100}>
            <p className="max-w-[27rem] text-[15.5px] leading-[1.7] text-white/65">
              Расскажите о бизнесе и цели сайта. Отвечу лично, без менеджеров и навязчивых звонков —
              обсудим задачу, сроки и формат работы.
            </p>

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
                Написать @{TELEGRAM_HANDLE}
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

        <div className="mt-16 flex flex-col gap-5 border-t border-white/12 pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-white/40 sm:mt-20 lg:mt-24 lg:flex-row lg:items-center lg:justify-between">
          <a
            href="#top"
            className="group inline-flex items-center gap-2.5 self-start text-white/75 transition-colors duration-300 hover:text-white"
            aria-label="Александр // WEB & AI — наверх"
          >
            <span className="grid h-6 w-6 place-items-center bg-canvas font-mono text-[10px] font-bold leading-none text-ink transition-colors duration-300 group-hover:bg-accent">
              А
            </span>
            <span className="font-sans text-[13px] font-bold tracking-[-0.01em] text-canvas">
              АЛЕКСАНДР
            </span>
            <span className="font-mono text-[9px] tracking-[0.08em] text-white/45">// WEB &amp; AI</span>
          </a>

          <p className="leading-relaxed">© {year} Александр · Сделано на React, Vite и Tailwind CSS</p>

          <a
            href="#top"
            className="group inline-flex items-center gap-2 self-start text-white/60 transition-colors duration-300 hover:text-white lg:self-auto"
          >
            Наверх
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
