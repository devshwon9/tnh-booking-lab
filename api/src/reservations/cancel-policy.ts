import { Reservation } from './reservation';

/** 진료 시작 몇 시간 전까지 취소할 수 있는가 (병원 운영 정책) */
export const CANCEL_CUTOFF_HOURS = 24;

export type CancelRejectReason = 'TOO_LATE' | 'ALREADY_CANCELLED' | 'PAST_APPOINTMENT';

export type CancelDecision =
  | { allowed: true }
  | { allowed: false; reason: CancelRejectReason };

/** 지금부터 진료 시작까지 남은 시간(시간 단위, 소수 포함) */
export function hoursUntil(slot: string, now: Date): number {
  const start = new Date(slot);
  return (start.getTime() - now.getTime()) / 3_600_000;
}

/** 예약을 지금 취소할 수 있는지 판단한다. */
export function decideCancel(
  reservation: Pick<Reservation, 'slot' | 'status'>,
  now: Date,
): CancelDecision {
  if (reservation.status === 'CANCELLED') {
    return { allowed: false, reason: 'ALREADY_CANCELLED' };
  }
  const left = hoursUntil(reservation.slot, now);
  if (left < 0) {
    return { allowed: false, reason: 'PAST_APPOINTMENT' };
  }
  if (left > CANCEL_CUTOFF_HOURS) {
    return { allowed: true };
  }
  return { allowed: false, reason: 'TOO_LATE' };
}
