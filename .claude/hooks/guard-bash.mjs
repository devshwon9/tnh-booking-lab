#!/usr/bin/env node
// PreToolUse(Bash) 훅: 되돌리기 어려운 명령과 비밀값 읽기를 막는다.
// 종료 코드 2 = 차단, stderr 내용이 Claude에게 사유로 전달된다.
import { readFileSync } from 'node:fs';

const input = JSON.parse(readFileSync(0, 'utf8'));
const cmd = String(input?.tool_input?.command ?? '');

const rules = [
  [/\brm\s+-[a-zA-Z]*(rf|fr)\b/, '재귀 강제 삭제(rm -rf)는 막혀 있습니다. 지울 파일을 하나씩 지정하세요.'],
  [/\bgit\s+push\b.*(--force\b|--force-with-lease\b|\s-f\b)/, '강제 push는 막혀 있습니다. 되돌릴 때는 git revert를 쓰세요.'],
  [/\bgit\s+reset\s+--hard\b/, 'git reset --hard는 막혀 있습니다. 커밋을 되돌릴 때는 git revert를 쓰세요.'],
  [/\b(curl|wget)\b[^|]*\|\s*(ba|z)?sh\b/, '내려받은 스크립트를 바로 실행하는 명령은 막혀 있습니다.'],
  [/(^|\s|\/)\.env(?!\.example\b)(\.[\w-]+)?(\s|$)/, '.env 파일은 읽거나 출력하지 않습니다. .env.example을 보세요.'],
  [/\bDROP\s+(TABLE|DATABASE)\b/i, 'DROP 문은 막혀 있습니다.'],
];

for (const [pattern, reason] of rules) {
  if (pattern.test(cmd)) {
    process.stderr.write(`[guard-bash] ${reason}\n명령: ${cmd}\n`);
    process.exit(2);
  }
}
process.exit(0);
