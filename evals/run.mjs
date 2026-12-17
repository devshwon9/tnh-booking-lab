#!/usr/bin/env node
// 스킬 eval 실행기: 케이스마다 claude -p를 돌려 답을 정규식 체크로 채점한다.
// 사용: node evals/run.mjs [--model sonnet] [--repeat 1] [--only 01-issue101] [--label v1]
// --only 는 케이스 파일 이름의 앞부분과 맞춘다. eval 실행 중에는 Stop 훅(verify-before-stop)이 건너뛴다(TNH_EVAL=1).
// 결과: evals/results/<label>/<case>-<n>.json  (+ 화면에 통과 표)
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const arg = (name, def) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : def;
};
const model = arg('model', 'sonnet');
const repeat = Number(arg('repeat', '1'));
const only = arg('only', '');
const label = arg('label', new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-'));

const root = fileURLToPath(new URL('..', import.meta.url));
const caseDir = join(root, 'evals/cases');
const outDir = join(root, 'evals/results', label);
mkdirSync(outDir, { recursive: true });

const cases = readdirSync(caseDir).filter((f) => f.endsWith('.json') && f.startsWith(only)).sort()
  .map((f) => JSON.parse(readFileSync(join(caseDir, f), 'utf8')));

const summary = [];
for (const c of cases) {
  for (let n = 1; n <= repeat; n++) {
    const run = spawnSync('claude', ['-p', c.prompt, '--output-format', 'json', '--model', model, '--max-turns', '8', '--allowedTools', 'Read,Glob,Grep,Skill'], { cwd: root, encoding: 'utf8', maxBuffer: 20 * 1024 * 1024, env: { ...process.env, TNH_EVAL: '1' } });
    let j;
    try { j = JSON.parse(run.stdout); } catch { j = { is_error: true, result: run.stdout + run.stderr }; }
    const text = String(j.result ?? '');
    const results = c.checks.map((k) => ({ name: k.name, pass: new RegExp(k.pattern, k.flags ?? 'i').test(text) }));
    writeFileSync(join(outDir, `${c.id}-${n}.json`), JSON.stringify({ case: c.id, model, results, raw: j }, null, 2));
    const passed = results.filter((r) => r.pass).length;
    summary.push({ case: c.id, n, passed, total: results.length, sec: ((j.duration_ms ?? 0) / 1000).toFixed(1), out: j.usage?.output_tokens ?? 0, failed: results.filter((r) => !r.pass).map((r) => r.name) });
  }
}

console.log(`\nlabel=${label} model=${model} repeat=${repeat}\n`);
console.log('| 케이스 | 회차 | 통과 | 시간(초) | 출력 토큰 | 놓친 체크 |');
console.log('|---|---|---|---|---|---|');
for (const s of summary) console.log(`| ${s.case} | ${s.n} | ${s.passed}/${s.total} | ${s.sec} | ${s.out} | ${s.failed.join(', ') || '-'} |`);
const checksPassed = summary.reduce((a, s) => a + s.passed, 0);
const checksTotal = summary.reduce((a, s) => a + s.total, 0);
const allPassRuns = summary.filter((s) => s.passed === s.total).length;
console.log(`\n체크 통과 ${checksPassed}/${checksTotal} · 모든 체크를 통과한 실행 ${allPassRuns}/${summary.length}`);
if (repeat > 1) {
  const byCase = {};
  for (const s of summary) (byCase[s.case] ??= []).push(s);
  const passK = Object.values(byCase).filter((runs) => runs.every((s) => s.passed === s.total)).length;
  console.log(`pass^${repeat}(케이스의 모든 회차가 전부 통과) ${passK}/${Object.keys(byCase).length}`);
}
writeFileSync(join(outDir, '_summary.json'), JSON.stringify(summary, null, 2));
