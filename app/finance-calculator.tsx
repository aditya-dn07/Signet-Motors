"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { calculateFinance, type Frequency } from "./finance";

export const formatMoney = (amount: number) => new Intl.NumberFormat("en-NZ", { style: "currency", currency: "NZD", minimumFractionDigits: 2 }).format(amount);

export default function FinanceCalculator({ onEnquire, initialCost = 15000 }: { onEnquire: () => void; initialCost?: number }) {
  const [cost, setCost] = useState(initialCost);
  const [deposit, setDeposit] = useState(1500);
  const [months, setMonths] = useState(48);
  const [frequency, setFrequency] = useState<Frequency>("weekly");
  const result = calculateFinance({ vehicleCost: cost, deposit, months, frequency });
  const frequencyLabel = { weekly: "/ week*", fortnightly: "/ fortnight*", monthly: "/ month*" }[frequency];
  const whole = (value: number) => `$${value.toLocaleString("en-NZ")}`;

  return <div className="finance-calculator">
    <div className="calculator-summary" aria-live="polite" aria-atomic="true">
      <div><span className="mono-label">Estimated UDC repayment</span><div className="repayment-row"><output id="calc-repayment">{formatMoney(result.repayment)}</output><span>{frequencyLabel}</span></div></div>
      <div className="total-summary"><span className="mono-label">Full term amount payable</span><output id="calc-total">{formatMoney(result.totalPayable)}</output></div>
    </div>
    <div className="slider-field"><div><label htmlFor="cost-slider">Vehicle cost (NZD)</label><output htmlFor="cost-slider">{whole(cost)}</output></div><input id="cost-slider" type="range" min={5000} max={Math.max(60000, initialCost)} step={10} value={cost} onChange={e => { const next = Number(e.target.value); setCost(next); setDeposit(current => Math.min(current, next - 1000)); }} aria-valuetext={whole(cost)} /></div>
    <div className="slider-field"><div><label htmlFor="deposit-slider">Deposit (NZD)</label><output htmlFor="deposit-slider">{whole(deposit)}</output></div><input id="deposit-slider" type="range" min={0} max={Math.min(20000, cost - 1000)} step={500} value={deposit} onChange={e => setDeposit(Number(e.target.value))} aria-valuetext={whole(deposit)} /></div>
    <div className="calculator-options">
      <div><span className="mono-label">Term</span><div className="option-buttons" role="group" aria-label="Finance term">{[24,36,48,60].map(term => <button type="button" key={term} aria-pressed={months === term} className={months === term ? "active" : ""} onClick={() => setMonths(term)} aria-label={`${term} months`}>{term}m</button>)}</div></div>
      <div><span className="mono-label">Frequency</span><div className="option-buttons" role="group" aria-label="Repayment frequency">{(["weekly","fortnightly","monthly"] as const).map(value => <button type="button" key={value} aria-pressed={frequency === value} className={frequency === value ? "active" : ""} onClick={() => setFrequency(value)}>{value[0].toUpperCase() + value.slice(1)}</button>)}</div></div>
    </div>
    <div className="calculator-cta"><button className="button button-orange" type="button" onClick={onEnquire}>Enquire about finance<ArrowRight aria-hidden="true" /></button><span className="mono-label">UDC Finance Limited</span></div>
    <p className="calculator-disclaimer">*Please note that advertised repayment examples in the calculator are based on standard UDC terms with an example annual interest rate of 11.95%. Actual interest rate may vary. Includes an establishment fee of $520 and PPSR of $10.35. Not a finance offer, example only. Full term amount payable of {formatMoney(result.totalPayable)}. Terms and conditions apply. Finance is subject to lending criteria.</p>
  </div>;
}
