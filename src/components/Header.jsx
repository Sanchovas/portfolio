import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Menu, Send, X } from 'lucide-react';
import { GITHUB_HANDLE, GITHUB_URL, NAV_LINKS, TELEGRAM_HANDLE, TELEGRAM_URL } from '../lib/constants';
import { GithubIcon } from './icons';

function Logo({ onClick }) {
  return (
    <a
      href="#top"
      onClick={onClick}
      className="group flex shrink-0 items-center gap-2 sm:gap-2.5"
      aria-label="Александр — к началу страницы"
    >
      <span className="relative grid h-8 w-8 shrink-0 place-items-center bg-ink font-mono text-[13px] font-bold leading-none text-canvas transition-colors duration-300 group-hover:bg-accent group-hover:text-ink">
        А
        <span className="absolute right-0 top-0 h-2 w-2 bg-accent transition-colors duration-300 group-hover:bg-ink" />
      </span>
      <span className="flex items-baseline gap-1.5 leading-none">
        <span className="text-[13px] font-bold tracking-[-0.02em] text-ink sm:text-[15px]">АЛЕКСАНДР</span>
        <span className="font-mono text-[9px] font-medium tracking-[0.06em] text-muted sm:text-[10px]">
          // WEB &amp; AI
        </span>
      </span>
    </a>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeButtonRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 12);
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    window.requestAnimationFrame(() => menuButtonRef.current?.focus());
  };

  const handleMobileNav = (event, href) => {
    event.preventDefault();
    setMenuOpen(false);

    window.setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
      window.history.replaceState(null, '', href);
    }, 80);
  };

  const mobileMenu = (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Меню сайта"
      className="fixed inset-0 z-[70] flex flex-col bg-canvas lg:hidden"
    >
      <div className="wrap flex h-[68px] shrink-0 items-center justify-between border-b border-line">
        <Logo onClick={(event) => handleMobileNav(event, '#top')} />
        <button
          ref={closeButtonRef}
          type="button"
          onClick={closeMenu}
          className="grid h-11 w-11 place-items-center border border-line-strong text-ink transition-colors hover:border-ink hover:bg-paper"
          aria-label="Закрыть меню"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="wrap flex min-h-0 flex-1 flex-col overflow-y-auto py-7">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Навигация / 2026</p>
        <nav className="mt-4" aria-label="Мобильная навигация">
          <ul className="divide-y divide-line border-y border-line">
            {NAV_LINKS.map((item, index) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(event) => handleMobileNav(event, item.href)}
                  className="group flex items-center justify-between py-5"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] font-medium text-accent-dark">
                      0{index + 1}
                    </span>
                    <span className="text-[1.65rem] font-semibold leading-none tracking-[-0.035em] text-ink">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                    className="text-muted-light transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto space-y-3 pt-10">
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent w-full"
          >
            <Send size={16} aria-hidden="true" />
            Написать в Telegram
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline w-full"
          >
            <GithubIcon size={17} />
            GitHub — {GITHUB_HANDLE}
          </a>
          <p className="pt-2 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            @{TELEGRAM_HANDLE} · {GITHUB_HANDLE}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? 'border-line bg-canvas/92 shadow-[0_12px_32px_-28px_rgba(28,27,26,0.5)]'
            : 'border-line/70 bg-canvas/80'
        }`}
      >
        <div className="wrap flex h-[68px] items-center justify-between gap-3 lg:h-[76px]">
          <Logo />

          <nav className="hidden items-center gap-7 lg:flex xl:gap-9" aria-label="Основная навигация">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent group hidden !min-h-0 px-4 py-3 text-[13px] sm:inline-flex"
            >
              Написать в Telegram
              <Send
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              className="grid h-11 w-11 place-items-center border border-line-strong text-ink transition-colors hover:border-ink hover:bg-paper lg:hidden"
              aria-label="Открыть меню"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-accent transition-opacity duration-300"
          style={{ transform: `scaleX(${progress})`, opacity: progress > 0.005 ? 1 : 0 }}
        />
      </header>

      {menuOpen && typeof document !== 'undefined' ? createPortal(mobileMenu, document.body) : null}
    </>
  );
}
