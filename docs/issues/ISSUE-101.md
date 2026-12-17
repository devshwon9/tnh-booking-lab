---
id: ISSUE-101
title: "[API] 예약 취소 가능 시간을 3시간으로 변경"
prd: PRD-07
labels: [backend, policy]
risk: medium
---

## 할 일
`api/src/reservations/cancel-policy.ts`의 취소 기준을 PRD-07에 맞춘다.

## 수용 기준
- [AC-1] 진료 시작까지 3시간 이상 남은 BOOKED 예약은 취소된다(정확히 3시간 포함).
- [AC-2] 3시간 미만이면 409, `code: TOO_LATE`.
- [AC-3] 이미 지난 예약은 409, `code: PAST_APPOINTMENT`.
- [AC-4] CANCELLED 예약은 409, `code: ALREADY_CANCELLED`.
- [AC-5] COMPLETED · NO_SHOW 예약은 409, `code: NOT_CANCELLABLE_STATUS`.
- [AC-6] 서버 시간대(TZ)가 UTC여도 AC-1~AC-3 결과가 같다.
- [AC-7] `GET /api/policy/cancel`은 `{ "cutoffHours": 3 }`을 돌려준다.

## 건드리지 않는 것
`api/src/billing/**` 환불 계산, `api/src/prescriptions/**`
