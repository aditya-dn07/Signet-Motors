export type Frequency = "weekly" | "fortnightly" | "monthly";

export function calculateFinance({
  vehicleCost,
  deposit,
  months,
  frequency,
  annualRate = 0.1195,
  fees = 530.35,
}: {
  vehicleCost: number;
  deposit: number;
  months: number;
  frequency: Frequency;
  annualRate?: number;
  fees?: number;
}) {
  if (![vehicleCost, deposit, months, annualRate, fees].every(Number.isFinite) || vehicleCost <= 0 || months <= 0 || deposit < 0 || deposit > vehicleCost || annualRate < 0 || fees < 0) {
    throw new RangeError("Invalid repayment inputs");
  }
  const periodsPerYear = { weekly: 52, fortnightly: 26, monthly: 12 }[frequency];
  const periods = Math.round(months / 12 * periodsPerYear);
  if (periods < 1) throw new RangeError("The term must contain at least one repayment");
  const principal = vehicleCost - deposit + fees;
  const rate = annualRate / periodsPerYear;
  const repayment = rate === 0 ? principal / periods : principal * rate / (1 - Math.pow(1 + rate, -periods));
  return { repayment, totalPayable: repayment * periods, periods, principal };
}
