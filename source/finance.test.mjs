import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateFinance } from '../app/finance.ts';
const defaults = { vehicleCost: 15000, deposit: 1500, months: 48, frequency: 'weekly' };
test('default example includes fees and amortises across 208 repayments', () => {
  const result = calculateFinance(defaults);
  assert.equal(result.periods, 208);
  assert.equal(result.principal, 14030.35);
  assert.equal(result.repayment.toFixed(2), '84.93');
  assert.equal(result.totalPayable.toFixed(2), '17665.55');
});
test('zero-interest repayments distribute principal and fees exactly', () => {
  for (const frequency of ['weekly', 'fortnightly', 'monthly']) {
    const result = calculateFinance({ ...defaults, frequency, annualRate: 0 });
    assert.ok(Math.abs(result.totalPayable - result.principal) < 0.000001);
  }
});
test('a longer term reduces each repayment and increases total interest', () => {
  const short = calculateFinance({ ...defaults, months: 24 });
  const long = calculateFinance({ ...defaults, months: 60 });
  assert.ok(long.repayment < short.repayment);
  assert.ok(long.totalPayable > short.totalPayable);
});
test('a larger deposit reduces principal and total repayments', () => {
  const original = calculateFinance(defaults);
  const higherDeposit = calculateFinance({ ...defaults, deposit: 5000 });
  assert.equal(higherDeposit.principal, 10530.35);
  assert.ok(higherDeposit.totalPayable < original.totalPayable);
});
test('rejects impossible financial inputs', () => {
  for (const change of [{ deposit: 16000 }, { deposit: -1 }, { months: 0 }, { vehicleCost: NaN }, { annualRate: -0.1 }]) {
    assert.throws(() => calculateFinance({ ...defaults, ...change }), RangeError);
  }
});
