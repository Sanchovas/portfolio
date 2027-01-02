import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

await build();

// Keep the build-only bundle outside dist, but within Node's dependency resolution path.
const renderDir = await mkdtemp(resolve('node_modules/.portfolio-prerender-'));
try {
  await build({
    build: {
      ssr: 'src/entry-prerender.jsx',
      outDir: renderDir,
      copyPublicDir: false,
    },
  });

  const { render } = await import(pathToFileURL(resolve(renderDir, 'entry-prerender.js')));
  const year = new Date().getFullYear();
  const indexPath = 'dist/index.html';
  const html = await readFile(indexPath, 'utf8');
  const root = '<div id="root"></div>';
  if (!html.includes(root)) throw new Error('Prerender could not find the React root in dist/index.html');

  await writeFile(indexPath, html.replace(root, () => `<div id="root" data-render-year="${year}">${render(year)}</div>`));
} finally {
  await rm(renderDir, { recursive: true, force: true });
}
