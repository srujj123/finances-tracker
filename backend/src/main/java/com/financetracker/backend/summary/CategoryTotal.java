package com.financetracker.backend.summary;

import java.math.BigDecimal;

public record CategoryTotal(String category, BigDecimal total) {
}