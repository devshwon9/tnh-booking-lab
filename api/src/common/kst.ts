/** Date를 한국 시간(KST, UTC+9) 기준 'YYYY-MM-DDTHH:mm' 문자열로 바꾼다. */
export function toKstSlot(date: Date): string {
  const kst = new Date(date.getTime() + 9 * 3_600_000);
  return kst.toISOString().slice(0, 16);
}
