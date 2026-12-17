---
id: ISSUE-102
title: "[Web] 취소 버튼 노출을 서버 정책과 맞춤"
prd: PRD-07
labels: [frontend]
risk: medium
---

## 할 일
`web/src/components/ReservationRow.tsx`가 취소 버튼을 보일지 정하는 기준을 서버 정책과 맞춘다. 화면에 숫자를 따로 박아 두지 않는다.

## 수용 기준
- [AC-8] 진료 5시간 전 BOOKED 예약(R-1002)에 「예약 취소」 버튼이 보이고, 누르면 취소된다.
- [AC-9] 진료 2시간 전 예약(R-1001)에는 버튼이 없다.
- [AC-10] 정책 값이 바뀌어도(예: 3 → 6) 화면 코드를 고치지 않고 따라간다.
