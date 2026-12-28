import { useEffect } from 'react';
import AboutProcess from './components/AboutProcess';
import Advantages from './components/Advantages';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import { useApp } from './lib/app-context';

export default function App() {
  const { t, lang } = useApp();

  useEffect(() => {
    document.title = t.meta.title;

    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', t.meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t.meta.title);

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', t.meta.description);

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', lang === 'en' ? 'en_US' : 'ru_RU');
  }, [t, lang]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-ink focus:bg-paper focus:px-4 focus:py-3 focus:text-small focus:font-semibold focus:text-ink"
      >
        {t.ui.skip}
      </a>

      <Header />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Portfolio />
        <Advantages />
        <AboutProcess />
      </main>

      <Footer />
    </>
  );
}
