package com.financetracker.backend.config;

import com.financetracker.backend.account.Account;
import com.financetracker.backend.account.AccountRepository;
import com.financetracker.backend.account.AccountType;
import com.financetracker.backend.transaction.Transaction;
import com.financetracker.backend.transaction.TransactionRepository;
import com.financetracker.backend.transaction.TransactionType;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DevDataSeeder {

    @Bean
    CommandLineRunner seed(AccountRepository accounts, TransactionRepository transactions) {
        return args -> {
            if (accounts.count() > 0) {
                return;
            }

            Account debit = accounts.save(
                    newAccount("Everyday Debit", AccountType.DEBIT, "1042", null));
            Account credit = accounts.save(
                    newAccount("Travel Credit", AccountType.CREDIT, "4821", new BigDecimal("5000.00")));

            transactions.saveAll(List.of(
                    newTransaction(credit, TransactionType.EXPENSE, "42.50", "Groceries", "2026-12-01", "Kroger"),
                    newTransaction(debit, TransactionType.EXPENSE, "28.40", "Dining", "2026-11-29", "Chipotle"),
                    newTransaction(credit, TransactionType.EXPENSE, "64.15", "Transport", "2026-11-25", "Uber"),
                    newTransaction(credit, TransactionType.EXPENSE, "118.90", "Groceries", "2026-11-20", "Aldi"),
                    newTransaction(debit, TransactionType.INCOME, "640.00", "Paycheck", "2026-11-15", "Biweekly pay"),
                    newTransaction(credit, TransactionType.EXPENSE, "52.30", "Dining", "2026-11-12", "Panera"),
                    newTransaction(debit, TransactionType.EXPENSE, "1100.00", "Rent", "2026-11-01", "November rent"),
                    newTransaction(debit, TransactionType.INCOME, "640.00", "Paycheck", "2026-11-01", "Biweekly pay")));
        };
    }

    private static Account newAccount(String nickname, AccountType type, String lastFour,
                                      BigDecimal creditLimit) {
        Account account = new Account();
        account.setNickname(nickname);
        account.setType(type);
        account.setLastFour(lastFour);
        account.setCreditLimit(creditLimit);
        return account;
    }

    private static Transaction newTransaction(Account account, TransactionType type, String amount,
                                              String category, String date, String description) {
        Transaction transaction = new Transaction();
        transaction.setAccountId(account.getId());
        transaction.setType(type);
        transaction.setAmount(new BigDecimal(amount));
        transaction.setCategory(category);
        transaction.setDate(LocalDate.parse(date));
        transaction.setDescription(description);
        return transaction;
    }
}