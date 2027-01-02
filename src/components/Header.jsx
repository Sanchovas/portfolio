import { useEffect, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowDown, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { useApp } from '../lib/app-context';
import { NAV_LINKS } from '../lib/constants';
import { LANGS } from '../lib/i18n';
import BrandLogo from './BrandLogo';
import IconButton from './ui/IconButton';

const headerIconButton = 'h-10 w-10';

function Logo({ onClick }) {
  const { t } = useApp();

  return (
    <a
      href="#top"
      onClick={onClick}
      className="group flex shrink-0 items-center gap-2 max-[359px]:gap-1.5 sm:gap-2.5"
      aria-description={t.header.backToTop}
    >
      <BrandLogo className="h-6 sm:h-7" />
      <span className="flex flex-col gap-0.5 whitespace-nowrap leading-none">
        <span className="text-[0.8rem] font-semibold tracking-[0.04em] text-ink sm:text-small">
          {t.brand.name}
        </span>
        <span className="mono-label !text-[0.625rem] tracking-normal text-muted sm:tracking-[0.08em]">
          {t.brand.tagline}
        </span>
      </span>
    </a>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme, t, ready } = useApp();
  const isDark = theme === 'dark';
  const label = isDark ? t.ui.themeToLight : t.ui.themeToDark;
  const iconClass = 'col-start-1 row-start-1 transition-[opacity,rotate,scale] duration-250 ease-interactive';

  return (
    <IconButton
      onClick={toggleTheme}
      disabled={!ready}
      title={ready ? label : undefined}
      className={`${headerIconButton} relative focus-visible:z-10 max-sm:border-l-0`}
    >
      <span className="sr-only">
        <span className="dark:hidden">{t.ui.themeToDark}</span>
        <span className="hidden dark:inline">{t.ui.themeToLight}</span>
      </span>
      <Sun
        size={16}
        aria-hidden="true"
        className={`${iconClass} -rotate-45 scale-75 opacity-0 dark:rotate-0 dark:scale-100 dark:opacity-100`}
      />
      <Moon
        size={16}
        aria-hidden="true"
        className={`${iconClass} rotate-0 scale-100 opacity-100 dark:rotate-45 dark:scale-75 dark:opacity-0`}
      />
    </IconButton>
  );
}

function LangSwitch() {
  const { lang, setLang, t, ready } = useApp();

  return (
    <button
      type="button"
      disabled={!ready}
      onClick={() => setLang(lang === 'ru' ? 'en' : 'ru')}
      aria-description={`${t.ui.langLabel}. ${t.ui.currentLanguage(lang.toUpperCase())}`}
      title={t.ui.langLabel}
      className="relative flex h-10 shrink-0 cursor-pointer items-center border border-line-interactive bg-paper/60 p-0.5 transition-colors duration-250 ease-interactive hover:border-ink hover:bg-paper focus-visible:z-10"
    >
      <span className="relative flex h-full items-center">
        <span
          aria-hidden="true"
          className={`absolute inset-y-0 left-0 w-1/2 bg-ink transition-[translate,background-color] duration-250 ease-interactive ${lang === 'en' ? 'translate-x-full' : 'translate-x-0'}`}
        />
        {LANGS.map((code) => (
          <span
            key={code}
            className={`mono-label relative grid h-full w-[27px] place-items-center leading-none transition-colors duration-250 ease-interactive max-[359px]:w-[23px] ${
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

export default function Header({ menuOpen, setMenuOpen }) {
  const { t, ready } = useApp();
  const headerRef = useRef(null);
  const menuPanelRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const keepFocusVisible = (event) => {
      const target = event.target;
      if (target.tabIndex < 0 || !target.closest('main, footer') || !target.matches(':focus-visible')) return;

      window.requestAnimationFrame(() => {
        if (document.activeElement !== target) return;

        const visibleTop = headerRef.current.getBoundingClientRect().bottom + 8;
        const targetTop = target.getBoundingClientRect().top;
        if (targetTop < visibleTop) {
          window.scrollBy({ top: targetTop - visibleTop, behavior: 'instant' });
        }
      });
    };

    document.addEventListener('focusin', keepFocusVisible);
    return () => document.removeEventListener('focusin', keepFocusVisible);
  }, []);

  useLayoutEffect(() => {
    if (!menuOpen) return undefined;

    const desktop = window.matchMedia('(min-width: 1200px)');
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menuPanelRef.current?.focus({ preventScroll: true });

    const closeOnDesktop = () => {
      if (!desktop.matches) return;
      const active = document.activeElement;
      if (menuPanelRef.current?.contains(active) || active === menuButtonRef.current || active === document.body) {
        headerRef.current?.querySelector('nav a')?.focus({ preventScroll: true });
      }
      setMenuOpen(false);
    };

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus({ preventScroll: true });
        return;
      }

      if (event.key !== 'Tab') return;

      // The portal is outside the header in the DOM. Keep both pieces in one tab sequence.
      const controls = 'a[href], button:not([disabled])';
      const headerControls = [...headerRef.current.querySelectorAll(controls)].filter(
        (element) => element.getClientRects().length > 0,
      );
      const menuControls = [...menuPanelRef.current.querySelectorAll(controls)];
      const focusable = [...headerControls, ...menuControls];
      const index = focusable.indexOf(document.activeElement);
      const next = index === -1
        ? (event.shiftKey ? headerControls.at(-1) : menuControls[0])
        : focusable[(index + (event.shiftKey ? -1 : 1) + focusable.length) % focusable.length];

      event.preventDefault();
      next?.focus();
    };

    desktop.addEventListener('change', closeOnDesktop);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener('change', closeOnDesktop);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, setMenuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const mobileMenu = (
    <div
      id="mobile-menu"
      ref={menuPanelRef}
      role="region"
      tabIndex={-1}
      aria-label={t.header.menuLabel}
      className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto overscroll-contain bg-canvas focus:outline-none lg:top-[76px] min-[1200px]:hidden"
    >
      <div className="wrap max-w-[46rem] py-6 sm:py-10">
        <nav aria-label={t.header.mobileNavAria}>
          <ul className="divide-y divide-line border-y border-line">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="group flex items-center justify-between py-5"
                >
                  <span className="text-h3 text-ink">{t.nav[item.key]}</span>
                  <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                    className="text-muted-light transition-[translate,color] duration-250 ease-interactive motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 group-hover:text-accent"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="pt-6 sm:pt-8">
          <a
            href="#contact"
            onClick={closeMenu}
            className="btn btn-accent w-full sm:w-auto"
          >
            {t.header.contact}
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 h-16 border-b border-line-strong bg-canvas lg:h-[76px]"
      >
        <div className="wrap flex h-full items-center justify-between gap-1.5 sm:gap-2.5">
          <Logo onClick={closeMenu} />

          <nav className="hidden items-center gap-6 min-[1200px]:flex xl:gap-8" aria-label={t.header.navAria}>
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link whitespace-nowrap">
                {t.nav[item.key]}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 min-[380px]:gap-2">
            <div className="flex sm:gap-2">
              <LangSwitch />
              <ThemeToggle />
            </div>

            <a
              href="#contact"
              className="btn btn-accent hidden !min-h-10 px-4 py-2 min-[1200px]:inline-flex"
            >
              {t.header.contact}
              <ArrowDown size={14} aria-hidden="true" />
            </a>

            <a
              ref={menuButtonRef}
              href="#footer-navigation"
              role={ready ? 'button' : undefined}
              onClick={(event) => {
                if (!ready) return;
                event.preventDefault();
                if (menuOpen) menuButtonRef.current?.focus({ preventScroll: true });
                setMenuOpen(!menuOpen);
              }}
              onKeyDown={(event) => {
                if (!ready || event.key !== ' ') return;
                event.preventDefault();
                if (!event.repeat) event.currentTarget.click();
              }}
              className={`icon-btn ${headerIconButton} min-[1200px]:hidden`}
              aria-label={ready ? (menuOpen ? t.header.closeMenu : t.header.openMenu) : t.footer.navAria}
              aria-expanded={ready ? menuOpen : undefined}
              aria-controls={menuOpen ? 'mobile-menu' : undefined}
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
                  className={`origin-center transition-transform duration-250 ease-interactive ${menuOpen ? 'rotate-45' : '-translate-y-[5px]'}`}
                />
                <path
                  d="M3 10h14"
                  className={`transition-opacity duration-250 ease-interactive ${menuOpen ? 'opacity-0' : 'opacity-100'}`}
                />
                <path
                  d="M3 10h14"
                  className={`origin-center transition-transform duration-250 ease-interactive ${menuOpen ? '-rotate-45' : 'translate-y-[5px]'}`}
                />
              </svg>
            </a>
          </div>
        </div>
      </header>

      {menuOpen && typeof document !== 'undefined' ? createPortal(mobileMenu, document.body) : null}
    </>
  );
}
