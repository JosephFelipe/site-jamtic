import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function relativeAssetsIntegration() {
  return {
    name: 'relative-assets',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const distDir = fileURLToPath(dir);

        async function processDir(currentDir) {
          const entries = await fs.readdir(currentDir, { withFileTypes: true });
          for (const entry of entries) {
            const fullPath = path.join(currentDir, entry.name);
            if (entry.isDirectory()) {
              await processDir(fullPath);
            } else if (entry.isFile() && entry.name.endsWith('.html')) {
              const relDir = path.relative(distDir, currentDir);
              const depth = relDir ? relDir.split(path.sep).length : 0;
              const prefix = depth === 0 ? '.' : Array(depth).fill('..').join('/');
              let html = await fs.readFile(fullPath, 'utf-8');
              html = html.replace(/(["'])(?:\/[^"']*?)?\/_astro\//g, `$1${prefix}/_astro/`);
              await fs.writeFile(fullPath, html, 'utf-8');
            }
          }
        }

        await processDir(distDir);
      },
    },
  };
}

export default defineConfig({
  site: 'https://josephfelipe.github.io',
  integrations: [preact(), relativeAssetsIntegration()],
  output: 'static',
});
