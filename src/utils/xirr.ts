export function calculateXIRR(cashFlows: { amount: number; date: Date }[], guess = 0.1): number {
  if (cashFlows.length < 2) return 0;
  
  const sorted = [...cashFlows].sort((a, b) => a.date.getTime() - b.date.getTime());
  const t0 = sorted[0].date.getTime();
  
  // Check if there's at least one positive and one negative cash flow
  const hasPositive = sorted.some(cf => cf.amount > 0);
  const hasNegative = sorted.some(cf => cf.amount < 0);
  if (!hasPositive || !hasNegative) return 0;

  const npv = (rate: number) => {
    return sorted.reduce((acc, cf) => {
      const t = (cf.date.getTime() - t0) / (1000 * 3600 * 24 * 365);
      return acc + cf.amount / Math.pow(1 + rate, t);
    }, 0);
  };

  const dnpv = (rate: number) => {
    return sorted.reduce((acc, cf) => {
      const t = (cf.date.getTime() - t0) / (1000 * 3600 * 24 * 365);
      return acc - (t * cf.amount) / Math.pow(1 + rate, t + 1);
    }, 0);
  };

  let rate = guess;
  const error = 1e-6;
  const maxIters = 100;
  
  for (let i = 0; i < maxIters; i++) {
    const currentNpv = npv(rate);
    if (Math.abs(currentNpv) < error) return rate;
    const currentDnpv = dnpv(rate);
    if (currentDnpv === 0) break;
    rate = rate - currentNpv / currentDnpv;
  }
  
  return rate;
}
