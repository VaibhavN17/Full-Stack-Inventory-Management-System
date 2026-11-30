package com.inventory.system.dto;

import java.math.BigDecimal;

public class DashboardSummaryResponse {

    private long totalProducts;
    private long lowStockCount;
    private long outOfStockCount;
    private long inStockCount;
    private BigDecimal totalInventoryValue;

    public DashboardSummaryResponse() {
    }

    public DashboardSummaryResponse(long totalProducts, long lowStockCount, long outOfStockCount,
                                    long inStockCount, BigDecimal totalInventoryValue) {
        this.totalProducts = totalProducts;
        this.lowStockCount = lowStockCount;
        this.outOfStockCount = outOfStockCount;
        this.inStockCount = inStockCount;
        this.totalInventoryValue = totalInventoryValue != null ? totalInventoryValue : BigDecimal.ZERO;
    }

    public long getTotalProducts() {
        return totalProducts;
    }

    public void setTotalProducts(long totalProducts) {
        this.totalProducts = totalProducts;
    }

    public long getLowStockCount() {
        return lowStockCount;
    }

    public void setLowStockCount(long lowStockCount) {
        this.lowStockCount = lowStockCount;
    }

    public long getOutOfStockCount() {
        return outOfStockCount;
    }

    public void setOutOfStockCount(long outOfStockCount) {
        this.outOfStockCount = outOfStockCount;
    }

    public long getInStockCount() {
        return inStockCount;
    }

    public void setInStockCount(long inStockCount) {
        this.inStockCount = inStockCount;
    }

    public BigDecimal getTotalInventoryValue() {
        return totalInventoryValue;
    }

    public void setTotalInventoryValue(BigDecimal totalInventoryValue) {
        this.totalInventoryValue = totalInventoryValue;
    }
}
