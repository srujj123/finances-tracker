import type { Summary } from "../types";

interface Props {
  summary: Summary;
}

const money = (n: number) => `$${n.toFixed(2)}`;

export default function MonthlySummary({ summary }: Props) {
  const largest = Math.max(...summary.byCategory.map((c) => c.total), 1);

  return (
    <section aria-labelledby="summary-heading">
      <h2 id="summary-heading">Summary for {summary.month}</h2>
      <p>Income: {money(summary.totalIncome)}</p>
      <p>Expenses: {money(summary.totalExpenses)}</p>
      <ul>
        {summary.byCategory.map((c) => (
          <li key={c.category}>
            <span>
              {c.category}: {money(c.total)}
            </span>
            <div
              aria-hidden="true"
              style={{
                width: `${(c.total / largest) * 100}%`,
                height: 8,
                background: "#2563eb",
              }}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}