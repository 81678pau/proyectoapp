const db = require('../config/db');

exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        // In a real app, hash the password here (e.g., using bcrypt)
        // const hashedPassword = await bcrypt.hash(password, 10);

        const [result] = await db.query(
            'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
            [username, email, password]
        );

        res.status(201).json({ message: 'User registered successfully', userId: result.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error registering user', error: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);

        if (users.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const user = users[0];
        // In a real app, compare hashed password
        if (user.password !== password) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // In a real app, generate JWT token here
        res.json({ message: 'Login successful', user: { id: user.userId, username: user.username, role: user.role } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error logging in', error: error.message });
    }
};
