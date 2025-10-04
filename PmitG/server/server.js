const express = require('express');
const cors = require('cors');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('uploads'));

// Initialize SQLite database
const db = new sqlite3.Database('./database.db', (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

// Initialize database tables
function initializeDatabase() {
  // Products table
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      image_url TEXT,
      category TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Orders table
  db.run(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_phone TEXT,
      total_amount REAL NOT NULL,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Order items table
  db.run(`
    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER,
      product_id INTEGER,
      quantity INTEGER NOT NULL,
      price REAL NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders (id),
      FOREIGN KEY (product_id) REFERENCES products (id)
    )
  `);

  // Insert sample data
  insertSampleData();
}

function insertSampleData() {
  const sampleProducts = [
    {
      name: 'Chocolate Pudding mit Gabel',
      description: 'Rich and creamy chocolate pudding served with our signature fork',
      price: 8.99,
      category: 'dessert',
      image_url: '/images/chocolate-pudding.jpg'
    },
    {
      name: 'Vanilla Bean Pudding',
      description: 'Smooth vanilla pudding made with real vanilla beans',
      price: 7.99,
      category: 'dessert',
      image_url: '/images/vanilla-pudding.jpg'
    },
    {
      name: 'Caramel Delight',
      description: 'Caramel pudding with a hint of sea salt',
      price: 9.49,
      category: 'dessert',
      image_url: '/images/caramel-pudding.jpg'
    }
  ];

  // Check if products already exist
  db.get('SELECT COUNT(*) as count FROM products', (err, row) => {
    if (err) {
      console.error('Error checking products:', err);
      return;
    }
    
    if (row.count === 0) {
      const stmt = db.prepare(`
        INSERT INTO products (name, description, price, category, image_url)
        VALUES (?, ?, ?, ?, ?)
      `);

      sampleProducts.forEach(product => {
        stmt.run([
          product.name,
          product.description,
          product.price,
          product.category,
          product.image_url
        ]);
      });

      stmt.finalize();
      console.log('Sample products inserted');
    }
  });
}

// Routes

// Get all products
app.get('/api/products', (req, res) => {
  db.all('SELECT * FROM products ORDER BY created_at DESC', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Get single product
app.get('/api/products/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM products WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }
    res.json(row);
  });
});

// Create new order
app.post('/api/orders', (req, res) => {
  const { customer_name, customer_email, customer_phone, items, total_amount } = req.body;

  if (!customer_name || !customer_email || !items || !total_amount) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Insert order
  const stmt = db.prepare(`
    INSERT INTO orders (customer_name, customer_email, customer_phone, total_amount)
    VALUES (?, ?, ?, ?)
  `);

  stmt.run([customer_name, customer_email, customer_phone, total_amount], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    const orderId = this.lastID;

    // Insert order items
    const itemStmt = db.prepare(`
      INSERT INTO order_items (order_id, product_id, quantity, price)
      VALUES (?, ?, ?, ?)
    `);

    items.forEach(item => {
      itemStmt.run([orderId, item.product_id, item.quantity, item.price]);
    });

    itemStmt.finalize();
    res.json({ message: 'Order created successfully', order_id: orderId });
  });

  stmt.finalize();
});

// Get all orders (admin)
app.get('/api/orders', (req, res) => {
  const query = `
    SELECT o.*, 
           json_group_array(
             json_object(
               'product_id', oi.product_id,
               'quantity', oi.quantity,
               'price', oi.price,
               'product_name', p.name
             )
           ) as items
    FROM orders o
    LEFT JOIN order_items oi ON o.id = oi.order_id
    LEFT JOIN products p ON oi.product_id = p.id
    GROUP BY o.id
    ORDER BY o.created_at DESC
  `;

  db.all(query, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    
    // Parse the JSON items for each order
    const orders = rows.map(order => ({
      ...order,
      items: JSON.parse(order.items)
    }));
    
    res.json(orders);
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'PuddingmitGabel server is running!' });
});

// Serve static files from client build (for production)
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`🍮 PuddingmitGabel server running on port ${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err);
    } else {
      console.log('Database connection closed');
    }
    process.exit(0);
  });
});
