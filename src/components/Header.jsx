import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Moon, Send, Sun } from 'lucide-react';
import { useApp } from '../lib/app-context';
import { GITHUB_HANDLE, GITHUB_URL, NAV_LINKS, TELEGRAM_HANDLE, TELEGRAM_URL } from '../lib/constants';
import { LANGS } from '../lib/i18n';
import BrandLogo from './BrandLogo';
import { GithubIcon } from './icons';

const headerIconButton = 'grid h-9 w-9 shrink-0 place-items-center border border-line-strong bg-paper/60 text-ink transition-colors duration-300 hover:border-ink hover:bg-paper sm:h-10 sm:w-10';

function Logo({ onClick }) {
  const { t } = useApp();

  return (
    <a
      href="#top"
      onClick={onClick}
      className="group flex shrink-0 items-center gap-2 sm:gap-2.5"
      aria-label={t.header.logoAria}
    >
      <BrandLogo className="h-10 w-10" />
      <span className="flex flex-col gap-1 whitespace-nowrap leading-none sm:flex-row sm:items-baseline sm:gap-1.5">
        <span className="text-[13px] font-bold tracking-[-0.02em] text-ink sm:text-[15px]">
          {t.brand.name}
        </span>
        <span className="font-mono text-[9px] font-medium tracking-[0.06em] text-muted sm:text-[10px]">
          {t.brand.tagline}
        </span>
      </span>
    </a>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme, t } = useApp();
  const isDark = theme === 'dark';
  const label = isDark ? t.ui.themeToLight : t.ui.themeToDark;
  const iconClass = 'col-start-1 row-start-1 transition-[opacity,rotate,scale] duration-300 ease-out-expo';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={headerIconButton}
    >
      <Sun
        size={16}
        aria-hidden="true"
        className={`${iconClass} ${isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-45 scale-75 opacity-0'}`}
      />
      <Moon
        size={16}
        aria-hidden="true"
        className={`${iconClass} ${isDark ? 'rotate-45 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'}`}
      />
    </button>
  );
}

function LangSwitch() {
  const { lang, setLang, t } = useApp();

  return (
    <button
      type="button"
      onClick={() => setLang(lang === 'ru' ? 'en' : 'ru')}
      aria-label={t.ui.langLabel}
      title={t.ui.langLabel}
      className="flex h-9 shrink-0 cursor-pointer items-center border border-line-strong bg-paper/60 p-0.5 transition-colors duration-300 hover:border-ink hover:bg-paper sm:h-10"
    >
      <span className="relative flex h-full items-center" aria-hidden="true">
        <span
          className={`absolute inset-y-0 left-0 w-1/2 bg-ink transition-[translate,background-color] duration-300 ease-out-expo ${lang === 'en' ? 'translate-x-full' : 'translate-x-0'}`}
        />
        {LANGS.map((code) => (
          <span
            key={code}
            className={`relative grid h-full w-[27px] place-items-center font-mono text-[10px] font-semibold uppercase leading-none tracking-[0.04em] transition-colors duration-300 ${
              code === lang ? 'text-canvas' : 'text-muted'
            }`}
          >
            {code}
          </span>
        ))}
      </span>
    </button>
  );
}

export default function Header() {
  const { t } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuPanelRef = useRef(null);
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

    const desktop = window.matchMedia('(min-width: 64rem)');
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menuPanelRef.current?.focus({ preventScroll: true });

    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus({ preventScroll: true });
      }
    };

    desktop.addEventListener('change', closeOnDesktop);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener('change', closeOnDesktop);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleMobileNav = (event, href) => {
    event.preventDefault();
    setMenuOpen(false);
    menuButtonRef.current?.focus({ preventScroll: true });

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
      ref={menuPanelRef}
      role="region"
      tabIndex={-1}
      aria-label={t.header.menuLabel}
      className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto overscroll-contain bg-canvas focus:outline-none lg:hidden"
    >
      <div className="wrap flex min-h-full flex-col py-7">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          {t.header.navCaption}
        </p>
        <nav className="mt-4" aria-label={t.header.mobileNavAria}>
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
                      {t.nav[item.key]}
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
            {t.header.telegramCta}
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
        className={`sticky top-0 z-50 h-16 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 lg:h-[76px] ${
          scrolled
            ? 'border-line bg-canvas/92 shadow-[0_12px_32px_-28px_rgba(28,27,26,0.5)]'
            : 'border-line/70 bg-canvas/80'
        }`}
      >
        <div className="wrap flex h-full items-center justify-between gap-3">
          <Logo onClick={() => setMenuOpen(false)} />

          <nav className="hidden items-center gap-7 lg:flex xl:gap-9" aria-label={t.header.navAria}>
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {t.nav[item.key]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <LangSwitch />
            <ThemeToggle />

            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent group hidden !min-h-0 px-4 py-3 text-[13px] md:inline-flex"
            >
              {t.header.telegramCta}
              <Send
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className={`${headerIconButton} lg:hidden`}
              aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path
                  d="M3 10h14"
                  className={`origin-center transition-transform duration-300 ease-out-expo ${menuOpen ? 'rotate-45' : '-translate-y-[5px]'}`}
                />
                <path
                  d="M3 10h14"
                  className={`transition-opacity duration-200 ${menuOpen ? 'opacity-0' : 'opacity-100'}`}
                />
                <path
                  d="M3 10h14"
                  className={`origin-center transition-transform duration-300 ease-out-expo ${menuOpen ? '-rotate-45' : 'translate-y-[5px]'}`}
                />
              </svg>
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
