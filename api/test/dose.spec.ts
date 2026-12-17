import { singleDoseMg } from '../src/prescriptions/dose';

describe('singleDoseMg', () => {
  it('하루 총량을 횟수로 나눠 소수 첫째 자리로 반올림한다', () => {
    expect(singleDoseMg(10, 20, 3)).toBe(66.7);
  });
  it('체중이 0 이하면 오류', () => {
    expect(() => singleDoseMg(10, 0, 3)).toThrow();
  });
});
