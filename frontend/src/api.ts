import type { Account, Summary, Transaction } from "./types";

const BASE_URL = "http://localhost:8080/api";

interface TransactionPage {
  items: Transaction[];
  page: number;
  size: number;
  totalItems: number;
}

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`);
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export const fetchAccounts = () => getJson<Account[]>("/accounts");

export const fetchTransactions = (accountId: number | null) =>
  getJson<TransactionPage>(
    accountId === null ? "/transactions" : `/transactions?accountId=${accountId}`
  );

export const fetchSummary = (month: string, accountId: number | null) =>
  getJson<Summary>(
    `/summary?month=${month}` + (accountId === null ? "" : `&accountId=${accountId}`)
  );