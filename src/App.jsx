import { useEffect, useLayoutEffect, useState } from 'react';
import AboutProcess from './components/AboutProcess';
import Advantages from './components/Advantages';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import { AppProvider, useApp } from './lib/app-context';

export default function App({ initialYear }) {
  return (
    <AppProvider>
      <Page initialYear={initialYear} />
    </AppProvider>
  );
}

function Page({ initialYear }) {
  const { t, lang } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    // WebKit can match :focus-visible on a fragment target after a pointer click.
    const usePointer = () => { root.dataset.pointerInput = ''; };
    const useKeyboard = () => { delete root.dataset.pointerInput; };

    document.addEventListener('pointerdown', usePointer, true);
    document.addEventListener('keydown', useKeyboard, true);
    return () => {
      document.removeEventListener('pointerdown', usePointer, true);
      document.removeEventListener('keydown', useKeyboard, true);
      useKeyboard();
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return undefined;

    let id;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return undefined;
    }

    const target = document.getElementById(id);
    if (!target?.matches('main[id], section[id], footer[id]')) return undefined;

    // Fragment navigation may run before React renders the target. Fonts above it can
    // also change its position, so restore the fragment once the initial layout settles.
    let active = true;
    document.fonts.ready.then(() => {
      if (!active || window.location.hash !== hash) return;
      if (document.activeElement !== document.body && document.activeElement !== target) return;

      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start', behavior: 'instant' });
    });

    return () => { active = false; };
  }, []);

  useLayoutEffect(() => {
    document.title = t.meta.title;

    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', t.meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t.meta.title);

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', t.meta.description);

    const ogImageAlt = document.querySelector('meta[property="og:image:alt"]');
    if (ogImageAlt) ogImageAlt.setAttribute('content', t.meta.imageAlt);

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', lang === 'en' ? 'en_US' : 'ru_RU');
  }, [t, lang]);

  return (
    <>
      <a
        href="#main-content"
        inert={menuOpen}
        aria-hidden={menuOpen || undefined}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-ink focus:bg-paper focus:px-4 focus:py-3 focus:text-small focus:font-semibold focus:text-ink"
      >
        {t.ui.skip}
      </a>

      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main
        id="main-content"
        tabIndex={-1}
        inert={menuOpen}
        aria-hidden={menuOpen || undefined}
        className="focus:outline-none"
      >
        <Hero />
        <Portfolio />
        <Advantages />
        <AboutProcess />
      </main>

      <Footer inert={menuOpen} initialYear={initialYear} />
    </>
  );
}
