#!/usr/bin/env node
// claude -p --output-format json 결과 파일들을 표로 비교한다(소요 시간·턴·토큰·추정 비용).
// 사용: node scripts/measure.mjs runs/*.json
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';

const files = process.argv.slice(2);
if (!files.length) {
  console.error('사용: node scripts/measure.mjs <결과.json>...');
  process.exit(1);
}
const rows = files.map((f) => {
  const j = JSON.parse(readFileSync(f, 'utf8'));
  // modelUsage(모델별 합계, 서브에이전트 포함)가 있으면 그것을 쓰고, 없으면 메인 대화의 usage를 쓴다.
  const mu = Object.values(j.modelUsage ?? {});
  const sum = (k) => mu.reduce((a, m) => a + (m[k] ?? 0), 0);
  const u = mu.length
    ? { input_tokens: sum('inputTokens'), output_tokens: sum('outputTokens'), cache_read_input_tokens: sum('cacheReadInputTokens'), cache_creation_input_tokens: sum('cacheCreationInputTokens') }
    : (j.usage ?? {});
  const input = (u.input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0) + (u.cache_read_input_tokens ?? 0);
  return {
    run: basename(f, '.json'),
    ok: j.subtype === 'success' && !j.is_error ? '성공' : `실패(${j.subtype})`,
    sec: ((j.duration_ms ?? 0) / 1000).toFixed(1),
    turns: j.num_turns ?? '-',
    input,
    cacheRead: u.cache_read_input_tokens ?? 0,
    output: u.output_tokens ?? 0,
    usd: (j.total_cost_usd ?? 0).toFixed(4),
  };
});
console.log('| 실행 | 결과 | 시간(초) | 턴 | 입력 토큰(캐시 포함) | 캐시 읽기 | 출력 토큰 | 추정 비용(USD) |');
console.log('|---|---|---|---|---|---|---|---|');
for (const r of rows) console.log(`| ${r.run} | ${r.ok} | ${r.sec} | ${r.turns} | ${r.input} | ${r.cacheRead} | ${r.output} | ${r.usd} |`);
console.log('\n토큰은 modelUsage(모든 모델·서브에이전트 합계) 기준입니다. 추정 비용은 클라이언트 계산값이라 실제 청구와 다를 수 있습니다. 구독 플랜에서는 사용량 한도 소진 정도를 비교하는 용도로만 봅니다.');
