import AboutProcess from './components/AboutProcess';
import Advantages from './components/Advantages';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';

export default function App() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-ink focus:bg-paper focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Перейти к содержанию
      </a>

      <Header />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Advantages />
        <Portfolio />
        <AboutProcess />
      </main>

      <Footer />
    </>
  );
}
