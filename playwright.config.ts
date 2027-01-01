import { defineConfig } from '@playwright/test';

/** Drawn in software, so that the land shows on machines without a graphics card. This says nothing of how smooth it is on a phone. */
const chrome = {
  // GitHub's runners come with Chrome, so CI needs no browser download.
  ...(process.env['CI'] ? { channel: 'chrome' } : {}),
  launchOptions: { args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] },
};

export default defineConfig({
  testDir: 'tests/ui',
  testMatch: '*.spec.ts',
  fullyParallel: true,
  timeout: 90_000,
  // The film is drawn in software here, and on GitHub's machines a wide picture can take a second.
  expect: { timeout: 25_000 },
  forbidOnly: !!process.env['CI'],
  reporter: 'list',
  use: { baseURL: 'http://localhost:4173' },
  projects: [
    { name: 'phone', use: { ...chrome, viewport: { width: 360, height: 800 }, hasTouch: true, isMobile: true } },
    { name: 'phone-sideways', use: { ...chrome, viewport: { width: 800, height: 360 }, hasTouch: true, isMobile: true }, testMatch: ['journey.spec.ts', 'film.spec.ts'] },
    { name: 'laptop', use: { ...chrome, viewport: { width: 1440, height: 900 } }, testMatch: ['journey.spec.ts', 'film.spec.ts'] },
  ],
  webServer: { command: 'npm run build && npm run preview', port: 4173, reuseExistingServer: false },
});
