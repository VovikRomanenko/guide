import type { Article } from "@/lib/schemas";
import type { Answer } from "@/lib/types";
import { answerOf, answered } from "../answers";
import { amortization, usd } from "../amortization";

const priceFrom = (range: string) =>
  range.includes("400k") ? 550_000 : range.includes("Under") ? 180_000 : 300_000;

export function mortgageArticle(answers: Answer[]): Article {
  const price = priceFrom(answerOf(answers, "numbers"));
  const loan = price * 0.8;
  const newbie = answered(answers, "level", "new");
  const y30 = amortization(loan, 6.5, 30);
  const y15 = amortization(loan, 6, 15);

  return {
    title: `How a mortgage works — on a ${usd(price)} home`,
    tldr: `You borrow ${usd(loan)} and repay about ${usd(y30.pay)} a month for 30 years. Early payments are mostly interest; later ones mostly pay off the loan.`,
    readingMinutes: 5,
    personalization: [
      `Numbers use a ${usd(price)} home with 20% down`,
      newbie ? "Every term explained in plain words" : "Skips the basics you know",
    ],
    safety: { level: "caution", title: "Illustration, not financial advice", actions: ["Real rates and fees depend on your lender and credit"] },
    blocks: [
      {
        type: "keyNumbers",
        items: [
          { value: usd(loan), label: "you borrow" },
          { value: usd(y30.pay), label: "per month" },
          { value: usd(y30.totalInterest), label: "interest over 30 years" },
        ],
      },
      { type: "prose", md: "A mortgage is a loan where **the home itself is the guarantee**. Each month you pay a fixed amount: part is the bank's fee (**interest**), part reduces what you owe (**principal**)." },
      {
        type: "chart",
        kind: "area",
        title: "Each year: interest vs principal",
        xLabel: "Year",
        yLabel: "USD",
        series: [
          { name: "Interest", points: y30.interest },
          { name: "Principal", points: y30.principalPaid },
        ],
        note: "Until the lines cross, most of every payment goes to the bank, not your home.",
      },
      {
        type: "diagram",
        title: "Where each payment goes",
        mermaid: "flowchart LR\n  P[Monthly payment] --> I[Interest: bank fee]\n  P --> Pr[Principal]\n  Pr --> E[Your equity grows]",
        caption: null,
      },
      {
        type: "compare",
        title: "15 vs 30 years",
        options: [
          { name: "15 years", verdict: "If the payment fits", pros: [`Interest ${usd(y15.totalInterest)}`, "Debt-free sooner"], cons: [`${usd(y15.pay)} a month`] },
          { name: "30 years", verdict: "Most first-time buyers", pros: [`${usd(y30.pay)} a month`, "More breathing room"], cons: [`Interest ${usd(y30.totalInterest)}`] },
        ],
      },
      { type: "callout", tone: "tip", title: "APR ≠ rate", text: "APR adds the fees on top of the interest rate. Compare offers by APR." },
    ],
  };
}
