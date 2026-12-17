---
id: ISSUE-103
title: "[Web] 취소 안내 문구 변경"
prd: PRD-07
labels: [frontend, copy]
risk: low
---

## 할 일
`web/src/copy/messages.ts`의 안내 문구를 바꾸고, 상태 때문에 취소할 수 없을 때 문구를 추가한다.

## 수용 기준
- [AC-11] 안내 문구가 「예약은 진료 3시간 전까지 취소할 수 있습니다.」로 보인다.
- [AC-12] `NOT_CANCELLABLE_STATUS` 응답이면 「취소할 수 없는 예약입니다.」가 보인다.
