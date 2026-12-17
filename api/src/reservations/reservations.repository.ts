import { Injectable } from '@nestjs/common';
import { Clock } from '../common/clock';
import { toKstSlot } from '../common/kst';
import { Reservation } from './reservation';

const HOUR = 3_600_000;

/** 메모리 저장소. 서버를 켤 때마다(또는 reset 때) 지금 시각 기준 가상 예약을 만든다. */
@Injectable()
export class ReservationsRepository {
  private items = new Map<string, Reservation>();

  constructor(private readonly clock: Clock) {
    this.seed();
  }

  seed(): void {
    const now = this.clock.now().getTime();
    const at = (h: number) => toKstSlot(new Date(now + h * HOUR));
    const rows: Reservation[] = [
      { id: 'R-1001', patientName: '김가상', patientPhone: '010-****-1201', clinic: '분당 가상내과', doctor: '이의사', slot: at(2), status: 'BOOKED', deposit: 10000 },
      { id: 'R-1002', patientName: '박예시', patientPhone: '010-****-3302', clinic: '분당 가상내과', doctor: '이의사', slot: at(5), status: 'BOOKED', deposit: 10000 },
      { id: 'R-1003', patientName: '최샘플', patientPhone: '010-****-4403', clinic: '판교 가상피부과', doctor: '정의사', slot: at(30), status: 'BOOKED', deposit: 20000 },
      { id: 'R-1004', patientName: '정테스트', patientPhone: '010-****-5504', clinic: '판교 가상피부과', doctor: '정의사', slot: at(-26), status: 'COMPLETED', deposit: 0 },
      { id: 'R-1005', patientName: '한더미', patientPhone: '010-****-6605', clinic: '분당 가상내과', doctor: '이의사', slot: at(48), status: 'CANCELLED', deposit: 10000 },
    ];
    this.items = new Map(rows.map((r) => [r.id, r]));
  }

  findAll(): Reservation[] {
    return [...this.items.values()].sort((a, b) => a.slot.localeCompare(b.slot));
  }

  findById(id: string): Reservation | undefined {
    return this.items.get(id);
  }

  save(r: Reservation): void {
    this.items.set(r.id, r);
  }
}
