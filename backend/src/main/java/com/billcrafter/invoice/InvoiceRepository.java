package com.billcrafter.invoice;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InvoiceRepository extends JpaRepository<Invoice, String> {

    @Query("SELECT i FROM Invoice i WHERE i.business.id = :businessId AND i.archived = false ORDER BY i.createdAt DESC")
    List<Invoice> findTop5RecentInvoices(@Param("businessId") String businessId, Pageable pageable);

    @Query("SELECT i FROM Invoice i WHERE i.business.id = :businessId AND i.archived = false")
    Page<Invoice> findByBusinessId(@Param("businessId") String businessId, Pageable pageable);

    Optional<Invoice> findByIdAndBusinessId(String id, String businessId);

    long countByBusinessIdAndArchivedFalse(String businessId);
}
