const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// ==================== 1. API PRODUK ====================

// Ambil semua produk
app.get('/api/products', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM products ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Tambah produk baru (Admin)
app.post('/api/products', async (req, res) => {
  const { name, category, sub_category, color, price, stock, description, image_url, badge } = req.body;
  try {
    const [result] = await db.query(
      `INSERT INTO products (name, category, sub_category, color, price, stock, description, image_url, badge)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, category, sub_category || category, color, price, stock, description, image_url, badge || null]
    );
    res.status(201).json({ id: result.insertId, message: 'Produk berhasil ditambahkan' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Edit produk (Admin)
app.put('/api/products/:id', async (req, res) => {
  const { id } = req.params;
  const { name, category, sub_category, color, price, stock, description, image_url, badge } = req.body;
  try {
    await db.query(
      `UPDATE products SET name=?, category=?, sub_category=?, color=?, price=?, stock=?, description=?, image_url=?, badge=?
       WHERE id=?`,
      [name, category, sub_category || category, color, price, stock, description, image_url, badge || null, id]
    );
    res.json({ message: 'Produk berhasil diperbarui' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Hapus produk (Admin)
app.delete('/api/products/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ message: 'Produk berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== 2. API PESANAN & CHECKOUT ====================

// Ambil semua pesanan beserta detail produknya
app.get('/api/orders', async (req, res) => {
  try {
    const [orders] = await db.query('SELECT * FROM orders ORDER BY created_at DESC');
    for (let order of orders) {
      const [items] = await db.query(
        `SELECT oi.*, p.name AS product_name, p.price 
         FROM order_items oi 
         JOIN products p ON oi.product_id = p.id 
         WHERE oi.order_id = ?`,
        [order.id]
      );
      order.items = items;
    }
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Buat pesanan baru & kurangi stok otomatis
app.post('/api/orders', async (req, res) => {
  const { buyer_name, phone, address, payment_method, notes, total_amount, items } = req.body;
  const conn = await db.getConnection();

  try {
    await conn.beginTransaction();

    const orderCode = 'LMN-' + Date.now().toString().slice(-6);
    const [orderResult] = await conn.query(
      `INSERT INTO orders (order_code, buyer_name, phone, address, payment_method, notes, total_amount, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'Pending')`,
      [orderCode, buyer_name, phone, address, payment_method, notes, total_amount]
    );

    const orderId = orderResult.insertId;

    for (const item of items) {
      await conn.query(
        `INSERT INTO order_items (order_id, product_id, selected_color, quantity, subtotal)
         VALUES (?, ?, ?, ?, ?)`,
        [orderId, item.id, item.selectedColor, item.qty, item.price * item.qty]
      );

      await conn.query(
        `UPDATE products SET stock = GREATEST(stock - ?, 0), sold_count = sold_count + ? WHERE id = ?`,
        [item.qty, item.qty, item.id]
      );
    }

    await conn.commit();
    res.status(201).json({ order_id: orderId, order_code: orderCode, message: 'Pesanan berhasil dibuat' });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    conn.release();
  }
});

// Update status pesanan (Pending / Lunas / Dikirim)
app.put('/api/orders/:id/status', async (req, res) => {
  const { status } = req.body;
  try {
    await db.query('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ message: 'Status pesanan diperbarui' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== 3. API PENGELUARAN & RINGKASAN KEUANGAN ====================

// Ambil semua pengeluaran
app.get('/api/expenses', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM expenses ORDER BY expense_date DESC, id DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Tambah pengeluaran baru
app.post('/api/expenses', async (req, res) => {
  const { title, category, amount, expense_date, notes } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO expenses (title, category, amount, expense_date, notes) VALUES (?, ?, ?, ?, ?)',
      [title, category, amount, expense_date, notes]
    );
    res.status(201).json({ id: result.insertId, message: 'Pengeluaran berhasil dicatat' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Ringkasan Keuangan & Laporan Admin
app.get('/api/finance/summary', async (req, res) => {
  try {
    const [[incomeRow]] = await db.query(
      `SELECT COALESCE(SUM(total_amount), 0) AS total_income FROM orders WHERE status IN ('Lunas', 'Dikirim', 'Pending')`
    );
    const [[expenseRow]] = await db.query(
      `SELECT COALESCE(SUM(amount), 0) AS total_expense FROM expenses`
    );
    const [[soldRow]] = await db.query(
      `SELECT COALESCE(SUM(quantity), 0) AS total_sold FROM order_items`
    );
    const [[topProduct]] = await db.query(
      `SELECT name, sold_count FROM products ORDER BY sold_count DESC LIMIT 1`
    );

    const totalIncome = Number(incomeRow.total_income);
    const totalExpense = Number(expenseRow.total_expense);

    res.json({
      total_income: totalIncome,
      total_expense: totalExpense,
      net_profit: totalIncome - totalExpense,
      total_sold: Number(soldRow.total_sold),
      top_product: topProduct ? topProduct.name : '-'
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server Lumina Scarf berjalan di http://localhost:${PORT}`);
});