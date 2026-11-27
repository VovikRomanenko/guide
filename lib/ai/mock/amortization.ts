export type Point = { x: string; y: number };

/** Fixed-rate loan: monthly payment and yearly interest vs principal. */
export function amortization(principal: number, ratePct: number, years: number) {
  const r = ratePct / 100 / 12;
  const pay = (principal * r) / (1 - (1 + r) ** -(years * 12));
  let balance = principal;
  const interest: Point[] = [];
  const principalPaid: Point[] = [];

  for (let y = 1; y <= years; y++) {
    let i = 0;
    for (let m = 0; m < 12; m++) {
      const mi = balance * r;
      i += mi;
      balance -= pay - mi;
    }
    interest.push({ x: `${y}`, y: Math.round(i) });
    principalPaid.push({ x: `${y}`, y: Math.round(pay * 12 - i) });
  }

  const totalInterest = Math.round(pay * years * 12 - principal);
  return { pay: Math.round(pay), totalInterest, interest, principalPaid };
}

export const usd = (n: number) =>
  n >= 10_000 ? `$${Math.round(n / 1000)}k` : `$${n.toLocaleString("en-US")}`;
