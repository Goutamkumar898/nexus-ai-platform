package com.nexus.ecommerce.repository;

import com.nexus.ecommerce.entity.Product;
import com.nexus.ecommerce.entity.Recommendation;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategoryOrderByAiScoreDesc(String category);
}

