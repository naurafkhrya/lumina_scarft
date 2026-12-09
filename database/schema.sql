CREATE DATABASE IF NOT EXISTS lumina_scarf;
USE lumina_scarf;

-- Tabel Produk
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category ENUM('Segi Empat', 'Pashmina', 'Bergo') NOT NULL,
    sub_category VARCHAR(100) NOT NULL,
    color VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    description TEXT,
    image_url VARCHAR(500),
    badge VARCHAR(50) DEFAULT NULL,
    rating DECIMAL(2, 1) DEFAULT 5.0,
    sold_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel Pesanan & Pembeli
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_code VARCHAR(30) NOT NULL UNIQUE,
    buyer_name VARCHAR(150) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    address TEXT NOT NULL,
    payment_method VARCHAR(50) NOT NULL,
    notes TEXT,
    total_amount DECIMAL(12, 2) NOT NULL,
    status ENUM('Pending', 'Lunas', 'Dikirim') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel Detail Item Pesanan
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    selected_color VARCHAR(50) NOT NULL,
    quantity INT NOT NULL,
    subtotal DECIMAL(12, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT
);

-- Tabel Pencatatan Pengeluaran Toko
CREATE TABLE IF NOT EXISTS expenses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    category VARCHAR(100) NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,
    expense_date DATE NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Data Awal Produk (Harga Rp20.000 - Rp45.000)
INSERT INTO products (name, category, sub_category, color, price, stock, description, image_url, badge, rating, sold_count) VALUES
('Segi Empat Voal Premium', 'Segi Empat', 'Segi Empat Voal', 'Cream,Dusty Pink,Mocca,Sage', 27000, 45, 'Bahan voal ultrafine lembut, mudah dibentuk, tegak di dahi, tidak menerawang, dan adem dipakai seharian.', 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80', 'Best Seller', 4.9, 128),
('Segi Empat Polycotton Bella', 'Segi Empat', 'Segi Empat Polycotton', 'Beige,Nude,Hitam,Mocca', 25000, 60, 'Polycotton halus dengan serat rapat, jatuh rapi, ringan, dan cocok untuk aktivitas kuliah maupun kerja.', 'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?auto=format&fit=crop&w=600&q=80', 'Best Seller', 4.8, 210),
('Segi Empat Katun Paris Jadul', 'Segi Empat', 'Segi Empat Katun Paris', 'Cream,Putih,Dusty Pink,Abu Muda', 20000, 80, 'Katun Paris klasik yang ringan, adem, menyerap keringat, dan sangat nyaman untuk pemakaian harian.', 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80', NULL, 4.7, 95),
('Pashmina Viscose Shawl', 'Pashmina', 'Pashmina Viscose', 'Beige,Dusty Pink,Olive,Mocca', 35000, 35, 'Pashmina bahan viscose premium dengan tekstur lembut, flowy, dan memberikan kesan mewah tanpa licin.', 'frontend/images/pashmina_pink.jpeg', 'New Arrival', 4.9, 64),
('Pashmina Kaos Rayon', 'Pashmina', 'Pashmina Kaos', 'Hitam,Mocca,Cream,Grey', 30000, 50, 'Bahan kaos rayon super stretch, dingin di kulit, mengikuti bentuk wajah tanpa perlu banyak jarum pentul.', 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=600&q=80', 'Best Seller', 4.9, 150),
('Pashmina Silk Satin', 'Pashmina', 'Pashmina Silk', 'Champagne,Dusty Pink,Rose Gold,Sage', 40000, 25, 'Pashmina silk dengan kilau doff elegan, bagian dalam matte sehingga tidak licin, ideal untuk acara formal.', 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=600&q=80', 'New Arrival', 5.0, 42),
('Pashmina Ceruty Babydoll', 'Pashmina', 'Pashmina Ceruty Babydoll', 'Cream,Beige,Nude,Hitam', 35000, 55, 'Ceruty babydoll bertekstur pasir halus, jatuh anggun, dan mudah dikreasikan berbagai gaya.', 'https://pin.it/2InOuOSg1', 'Best Seller', 4.8, 175),
('Bergo Berpad Daily', 'Bergo', 'Bergo Berpad', 'Mocca,Hitam,Navy,Dusty Pink', 30000, 40, 'Bergo instan dengan busa pad antem yang membentuk wajah tampak tirus, bahan jersey premium adem.', 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80', NULL, 4.8, 88),
('Bergo Non-Pad Melayu', 'Bergo', 'Bergo Non-Pad', 'Cream,Beige,Mocca,Cokelat Susu', 25000, 50, 'Bergo tanpa pad dengan jahitan rapi di bagian wajah, praktis dipakai langsung rapi untuk santai di rumah.', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80', NULL, 4.7, 73),
('Bergo Sport Active', 'Bergo', 'Bergo Sport', 'Hitam,Abu Tua,Navy,Dusty Pink', 35000, 38, 'Bergo ukuran pendek khusus olahraga, menyerap keringat dengan cepat dan tetap rapi saat bergerak aktif.', 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=600&q=80', 'New Arrival', 4.9, 51),
('Bergo Bertali & Zipper', 'Bergo', 'Bergo Bertali / Zipper', 'Beige,Mocca,Hitam,Dusty Pink', 40000, 30, 'Dilengkapi tali belakang dan resleting dagu fleksibel sehingga ukuran lingkar wajah bisa disesuaikan.', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80', 'New Arrival', 4.9, 39),
('Bergo Syari Jumbo', 'Bergo', 'Bergo Syari', 'Mocca,Cream,Hitam,Maroon', 45000, 28, 'Bergo syari ukuran panjang menutup dada dan punggung dengan sempurna, bahan adem dan tidak menerawang.', 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80', 'Best Seller', 5.0, 112);

-- Data Awal Transaksi Contoh
INSERT INTO orders (order_code, buyer_name, phone, address, payment_method, notes, total_amount, status) VALUES
('LMN-2026001', 'Aisyah Putri', '081234567890', 'Jl. Melati No. 12, Semarang', 'Transfer Bank BCA', 'Tolong packing rapi ya kak', 89000, 'Lunas'),
('LMN-2026002', 'Nabila Rahma', '085712345678', 'Jl. Sudirman Kav. 45, Jakarta Selatan', 'QRIS / E-Wallet', '-', 75000, 'Dikirim');

INSERT INTO order_items (order_id, product_id, selected_color, quantity, subtotal) VALUES
(1, 1, 'Dusty Pink', 2, 54000),
(1, 4, 'Beige', 1, 35000),
(2, 6, 'Champagne', 1, 40000),
(2, 7, 'Cream', 1, 35000);

-- Data Awal Pengeluaran Toko
INSERT INTO expenses (title, category, amount, expense_date, notes) VALUES
('Restock Bahan Voal & Ceruty', 'Stok Produk', 450000, '2026-11-25', 'Supplier Tekstil Bandung'),
('Plastik Polymailer & Thank You Card', 'Packing', 85000, '2026-11-27', '100 pcs kemasan estetik'),
('Iklan Instagram & TikTok Ads', 'Marketing', 120000, '2026-11-29', 'Promosi koleksi akhir bulan');