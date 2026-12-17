#!/usr/bin/env node
// Playwright JSON 결과에서 실패한 테스트를 모아 이슈 초안(마크다운)을 만든다.
// 사용: node scripts/issue-draft.mjs [e2e/test-results/results.json] > reports/issue-draft.md
import { existsSync, readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

const file = process.argv[2] ?? 'e2e/test-results/results.json';
if (!existsSync(file)) {
  console.error(`결과 파일이 없습니다: ${file}`);
  process.exit(1);
}
const report = JSON.parse(readFileSync(file, 'utf8'));
const failures = [];
const visit = (suite, path = []) => {
  for (const s of suite.suites ?? []) visit(s, [...path, s.title]);
  for (const spec of suite.specs ?? []) {
    for (const t of spec.tests ?? []) {
      const last = t.results?.at(-1);
      if (last && last.status !== 'passed' && last.status !== 'skipped') {
        failures.push({
          title: [...path, spec.title].filter(Boolean).join(' › '),
          file: `${spec.file}:${spec.line}`,
          status: last.status,
          error: [...new Set((last.errors?.length ? last.errors : [last.error]).filter(Boolean).map((e) => e.message ?? ''))].join('\n').replace(/\u001b\[[0-9;]*m/g, '').split('\n').slice(0, 16).join('\n'),
          attachments: (last.attachments ?? []).map((a) => a.path).filter(Boolean).map((p) => p.replace(process.cwd() + '/', '')),
        });
      }
    }
  }
};
for (const s of report.suites ?? []) visit(s);

const sha = (() => { try { return execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim(); } catch { return '?'; } })();
if (!failures.length) {
  console.log('실패한 테스트가 없습니다.');
  process.exit(0);
}
console.log(`# [회귀] E2E 실패 ${failures.length}건 (${sha})\n`);
console.log(`- 실행 환경: Node ${process.version}, TZ=${process.env.TZ ?? '(기본)'}, CI=${process.env.CI ?? 'false'}`);
console.log(`- 재현: \`npm run test:e2e\` (같은 커밋 ${sha})\n`);
for (const f of failures) {
  console.log(`## ${f.title}\n`);
  console.log(`- 위치: \`${f.file}\` · 결과: ${f.status}`);
  if (f.attachments.length) console.log(`- 첨부: ${f.attachments.map((a) => `\`${a}\``).join(', ')}`);
  console.log('\n```text\n' + f.error + '\n```\n');
  console.log('- 기대: (수용 기준 번호와 함께 적기)\n- 실제: 위 오류\n- 원인 추정: (사람이 적기 — 확인 전에는 「추정」이라고 쓴다)\n');
}
