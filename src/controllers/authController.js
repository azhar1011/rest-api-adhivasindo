const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');
require('dotenv').config();

const login = async (req, res) => {
  try {
    console.log('Body:', req.body);
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        RC: 400, RCM: 'Bad Request',
        message: 'Email dan password wajib diisi.',
      });
    }

    const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      return res.status(401).json({
        RC: 401, RCM: 'Unauthorized',
        message: 'Email atau password salah.',
      });
    }

    const user = result.rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        RC: 401, RCM: 'Unauthorized',
        message: 'Email atau password salah.',
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    return res.status(200).json({
      RC: 200, RCM: 'OK',
      message: 'Login berhasil.',
      data: {
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
      },
    });
  } catch (error) {
    return res.status(500).json({ RC: 500, RCM: 'Internal Server Error', message: error.message });
  }
};

module.exports = { login };