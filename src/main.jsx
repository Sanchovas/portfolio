import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import './index.css';
import App from './App.jsx';
import { THEME_COLORS } from './lib/constants';

const root = document.getElementById('root');
const prerendered = root.hasAttribute('data-render-year');
const initialYear = prerendered ? Number(root.dataset.renderYear) : new Date().getFullYear();
const app = (
  <StrictMode>
    <App initialYear={initialYear} />
  </StrictMode>
);

if (prerendered) {
  // Keep the static HTML for the lifetime of the root. A startup effect can run
  // before React reports an uncaught error from the same commit.
  let fallback = root.innerHTML;
  const defaultLang = document.documentElement.lang;
  const metadata = [...document.querySelectorAll('title, meta[name="description"], meta[property^="og:"]')]
    .map((element) => [element, element.cloneNode(true)]);

  function restoreTheme() {
    const html = document.documentElement;
    // The applied palette can already reflect the new theme when a later write fails.
    const theme = html.classList.contains('dark') ? 'dark' : 'light';
    html.style.colorScheme = theme;
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      /* Storage can be unavailable. */
    }

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      const restored = themeColor.cloneNode();
      restored.content = THEME_COLORS[theme];
      themeColor.replaceWith(restored);
    }
  }

  hydrateRoot(root, app, {
    onUncaughtError(error) {
      if (fallback) {
        const staticHtml = fallback;
        fallback = null;
        queueMicrotask(() => {
          root.innerHTML = staticHtml;
          document.documentElement.lang = defaultLang;
          try {
            restoreTheme();
          } catch (recoveryError) {
            reportError(recoveryError);
          }
          for (const [element, original] of metadata) {
            try {
              element.replaceWith(original);
            } catch (recoveryError) {
              reportError(recoveryError);
            }
          }
        });
      }
      reportError(error);
    },
  });
} else {
  createRoot(root).render(app);
}
