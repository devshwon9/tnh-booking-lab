# tnh-booking-lab — 병·의원 예약 서비스 실습 저장소

AI 에이전트 개발 실무 교육(2026-12-18)용 샘플입니다. **데이터는 모두 가상**이고, 실제 환자·병원 정보는 없습니다.

> 교육용이라 **인증·권한 검사가 없습니다**(누구나 아무 예약이나 취소 가능). 실제 서비스라면 환자 본인·병원 직원 권한 확인이 먼저입니다. 이 저장소를 인터넷에 띄우지 마세요.

## 시작
```bash
npm install
npx -w e2e playwright install chromium
npm run check-env        # 모든 필수 줄이 「통과」면 준비 끝
npm test                 # API 단위·계약 테스트
npm run test:e2e         # Playwright (API·화면 서버를 자동으로 띄움)
```

## 구조
| 경로 | 내용 |
|---|---|
| `api/` | NestJS 예약 API. 취소 정책은 `api/src/reservations/cancel-policy.ts` |
| `web/` | React 예약 관리 화면. 문구는 `web/src/copy/messages.ts` |
| `e2e/` | Playwright 회귀 스위트. 서버와 브라우저 시각을 `2026-12-18 09:00 KST`로 고정 |
| `docs/prd`, `docs/issues` | 기획에서 넘어온 PRD-07과 이슈 3건(수용 기준 `[AC-n]`) |
| `docs/design` | 디자인 토큰·컴포넌트 규칙(레퍼런스 넣는 법) |
| `docs/handoff` | 기획 → 개발 → QA 전달 형식 |
| `.claude/` | 훅·스킬·서브에이전트. 팀 설정 예시는 `templates/claude/settings.team.json` |
| `.github/` | CI · 변이 테스트 · 위험도 게이트 워크플로, `CODEOWNERS`, `risk-tiers.json` |
| `scripts/` | 위험 등급(`risk-tier.mjs`), 추적표(`trace-matrix.mjs`), 이슈 초안(`issue-draft.mjs`), 측정(`measure.mjs`) |
| `evals/` | 스킬 eval 케이스와 실행기(`node evals/run.mjs`) |

## 자주 쓰는 명령
```bash
npm run test:utc -w api                 # 서버 시간대를 UTC로 바꿔 단위 테스트 (CI와 같은 조건)
npm run test:mutation                   # 변이 테스트 → api/reports/mutation/index.html
node scripts/risk-tier.mjs main         # 지금 브랜치의 위험 등급
node scripts/trace-matrix.mjs           # AC ↔ 테스트 추적표 → reports/trace.md
node evals/run.mjs --label v1           # 스킬 eval (Claude 사용량을 씁니다)
```

## GitHub에서 게이트까지 쓰려면 (각자 포크)
1. 이 저장소를 자기 계정으로 포크하고 Actions를 켭니다.
2. `.github/CODEOWNERS`의 `@your-github-id`를 자기(또는 조원) 아이디로 바꿉니다.
3. Settings › Branches에서 `main` 보호 규칙: PR 필수, 상태 검사 `unit` · `e2e` · `classify` · `human-approval` 필수, 「Require review from Code Owners」.
4. AI 리뷰를 쓰려면 Settings › Secrets에 `ANTHROPIC_API_KEY` 또는 `CLAUDE_CODE_OAUTH_TOKEN`을 넣습니다. 없으면 AI 리뷰 단계만 건너뜁니다.
