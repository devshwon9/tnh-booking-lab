#!/usr/bin/env node
// UserPromptSubmit 훅: 프롬프트에 주민등록번호·마스킹 안 된 휴대폰 번호가 있으면 보내기 전에 막는다.
import { readFileSync } from 'node:fs';

const input = JSON.parse(readFileSync(0, 'utf8'));
const prompt = String(input?.prompt ?? '');

const checks = [
  [/\b\d{6}\s?-\s?[1-4]\d{6}\b/, '주민등록번호 형식'],
  [/\b01[016789]-?\d{3,4}-?\d{4}\b/, '마스킹 안 된 휴대폰 번호'],
];

const found = checks.filter(([re]) => re.test(prompt)).map(([, name]) => name);
if (found.length) {
  process.stderr.write(`[guard-pii] 프롬프트에 ${found.join(', ')}이(가) 있어 보내지 않았습니다. 가상 값이나 마스킹(010-****-1234)으로 바꿔 다시 보내세요.\n`);
  process.exit(2);
}
process.exit(0);
