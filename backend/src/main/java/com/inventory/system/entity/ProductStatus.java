package com.inventory.system.entity;

public enum ProductStatus {
    IN_STOCK,
    LOW_STOCK,
    OUT_OF_STOCK;

    public static ProductStatus calculateStatus(int quantity) {
        if (quantity <= 0) {
            return OUT_OF_STOCK;
        } else if (quantity <= 10) {
            return LOW_STOCK;
        } else {
            return IN_STOCK;
        }
    }
}
