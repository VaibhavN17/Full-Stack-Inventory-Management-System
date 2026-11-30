USE inventory_db;

DELETE FROM products;

INSERT INTO products (sku, name, category, quantity, price, status, user_id, created_at, updated_at) VALUES
('SKU-APL-MBP16', 'Apple MacBook Pro 16" M3 Max (36GB/1TB)', 'Electronics', 28, 3499.00, 'IN_STOCK', 1, NOW(), NOW()),
('SKU-DELL-U2723', 'Dell UltraSharp 27" 4K USB-C Hub Monitor', 'Peripherals', 42, 589.99, 'IN_STOCK', 1, NOW(), NOW()),
('SKU-LOGI-MXM3S', 'Logitech MX Master 3S Performance Mouse', 'Peripherals', 64, 99.99, 'IN_STOCK', 1, NOW(), NOW()),
('SKU-KEY-Q3PRO', 'Keychron Q3 Pro Wireless Custom Keyboard', 'Peripherals', 19, 214.50, 'IN_STOCK', 1, NOW(), NOW()),
('SKU-SNY-WH1000', 'Sony WH-1000XM5 Noise-Canceling Headphones', 'Audio', 35, 399.00, 'IN_STOCK', 1, NOW(), NOW()),
('SKU-HM-AERNC', 'Herman Miller Aeron Ergonomic Chair (Size B)', 'Furniture', 8, 1495.00, 'LOW_STOCK', 1, NOW(), NOW()),
('SKU-UBI-UDMP', 'Ubiquiti UniFi Dream Machine Pro Gateway', 'Networking', 5, 379.00, 'LOW_STOCK', 1, NOW(), NOW()),
('SKU-SS-990P2T', 'Samsung 990 PRO 2TB PCIe 4.0 NVMe SSD', 'Storage', 6, 179.99, 'LOW_STOCK', 1, NOW(), NOW()),
('SKU-APL-IP15P', 'Apple iPhone 15 Pro Max 256GB Titanium', 'Electronics', 4, 1199.00, 'LOW_STOCK', 1, NOW(), NOW()),
('SKU-APC-SMT15', 'APC Smart-UPS 1500VA LCD Battery Backup', 'Infrastructure', 3, 649.00, 'LOW_STOCK', 1, NOW(), NOW()),
('SKU-CAL-TS4', 'CalDigit TS4 Thunderbolt 4 18-Port Dock', 'Accessories', 0, 399.99, 'OUT_OF_STOCK', 1, NOW(), NOW()),
('SKU-NV-RTX4090', 'NVIDIA GeForce RTX 4090 24GB GDDR6X', 'Hardware', 0, 1599.99, 'OUT_OF_STOCK', 1, NOW(), NOW()),
('SKU-ELG-SPRO', 'Elgato Stream Deck XL 32 Studio Controller', 'Accessories', 0, 249.99, 'OUT_OF_STOCK', 1, NOW(), NOW()),
('SKU-SHR-SM7B', 'Shure SM7B Vocal Studio Dynamic Microphone', 'Audio', 14, 399.00, 'IN_STOCK', 1, NOW(), NOW()),
('SKU-ANK-P737', 'Anker 737 GaNPrime 140W Fast Power Bank', 'Accessories', 52, 149.99, 'IN_STOCK', 1, NOW(), NOW()),
('SKU-LG-C342', 'LG 42" C3 OLED evo 4K Smart Gaming TV', 'Displays', 11, 899.99, 'IN_STOCK', 1, NOW(), NOW());

INSERT INTO products (sku, name, category, quantity, price, status, user_id, created_at, updated_at)
SELECT CONCAT('U2-', sku), name, category, quantity, price, status, 2, NOW(), NOW() FROM products WHERE user_id = 1;

SELECT user_id, COUNT(*) as items, SUM(quantity * price) as total_val FROM products GROUP BY user_id;
