export type TransactionType = "EXPENSE" | "INCOME";

export interface Transaction {
  id: number;
  accountId: number;
  type: TransactionType;
  amount: number;
  category: string;
  date: string;
  description?: string;
}

export interface Account {
  id: number;
  nickname: string;
  type: "CREDIT" | "DEBIT";
  lastFour: string;
  creditLimit: number | null;
}

export interface CategoryTotal {
  category: string;
  total: number;
}

export interface Summary {
  month: string;
  totalIncome: number;
  totalExpenses: number;
  byCategory: CategoryTotal[];
}