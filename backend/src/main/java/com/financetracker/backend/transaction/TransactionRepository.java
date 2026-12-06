package com.financetracker.backend.transaction;
import com.financetracker.backend.summary.CategoryTotal;
import com.financetracker.backend.transaction.TransactionType;
import java.math.BigDecimal;
import java.util.List;
import java.time.LocalDate;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    @Query("""
        select t from Transaction t
        where (:accountId is null or t.accountId = :accountId)
          and (:category is null or t.category = :category)
          and (:fromDate is null or t.date >= :fromDate)
          and (:toDate is null or t.date <= :toDate)
        order by t.date desc, t.id desc
        """)
    Page<Transaction> search(
            @Param("accountId") Long accountId,
            @Param("category") String category,
            @Param("fromDate") LocalDate fromDate,
            @Param("toDate") LocalDate toDate,
            Pageable pageable);
        @Query("""
        select sum(t.amount) from Transaction t
        where t.type = :type
          and t.date >= :start and t.date <= :end
          and (:accountId is null or t.accountId = :accountId)
        """)
    BigDecimal sumByType(@Param("type") TransactionType type,
                         @Param("start") LocalDate start,
                         @Param("end") LocalDate end,
                         @Param("accountId") Long accountId);

    @Query("""
        select new com.financetracker.backend.summary.CategoryTotal(t.category, sum(t.amount))
        from Transaction t
        where t.type = com.financetracker.backend.transaction.TransactionType.EXPENSE
          and t.date >= :start and t.date <= :end
          and (:accountId is null or t.accountId = :accountId)
        group by t.category
        order by sum(t.amount) desc
        """)
    List<CategoryTotal> expensesByCategory(@Param("start") LocalDate start,
                                           @Param("end") LocalDate end,
                                           @Param("accountId") Long accountId);
}