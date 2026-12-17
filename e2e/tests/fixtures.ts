import { test as base, expect } from '@playwright/test';
import { FAKE_NOW } from '../playwright.config';

/** 매 테스트 전에 서버 데이터를 처음 상태로 되돌리고, 브라우저 시계를 서버와 같은 시각에 고정한다. */
export const test = base.extend({
  page: async ({ page, request }, use) => {
    const reset = await request.post('http://localhost:3000/api/test/reset');
    if (reset.status() !== 204) {
      throw new Error(`API 서버를 초기화하지 못했습니다(${reset.status()}). 3000번 포트에 FAKE_NOW 없이 띄운 서버가 있으면 끄고 다시 실행하세요.`);
    }
    await page.clock.setFixedTime(new Date(FAKE_NOW));
    await use(page);
  },
});

export { expect };
