/**
 * 현재 시각을 돌려주는 시계. 테스트와 E2E에서 시각을 고정할 수 있게 분리했다.
 * FAKE_NOW 환경 변수(ISO 8601, 예: 2026-12-18T09:00:00+09:00)가 있으면 그 시각을 쓴다.
 */
export abstract class Clock {
  abstract now(): Date;
}

export class SystemClock extends Clock {
  now(): Date {
    const fake = process.env.FAKE_NOW;
    return fake ? new Date(fake) : new Date();
  }
}

export class FixedClock extends Clock {
  constructor(private readonly fixed: Date) {
    super();
  }
  now(): Date {
    return new Date(this.fixed.getTime());
  }
}
