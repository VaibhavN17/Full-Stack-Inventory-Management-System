package com.inventory.system.repository;

import com.inventory.system.entity.Product;
import com.inventory.system.entity.ProductStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    List<Product> findByUserIdOrderByUpdatedAtDesc(Long userId);

    Optional<Product> findByIdAndUserId(Long id, Long userId);

    boolean existsBySku(String sku);

    boolean existsBySkuAndIdNot(String sku, Long id);

    @Query("""
        SELECT p FROM Product p
        WHERE p.user.id = :userId
          AND (:search IS NULL OR :search = '' OR LOWER(p.name) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(p.sku) LIKE LOWER(CONCAT('%', :search, '%')))
          AND (:category IS NULL OR :category = '' OR LOWER(p.category) = LOWER(:category))
          AND (:status IS NULL OR p.status = :status)
        ORDER BY p.updatedAt DESC
    """)
    List<Product> searchProducts(
        @Param("userId") Long userId,
        @Param("search") String search,
        @Param("category") String category,
        @Param("status") ProductStatus status
    );

    long countByUserId(Long userId);

    long countByUserIdAndStatus(Long userId, ProductStatus status);

    @Query("SELECT COALESCE(SUM(p.quantity * p.price), 0) FROM Product p WHERE p.user.id = :userId")
    BigDecimal calculateTotalInventoryValue(@Param("userId") Long userId);
}
