#!/usr/bin/env node
// PreToolUse(Edit|Write) 훅: 처방·투약·청구 경로를 고치려 하면 사람에게 묻게 한다.
import { readFileSync } from 'node:fs';

const input = JSON.parse(readFileSync(0, 'utf8'));
// Windows 경로(\)도 / 로 바꿔서 본다.
const file = String(input?.tool_input?.file_path ?? '').replace(/\\/g, '/');
const high = /\/api\/src\/(prescriptions|billing)\//;

if (high.test(file)) {
  console.log(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'ask',
      permissionDecisionReason: `위험도 높음 경로(${file.split('/api/')[1]})입니다. 이슈 범위에 들어 있는 변경인지 확인한 뒤 승인하세요.`,
    },
  }));
}
process.exit(0);
