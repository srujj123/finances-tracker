import type { Account, Transaction } from "../types";

interface Props {
  transactions: Transaction[];
  accounts: Account[];
}

export default function TransactionTable({ transactions, accounts }: Props) {
  const cardName = (id: number) =>
    accounts.find((a) => a.id === id)?.nickname ?? "Unknown card";

  return (
    <table>
      <caption>Transactions</caption>
      <thead>
        <tr>
          <th scope="col">Date</th>
          <th scope="col">Description</th>
          <th scope="col">Category</th>
          <th scope="col">Card</th>
          <th scope="col">Amount</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((t) => (
          <tr key={t.id}>
            <td>{t.date}</td>
            <td>{t.description}</td>
            <td>{t.category}</td>
            <td>{cardName(t.accountId)}</td>
            <td>
              {t.type === "EXPENSE" ? "-" : "+"}${t.amount.toFixed(2)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}