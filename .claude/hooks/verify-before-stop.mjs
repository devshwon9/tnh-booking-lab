#!/usr/bin/env node
// Stop 훅: 「완료」라고 끝내기 전에 API 단위 테스트를 돌려, 실패하면 멈추지 못하게 한다.
// 같은 턴에서 이미 한 번 막았으면(stop_hook_active) 다시 막지 않는다(무한 반복 방지).
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const input = JSON.parse(readFileSync(0, 'utf8'));
if (input?.stop_hook_active) process.exit(0);
// eval 실행기(evals/run.mjs)가 돌리는 세션에서는 검사하지 않는다(채점 대상 답이 바뀌지 않게).
if (process.env.TNH_EVAL === '1') process.exit(0);

const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
// shell: true — Windows에서 npm은 npm.cmd라 셸 없이 부르면 찾지 못한다.
const run = spawnSync('npm test --silent -w api', { cwd: input?.cwd ?? root, encoding: 'utf8', shell: true });
// 127(sh) · 9009(cmd)는 「명령을 찾지 못함」이다.
if (run.error || run.status === 127 || run.status === 9009) {
  // npm을 실행하지 못한 것은 테스트 실패가 아니다. 막지 않고 알리기만 한다.
  console.error(`[verify-before-stop] 테스트를 실행하지 못했습니다(${run.error?.code ?? `종료 코드 ${run.status}`}). npm이 PATH에 있는지 확인하세요.`);
  process.exit(0);
}
if (run.status !== 0) {
  const tail = `${run.stdout ?? ''}\n${run.stderr ?? ''}`.trim().split('\n').slice(-30).join('\n');
  console.log(JSON.stringify({
    decision: 'block',
    reason: `API 테스트가 실패합니다. 완료라고 보고하지 말고 원인을 고치세요.\n${tail}`,
  }));
}
process.exit(0);
