#!/usr/bin/env node
// 교육 전 환경 점검. 모든 줄이 「통과」면 준비 끝.
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const check = (name, fn) => {
  try {
    const detail = fn();
    console.log(`통과  ${name}${detail ? ` — ${detail}` : ''}`);
    return true;
  } catch (e) {
    console.log(`실패  ${name} — ${String(e.message).split('\n')[0]}`);
    return false;
  }
};
const sh = (c) => execSync(c, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

const results = [
  check('Node 20 이상', () => { const v = process.versions.node; if (Number(v.split('.')[0]) < 20) throw new Error(`지금 ${v}`); return v; }),
  check('git', () => sh('git --version')),
  check('Claude Code', () => sh('claude --version')),
  check('의존성 설치(npm install)', () => { if (!existsSync('node_modules/@nestjs/core')) throw new Error('npm install을 먼저 실행하세요'); return ''; }),
  check('Playwright 브라우저(chromium)', () => {
    const path = sh(`node -e "import('@playwright/test').then(m=>console.log(m.chromium.executablePath()))"`);
    if (!existsSync(path)) throw new Error('npx -w e2e playwright install chromium 을 실행하세요');
    return sh('npx -w e2e playwright --version');
  }),
  check('GitHub CLI 로그인(선택)', () => { sh('gh auth status'); return '로그인됨'; }),
];
process.exit(results.slice(0, 5).every(Boolean) ? 0 : 1);
