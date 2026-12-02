import { defineConfig } from '@playwright/test';
import foundation from './playwright.config';

export default defineConfig({
  ...foundation,
  testDir: './e2e-layout',
  use: { ...foundation.use, serviceWorkers: 'block' },
});
