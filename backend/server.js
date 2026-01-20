const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Demo Data
const users = [
    { id: 1, name: 'สมชาย ใจดี', email: 'somchai@demo.com', role: 'admin' },
    { id: 2, name: 'สมหญิง รักสวย', email: 'somying@demo.com', role: 'user' },
    { id: 3, name: 'ประยุทธ์ ทำงาน', email: 'prayut@demo.com', role: 'user' }
];

const products = [
    { id: 1, name: 'iPhone 15 Pro', price: 45900, stock: 25, category: 'Electronics' },
    { id: 2, name: 'MacBook Pro 14"', price: 79900, stock: 10, category: 'Electronics' },
    { id: 3, name: 'AirPods Pro 2', price: 8990, stock: 50, category: 'Accessories' },
    { id: 4, name: 'iPad Air', price: 24900, stock: 15, category: 'Electronics' }
];

// Routes
app.get('/', (req, res) => {
    res.json({
        message: '🚀 Welcome to Quasar + Express API!',
        version: '1.0.0',
        endpoints: {
            users: '/api/users',
            products: '/api/products',
            status: '/api/status'
        }
    });
});

// GET - All Users
app.get('/api/users', (req, res) => {
    res.json({ success: true, data: users, total: users.length });
});

// GET - Single User
app.get('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });
    res.json({ success: true, data: user });
});

// GET - All Products
app.get('/api/products', (req, res) => {
    res.json({ success: true, data: products, total: products.length });
});

// GET - Single Product
app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).json({ success: false, error: 'Product not found' });
    res.json({ success: true, data: product });
});

// GET - Server Status
app.get('/api/status', (req, res) => {
    res.json({
        success: true,
        status: 'online',
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Express server running on http://localhost:${PORT}`);
    console.log(`📝 Available endpoints:`);
    console.log(`   GET /api/users`);
    console.log(`   GET /api/products`);
    console.log(`   GET /api/status`);
});
