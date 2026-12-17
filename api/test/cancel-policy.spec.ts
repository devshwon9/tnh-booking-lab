import { decideCancel } from '../src/reservations/cancel-policy';

const NOW = new Date('2026-12-18T09:00:00+09:00');

describe('decideCancel', () => {
  it('진료 이틀 전이면 취소할 수 있다', () => {
    expect(decideCancel({ slot: '2026-12-20T09:00', status: 'BOOKED' }, NOW)).toEqual({ allowed: true });
  });

  it('진료 1시간 전이면 취소할 수 없다', () => {
    const d = decideCancel({ slot: '2026-12-18T10:00', status: 'BOOKED' }, NOW);
    expect(d.allowed).toBe(false);
  });

  it('이미 취소한 예약은 다시 취소할 수 없다', () => {
    const d = decideCancel({ slot: '2026-12-20T09:00', status: 'CANCELLED' }, NOW);
    expect(d).toEqual({ allowed: false, reason: 'ALREADY_CANCELLED' });
  });
});
