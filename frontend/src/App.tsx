import { useEffect, useState } from "react";
import { fetchAccounts, fetchSummary, fetchTransactions } from "./api";
import MonthlySummary from "./components/MonthlySummary";
import TransactionTable from "./components/TransactionTable";
import type { Account, Summary, Transaction } from "./types";

export default function App() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [selectedAccountId, setSelectedAccountId] = useState<number | null>(null);
  const [month, setMonth] = useState("2026-11");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAccounts()
      .then(setAccounts)
      .catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    fetchTransactions(selectedAccountId)
      .then((page) => setTransactions(page.items))
      .catch((e) => setError(e.message));
  }, [selectedAccountId]);

  useEffect(() => {
    fetchSummary(month, selectedAccountId)
      .then(setSummary)
      .catch((e) => setError(e.message));
  }, [month, selectedAccountId]);

    return (
    <main>
      <h1>Finance Tracker</h1>

      {error && (
        <p role="alert" className="error">
          Something went wrong: {error}
        </p>
      )}

      <div className="filters">
        <div className="field">
          <label htmlFor="month-filter">Month</label>
          <input
            id="month-filter"
            type="month"
            value={month}
            onChange={(e) => {
              if (e.target.value) setMonth(e.target.value);
            }}
          />
        </div>

        <div className="field">
          <label htmlFor="card-filter">Card</label>
          <select
            id="card-filter"
            value={selectedAccountId ?? ""}
            onChange={(e) =>
              setSelectedAccountId(e.target.value === "" ? null : Number(e.target.value))
            }
          >
            <option value="">All cards</option>
            {accounts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.nickname} (ending {a.lastFour})
              </option>
            ))}
          </select>
        </div>
      </div>

      {summary && <MonthlySummary summary={summary} />}
      <TransactionTable transactions={transactions} accounts={accounts} />
    </main>
  );
}