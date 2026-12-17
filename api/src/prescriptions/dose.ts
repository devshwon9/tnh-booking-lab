/**
 * 체중 기반 1회 투약량(mg) 계산. 교육용 예시이며 실제 처방 기준이 아니다.
 * 처방·투약 경로라 변경 시 사람 승인이 필요하다(.github/CODEOWNERS).
 */
export function singleDoseMg(mgPerKgPerDay: number, weightKg: number, timesPerDay: number): number {
  if (weightKg <= 0 || timesPerDay <= 0) {
    throw new Error('체중과 하루 투약 횟수는 0보다 커야 합니다');
  }
  const daily = mgPerKgPerDay * weightKg;
  return Math.round((daily / timesPerDay) * 10) / 10;
}
