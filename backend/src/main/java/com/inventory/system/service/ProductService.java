package com.inventory.system.service;

import com.inventory.system.dto.DashboardSummaryResponse;
import com.inventory.system.dto.ProductRequest;
import com.inventory.system.dto.ProductResponse;
import com.inventory.system.entity.Product;
import com.inventory.system.entity.ProductStatus;
import com.inventory.system.entity.User;
import com.inventory.system.exception.DuplicateResourceException;
import com.inventory.system.exception.ResourceNotFoundException;
import com.inventory.system.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final AuthService authService;

    public ProductService(ProductRepository productRepository, AuthService authService) {
        this.productRepository = productRepository;
        this.authService = authService;
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> getProducts(String search, String category, ProductStatus status) {
        User currentUser = authService.getAuthenticatedUser();

        String trimmedSearch = (search != null && !search.trim().isEmpty()) ? search.trim() : null;
        String trimmedCategory = (category != null && !category.trim().isEmpty()) ? category.trim() : null;

        List<Product> products = productRepository.searchProducts(
                currentUser.getId(),
                trimmedSearch,
                trimmedCategory,
                status
        );

        return products.stream().map(this::mapToResponse).toList();
    }

    @Transactional(readOnly = true)
    public ProductResponse getProductById(Long id) {
        User currentUser = authService.getAuthenticatedUser();
        Product product = productRepository.findByIdAndUserId(id, currentUser.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        return mapToResponse(product);
    }

    @Transactional
    public ProductResponse createProduct(ProductRequest request) {
        User currentUser = authService.getAuthenticatedUser();

        String sku = request.getSku().trim().toUpperCase();
        if (productRepository.existsBySku(sku)) {
            throw new DuplicateResourceException("Product with SKU '" + sku + "' already exists");
        }

        Product product = new Product();
        product.setSku(sku);
        product.setName(request.getName().trim());
        product.setCategory(request.getCategory().trim());
        product.setQuantity(request.getQuantity());
        product.setPrice(request.getPrice());
        product.setUser(currentUser);
        product.calculateAndSetStatus();

        Product savedProduct = productRepository.save(product);
        return mapToResponse(savedProduct);
    }

    @Transactional
    public ProductResponse updateProduct(Long id, ProductRequest request) {
        User currentUser = authService.getAuthenticatedUser();

        Product product = productRepository.findByIdAndUserId(id, currentUser.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        String sku = request.getSku().trim().toUpperCase();
        if (productRepository.existsBySkuAndIdNot(sku, id)) {
            throw new DuplicateResourceException("Product with SKU '" + sku + "' already exists");
        }

        product.setSku(sku);
        product.setName(request.getName().trim());
        product.setCategory(request.getCategory().trim());
        product.setQuantity(request.getQuantity());
        product.setPrice(request.getPrice());
        product.calculateAndSetStatus();

        Product updatedProduct = productRepository.save(product);
        return mapToResponse(updatedProduct);
    }

    @Transactional
    public void deleteProduct(Long id) {
        User currentUser = authService.getAuthenticatedUser();

        Product product = productRepository.findByIdAndUserId(id, currentUser.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        productRepository.delete(product);
    }

    @Transactional(readOnly = true)
    public DashboardSummaryResponse getDashboardSummary() {
        User currentUser = authService.getAuthenticatedUser();
        Long userId = currentUser.getId();

        long totalProducts = productRepository.countByUserId(userId);
        long lowStockCount = productRepository.countByUserIdAndStatus(userId, ProductStatus.LOW_STOCK);
        long outOfStockCount = productRepository.countByUserIdAndStatus(userId, ProductStatus.OUT_OF_STOCK);
        long inStockCount = productRepository.countByUserIdAndStatus(userId, ProductStatus.IN_STOCK);
        BigDecimal totalValue = productRepository.calculateTotalInventoryValue(userId);

        return new DashboardSummaryResponse(
                totalProducts,
                lowStockCount,
                outOfStockCount,
                inStockCount,
                totalValue
        );
    }

    private ProductResponse mapToResponse(Product product) {
        return new ProductResponse(
                product.getId(),
                product.getSku(),
                product.getName(),
                product.getCategory(),
                product.getQuantity(),
                product.getPrice(),
                product.getStatus(),
                product.getCreatedAt(),
                product.getUpdatedAt()
        );
    }
}
