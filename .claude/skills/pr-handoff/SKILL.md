---
name: pr-handoff
description: PR을 올리기 전에 QA에 넘길 PR 본문을 만든다. 위험 등급, 요구사항 추적표, 수동 확인 항목을 포함한다.
---

# PR 본문 만들기 (개발 → QA 전달)

1. `node scripts/risk-tier.mjs main`을 실행해 위험 등급과 파일별 등급을 얻는다.
2. `node scripts/trace-matrix.mjs`를 실행해 `reports/trace.md`를 만든다.
3. 아래 형식으로 PR 본문을 쓴다.

```markdown
## 무엇을 바꿨나
(이슈 번호와 한 줄 요약)

## 위험 등급
(risk-tier 출력의 첫 줄)

## 요구사항 추적
(reports/trace.md의 표. 테스트가 「없음」인 AC는 이유를 적는다)

## QA가 손으로 확인할 것
(자동 테스트로 덮지 못한 것만)

## 되돌리는 법
git revert <이 PR의 머지 커밋>
```
