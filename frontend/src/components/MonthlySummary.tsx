import type { Summary } from "../types";

interface Props {
  summary: Summary;
}

const money = (n: number) => `$${n.toFixed(2)}`;

export default function MonthlySummary({ summary }: Props) {
  const largest = Math.max(...summary.byCategory.map((c) => c.total), 1);

    return (
    <section className="card" aria-labelledby="summary-heading">
      <h2 id="summary-heading">Summary for {summary.month}</h2>

      <dl className="totals">
        <div>
          <dt>Income</dt>
          <dd>{money(summary.totalIncome)}</dd>
        </div>
        <div>
          <dt>Expenses</dt>
          <dd>{money(summary.totalExpenses)}</dd>
        </div>
      </dl>

      {summary.byCategory.length === 0 && <p>No expenses this month.</p>}

      <ul className="categories">
        {summary.byCategory.map((c) => (
          <li key={c.category}>
            <div className="category-row">
              <span>{c.category}</span>
              <span>{money(c.total)}</span>
            </div>
            <div
              className="bar"
              aria-hidden="true"
              style={{ width: `${(c.total / largest) * 100}%` }}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}