const db = require('../config/db');

exports.getAllCategories = async (req, res) => {
    try {
        const [categories] = await db.query('SELECT * FROM categories');
        res.json(categories);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching categories', error: error.message });
    }
};

exports.createCategory = async (req, res) => {
    try {
        const { name, description, imageUrl } = req.body;
        const [result] = await db.query(
            'INSERT INTO categories (name, description, imageUrl) VALUES (?, ?, ?)',
            [name, description, imageUrl]
        );
        res.status(201).json({ message: 'Category created', categoryId: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Error creating category', error: error.message });
    }
};
