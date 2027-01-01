# AGENTS.md

Single-page personal portfolio (React 19 + Vite 8 + Tailwind CSS v4), RU by default with an EN toggle. No backend, router, TypeScript, or tests.

## Commands

- `npm run dev` — Vite dev server
- `npm run build` — production build into `dist/` (git-ignored). GitHub Actions uses Vite's root base (`/`) and publishes `dist/` to GitHub Pages for `https://moryganov.ru/` on pushes to `main`.
- `npm run preview` — serve the built site
- No lint/typecheck/test scripts exist. `npm run build` is the only automated check; verify UI changes manually in both themes and both languages.
- In this environment PowerShell blocks `npm.ps1` (`UnauthorizedAccess`); use `npm.cmd run ...` instead.
- Vite 8 requires Node `^20.19.0 || >=22.12.0`.

## Structure

- `src/main.jsx` mounts `AppProvider` → `App`.
- `src/App.jsx` composes Header, Hero (contains `KitchenCalculator`), Advantages, Portfolio, AboutProcess, Footer, and syncs `<title>`/meta tags from the active translation.
- `src/lib/app-context.jsx` — theme + language state. `useApp()` returns `{ theme, toggleTheme, lang, setLang, t }`; all copy comes from `t`.
- `src/lib/i18n.ru.js` / `i18n.en.js` — every user-facing string. `src/lib/constants.js` — Telegram/GitHub handles, URLs, `NAV_LINKS`.
- No image assets: all artwork is inline SVG (portfolio mockups, kitchen plan, icons).

## i18n rules

- Keep the RU and EN objects structurally identical: same keys, array lengths, and function signatures (`footer.rights(year)`, `calc.planSr(layout, length)`). A key missing from one file renders `undefined` silently.
- `index.html` holds RU default meta tags and an inline pre-paint script; keep it in sync with `t.meta` and with the localStorage keys `portfolio-theme` / `portfolio-lang` read by `app-context.jsx`.
- Several fixed-width SVG/absolute layouts are tuned per language (e.g. `titleSize` in `Portfolio.jsx`). Long translations can overflow — check both languages after copy changes.
- Formatting is language-aware (`Intl.NumberFormat`, comma decimals for RU in `KitchenCalculator`); preserve that when touching prices.

## Styling

- Tailwind v4 is configured in CSS: `src/index.css` defines `@theme` tokens and `.dark` overrides. There is no `tailwind.config.js`; do not add one.
- Prefer semantic utilities (`bg-canvas`, `bg-paper`, `text-ink`, `text-muted`, `border-line`, `text-accent`…) — they adapt to dark mode automatically. Raw hex is reserved for fixed artwork and the always-dark footer.
- Reusable classes: `.wrap` (page container), `.btn` + `btn-primary|outline|accent|ghost-light`, `.lift`, `.reveal`, `.plan-canvas`, `.tg-*` (Telegram mockup).
- Dark mode is class-based (`@custom-variant dark`), toggled by adding `.dark` to `<html>`.
- Use `Reveal` for scroll-in animations; it and `index.css` honor `prefers-reduced-motion`.

## Gotchas

- Section IDs are the navigation contract: `#top`, `#advantages`, `#work`, `#about`, `#process`, `#contact`. `#process` is a `<div>` inside `AboutProcess`, not a `<section>`, and `index.css` has a matching `scroll-margin-top` rule. Renaming one means updating `NAV_LINKS`, Header/Footer links, and that CSS selector.
- The sticky header is 64/76px tall; anchors rely on the 88px scroll margin.
- The mobile menu is portaled to `document.body`, locks body scroll, closes on Escape, and restores focus to the menu button. Preserve this behavior when editing Header.
- `KitchenCalculator` is a demo: price = length × layout price/m × facade multiplier + addons, rounded to the nearest 1000 ₽, with length clamped when switching layouts. Prices live in the component, not i18n.
