const db = require('../config/db');

exports.createOrder = async (req, res) => {
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();
        const { userId, items, total } = req.body; // items: [{ productId, quantity, price }]

        const [orderResult] = await connection.query(
            'INSERT INTO orders (userId, total) VALUES (?, ?)',
            [userId, total]
        );
        const orderId = orderResult.insertId;

        for (const item of items) {
            await connection.query(
                'INSERT INTO order_items (orderId, productId, quantity, price) VALUES (?, ?, ?, ?)',
                [orderId, item.productId, item.quantity, item.price]
            );
            // Optional: Update stock here
        }

        await connection.commit();
        res.status(201).json({ message: 'Order created', orderId });
    } catch (error) {
        await connection.rollback();
        res.status(500).json({ message: 'Error creating order', error: error.message });
    } finally {
        connection.release();
    }
};

exports.getOrdersByUser = async (req, res) => {
    try {
        const [orders] = await db.query('SELECT * FROM orders WHERE userId = ?', [req.params.userId]);
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error: error.message });
    }
};
