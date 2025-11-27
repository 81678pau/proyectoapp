const db = require('../config/db');

exports.getAllProducts = async (req, res) => {
    try {
        const [products] = await db.query('SELECT * FROM products');
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching products', error: error.message });
    }
};

exports.getProductById = async (req, res) => {
    try {
        const [products] = await db.query('SELECT * FROM products WHERE productId = ?', [req.params.id]);
        if (products.length === 0) return res.status(404).json({ message: 'Product not found' });
        res.json(products[0]);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching product', error: error.message });
    }
};

exports.createProduct = async (req, res) => {
    try {
        const { name, description, price, stock, size, color, imageUrl, categoryId, createdByUserId } = req.body;
        const [result] = await db.query(
            'INSERT INTO products (name, description, price, stock, size, color, imageUrl, categoryId, createdByUserId) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [name, description, price, stock, size, color, imageUrl, categoryId, createdByUserId]
        );
        res.status(201).json({ message: 'Product created', productId: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Error creating product', error: error.message });
    }
};
