import { useState } from "react";
import summaryData from "./mocks/summary.json";
import MonthlySummary from "./components/MonthlySummary";
import type { Account, Summary, Transaction } from "./types";
import transactionData from "./mocks/transactions.json";
import accountData from "./mocks/accounts.json";
import TransactionTable from "./components/TransactionTable";

export default function App() {
  const [selectedAccountId, setSelectedAccountId] = useState<number | null>(null);

  const transactions = transactionData.items as Transaction[];
  const accounts = accountData as Account[];
  const summary = summaryData as Summary;

  const visibleTransactions =
    selectedAccountId === null
      ? transactions
      : transactions.filter((t) => t.accountId === selectedAccountId);

  return (
    <main>
      <h1>Finance Tracker</h1>
      <MonthlySummary summary={summary} />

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

      <TransactionTable transactions={visibleTransactions} accounts={accounts} />
    </main>
  );
}