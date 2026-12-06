package com.financetracker.backend.summary;

import com.financetracker.backend.transaction.TransactionRepository;
import com.financetracker.backend.transaction.TransactionType;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeParseException;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/summary")
public class SummaryController {

    private final TransactionRepository repository;

    public SummaryController(TransactionRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public Summary summary(@RequestParam String month,
                           @RequestParam(required = false) Long accountId) {
        YearMonth yearMonth;
        try {
            yearMonth = YearMonth.parse(month);
        } catch (DateTimeParseException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "month must look like 2026-12");
        }

        LocalDate start = yearMonth.atDay(1);
        LocalDate end = yearMonth.atEndOfMonth();

        BigDecimal income = orZero(repository.sumByType(TransactionType.INCOME, start, end, accountId));
        BigDecimal expenses = orZero(repository.sumByType(TransactionType.EXPENSE, start, end, accountId));

        return new Summary(month, income, expenses,
                repository.expensesByCategory(start, end, accountId));
    }

    private static BigDecimal orZero(BigDecimal value) {
        return value == null ? BigDecimal.ZERO : value;
    }
}