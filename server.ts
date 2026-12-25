import 'zone.js/node';
import express from 'express';
import { join } from 'node:path';
import { CommonEngine } from '@angular/ssr';
import { APP_BASE_HREF } from '@angular/common';
import { legacyDistrictStates } from './src/app/data/state-districts';
import bootstrap from './src/main.server';
import { readFileSync } from 'node:fs';

const server = express();
const commonEngine = new CommonEngine();

const distFolder = join(process.cwd(), 'dist/rapid-pharmaceuticals/browser');
const template = readFileSync(join(distFolder, 'index.html'), 'utf-8');

server.get('/franchise', (req, res) => {
  res.redirect(301, '/pcd-pharma-franchise');
});
for (const [district, state] of legacyDistrictStates) {
  const path = '/pcd-pharma-franchise-in-' + district;
  server.get(path, (req, res) => {
    const query = req.originalUrl.slice(req.path.length);
    res.redirect(301, path + '-' + state + query);
  });
}

// Only fingerprinted build assets are safe to cache across releases.
server.get('*.*', express.static(distFolder, {
  index: false,
  redirect: false,
  setHeaders(res, file) {
    const hashed = /-[A-Z0-9]{8}\.(js|css|woff2?)$/.test(file);
    // Image filenames can be reused. Limit staleness to a day and retain ETags.
    const image = /\.(webp|avif|png|jpe?g|svg)$/i.test(file);
    res.setHeader('Cache-Control', hashed
      ? 'public, max-age=31536000, immutable'
      : image ? 'public, max-age=86400, must-revalidate'
              : 'public, max-age=0, must-revalidate');
  },
}));

server.get('*', async (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const html = await commonEngine.render({
      bootstrap,
      document:
        req.path === '/'
          ? template
          : template.replace(
              /<link\b[^>]*\bhref=["']\/slide1\.webp["'][^>]*>/gi,
              '',
            ),
      url: req.originalUrl,
      publicPath: distFolder,
      providers: [{ provide: APP_BASE_HREF, useValue: req.baseUrl }],
    });
    const isNotFound = html.includes('data-page-status="404"');
    res.status(isNotFound ? 404 : 200).send(html);
  } catch (err) {
    console.error('❌ SSR Error:', err);
    next(err);
  }
});

export default server;
