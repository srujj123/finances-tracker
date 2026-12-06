package com.financetracker.backend.summary;

import java.math.BigDecimal;
import java.util.List;

public record Summary(String month, BigDecimal totalIncome, BigDecimal totalExpenses,
                      List<CategoryTotal> byCategory) {
}