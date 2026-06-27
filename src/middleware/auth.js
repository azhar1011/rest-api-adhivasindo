const jwt = require('jsonwebtoken');
require('dotenv').config();

const authenticate = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

  if (!token) {
    return res.status(401).json({
      RC: 401,
      RCM: 'Unauthorized',
      message: 'Token tidak ditemukan. Silakan login terlebih dahulu.',
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({
      RC: 403,
      RCM: 'Forbidden',
      message: 'Token tidak valid atau sudah kadaluarsa.',
    });
  }
};

module.exports = { authenticate };