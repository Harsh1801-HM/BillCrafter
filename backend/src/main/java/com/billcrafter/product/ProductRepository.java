package com.billcrafter.product;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, String> {

    @Query("SELECT p FROM Product p WHERE p.business.id = :businessId AND p.archived = false " +
            "AND (:search IS NULL OR LOWER(p.name) LIKE LOWER(CONCAT('%', :search, '%')) " +
            "OR LOWER(p.sku) LIKE LOWER(CONCAT('%', :search, '%')) " +
            "OR LOWER(p.description) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<Product> searchProducts(
            @Param("businessId") String businessId,
            @Param("search") String search,
            Pageable pageable);

    @Query("SELECT p FROM Product p WHERE p.id = :productId AND p.business.id = :businessId AND p.archived = false")
    Optional<Product> findByIdAndBusinessId(
            @Param("productId") String productId,
            @Param("businessId") String businessId);

    boolean existsByBusinessIdAndSkuAndArchivedFalse(String businessId, String sku);

    boolean existsByBusinessIdAndSkuAndIdNotAndArchivedFalse(String businessId, String sku, String id);

    long countByBusinessIdAndArchivedFalse(String businessId);
}
