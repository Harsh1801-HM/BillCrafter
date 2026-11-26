package com.billcrafter.customer;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, String> {

    @Query("SELECT c FROM Customer c WHERE c.business.id = :businessId AND c.archived = false " +
            "AND (:search IS NULL OR LOWER(c.name) LIKE LOWER(CONCAT('%', :search, '%')) " +
            "OR LOWER(c.email) LIKE LOWER(CONCAT('%', :search, '%')) " +
            "OR c.phone LIKE CONCAT('%', :search, '%'))")
    Page<Customer> searchCustomers(
            @Param("businessId") String businessId,
            @Param("search") String search,
            Pageable pageable);

    @Query("SELECT c FROM Customer c WHERE c.id = :customerId AND c.business.id = :businessId AND c.archived = false")
    Optional<Customer> findByIdAndBusinessId(
            @Param("customerId") String customerId,
            @Param("businessId") String businessId);

    long countByBusinessIdAndArchivedFalse(String businessId);
}
