package com.billcrafter.business;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BusinessProfileRepository extends JpaRepository<BusinessProfile, String> {
    List<BusinessProfile> findByUserIdAndArchivedFalseOrderByCreatedAtDesc(String userId);

    @Query("SELECT b FROM BusinessProfile b WHERE b.id = :id AND b.user.id = :userId AND b.archived = false")
    Optional<BusinessProfile> findByIdAndUserId(@Param("id") String id, @Param("userId") String userId);

    boolean existsByIdAndUserId(String id, String userId);
}
