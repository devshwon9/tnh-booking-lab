import { defineConfig, devices } from '@playwright/test';

/** E2E에서 서버와 브라우저가 함께 쓰는 고정 시각 */
export const FAKE_NOW = '2026-12-18T09:00:00+09:00';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  // results.json은 로컬에서도 남긴다(이슈 초안 스크립트가 읽음). 다만 test-results/ 는 실행할 때마다 비워진다.
  reporter: [['list'], ['json', { outputFile: 'test-results/results.json' }], ...(process.env.CI ? [['html', { open: 'never' }] as const] : [])],
  use: {
    baseURL: 'http://localhost:5173',
    timezoneId: 'Asia/Seoul',
    locale: 'ko-KR',
    trace: 'retain-on-failure',
    actionTimeout: 5_000,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      command: 'npm run start -w api',
      cwd: '..',
      url: 'http://localhost:3000/api/policy/cancel',
      env: { FAKE_NOW, PORT: '3000' },
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
    },
    {
      command: 'npm run dev -w web',
      cwd: '..',
      url: 'http://localhost:5173',
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
    },
  ],
});
