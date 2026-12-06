package com.financetracker.backend.transaction;

import java.util.List;

public record TransactionPage(List<Transaction> items, int page, int size, long totalItems) {
}